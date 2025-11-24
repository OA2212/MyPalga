using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Demo_Palga_API.Migrations
{
    /// <inheritdoc />
    public partial class db21 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Participants_Practices_FitnessId",
                table: "Participants");

            migrationBuilder.RenameColumn(
                name: "FitnessId",
                table: "Participants",
                newName: "PracticeId");

            migrationBuilder.RenameIndex(
                name: "IX_Participants_FitnessId",
                table: "Participants",
                newName: "IX_Participants_PracticeId");

            migrationBuilder.AddForeignKey(
                name: "FK_Participants_Practices_PracticeId",
                table: "Participants",
                column: "PracticeId",
                principalTable: "Practices",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Participants_Practices_PracticeId",
                table: "Participants");

            migrationBuilder.RenameColumn(
                name: "PracticeId",
                table: "Participants",
                newName: "FitnessId");

            migrationBuilder.RenameIndex(
                name: "IX_Participants_PracticeId",
                table: "Participants",
                newName: "IX_Participants_FitnessId");

            migrationBuilder.AddForeignKey(
                name: "FK_Participants_Practices_FitnessId",
                table: "Participants",
                column: "FitnessId",
                principalTable: "Practices",
                principalColumn: "Id");
        }
    }
}
