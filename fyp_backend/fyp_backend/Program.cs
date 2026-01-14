using fyp_backend;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowLocalhost3000", builder =>
    {
        builder
            .WithOrigins("http://localhost:3000") // Replace with your frontend's origin
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials(); // Enable credentials (cookies)
    });
});


builder.Services.AddSignalR();
builder.Services.AddScoped<IBraintreeConfiguration, BraintreeConfiguration>();


var connectionString = builder.Configuration.GetConnectionString("MysqlConnection");
builder.Services.AddDbContext<FYPDbContext>(options =>
{
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString));
});


var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.UseRouting();

app.UseCors("AllowLocalhost3000");

app.UseEndpoints(endpoints =>
{
    endpoints.MapControllers();
    endpoints.MapHub<SignalRhub>("/SignalRhub");
});


app.Run();
