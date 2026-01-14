namespace fyp_backend.Model
{
    public class Account
    {
        public string Username { get; set; }
        public string Password { get; set; }
    }





    public class AllUser{
        public int Id {get;set;}
        public string Name {get;set;}
        public string Email {get;set;}
        public string Role {get;set;}
        public string CreateTime {get;set;}
    }



}
