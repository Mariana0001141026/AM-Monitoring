// Importa recursos para criação de APIs REST
using Microsoft.AspNetCore.Mvc;

// Importa SignalR para comunicação em tempo real
using Microsoft.AspNetCore.SignalR;

// Importa funções do Entity Framework
using Microsoft.EntityFrameworkCore;

// Importa contexto do banco
using VacuoMonitorAPI.Data;

// Importa Hub do SignalR
using VacuoMonitorAPI.Hubs;

// Importa modelos do projeto
using VacuoMonitorAPI.Models;

namespace VacuoMonitorAPI.Controllers
{
    // Define esta classe como Controller da API
    [ApiController]

    // Define rota base
    [Route("api/vacuo")]

    // Controller responsável por:
    // Receber leituras do sistema físico
    // Salvar no banco
    // Gerar alertas
    // Atualizar dashboard em tempo real
    public class VacuoController : ControllerBase
    {
        // Conexão com banco de dados
        private readonly AppDbContext _context;

        // Conexão SignalR
        private readonly IHubContext<VacuoHub> _hub;

        // Construtor do controller
        // Recebe banco e SignalR automaticamente
        public VacuoController(
            AppDbContext context,
            IHubContext<VacuoHub> hub)
        {
            _context = context;

            _hub = hub;
        }


        // RECEBER LEITURA
        [HttpPost]

        public async Task<IActionResult> ReceberLeitura(
            [FromBody] VacuumReading leitura)
        {
            // Define data e hora da leitura
            leitura.DataHora = DateTime.Now;

            // Salva leitura no banco
            _context.VacuumReadings.Add(leitura);

            // Verifica se existe alerta
            var alerta = await VerificarAlertas(leitura);

            // Atualiza banco
            await _context.SaveChangesAsync();


            // Envia leitura em tempo real para todos clientes
            // Dashboard recebe instantaneamente
            await _hub.Clients.All
                .SendAsync(
                    "NovaLeitura",
                    leitura
                );


            // Se existir alerta envia também
            if (alerta != null)
            {
                await _hub.Clients.All
                    .SendAsync(
                        "NovoAlerta",
                        alerta
                    );
            }

            // Retorna resultado
            return Ok(
                new
                {
                    mensagem =
                        "Leitura recebida com sucesso",

                    leitura,

                    alerta
                }
            );
        }


        // LISTAR ÚLTIMAS LEITURAS
        [HttpGet("ultimas")]

        public async Task<IActionResult>
            ObterUltimasLeituras()
        {
            // Busca últimas 50 leituras

            var leituras =
                await _context.VacuumReadings

                // Ordena do mais novo
                .OrderByDescending(
                    x => x.Id)

                .Take(50)

                .OrderBy(
                    x => x.Id)

                .ToListAsync();

            return Ok(leituras);
        }

        // BUSCAR LEITURA MAIS RECENTE
        [HttpGet("atual")]

        public async Task<IActionResult>
            ObterLeituraAtual()
        {
            // Busca última leitura registrada

            var leitura = 
                await _context.VacuumReadings

                .OrderByDescending
                    (x => x.Id)

                .FirstOrDefaultAsync();

            // Se não existir leitura

            if (leitura == null)

                return NotFound(
                    new
                    {
                        mensagem =
                        "Nenhuma leitura encontrada."
                    });

            return Ok(leitura);
        }

        // LISTAR ALERTAS
        [HttpGet("alertas")]

        public async Task<IActionResult>
            ObterAlertas()
        {
            // Busca últimos 30 alertas

            var alertas =
                await _context.Alerts

                .OrderByDescending(
                    x => x.DataHora)

                .Take(30)

                .ToListAsync();

            return Ok(alertas);
        }

        // VERIFICAR ALERTAS

        private async Task<Alert?>
            VerificarAlertas(
                VacuumReading leitura)
        {
            Alert? alerta = null;



            // ALERTA DE EMERGÊNCIA

            if (leitura.Emergencia)
            {
                alerta =
                    new Alert
                    {
                        Tipo = "Emergência",

                        Nivel = "Crítico",

                        Mensagem =
                        "Botão de emergência acionado. Processo interrompido.",

                        DataHora =
                        DateTime.Now
                    };
            }


            // ALERTA LIMITE VÁCUO

            else if (leitura.Vacuo > 10)
            {
                alerta =
                    new Alert
                    {
                        Tipo =
                        "Pressão acima do esperado",

                        Nivel =
                        "Atenção",

                        Mensagem =
                        "O valor do vácuo está acima do limite esperado.",

                        DataHora =
                        DateTime.Now
                    };
            }



            // BUSCA LEITURA ANTERIOR

        var ultimaLeitura =
            await _context.VacuumReadings

            .OrderByDescending(
                x => x.Id)

            .FirstOrDefaultAsync();


        // VERIFICA OSCILAÇÃO

        if (ultimaLeitura != null)
        {
            var variacao =
                Math.Abs(
                    leitura.Vacuo -
                    ultimaLeitura.Vacuo
                );

            if (variacao > 15)
            {
                alerta =
                    new Alert
                    {
                        Tipo =
                        "Oscilação anormal",

                        Nivel =
                        "Crítico",

                        Mensagem =
                        $"Variação brusca detectada no sensor: {variacao:F2}.",

                        DataHora =
                        DateTime.Now
                    };
            }
        }


            // Salva alerta

            if (alerta != null)

                _context.Alerts.Add(alerta);


            return alerta;
        }
    }
}