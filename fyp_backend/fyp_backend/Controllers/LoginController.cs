using fyp_backend.Model.Data;
using fyp_backend.Model.Dto;
using Google.Protobuf.WellKnownTypes;
using Microsoft.AspNetCore.Mvc;

namespace fyp_backend.Controllers
{

    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly FYPDbContext _fYPDbContext;

        public LoginController(FYPDbContext fYPDbContext)
        {
            _fYPDbContext = fYPDbContext;
        }

        [HttpPost("api/Login")]
        public IActionResult Login(UserDto userDto)
        {
            if(string.IsNullOrWhiteSpace(userDto.Name) || string.IsNullOrWhiteSpace(userDto.Password)){
                return StatusCode(410);
            }
            var user = _fYPDbContext.User.FirstOrDefault(u => u.Name == userDto.Name);
            if (user != null)
            {
                if (user.Password == userDto.Password)
                {
                    return Ok(user);
                }
                else
                {
                    return BadRequest();
                }
            }
            else
            {
                return NotFound();
            }
        }

        [HttpPost("api/CarIn")]
        public IActionResult CarIn(string vehiclePlateNumber)
        {
            if (!string.IsNullOrWhiteSpace(vehiclePlateNumber))
            {
                var currentTime = DateTime.Now;
                var existingVehicle = _fYPDbContext.Vehicle.FirstOrDefault(u => u.VehiclePlateNumber == vehiclePlateNumber);

                if (existingVehicle != null)
                {

                    // Check if there's an existing reservation for the vehicle today
                    var existingReservation = _fYPDbContext.Reservation
                        .FirstOrDefault(u => u.VehicleId == existingVehicle.Id &&
                            DateTime.Parse(u.ReservationTime).Date == currentTime.Date);

                    if (existingReservation != null)
                    {
                        // Check if the vehicle is already in a guest session
                        var existingGuestSession = _fYPDbContext.GuestSession
                            .FirstOrDefault(session => session.VehiclePlateNumber == vehiclePlateNumber);

                        if (existingGuestSession != null)
                        {
                            // Vehicle is already parked in a guest session, you can return an error or handle it as needed.
                            return BadRequest("Vehicle is already parked in a guest session.");
                        }

                        // Create a new guest session
                        GuestSession guestSession = new GuestSession
                        {
                            ParkingLotId = existingReservation.ParkingLotId,
                            VehiclePlateNumber = vehiclePlateNumber,
                            InTime = currentTime,
                        };

                        _fYPDbContext.GuestSession.Add(guestSession);
                        _fYPDbContext.SaveChanges();

                        return Ok(guestSession);
                    }
                }

                // Handle the case where there is no reservation for the vehicle today
                ParkingLot availableLot = FindFirstAvailableParkingLot(currentTime.ToString(), 360);

                if (availableLot != null)
                {
                    // Check if the vehicle is already in a guest session
                    var existingGuestSession = _fYPDbContext.GuestSession
                        .FirstOrDefault(session => session.VehiclePlateNumber == vehiclePlateNumber);

                    if (existingGuestSession != null)
                    {
                        // Vehicle is already parked in a guest session, you can return an error or handle it as needed.
                        return BadRequest("Vehicle is already parked in a guest session.");
                    }

                    GuestSession guestSession = new GuestSession
                    {
                        ParkingLotId = availableLot.Id,
                        VehiclePlateNumber = vehiclePlateNumber,
                        InTime = currentTime,
                    };

                    _fYPDbContext.GuestSession.Add(guestSession);
                    _fYPDbContext.SaveChanges();

                    return Ok(guestSession);
                }
                else
                {
                    // Handle the case where there are no available parking lots
                    return BadRequest("No available parking lots.");
                }
            }
            else
            {
                return BadRequest("Invalid vehicle plate number.");
            }
        }


