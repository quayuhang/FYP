
using Braintree;
using fyp_backend.Model;
using fyp_backend.Model.Data;
using fyp_backend.Model.Dto;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;

namespace fyp_backend.Controllers
{
    [ApiController]
    public class ReservationController : ControllerBase
    {
        private readonly FYPDbContext _fYPDbContext;
        private readonly IHubContext<SignalRhub> _hubContext;
        private readonly IBraintreeConfiguration _config;
        public ReservationController(FYPDbContext fYPDbContext, IHubContext<SignalRhub> hubContext, IBraintreeConfiguration config)
        {
            _fYPDbContext = fYPDbContext;
            _hubContext = hubContext;
            _config = config;
        }

        [HttpPost("api/AddReservation")]
        public async Task<IActionResult> AddReservationAsync(AddReservation reservation)
        {

            if (reservation != null)
            {
                var gateway = _config.GetGateway();
                var request = new TransactionRequest
                {
                    Amount = reservation.Amount,
                    PaymentMethodNonce = reservation.Payment_method_nonce,
                    Options = new TransactionOptionsRequest
                    {
                        SubmitForSettlement = true
                    }
                };
                Result<Transaction> result = gateway.Transaction.Sale(request);
                if (result.IsSuccess())
                {
                    Transaction transaction = result.Target;
                    var user = _fYPDbContext.User.FirstOrDefault(u => u.Id == Int32.Parse(reservation.UserId));
                    var vehicle = _fYPDbContext.Vehicle.FirstOrDefault(u => u.VehiclePlateNumber == reservation.Vehicle);
                    var parkinglot = _fYPDbContext.ParkingLot.FirstOrDefault(u => u.ParkingLotNumber == reservation.ParkingLot);

                    Reservation newreservation = new Reservation();
                    if (user != null && vehicle != null && parkinglot != null)
                    {
                        
                        newreservation.Vehicle = vehicle;
                        newreservation.User = user;
                        newreservation.ParkingLot = parkinglot;
                        newreservation.ReservationTime = reservation.ReservationTime;
                        newreservation.ParkingMinutes = Int32.Parse(reservation.ParkingMinutes);
                        newreservation.CreateTime = DateTime.Now;
                        newreservation.PaymentId = transaction.Id;
                    }

                    _fYPDbContext.Reservation.Add(newreservation);
                    _fYPDbContext.SaveChanges();

                    await _hubContext.Clients.All.SendAsync("UpdateReservations");

                    return Ok();
                }
                else if (result.Transaction != null)
                {
                    Transaction transaction = result.Target;
                    var user = _fYPDbContext.User.FirstOrDefault(u => u.Id == Int32.Parse(reservation.UserId));
                    var vehicle = _fYPDbContext.Vehicle.FirstOrDefault(u => u.VehiclePlateNumber == reservation.Vehicle);
                    var parkinglot = _fYPDbContext.ParkingLot.FirstOrDefault(u => u.ParkingLotNumber == reservation.ParkingLot);

                    Reservation newreservation = new Reservation();
                    if (user != null && vehicle != null && parkinglot != null)
                    {

                        newreservation.Vehicle = vehicle;
                        newreservation.User = user;
                        newreservation.ParkingLot = parkinglot;
                        newreservation.ReservationTime = reservation.ReservationTime;
                        newreservation.ParkingMinutes = Int32.Parse(reservation.ParkingMinutes);
                        newreservation.CreateTime = DateTime.Now;
                        newreservation.PaymentId = result.Transaction.Id;
                    }

                    _fYPDbContext.Reservation.Add(newreservation);
                    _fYPDbContext.SaveChanges();

                    await _hubContext.Clients.All.SendAsync("UpdateReservations");

                    return Ok();
                }
                else
                {
                    string errorMessages = result.Message;
                    return BadRequest(errorMessages);
                }
            }
            else
            {
                return BadRequest();
            }
        }

