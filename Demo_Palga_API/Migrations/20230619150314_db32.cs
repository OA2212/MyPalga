using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Demo_Palga_API.Migrations
{
    /// <inheritdoc />
    public partial class db32 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PracticeParticipants_Soldiers_SoldierId",
                table: "PracticeParticipants");

            migrationBuilder.DropForeignKey(
                name: "FK_PracticeParticipants_Users_UserId",
                table: "PracticeParticipants");

            migrationBuilder.RenameColumn(
                name: "UserId",
                table: "PracticeParticipants",
                newName: "userId");

            migrationBuilder.RenameColumn(
                name: "SoldierId",
                table: "PracticeParticipants",
                newName: "soldierId");

            migrationBuilder.RenameIndex(
                name: "IX_PracticeParticipants_UserId",
                table: "PracticeParticipants",
                newName: "IX_PracticeParticipants_userId");

            migrationBuilder.RenameIndex(
                name: "IX_PracticeParticipants_SoldierId",
                table: "PracticeParticipants",
                newName: "IX_PracticeParticipants_soldierId");

            migrationBuilder.AddForeignKey(
                name: "FK_PracticeParticipants_Soldiers_soldierId",
                table: "PracticeParticipants",
                column: "soldierId",
                principalTable: "Soldiers",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_PracticeParticipants_Users_userId",
                table: "PracticeParticipants",
                column: "userId",
                principalTable: "Users",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PracticeParticipants_Soldiers_soldierId",
                table: "PracticeParticipants");

            migrationBuilder.DropForeignKey(
                name: "FK_PracticeParticipants_Users_userId",
                table: "PracticeParticipants");

            migrationBuilder.RenameColumn(
                name: "userId",
                table: "PracticeParticipants",
                newName: "UserId");

            migrationBuilder.RenameColumn(
                name: "soldierId",
                table: "PracticeParticipants",
                newName: "SoldierId");

            migrationBuilder.RenameIndex(
                name: "IX_PracticeParticipants_userId",
                table: "PracticeParticipants",
                newName: "IX_PracticeParticipants_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_PracticeParticipants_soldierId",
                table: "PracticeParticipants",
                newName: "IX_PracticeParticipants_SoldierId");

            migrationBuilder.AddForeignKey(
                name: "FK_PracticeParticipants_Soldiers_SoldierId",
                table: "PracticeParticipants",
                column: "SoldierId",
                principalTable: "Soldiers",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_PracticeParticipants_Users_UserId",
                table: "PracticeParticipants",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id");
        }
    }
}
