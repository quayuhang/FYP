using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace fyp_backend.Migrations
{
    /// <inheritdoc />
    public partial class add_new_column_Reservation_PaymentId : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "PaymentId",
                table: "Reservation",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PaymentId",
                table: "Reservation");
        }
    }
}
