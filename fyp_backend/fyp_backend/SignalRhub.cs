using Microsoft.AspNetCore.SignalR;
using System.Threading.Tasks;

namespace fyp_backend
{
    public class SignalRhub : Hub
    {
        public async Task SendReservationUpdate()
        {
            await Clients.All.SendAsync("UpdateReservations");
        }
    }
}
