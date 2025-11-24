using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Demo_Palga_API.Migrations
{
    /// <inheritdoc />
    public partial class db25 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "MedicalReferrals",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Date = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SoldierId = table.Column<int>(type: "int", nullable: true),
                    UserId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MedicalReferrals", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MedicalReferrals_Soldiers_SoldierId",
                        column: x => x.SoldierId,
                        principalTable: "Soldiers",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_MedicalReferrals_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_MedicalReferrals_SoldierId",
                table: "MedicalReferrals",
                column: "SoldierId");

            migrationBuilder.CreateIndex(
                name: "IX_MedicalReferrals_UserId",
                table: "MedicalReferrals",
                column: "UserId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "MedicalReferrals");
        }
    }
}
