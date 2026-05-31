using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace VacuoMonitorAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddCommandsAndConfigurations : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "LimiteAlertaVacuo",
                table: "SystemConfigurations",
                newName: "VariacaoMaximaPermitida");

            migrationBuilder.RenameColumn(
                name: "LimiteAcionamentoBomba2",
                table: "SystemConfigurations",
                newName: "LimitePressaoAlta");

            migrationBuilder.AddColumn<bool>(
                name: "EmergenciaAtiva",
                table: "SystemConfigurations",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<double>(
                name: "LimiteInicioBomba2",
                table: "SystemConfigurations",
                type: "float",
                nullable: false,
                defaultValue: 0.0);

            migrationBuilder.AddColumn<bool>(
                name: "ModoAutomatico",
                table: "SystemConfigurations",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<DateTime>(
                name: "UltimaAtualizacao",
                table: "SystemConfigurations",
                type: "datetime2",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.CreateTable(
                name: "SystemCommands",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Comando = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Valor = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Executado = table.Column<bool>(type: "bit", nullable: false),
                    DataHora = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SystemCommands", x => x.Id);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "SystemCommands");

            migrationBuilder.DropColumn(
                name: "EmergenciaAtiva",
                table: "SystemConfigurations");

            migrationBuilder.DropColumn(
                name: "LimiteInicioBomba2",
                table: "SystemConfigurations");

            migrationBuilder.DropColumn(
                name: "ModoAutomatico",
                table: "SystemConfigurations");

            migrationBuilder.DropColumn(
                name: "UltimaAtualizacao",
                table: "SystemConfigurations");

            migrationBuilder.RenameColumn(
                name: "VariacaoMaximaPermitida",
                table: "SystemConfigurations",
                newName: "LimiteAlertaVacuo");

            migrationBuilder.RenameColumn(
                name: "LimitePressaoAlta",
                table: "SystemConfigurations",
                newName: "LimiteAcionamentoBomba2");
        }
    }
}
