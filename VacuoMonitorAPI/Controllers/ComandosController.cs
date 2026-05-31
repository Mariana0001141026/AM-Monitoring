// Importa recursos para criação de APIs REST (rotas, respostas HTTP, controllers)
using Microsoft.AspNetCore.Mvc;

// Importa funções do Entity Framework para consultas ao banco
using Microsoft.EntityFrameworkCore;

// Importa o contexto do banco de dados (AppDbContext)
using VacuoMonitorAPI.Data;

// Importa os modelos do projeto (SystemCommand)
using VacuoMonitorAPI.Models;

namespace VacuoMonitorAPI.Controllers
{
    // Indica que esta classe é um Controller de API
    [ApiController]

    // Define rota base
    [Route("api/comandos")]

    // Controller responsável por gerenciar os comandos do sistema
    // Os comandos são usados como fila
    public class ComandosController : ControllerBase
    {
        // Variável que guarda a conexão com o banco
        private readonly AppDbContext _context;

        // Construtor do controller
        // Recebe automaticamente o contexto do banco via injeção de dependência
        public ComandosController(AppDbContext context)
        {
            _context = context;
        }

        // CRIAR NOVO COMANDO
     
        [HttpPost]

        public async Task<IActionResult> CriarComando(
            [FromBody] SystemCommand comando)
        {
            // Define data e hora atual do envio
            comando.DataHora = DateTime.Now;

            // Marca inicialmente como não executado
            comando.Executado = false;

            // Adiciona comando ao banco
            _context.SystemCommands.Add(comando);

            // Salva alterações no banco
            await _context.SaveChangesAsync();

            // Retorna o comando criado
            return Ok(comando);
        }

        // BUSCAR COMANDO PENDENTE
        [HttpGet("pendente")]

        public async Task<IActionResult> ObterComandoPendente()
        {
            // Procura comandos não executados
            // Ordena do mais antigo para o mais novo
            // Retorna apenas o primeiro encontrado
            var comando = await _context.SystemCommands

                .Where(c => !c.Executado)

                .OrderBy(c => c.DataHora)

                .FirstOrDefaultAsync();

            // Caso não exista comando pendente
            if (comando == null)

                return Ok(null);

            // Marca como executado
            // Evita execução repetida
            comando.Executado = true;

            // Atualiza banco
            await _context.SaveChangesAsync();

            // Retorna comando encontrado
            return Ok(comando);
        }
        
        // LISTAR COMANDOS
        [HttpGet]

        public async Task<IActionResult> ListarComandos()
        {
            // Busca últimos comandos registrados
            var comandos = await _context.SystemCommands

                // Ordena do mais recente
                .OrderByDescending(c => c.DataHora)

                // Limita para últimos 30 registros
                .Take(30)

                // Converte para lista
                .ToListAsync();

            // Retorna lista
            return Ok(comandos);
        }
    }
}