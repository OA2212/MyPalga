using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Demo_Palga_API.Migrations
{
    /// <inheritdoc />
    public partial class db24 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ShootingRanges",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Date = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Place = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TeamId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ShootingRanges", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ShootingRanges_Teams_TeamId",
                        column: x => x.TeamId,
                        principalTable: "Teams",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ShootingParticipants",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<int>(type: "int", nullable: true),
                    SoldierId = table.Column<int>(type: "int", nullable: true),
                    Practice = table.Column<int>(type: "int", nullable: false),
                    ShootingId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ShootingParticipants", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ShootingParticipants_ShootingRanges_ShootingId",
                        column: x => x.ShootingId,
                        principalTable: "ShootingRanges",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ShootingParticipants_Soldiers_SoldierId",
                        column: x => x.SoldierId,
                        principalTable: "Soldiers",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ShootingParticipants_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_ShootingParticipants_ShootingId",
                table: "ShootingParticipants",
                column: "ShootingId");

            migrationBuilder.CreateIndex(
                name: "IX_ShootingParticipants_SoldierId",
                table: "ShootingParticipants",
                column: "SoldierId");

            migrationBuilder.CreateIndex(
                name: "IX_ShootingParticipants_UserId",
                table: "ShootingParticipants",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_ShootingRanges_TeamId",
                table: "ShootingRanges",
                column: "TeamId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ShootingParticipants");

            migrationBuilder.DropTable(
                name: "ShootingRanges");
        }
    }
}
