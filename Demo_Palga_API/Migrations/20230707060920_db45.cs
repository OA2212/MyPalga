using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Demo_Palga_API.Migrations
{
    /// <inheritdoc />
    public partial class db45 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "InChargeOf",
                table: "Missions",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "Time",
                table: "Missions",
                type: "datetime2",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "InChargeOf",
                table: "Missions");

            migrationBuilder.DropColumn(
                name: "Time",
                table: "Missions");
        }
    }
}
