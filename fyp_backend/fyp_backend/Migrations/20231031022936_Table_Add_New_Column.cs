using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace fyp_backend.Migrations
{
    /// <inheritdoc />
    public partial class Table_Add_New_Column : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "role",
                table: "User",
                newName: "Role");

            migrationBuilder.AddColumn<int>(
                name: "ParkingMinutes",
                table: "Reservation",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ParkingMinutes",
                table: "Reservation");

            migrationBuilder.RenameColumn(
                name: "Role",
                table: "User",
                newName: "role");
        }
    }
}
