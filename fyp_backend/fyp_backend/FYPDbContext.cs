using fyp_backend.Model.Data;
using Microsoft.EntityFrameworkCore;

namespace fyp_backend
{
    public class FYPDbContext:DbContext
    {
        public FYPDbContext(DbContextOptions<FYPDbContext> options):base(options) 
        { }
        public DbSet<User> User { get; set; }
        public DbSet<GuestSession> GuestSession { get; set; }
        public DbSet<ParkingLot> ParkingLot { get; set;}
        public DbSet<Price> Price { get; set; }
        public DbSet<Reservation> Reservation { get; set; }
        public DbSet<Vehicle> Vehicle { get; set; }
    }
}
