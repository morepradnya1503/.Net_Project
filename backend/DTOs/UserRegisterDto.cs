using System.ComponentModel.DataAnnotations;
namespace backend.DTOs
{
    public class UserRegisterDto
    {
        [Required]
        public string Name { get; set; }
        [Required]
        public string Username { get; set; }
        [Required]
        public string Email { get; set; }
        [Required]
        public string ContactNo { get; set; }
        [Required]
        public string Password { get; set; }
        [Required]
        public string Role { get; set; } // "User" or "Admin"
    }
} 