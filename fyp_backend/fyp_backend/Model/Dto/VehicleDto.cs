using fyp_backend.Model.Data;

namespace fyp_backend.Model.Dto
{
    public class VehicleDto
    {
        public string VehiclePlateNumber { get; set; }
        public string VehicleColor { get; set; }
        public string VehicleModel { get; set; }
        public int UserId { get; set; }

    }

    public class VehicleByUserId
    {
        public int Id { get; set; }
        public string VehiclePlateNumber { get; set; }
        public string VehicleColor { get; set; }
        public string VehicleModel { get; set; }
    }

    public class UserWithVehiclesDTO
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Password { get; set; }
        public string? Email { get; set; }
        public string? PhoneNumber { get; set; }
        public string Role { get; set; }
        public DateTime CreateTime { get; set; }
        public DateTime? UpdateTime { get; set; }

        public List<VehicleDTO> Vehicles { get; set; }
    }

    public class VehicleDTO
    {
        public int Id { get; set; }
        public string VehiclePlateNumber { get; set; }
        public string VehicleModel { get; set; }
        public string VehicleColor { get; set; }
        public DateTime CreateTime { get; set; }
    }
}
