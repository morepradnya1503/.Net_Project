using Microsoft.AspNetCore.Mvc;
using backend.Models;
using backend.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProjectController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProjectController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/project
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var projects = await _context.Projects.ToListAsync();
                return Ok(projects);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        // GET: api/project/user
        [HttpGet("user")]
        [Authorize]
        public async Task<IActionResult> GetUserProjects()
        {
            try
            {
                var username = User.FindFirstValue(ClaimTypes.Name);
                var projects = await _context.Projects
                    .Where(p => p.CreatedBy == username)
                    .ToListAsync();
                return Ok(projects);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        // POST: api/project
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Create([FromBody] Project project)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            try
            {
                var username = User.FindFirstValue(System.Security.Claims.ClaimTypes.Name);
                project.CreatedBy = username;
                project.CreatedAt = DateTime.Now;
                _context.Projects.Add(project);
                await _context.SaveChangesAsync();
                return Ok(new { message = "Project created successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        // PUT: api/project/{id}
        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> Update(int id, [FromBody] Project updatedProject)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            try
            {
                var username = User.FindFirstValue(ClaimTypes.Name);
                var project = await _context.Projects.FindAsync(id);
                if (project == null)
                    return NotFound();
                if (project.CreatedBy != username)
                    return Forbid();
                project.ProjectName = updatedProject.ProjectName;
                project.TechnologiesUsed = updatedProject.TechnologiesUsed;
                project.ProjectDescription = updatedProject.ProjectDescription;
                project.GithubRepositoryLink = updatedProject.GithubRepositoryLink;
                await _context.SaveChangesAsync();
                return Ok(new { message = "Project updated successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        // DELETE: api/project/{id}
        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var username = User.FindFirstValue(ClaimTypes.Name);
                var userRole = User.FindFirstValue(ClaimTypes.Role);
                var project = await _context.Projects.FindAsync(id);
                if (project == null)
                    return NotFound();
                if (project.CreatedBy != username && userRole != "admin")
                    return Forbid();
                _context.Projects.Remove(project);
                await _context.SaveChangesAsync();
                return Ok(new { message = "Project deleted successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
} 