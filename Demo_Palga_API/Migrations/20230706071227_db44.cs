using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Demo_Palga_API.Migrations
{
    /// <inheritdoc />
    public partial class db44 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "PalgaId",
                table: "Users",
                type: "int",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PalgaId",
                table: "Users");
        }
    }
}
