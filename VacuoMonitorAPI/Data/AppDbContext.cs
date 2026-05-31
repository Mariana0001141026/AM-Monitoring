// Importa Entity Framework
// Responsável pelo acesso ao banco de dados
using Microsoft.EntityFrameworkCore;

// Importa os modelos do projeto
// Cada modelo vira uma tabela
using VacuoMonitorAPI.Models;

namespace VacuoMonitorAPI.Data
{
    // Classe principal de conexão com banco
    // Herda DbContext do Entity Framework
    public class AppDbContext : DbContext
    {

        // Construtor
        // Recebe configurações de conexão do banco
        
        public AppDbContext(
            DbContextOptions<AppDbContext> options)

            : base(options)
        {
        }

        // TABELA DE LEITURAS

        // valor do vácuo
        // bombas
        // emergência
        // modo
        // etapa
        // data

        public DbSet<VacuumReading>
            VacuumReadings { get; set; }

        // TABELA ALERTAS

        // tipo alerta
        // nível
        // mensagem
        // data

        public DbSet<Alert>
            Alerts { get; set; }

        // CONFIGURAÇÕES DO SISTEMA

        // Guarda configurações gerais do sistema de monitoramento

        public DbSet<SystemConfiguration>
            SystemConfigurations
            { get; set; }

        // COMANDOS

        // Funciona como fila:
        // criado
        // pendente
        // executado

        public DbSet<SystemCommand>
            SystemCommands
            { get; set; }

    }
}