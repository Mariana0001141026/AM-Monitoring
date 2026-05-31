namespace VacuoMonitorAPI.Models
{
    // Modelo das configurações do sistema
    public class SystemConfiguration
    {
        // ID único da configuração
        public int Id { get; set; }

        // Valor para iniciar a bomba 2
        public double LimiteInicioBomba2 { get; set; } = 5;

        // Limite máximo de pressão/vácuo
        public double LimitePressaoAlta { get; set; } = 10;

        // Variação máxima permitida do sensor
        public double VariacaoMaximaPermitida { get; set; } = 15;

        // Valor para finalizar processo
        public double LimiteFinalizacao { get; set; } = 2;

        // Tempo máximo do processo (segundos)
        public int TempoMaximoProcessoSegundos { get; set; } = 300;

        // Define modo automático
        public bool ModoAutomatico { get; set; } = true;

        // Estado da emergência
        public bool EmergenciaAtiva { get; set; } = false;

        // Data da última alteração
        public DateTime UltimaAtualizacao { get; set; } = DateTime.Now;
    }
}