using System.ComponentModel.DataAnnotations;

namespace fyp_backend.Model.Data
{
    public class ParkingLot
    {
        [Key]
        public int Id { get; set; }
        public string ParkingLotNumber { get; set; }
    }
}