        [HttpPost("api/GetAllReservation")]
        public ActionResult<IEnumerable<AllReservation>> GetAllReservation()
        {
            var allReservation = _fYPDbContext.Reservation
            .Select(u => new AllReservation
            {
                Id = u.Id,
                UserName = _fYPDbContext.User.FirstOrDefault(x => x.Id == u.UserId).Name,
                VehicleName = _fYPDbContext.Vehicle.FirstOrDefault(x => x.Id == u.VehicleId).VehiclePlateNumber,
                ParkingLotName = _fYPDbContext.ParkingLot.FirstOrDefault(x => x.Id == u.ParkingLotId).ParkingLotNumber,
                ReservationTime = u.ReservationTime.ToString(),
            })
            .ToList();
            return Ok(allReservation);
        }

private static string Show(string id, IBraintreeConfiguration config)
{
    var gateway = config.GetGateway();
    var amount = gateway.Transaction.Find(id).Amount;

    return amount.ToString();
}

[HttpPost("api/GetReservationByUserId")]
public ActionResult<IEnumerable<Reservation>> GetAllReservationByUserId(string userId)
{
    var reservation = _fYPDbContext.Reservation
        .Where(v => v.UserId == Int32.Parse(userId))
        .Select(v => new ReservationByUserId
        {
            Id = v.Id,
            VehiclePlateNumber = _fYPDbContext.Vehicle.FirstOrDefault(u => u.Id == v.VehicleId).VehiclePlateNumber,
            ParkingLotNumber = _fYPDbContext.ParkingLot.FirstOrDefault(u => u.Id == v.ParkingLotId).ParkingLotNumber,
            ReservationTime = v.ReservationTime,
            ParkingMinutes = v.ParkingMinutes,
            Price = Show(v.PaymentId, _config)
        })
        .ToList();

    var sortedReservations = reservation
        .OrderBy(r => DateTime.Parse(r.ReservationTime))
        .ToList();

    if (sortedReservations == null || sortedReservations.Count == 0)
    {
        return NotFound();
    }

    return Ok(sortedReservations);
}



        [HttpPost("api/GetReservation")]
        public ActionResult<IEnumerable<ReservationDto>> GetReservationAsync()
        {
            // Fetch all reservations
            var allReservations = _fYPDbContext.Reservation.ToList();

            // Sort the reservations in memory by ReservationTime
            var sortedReservations = allReservations
                .OrderBy(r => DateTime.Parse(r.ReservationTime))
                .ToList();

            // Filter reservations in-memory for upcoming ones
            var upcomingReservations = sortedReservations
                .Where(r => DateTime.Parse(r.ReservationTime) > DateTime.Now)
                .Select(v => new ReservationDto
                {
                    Id = v.Id,
                    VehiclePlateNumber = _fYPDbContext.Vehicle.FirstOrDefault(u => u.Id == v.VehicleId).VehiclePlateNumber,
                    ParkingLot = _fYPDbContext.ParkingLot.FirstOrDefault(u => u.Id == v.ParkingLotId).ParkingLotNumber,
                    ReservationTime = v.ReservationTime,
                    ParkingMinutes = v.ParkingMinutes.ToString(),
                    UserName = _fYPDbContext.User.FirstOrDefault(u => u.Id == v.UserId).Name
                })
                .ToList();

            if (upcomingReservations == null || !upcomingReservations.Any())
            {
                return NotFound("No upcoming reservations found.");
            }

            return Ok(upcomingReservations);
        }

        [HttpGet("api/GetPriceByTime")]
        public IActionResult GetPriceByTime(string parkingTime)
        {
            var price = _fYPDbContext.Price.FirstOrDefault(u => u.ParkingTime == Int32.Parse(parkingTime));

            if (price == null) { 
                return NotFound(); 
            } 
            else { 
                return Ok(price.Fee); 
            }
        }


    }
}