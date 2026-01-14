using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace fyp_backend.Migrations
{
    /// <inheritdoc />
    public partial class version3 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<DateTime>(
                name: "CarIn",
                table: "Reservation",
                type: "datetime(6)",
                nullable: true,
                oldClrType: typeof(DateTime),
                oldType: "datetime(6)");

            migrationBuilder.AddColumn<int>(
                name: "ParkingLotId",
                table: "GuestSession",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "IX_GuestSession_ParkingLotId",
                table: "GuestSession",
                column: "ParkingLotId");

            migrationBuilder.AddForeignKey(
                name: "FK_GuestSession_ParkingLot_ParkingLotId",
                table: "GuestSession",
                column: "ParkingLotId",
                principalTable: "ParkingLot",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_GuestSession_ParkingLot_ParkingLotId",
                table: "GuestSession");

            migrationBuilder.DropIndex(
                name: "IX_GuestSession_ParkingLotId",
                table: "GuestSession");

            migrationBuilder.DropColumn(
                name: "ParkingLotId",
                table: "GuestSession");

            migrationBuilder.AlterColumn<DateTime>(
                name: "CarIn",
                table: "Reservation",
                type: "datetime(6)",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified),
                oldClrType: typeof(DateTime),
                oldType: "datetime(6)",
                oldNullable: true);
        }
    }
}
