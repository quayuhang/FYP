using Org.BouncyCastle.Asn1.Crmf;

namespace fyp_backend.Model.Dto
{
    public class ReservationByUserId
    {
        public int Id { get; set; }
        public string VehiclePlateNumber { get; set; }
        public string ParkingLotNumber { get; set; }
        public string ReservationTime { get; set; }
        public int ParkingMinutes { get; set; }
        public string Price { get; set; }
    }

    public class ReservationDto
    {
        public int Id { get;set; }
        public string VehiclePlateNumber { get; set; }
        public string UserName { get; set; }
        public string ParkingLot {  get; set; }
        public string ReservationTime { get; set;}
        public string ParkingMinutes { get; set; }
    }
    public class AddReservation
    {
        public string UserId { get; set; }
        public string Vehicle { get; set; }
        public string ParkingLot { get; set; }
        public string ParkingMinutes { get; set; }
        public string ReservationTime { get; set; }
        public decimal Amount { get; set; }
        public string Payment_method_nonce { get; set; }
    }

    public class AllReservation
    {
        public int Id { get; set; }
        public string UserName { get; set; }
        public string VehicleName { get; set; }
        public string ParkingLotName { get; set; }
        public string ReservationTime { get; set; }
    }
}
