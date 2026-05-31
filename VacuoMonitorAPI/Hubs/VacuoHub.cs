// Importa SignalR para comunicação em tempo real
using Microsoft.AspNetCore.SignalR;

namespace VacuoMonitorAPI.Hubs
{
    // Hub responsável por enviar atualizações
    // Do sistema para o dashboard em tempo real (leituras e alertas)
    public class VacuoHub : Hub
    {
    }
}