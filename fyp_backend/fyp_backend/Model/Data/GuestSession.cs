using System.ComponentModel.DataAnnotations;

namespace fyp_backend.Model.Data
{
    public class GuestSession
    {
        [Key]
        public int Id { get; set; }
        public string VehiclePlateNumber {get; set;}
        public DateTime InTime { get; set; }
        public int ParkingLotId {get;set;}
        public ParkingLot ParkingLot {get;set;}
    }
}