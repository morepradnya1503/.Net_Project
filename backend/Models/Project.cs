using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Project
    {
        public int Id { get; set; }

        [Required]
        public string ProjectName { get; set; }

        [Required]
        public string TechnologiesUsed { get; set; }

        [Required]
        public string ProjectDescription { get; set; }

        [Required]
        public string GithubRepositoryLink { get; set; }

        public string? CreatedBy { get; set; } // Nullable, set in controller
        public DateTime? CreatedAt { get; set; } // Nullable, set in controller
    }
}
