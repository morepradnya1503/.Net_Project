using backend.Data;
using backend.DTOs;
using backend.Helpers;
using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly JwtTokenService _jwtService;

        public AuthController(ApplicationDbContext context, JwtTokenService jwtService)
        {
            _context = context;
            _jwtService = jwtService;
        }

        // POST: api/auth/register
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] UserRegisterDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            try
            {
                if (await _context.Users.AnyAsync(u => u.Username == dto.Username))
                    return BadRequest("Username already exists.");

                var user = new User
                {
                    Name = dto.Name,
                    Username = dto.Username,
                    Email = dto.Email,
                    ContactNo = dto.ContactNo,
                    PasswordHash = PasswordHelper.HashPassword(dto.Password),
                    Role = dto.Role
                };

                _context.Users.Add(user);
                await _context.SaveChangesAsync();

                return Ok(new { message = "Registration successful" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        // POST: api/auth/login
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] UserLoginDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            try
            {
                var user = await _context.Users.FirstOrDefaultAsync(u => u.Username == dto.Username);
                // Debug logging
                Console.WriteLine($"Login attempt: {dto.Username} / {dto.Password}");
                if (user != null)
                {
                    Console.WriteLine($"DB user: {user.Username} / {user.PasswordHash}");
                    Console.WriteLine($"Hash of entered password: {PasswordHelper.HashPassword(dto.Password)}");
                }
                else
                {
                    Console.WriteLine("User not found in DB.");
                }
                if (user == null || !PasswordHelper.VerifyPassword(dto.Password, user.PasswordHash))
                    return Unauthorized("Invalid username or password.");

                var token = _jwtService.GenerateToken(user);

                return Ok(new
                {
                    token,
                    user = new
                    {
                        user.Id,
                        user.Name,
                        user.Username,
                        user.Email,
                        user.ContactNo,
                        user.Role
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
} 