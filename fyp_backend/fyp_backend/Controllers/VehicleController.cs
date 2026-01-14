using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using fyp_backend.Model;
using fyp_backend.Model.Data;
using fyp_backend.Model.Dto;

namespace fyp_backend.Controllers
{
    [ApiController]
    public class VehicleController : ControllerBase
    {
        private readonly FYPDbContext _fYPDbContext;

        public VehicleController(FYPDbContext fYPDbContext)
        {
            _fYPDbContext = fYPDbContext;
        }

        [HttpPost("api/AddVehicle")]
        public IActionResult AddVehicle(VehicleDto vehicle)
        {
            if (vehicle != null)
            {
                var existingvehicle = _fYPDbContext.Vehicle.FirstOrDefault(u => u.VehiclePlateNumber == vehicle.VehiclePlateNumber);
                
                if (existingvehicle != null)
                {
                    return Conflict();
                }
                else
                {
                    var user = _fYPDbContext.User.FirstOrDefault(u => u.Id == vehicle.UserId);

                    if(user != null)
                    {
                        Vehicle addVehicle = new Vehicle
                        {
                            VehiclePlateNumber = vehicle.VehiclePlateNumber,
                            VehicleColor = vehicle.VehicleColor,
                            VehicleModel = vehicle.VehicleModel,
                            User = user,
                            CreateTime = DateTime.Now,
                        };

                        _fYPDbContext.Vehicle.Add(addVehicle);
                        _fYPDbContext.SaveChanges();
                        
                    }
                    return Ok(vehicle);
                }
            }
            else
            {
                return StatusCode(500);
            }
        }

        [HttpPost("api/UpdateVehicle")]
        public IActionResult UpdateVehicle(Vehicle updatedVehicle)
        {
            if (updatedVehicle == null)
            {
                return BadRequest("Vehicle data is missing.");
            }

            var existingVehicle = _fYPDbContext.Vehicle.FirstOrDefault(u => u.Id == updatedVehicle.Id);

            if (existingVehicle == null)
            {
                return NotFound("Vehicle not found.");
            }
            else
            {
                existingVehicle.VehiclePlateNumber = updatedVehicle.VehiclePlateNumber;
                existingVehicle.VehicleColor = updatedVehicle.VehicleColor;
                existingVehicle.VehicleModel = updatedVehicle.VehicleModel;

                _fYPDbContext.SaveChanges();
            }

            return Ok();
        }

        [HttpDelete("api/DeleteVehicle")]
        public IActionResult DeleteVehicle(int vehicleId)
        {
            var vehicle = _fYPDbContext.Vehicle.FirstOrDefault(u => u.Id == vehicleId);

            if (vehicle == null)
            {

                return NotFound("Vehicle not found");
            }

            _fYPDbContext.Vehicle.Remove(vehicle);
            _fYPDbContext.SaveChanges();

            return Ok("Deleted");
        }

        [HttpPost("api/GetAllVehicle")]
        public ActionResult<IEnumerable<Vehicle>> GetAllVehicle()
        {
            var vehicles = _fYPDbContext.Vehicle.ToList();
            return Ok(vehicles);
        }

        [HttpPost("api/GetVehicleByPlateNumber")]
        public IActionResult GetVehicleByPlateNumber(string plateNumber){
            var vehicle = _fYPDbContext.Vehicle.FirstOrDefault(v => v.VehiclePlateNumber == plateNumber);
            if (vehicle != null){
                Vehicle vehicledto = new Vehicle{
                    Id = vehicle.Id,
                    VehiclePlateNumber = vehicle.VehiclePlateNumber,
                    VehicleModel = vehicle.VehicleModel,
                    VehicleColor = vehicle.VehicleColor,
                    User = _fYPDbContext.User.FirstOrDefault(u => u.Id == vehicle.UserId),
                    UserId = vehicle.UserId,
                    CreateTime = vehicle.CreateTime,
                };
                return Ok(vehicledto);
            }else{
                return NotFound();
            }
        }

        [HttpPost("api/GetVehicleByUserId")]
        public ActionResult<IEnumerable<VehicleByUserId>> GetVehicleByUserId(int userId)
        {
            // Query the database to get vehicles for the given user ID
            var vehicles = _fYPDbContext.Vehicle
                .Where(v => v.UserId == userId)
                .Select(v => new VehicleByUserId
                {
                    Id = v.Id,
                    VehiclePlateNumber = v.VehiclePlateNumber,
                    VehicleModel = v.VehicleModel,
                    VehicleColor = v.VehicleColor
              
                })
                .ToList();

            if (vehicles == null || vehicles.Count == 0)
            {
                return NotFound(); // User not found or no vehicles associated with the user
            }

            return Ok(vehicles);
        }


        [HttpPost("api/GetVehicleById")]
        public IActionResult GetVehicleById(int vehicleId)
        {
            var vehicle = _fYPDbContext.Vehicle.FirstOrDefault(u => u.Id == vehicleId);
            if (vehicle == null){
                return NotFound("Vehicle not found");
            }
            else{
                return Ok(vehicle);
            }
            
        }

        [HttpGet("api/GetAllUsersWithVehicles")]
        public ActionResult<IEnumerable<UserWithVehiclesDTO>> GetAllUsersWithVehicles()
        {
            var usersWithVehiclesDTO = _fYPDbContext.User
                .Select(user => new UserWithVehiclesDTO
                {
                    Id = user.Id,
                    Name = user.Name,
                    Password = user.Password,
                    Email = user.Email,
                    PhoneNumber = user.PhoneNumber,
                    Role = user.Role,
                    CreateTime = user.CreateTime,
                    UpdateTime = user.UpdateTime,
                    Vehicles = _fYPDbContext.Vehicle
                        .Where(v => v.UserId == user.Id)
                        .Select(v => new VehicleDTO
                        {
                            Id = v.Id,
                            VehiclePlateNumber = v.VehiclePlateNumber,
                            VehicleModel = v.VehicleModel,
                            VehicleColor = v.VehicleColor,
                            CreateTime = v.CreateTime
                        })
                        .ToList()
                })
                .ToList();

            return Ok(usersWithVehiclesDTO);
        }

    }
}