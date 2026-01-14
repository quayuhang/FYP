using Microsoft.AspNetCore.Mvc;
using fyp_backend.Model;
using fyp_backend.Model.Data;
using fyp_backend.Model.Dto;
using Org.BouncyCastle.Asn1.Crmf;

namespace fyp_backend.Controllers
{
    [ApiController]
    public class ParkingLotController : ControllerBase
    {
        private readonly FYPDbContext _fYPDbContext;

        public ParkingLotController(FYPDbContext fYPDbContext)
        {
            _fYPDbContext = fYPDbContext;
        }

[HttpPost("api/GetAllParkingLot")]
public ActionResult<IEnumerable<ParkingLot>> GetAllParkingLot(string floor)
{
    if (floor == "All")
    {
        var parkingLots = _fYPDbContext.ParkingLot.ToList();
        return Ok(parkingLots);
    }
    else
    {
        // Filter based on the floor prefix in the parking lot number
        var parkingLots = _fYPDbContext.ParkingLot.Where(p => p.ParkingLotNumber.StartsWith(floor + "-")).ToList();
        return Ok(parkingLots);
    }
}


        [HttpPost("api/GetParkingLotByTime")]
        public IActionResult GetParkingLotByTime(string time,string duration)
        {
            if (time != null)
            {
                ParkingLot availableLot = FindFirstAvailableParkingLot(time,Int32.Parse(duration));

                if (availableLot != null)
                {
                    return Ok(availableLot);
                }
                else
                {
                    return NotFound("No available parking lot found for the given time.");
                }
            }
            else
            {
                return BadRequest("Invalid datetime format. Please provide a valid datetime.");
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




        [HttpPost("api/GetParkingLotById")]
        public IActionResult GetParkingLotById(int id)
        {
            ParkingLot parkingLot = _fYPDbContext.ParkingLot.FirstOrDefault(u => u.Id == id);

            if (parkingLot == null)
            {
                return NotFound("Parking Lot not found");
            }

            return Ok(parkingLot);
        }

        [HttpPost("api/DeleteParkingLotById")]
        public IActionResult DeleteParkingLotById(int id)
        {
            var parkingLot = _fYPDbContext.ParkingLot.FirstOrDefault(u => u.Id == id);

            var parkingLotReservation = _fYPDbContext.Reservation.FirstOrDefault(u => u.ParkingLot.Id == id);
            if (parkingLot == null)
            {

                return NotFound("Parking Lot not found");
            }

            if(parkingLotReservation != null)
            {
                return StatusCode(410);
            }

            _fYPDbContext.ParkingLot.Remove(parkingLot);
            _fYPDbContext.SaveChanges();

            return Ok();
        }

                [HttpPost("api/AddNewParkingLot")]
public IActionResult AddNewParkingLot(string floor, int lotCount)
{
    try
    {
        // Generate new parking lot numbers
        List<string> newParkingLotNumbers = GenerateNewParkingLotNumbers(floor, lotCount);

        // Add new parking lots to the database
        AddParkingLotsToDatabase(newParkingLotNumbers);

        return Ok("Parking lots added successfully");
    }
    catch (Exception ex)
    {
        // Log the exception details
        return StatusCode(500, "An error occurred while adding parking lots");
    }
}

private List<string> GenerateNewParkingLotNumbers(string floor, int lotCount)
{
    // Get the last parking lot number for the given floor
    var lastParkingLot = _fYPDbContext.ParkingLot
        .Where(p => p.ParkingLotNumber.StartsWith(floor))
        .OrderByDescending(p => p.ParkingLotNumber)
        .FirstOrDefault();

    int lastLotNumber = lastParkingLot != null ? int.Parse(lastParkingLot.ParkingLotNumber.Split('-')[1]) : 0;

    // Generate new parking lot numbers
    List<string> newParkingLotNumbers = new List<string>();
    for (int i = 1; i <= lotCount; i++)
    {
        string newLotNumber = $"{floor}-{(lastLotNumber + i).ToString().PadLeft(2, '0')}";
        newParkingLotNumbers.Add(newLotNumber);
    }

    return newParkingLotNumbers;
}

private void AddParkingLotsToDatabase(List<string> parkingLotNumbers)
{
    // Create ParkingLot objects and add them to the database context
    List<ParkingLot> newParkingLots = parkingLotNumbers.Select(number => new ParkingLot { ParkingLotNumber = number }).ToList();

    _fYPDbContext.ParkingLot.AddRange(newParkingLots);
    _fYPDbContext.SaveChanges();
}


    }
}
