using System.ComponentModel.DataAnnotations;

namespace fyp_backend.Model.Data
{
    public class Vehicle
    {
        [Key]
        public int Id { get; set; }
        public int UserId { get; set; }
        public User User { get; set; }
        public string VehiclePlateNumber { get; set; }
        public string VehicleModel { get; set; }
        public string VehicleColor { get; set; }
        public DateTime CreateTime { get; set; }

    }
}
