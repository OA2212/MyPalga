using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Demo_Palga_API.Migrations
{
    /// <inheritdoc />
    public partial class db40 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ShootingParticipants_Soldiers_SoldierId",
                table: "ShootingParticipants");

            migrationBuilder.DropForeignKey(
                name: "FK_ShootingParticipants_Users_UserId",
                table: "ShootingParticipants");

            migrationBuilder.RenameColumn(
                name: "UserId",
                table: "ShootingParticipants",
                newName: "userId");

            migrationBuilder.RenameColumn(
                name: "SoldierId",
                table: "ShootingParticipants",
                newName: "soldierId");

            migrationBuilder.RenameIndex(
                name: "IX_ShootingParticipants_UserId",
                table: "ShootingParticipants",
                newName: "IX_ShootingParticipants_userId");

            migrationBuilder.RenameIndex(
                name: "IX_ShootingParticipants_SoldierId",
                table: "ShootingParticipants",
                newName: "IX_ShootingParticipants_soldierId");

            migrationBuilder.AlterColumn<int>(
                name: "Practice",
                table: "ShootingParticipants",
                type: "int",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int");

            migrationBuilder.AddForeignKey(
                name: "FK_ShootingParticipants_Soldiers_soldierId",
                table: "ShootingParticipants",
                column: "soldierId",
                principalTable: "Soldiers",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_ShootingParticipants_Users_userId",
                table: "ShootingParticipants",
                column: "userId",
                principalTable: "Users",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ShootingParticipants_Soldiers_soldierId",
                table: "ShootingParticipants");

            migrationBuilder.DropForeignKey(
                name: "FK_ShootingParticipants_Users_userId",
                table: "ShootingParticipants");

            migrationBuilder.RenameColumn(
                name: "userId",
                table: "ShootingParticipants",
                newName: "UserId");

            migrationBuilder.RenameColumn(
                name: "soldierId",
                table: "ShootingParticipants",
                newName: "SoldierId");

            migrationBuilder.RenameIndex(
                name: "IX_ShootingParticipants_userId",
                table: "ShootingParticipants",
                newName: "IX_ShootingParticipants_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_ShootingParticipants_soldierId",
                table: "ShootingParticipants",
                newName: "IX_ShootingParticipants_SoldierId");

            migrationBuilder.AlterColumn<int>(
                name: "Practice",
                table: "ShootingParticipants",
                type: "int",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);

            migrationBuilder.AddForeignKey(
                name: "FK_ShootingParticipants_Soldiers_SoldierId",
                table: "ShootingParticipants",
                column: "SoldierId",
                principalTable: "Soldiers",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_ShootingParticipants_Users_UserId",
                table: "ShootingParticipants",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id");
        }
    }
}
