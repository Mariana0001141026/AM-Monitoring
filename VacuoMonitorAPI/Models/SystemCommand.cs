namespace VacuoMonitorAPI.Models
{
    // Modelo da tabela de comandos do sistema
    public class SystemCommand
    {
        // ID único do comando
        public int Id { get; set; }

        // Nome do comando
        // Ex: LigarBomba1, Emergencia
        public string Comando { get; set; } = string.Empty;

        // Valor enviado ao comando
        // Ex: true, false, Automatico
        public string Valor { get; set; } = string.Empty;

        // Indica se o comando já foi executado
        public bool Executado { get; set; } = false;

        // Data e hora do envio
        public DateTime DataHora { get; set; } = DateTime.Now;
    }
}