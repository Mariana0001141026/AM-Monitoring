namespace VacuoMonitorAPI.Models
{
    // Modelo das leituras do sistema de vácuo
    public class VacuumReading
    {
        // ID único da leitura
        public int Id { get; set; }

        // Valor do vácuo lido pelo sensor
        public double Vacuo { get; set; }

        // Estado da bomba 1
        public bool Bomba1Ligada { get; set; }

        // Estado da bomba 2
        public bool Bomba2Ligada { get; set; }

        // Estado da emergência
        public bool Emergencia { get; set; }

        // Modo de operação
        // Ex: Automatico ou Manual
        public string Modo { get; set; } = "Automatico";

        // Etapa atual do processo
        // Ex: Standby, Bomba1 ativa
        public string EtapaProcesso { get; set; } = "Standby";

        // Data e hora da leitura
        public DateTime DataHora { get; set; } = DateTime.Now;
    }
}