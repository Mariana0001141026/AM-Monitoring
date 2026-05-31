using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using VacuoMonitorAPI.Data;
using VacuoMonitorAPI.Models;

namespace VacuoMonitorAPI.Controllers
{
    // Define que esta classe é um controller da API
    [ApiController]

    // Define a rota base
    [Route("api/configuracoes")]
    public class ConfiguracoesController : ControllerBase
    {
        // Objeto responsável por acessar o banco de dados
        private readonly AppDbContext _context;

        // Construtor que recebe automaticamente a conexão do banco
        public ConfiguracoesController(AppDbContext context)
        {
            _context = context;
        }

        // OBTÉM CONFIGURAÇÕES DO SISTEMA

        // Endpoint:
        // GET /api/configuracoes
        
        // Busca as configurações atuais do sistema.
        // Caso não exista nenhuma configuração cadastrada,
        // cria automaticamente uma configuração padrão.
        
        [HttpGet]
        public async Task<IActionResult> Obter()
        {
            // Busca o primeiro registro da tabela
            // SystemConfigurations
            var config = await _context.SystemConfigurations
                .FirstOrDefaultAsync();

            // Se não existir configuração salva
            if (config == null)
            {
                // Cria configuração padrão
                config = new SystemConfiguration();

                // Adiciona ao banco
                _context.SystemConfigurations.Add(config);

                // Salva alterações
                await _context.SaveChangesAsync();
            }

            // Retorna as configurações atuais
            return Ok(config);
        }

        // ATUALIZA CONFIGURAÇÕES
     
        // Endpoint:
        // PUT /api/configuracoes
        // Recebe novas configurações enviadas pelo dashboard.
        
        [HttpPut]
        public async Task<IActionResult> Atualizar(
            [FromBody] SystemConfiguration configAtualizada)
        {
            // Busca configuração existente
            var config = await _context.SystemConfigurations
                .FirstOrDefaultAsync();

            // Caso ainda não exista configuração
            if (config == null)
            {
                // Cria novo registro
                _context.SystemConfigurations
                    .Add(configAtualizada);
            }
            else
            {
                // Atualiza limite para ativar bomba 2
                config.LimiteInicioBomba2 =
                    configAtualizada.LimiteInicioBomba2;

                // Atualiza limite para encerrar processo
                config.LimiteFinalizacao =
                    configAtualizada.LimiteFinalizacao;

                // Atualiza pressão máxima permitida
                config.LimitePressaoAlta =
                    configAtualizada.LimitePressaoAlta;

                // Atualiza tempo máximo do processo
                config.TempoMaximoProcessoSegundos =
                    configAtualizada
                    .TempoMaximoProcessoSegundos;

                // Atualiza tolerância de variação
                config.VariacaoMaximaPermitida =
                    configAtualizada
                    .VariacaoMaximaPermitida;
            }

            // Salva alterações no banco
            await _context.SaveChangesAsync();

            // Retorna configuração atualizada
            return Ok(configAtualizada);
        }
    }
}