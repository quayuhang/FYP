using System.ComponentModel.DataAnnotations;

namespace fyp_backend.Model.Data
{
    public class Price
    {
        [Key]
        public int Id { get; set; }
        public int Fee {  get; set; }
        public int ParkingTime { get; set; }
    }
}
