using System.ComponentModel.DataAnnotations;

namespace fyp_backend.Model.Data
{
    public class Reservation
    {
        [Key]
        public int Id { get; set; }
        public int UserId { get; set; }
        public User User { get; set; }
        public int VehicleId { get; set; }
        public Vehicle Vehicle { get; set; }
        public int ParkingLotId { get; set; }
        public ParkingLot ParkingLot { get; set;}
        public string ReservationTime { get; set; }
        public int ParkingMinutes { get; set; }
        public DateTime CreateTime { get; set; }
        public string? PaymentId { get; set; }
        public DateTime? CarIn {get; set;}
    }
}
