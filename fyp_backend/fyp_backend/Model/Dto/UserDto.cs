using Microsoft.AspNetCore.Mvc;

namespace fyp_backend.Model.Dto
{
    public class UserDto
    {
        public string Name { get; set; }
        public string Password { get; set; }
    }

    public class UpdateUserDto
    {
        public int Id { get; set; }
        public string? Password { get; set;}
        public string? Email { get; set;}
        public string? PhoneNumber { get; set;}
    }

    public class UserIdDto{
        public int Id { get; set; }
        public string Name { get; set; }
    }
}
