namespace VacuoMonitorAPI.Models
{
    // Modelo da tabela de alertas do sistema
    public class Alert
    {
        // ID único do alerta
        public int Id { get; set; }

        // Tipo do alerta
        // Ex: Emergência, Oscilação, Pressão
        public string Tipo { get; set; } = string.Empty;

        // Mensagem exibida ao usuário
        public string Mensagem { get; set; } = string.Empty;

        // Nível do alerta
        // Ex: Informativo, Atenção, Crítico
        public string Nivel { get; set; } = "Informativo";

        // Indica se o alerta foi resolvido
        public bool Resolvido { get; set; } = false;

        // Data e hora de criação
        public DateTime DataHora { get; set; } = DateTime.Now;
    }
}