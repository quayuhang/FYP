using fyp_backend.Model;
using fyp_backend.Model.Data;
using fyp_backend.Model.Dto;
using Microsoft.AspNetCore.Mvc;
using System.Text.RegularExpressions;

namespace fyp_backend.Controllers
{
    [ApiController]
    public class AccountController : ControllerBase
    {
        private readonly FYPDbContext _fYPDbContext;

        public AccountController(FYPDbContext fYPDbContext)
        {
            _fYPDbContext = fYPDbContext;
        }

        [HttpPost("api/AddUser")]
        public IActionResult AddUser(Account user)
        {

            if (user == null)
            {
                return StatusCode(400);
            }

            if (string.IsNullOrWhiteSpace(user.Username))
            {
                return StatusCode(410);
            }

            if (string.IsNullOrWhiteSpace(user.Password))
            {
                return StatusCode(410);
            }

            // Check if the user name already exists
            if (_fYPDbContext.User.Any(u => u.Name == user.Username))
            {
                return StatusCode(409);
            }

            // If the username is not already in use, add the user to the database

            User addNewUser = new User
            {
                Name = user.Username,
                Password = user.Password,
                Role = "user",
                CreateTime = DateTime.Now,
            };

            _fYPDbContext.User.Add(addNewUser);
            _fYPDbContext.SaveChanges();

            return Ok(addNewUser);
        }

        [HttpPost("api/GetAllUser")]
        public ActionResult<IEnumerable<User>> GetAllUser()
        {
            var allUser = _fYPDbContext.User.ToList();

            return Ok(allUser);
        }



        [HttpPost("api/GetUserById")]
        public IActionResult GetUserById(int id)
        {
            var user = _fYPDbContext.User.FirstOrDefault(u => u.Id == id);

            if (user == null)
            {
                return NotFound("User not found");
            }

            return Ok(user);
        }

 


[HttpPost("api/UpdateUser")]
public IActionResult UpdateUser(UpdateUserDto updatedUser)
{
    if (updatedUser == null)
    {
        return BadRequest("User data is missing.");
    }

    var existingUser = _fYPDbContext.User.FirstOrDefault(u => u.Id == updatedUser.Id);

    if (existingUser == null)
    {
        return NotFound("User not found.");
    }

    // Validate email format if it's not null
    if (updatedUser.Email != null && !IsValidEmail(updatedUser.Email))
    {
        return StatusCode(410);
    }

    // Validate phone number format if it's not null
    if (updatedUser.PhoneNumber != null && !IsValidPhoneNumber(updatedUser.PhoneNumber))
    {
        return StatusCode(411);
    }

    // Update user properties as needed
    existingUser.Password = updatedUser.Password;
    existingUser.Email = updatedUser.Email; // Will update even if null
    existingUser.PhoneNumber = updatedUser.PhoneNumber; // Will update even if null
    existingUser.UpdateTime = DateTime.Now;
    // Add more properties as needed

    _fYPDbContext.SaveChanges();

    return Ok(existingUser);
}

private bool IsValidEmail(string email)
{
    // Simple regex for email validation
    string pattern = @"^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,4}$";
    return Regex.IsMatch(email, pattern);
}

private bool IsValidPhoneNumber(string phoneNumber)
{
    // Regex to check if the phone number contains only digits
    string pattern = @"^\d+$";
    return Regex.IsMatch(phoneNumber, pattern);
}



        [HttpDelete("api/DeleteUser")]
        public IActionResult DeleteUser(int userId)
        {
            var user = _fYPDbContext.User.FirstOrDefault(u => u.Id == userId);

            if (user == null)
            {

                return NotFound("User not found");
            }

            _fYPDbContext.User.Remove(user);
            _fYPDbContext.SaveChanges();

            return Ok("Deleted");
        }

       [HttpPost("api/GetAllUserByRole")]
public ActionResult<IEnumerable<UserIdDto>> GetAllUserByRole()
{
    var usersWithReservations = _fYPDbContext.User
        .Where(u => u.Role == "user" && _fYPDbContext.Reservation.Any(r => r.UserId == u.Id))
        .Select(v => new UserIdDto
        {
            Id = v.Id,
            Name = v.Name
        }).ToList();

    return Ok(usersWithReservations);
}



    }
}