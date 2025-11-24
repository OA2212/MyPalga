using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Demo_Palga_API.Migrations
{
    /// <inheritdoc />
    public partial class _36 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Tashes_Soldiers_SoldierId",
                table: "Tashes");

            migrationBuilder.AlterColumn<int>(
                name: "SoldierId",
                table: "Tashes",
                type: "int",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int");

            migrationBuilder.AddColumn<int>(
                name: "UserId",
                table: "Tashes",
                type: "int",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Tashes_UserId",
                table: "Tashes",
                column: "UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_Tashes_Soldiers_SoldierId",
                table: "Tashes",
                column: "SoldierId",
                principalTable: "Soldiers",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Tashes_Users_UserId",
                table: "Tashes",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Tashes_Soldiers_SoldierId",
                table: "Tashes");

            migrationBuilder.DropForeignKey(
                name: "FK_Tashes_Users_UserId",
                table: "Tashes");

            migrationBuilder.DropIndex(
                name: "IX_Tashes_UserId",
                table: "Tashes");

            migrationBuilder.DropColumn(
                name: "UserId",
                table: "Tashes");

            migrationBuilder.AlterColumn<int>(
                name: "SoldierId",
                table: "Tashes",
                type: "int",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Tashes_Soldiers_SoldierId",
                table: "Tashes",
                column: "SoldierId",
                principalTable: "Soldiers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
