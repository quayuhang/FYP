using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace fyp_backend.Migrations
{
    /// <inheritdoc />
    public partial class deleterow : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "OutTime",
                table: "GuestSession");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "OutTime",
                table: "GuestSession",
                type: "datetime(6)",
                nullable: true);
        }
    }
}