        private ParkingLot FindFirstAvailableParkingLot(string timeString, int parkingMinutes)
        {
            if (!DateTime.TryParse(timeString, out DateTime startTime))
            {
                throw new ArgumentException("Invalid datetime format.");
            }

            DateTime endTime = startTime.AddMinutes(parkingMinutes);

            var allParkingLots = _fYPDbContext.ParkingLot.ToList();

            foreach (var lot in allParkingLots)
            {
                // Check if the parking lot is available for the given time duration
                if (!IsBookedForDurationByReservation(lot.Id, startTime, endTime) &&
                    !IsBookedForDurationByGuestSession(lot.Id, startTime, endTime))
                {
                    return lot;
                }
            }

            return null;
        }

        private bool IsBookedForDurationByReservation(int parkingLotId, DateTime startTime, DateTime endTime)
        {
            var reservationsForLot = _fYPDbContext.Reservation
                .Where(r => r.ParkingLotId == parkingLotId)
                .ToList();

            foreach (var reservation in reservationsForLot)
            {
                DateTime reservationStartTime = DateTime.Parse(reservation.ReservationTime);
                DateTime reservationEndTime = reservationStartTime.AddMinutes(reservation.ParkingMinutes);

                if (reservationStartTime <= endTime && reservationEndTime >= startTime)
                {
                    return true;
                }
            }

            return false;
        }

        private bool IsBookedForDurationByGuestSession(int parkingLotId, DateTime startTime, DateTime endTime)
        {
            var guestSessionsForLot = _fYPDbContext.GuestSession
                .Where(session => session.ParkingLotId == parkingLotId)
                .ToList();

            foreach (var guestSession in guestSessionsForLot)
            {
                DateTime guestSessionStartTime = guestSession.InTime;
                DateTime guestSessionEndTime = guestSessionStartTime.AddHours(24);

                if (guestSessionStartTime <= endTime && guestSessionEndTime >= startTime)
                {
                    return true;
                }
            }

            return false;
        }


        [HttpPost("api/CarOut")]
        public IActionResult CarOut(string vehiclePlateNumber)
        {
            if (!string.IsNullOrWhiteSpace(vehiclePlateNumber))
            {
                var carOut = _fYPDbContext.GuestSession.FirstOrDefault(u => u.VehiclePlateNumber == vehiclePlateNumber);

                if (carOut == null)
                {
                    return NotFound();
                }
                else
                {
                    // Calculate the remaining parking time for the car
                    var reservation = _fYPDbContext.Reservation.FirstOrDefault(r => r.VehicleId == _fYPDbContext.Vehicle.FirstOrDefault(u => u.VehiclePlateNumber == vehiclePlateNumber).Id);
                    if (reservation != null)
                    {
                        var currentTime = DateTime.Now;
                        var reservationTime = DateTime.Parse(reservation.ReservationTime);
                        var parkingMinutes = reservation.ParkingMinutes;
                        var parkingTime = reservationTime.AddMinutes(parkingMinutes);

                        if (parkingTime > currentTime.AddMinutes(5))
                        {
                            _fYPDbContext.GuestSession.Remove(carOut);
                            _fYPDbContext.SaveChanges();
                            return Ok("Have a Nice Days");
                        }
                        else
                        {
                            return BadRequest("Car's parking time is already over. Please Contact Admin Department");
                        }
                    }
                    else
                    {
                        _fYPDbContext.GuestSession.Remove(carOut);
                        _fYPDbContext.SaveChanges();
                        return Ok("Have a Nice Days");
                    }
                }
            }
            else
            {
                return BadRequest("Invalid vehicle plate number.");
            }
        }

        [HttpGet("api/GetAllGuestSession")]
        public ActionResult<IEnumerable<GuestSession>> GetAllGuestSession()
        {
            var guestSession = _fYPDbContext.GuestSession.ToList();

            return Ok(guestSession);
        }

        [HttpPost("api/DeleteGuestSessionByVehiclePlateNumber")]
        public IActionResult DeleteGuestSessionByVehiclePlateNumber (string vehiclePlateNumber)
        {
            var guestSession = _fYPDbContext.GuestSession.FirstOrDefault(u => u.VehiclePlateNumber == vehiclePlateNumber);

            if (guestSession == null)
            {
                return NotFound();
            }
            _fYPDbContext.GuestSession.Remove(guestSession);
            _fYPDbContext.SaveChanges();

            return Ok();
        }

    }


}
