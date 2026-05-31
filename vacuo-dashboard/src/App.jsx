/* IMPORTAÇÕES
   CSS, React, SignalR, API, ícones e gráficos */
import "./App.css";
import { useEffect, useState } from "react";
import * as signalR from "@microsoft/signalr";
import api from "./services/api";
import {
  Home,
  Activity,
  CalendarDays,
  AlertTriangle,
  Settings,
  Wrench,
  HelpCircle,
  FileText,
  LogOut,
  User,
  Play,
  Square,
  Power,
  Bell,
  Users,
  Mail,
  Lock,
  Plus,
  Download,
  Save,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
/* DADOS TEMPORÁRIOS
   Futuramente substituídos pela API*/
const dadosVacuo = [
  { tempo: "00:14:41", vacuo: 100 },
  { tempo: "00:14:42", vacuo: 50 },
  { tempo: "00:14:43", vacuo: 0 },
  { tempo: "00:14:44", vacuo: -50 },
  { tempo: "00:14:45", vacuo: -60 },
];

/* MENU DINÂMICO
   Define menus conforme cargo do usuário
   Operador: acesso limitado
   ADM: acesso total*/
function getMenu(cargo) {
  const operador = [
    ["dashboard", "Dashboard", Home],
    ["monitoramento", "Monitoramento", Activity],
    ["historico", "Histórico", CalendarDays],
    ["alertas", "Alertas", AlertTriangle],
    ["controle", "Controle Processo", Power],
    ["equipamentos", "Equipamentos", Wrench],
    ["problemas", "Problemas", AlertTriangle],
    ["duvidas", "Dúvidas / Suporte", HelpCircle],
    ["perfil", "Perfil", User],
  ];

  const adm = [
    ...operador,
    ["relatorios", "Relatórios", FileText],
    ["configuracoes", "Configurações", Settings],
    ["usuarios", "Usuários", Users],
  ];

  return cargo === "adm" ? adm : operador;
}

/* LOGIN
   Tela inicial do sistema*/
function Login({ onLogin }) {
  const [tipo, setTipo] = useState("operador");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function entrar() {
    onLogin(tipo, email, senha);
  }

  return (
    <div className="loginPage">
      <div className="loginCard">
        <div className="loginBrand">
          <div className="avatar bigAvatar">
            <User size={42} />
          </div>

          <h1>Sistema de Vácuo</h1>
          <p>Monitoramento e controle do processo</p>
        </div>

        <div className="inputGroup">
          <Mail size={18} />
          <input
            placeholder="E-mail ou usuário"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="inputGroup">
          <Lock size={18} />
          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>

        <select
          className="select"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="operador">Operador</option>
          <option value="adm">Administrador</option>
        </select>

        <button className="loginButton" onClick={entrar}>
          ENTRAR
        </button>

        <small className="loginInfo">
        Depois conectar na API com senha criptografada.
        </small>
      </div>
    </div>
  );
}

/* SIDEBAR
   Menu lateral e navegação */
function Sidebar({ page, setPage, menu, cargo, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="userBox">
        <div className="avatar">
          <User size={24} />
        </div>

        <div className="userInfo">
          <strong>
            {cargo === "adm" ? "ADM " : "OPERADOR "}
          </strong>

          <small>
            {cargo === "adm"
              ? "Acesso total"
              : "Acesso operador"}
          </small>
        </div>
      </div>

      <nav>
        {menu.map(([id, nome, Icon]) => (
          <button
            key={id}
            className={`menuItem ${page === id ? "active" : ""}`}
            onClick={() => setPage(id)}
          >
            <Icon size={16} />
            {nome}
          </button>
        ))}
      </nav>

      <button className="sair" onClick={onLogout}>
        <LogOut size={16} />
        Sair
      </button>
    </aside>
  );
}
/* TOPO DAS PÁGINAS*/
function PageTitle({ children, cargo }) {
  return (
    <header className="topbar">
      <h1>{children}</h1>

      <div className="topActions">
        <div className="bell">
          <Bell size={22} />
          <span>12</span>
        </div>

        <strong>{cargo === "adm" ? "Administrador" : "Operador"}</strong>
      </div>
    </header>
  );
}
/* CARD PADRÃO
   Componente reutilizável*/
function Card({ titulo, children }) {
  return (
    <div className="card">
      <h3>{titulo}</h3>
      {children}
    </div>
  );
}

/* GRÁFICO TEMPO REAL
   Exibe leituras do vácuo*/
function ChartPanel({ leituras }) {
  return (
    <div className="panel">
      <h2>VÁCUO (MBER) - TEMPO REAL</h2>

      <ResponsiveContainer width="100%" height={230}>
        <LineChart data={leituras}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="dataHora"
            tickFormatter={(v) =>
              new Date(v).toLocaleTimeString()
            }
          />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="vacuo"
            stroke="#8fbd6f"
            strokeWidth={4}
            dot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ALERTAS RESUMIDOS*/
function AlertsMini() {
  return (
    <div className="panel alertsPanel">
      <h2>ÚLTIMOS ALERTAS</h2>

      <div className="alertLine">
        <b>00:12:35</b>
        <span>Vácuo aumentou</span>
        <strong className="orange">Preventivo</strong>
      </div>

      <div className="alertLine">
        <b>00:12:35</b>
        <span>Bomba com vazamento</span>
        <strong className="red">Reativo</strong>
      </div>

      <div className="alertLine">
        <b>00:12:35</b>
        <span>Bomba 1 ligada</span>
        <strong className="greenText">Informativo</strong>
      </div>

      <button className="primaryButton">VER TODOS</button>
    </div>
  );
}

/* DASHBOARD PRINCIPAL
   Resumo geral do sistema*/
function Dashboard({
  cargo,
  leituraAtual,
  leituras,
  alertasApi
}) {
  return (
    <>
      <PageTitle cargo={cargo}>DASHBOARD</PageTitle>

      <section className="cardsGrid">
        <Card titulo="VÁCUO ATUAL">
          <p className="big red">
            {leituraAtual
              ? `${leituraAtual.vacuo} mber`
              : "-- mber"}
          </p>

          <p>
            <b>Tendência:</b> <span className="greenText">Estável</span>
          </p>
        </Card>

        <Card titulo="BOMBA 1">

          <p className={
            leituraAtual?.bomba1Ligada
              ? "status green"
              : "status redStatus"
          }>

            <span></span>

            {
              leituraAtual?.bomba1Ligada
                ? "Ligada"
                : "Desligada"
            }

          </p>

          <small>

            {
              leituraAtual?.bomba1Ligada
                ? "Operando"
                : "Parada"
            }

          </small>

        </Card>

        <Card titulo="BOMBA 2">

          <p className={
            leituraAtual?.bomba2Ligada
              ? "status green"
              : "status redStatus"
          }>

            <span></span>

            {
              leituraAtual?.bomba2Ligada
                ? "Ligada"
                : "Desligada"
            }

          </p>

          <small>

            {
              leituraAtual?.bomba2Ligada
                ? "Operando"
                : "Aguardando"
            }

          </small>

        </Card>

        <Card titulo="EMERGÊNCIA">

          <p className={
            leituraAtual?.emergencia
              ? "status redStatus"
              : "status green"
          }>

            <span></span>

            {
              leituraAtual?.emergencia
                ? "ATIVA"
                : "NORMAL"
            }

          </p>

          <small>

            {
              leituraAtual?.emergencia
                ? "Parada emergencial"
                : "Sistema seguro"
            }

          </small>

        </Card>

        <Card titulo="ETAPAS DO PROCESSO">

          <p className="big red">

            {
              leituraAtual?.etapaProcesso
              ?? "--"
            }

          </p>

          <small>

            Processo atual

          </small>

        </Card>

        <Card titulo="MODO DE OPERAÇÃO">

          <p className="big red">

            {
              leituraAtual?.modo
              ?? "--"
            }

          </p>

          <small>

            Operação atual

          </small>

        </Card>

        <Card titulo="TEMPO PROCESSO">
          <p className="big red">00:14:45</p>
          <small>Em andamento</small>
        </Card>

        <Card titulo="STATUS GERAL">
          <p className="status green">
            <span></span> NORMAL
          </p>
          <small>Tudo funcionando</small>
        </Card>
      </section>

      <section className="bottomGrid">
        <ChartPanel
          leituras={leituras}
        />
        <AlertsMini />
      </section>
    </>
  );
}

/* MONITORAMENTO
   Acompanhamento em tempo real*/
function Monitoramento({ cargo, leituraAtual, leituras }) {
  return (
    <>
      <PageTitle cargo={cargo}>MONITORAMENTO EM TEMPO REAL</PageTitle>

      <section className="twoGrid">
        <Card titulo="VÁCUO ATUAL">
          <p className="gauge">
            {leituraAtual ? leituraAtual.vacuo : "--"}
          </p>

          <p className="greenText center">
            mber - {leituraAtual ? "Atualizado" : "Aguardando dados"}
          </p>
        </Card>

        <Card titulo="ETAPAS DO PROCESSO">
          <div className="steps">
            <span>1</span>
            <span>2</span>
            <span>3</span>
          </div>

          <p>Descarregando Bomba 1 → Atingir 10 mber → Finalizar</p>
        </Card>
      </section>

      <section className="cardsGrid">
        <Card titulo="Bomba 1">
          <span className={leituraAtual?.bomba1Ligada ? "greenText" : "red"}>
            {leituraAtual?.bomba1Ligada ? "Ligada" : "Desligada"}
          </span>
        </Card>

        <Card titulo="Bomba 2">
          <span className={leituraAtual?.bomba2Ligada ? "greenText" : "red"}>
            {leituraAtual?.bomba2Ligada ? "Ligada" : "Desligada"}
          </span>
        </Card>

        <Card titulo="Sensor de Vácuo">
          <span className="greenText">Online</span>
        </Card>

        <Card titulo="Emergência">
          <span className={leituraAtual?.emergencia ? "red" : "greenText"}>
            {leituraAtual?.emergencia ? "Emergência ativa" : "Normal"}
          </span>
        </Card>
      </section>

      <section className="bottomGrid">
        <ChartPanel leituras={leituras} />

        <div className="panel">
          <h2>INFORMAÇÕES DO PROCESSO</h2>
          <p>
            <b>Modo:</b> AUTO
          </p>
          <p>
            <b>Tempo:</b> 00:14:45
          </p>
          <p>
            <b>Início:</b> 24/05/2025 00:00:30
          </p>
          <p>
            <b>Previsão:</b> 00:18:30
          </p>

          <button className="primaryButton static">VER DETALHES</button>
        </div>
      </section>
    </>
  );
}

/* HISTÓRICO E GRÁFICOS*/
function Historico({cargo, leituras}) {
  return (
    <>
      <PageTitle cargo={cargo}>HISTÓRICO / GRÁFICOS</PageTitle>

      <div className="filters">
        <input type="date" />
        <input type="date" />
        <select>
          <option>Todos</option>
        </select>
        <select>
          <option>Operador</option>
        </select>
        <button>FILTRAR</button>
        <button className="greenButton">
          <Download size={16} /> EXPORTAR
        </button>
      </div>

      <section className="bottomGrid">
        <ChartPanel leituras={leituras}/>

        <div className="panel">
          <h2>RESUMO DO PERÍODO</h2>
          <p>
            <b>Total de Ciclos:</b> 12
          </p>
          <p>
            <b>Tempo Médio:</b> 00:18:32
          </p>
          <p>
            <b>Vácuo Médio:</b> 6.3 mber
          </p>
          <p>
            <b>Total de Alertas:</b> 7
          </p>
        </div>
      </section>

      <Tabela
        colunas={[
          "Data",
          "Vácuo Final",
          "Bomba 1",
          "Bomba 2",
          "Modo",
          "Emergência",
          "Duração",
        ]}
      />
    </>
  );
}

/* ALERTAS E ALARMES */
function Alertas({cargo, alertasApi}) {
  return (
    <>
      <PageTitle cargo={cargo}>ALERTAS E ALARMES</PageTitle>

      <div className="filters">
        <select>
          <option>Tipo</option>
        </select>
        <select>
          <option>Status</option>
        </select>
        <button>FILTRAR</button>
      </div>

      <section className="threeGrid">
        <Card titulo="CRÍTICO">
          <p className="red">Requer ação imediata</p>
        </Card>

        <Card titulo="PREVENTIVO">
          <p className="orange">Atenção necessária</p>
        </Card>

        <Card titulo="INFORMATIVO">
          <p className="greenText">Informação geral</p>
        </Card>
      </section>

      <div className="panel tablePanel">

          <table>

            <thead>

              <tr>

                <th>Data</th>

                <th>Tipo</th>

                <th>Mensagem</th>

                <th>Nível</th>

              </tr>

            </thead>

            <tbody>

              {
                alertasApi.map(alerta => (

                  <tr key={alerta.id}>

                    <td>

                      {
                        new Date(
                          alerta.dataHora
                        ).toLocaleString()
                      }

                    </td>

                    <td>

                      {alerta.tipo}

                    </td>

                    <td>

                      {alerta.mensagem}

                    </td>

                    <td>

                      {alerta.nivel}

                    </td>

                  </tr>

                ))
              }

            </tbody>

          </table>

        </div>
    </>
  );
}

/* CONTROLE DO PROCESSO
   Acionamento bombas e processo*/
function Controle({ cargo }) {
  const [processoLigado, setProcessoLigado] = useState(false);
  const [bomba1, setBomba1] = useState(true);
  const [bomba2, setBomba2] = useState(false);

  return (
    <>
      <PageTitle cargo={cargo}>CONTROLE DO PROCESSO</PageTitle>

      <section className="threeGrid">
        <Card titulo="MODO DE OPERAÇÃO">
          <button className="dangerButton">AUTO</button>
          <button className="outlineButton">MANUAL</button>
        </Card>

        <Card titulo="ETAPA ATUAL">
          <p className="big red">1 / 3</p>
          <small>Descarregando Bomba 1</small>
        </Card>

        <Card titulo="STATUS DO PROCESSO">
          <p className={processoLigado ? "greenText" : "red"}>
            ● {processoLigado ? "Em andamento" : "Parado"}
          </p>
          <small>Tempo decorrido: 00:14:45</small>
        </Card>
      </section>

      <div className="panel">
        <h2>CONTROLES</h2>

        <div className="buttons">
          <button
            className="greenButton"
            onClick={() => setProcessoLigado(true)}
          >
            <Play size={18} /> Iniciar Processo
          </button>

          <button
            className="dangerButton"
            onClick={() => setProcessoLigado(false)}
          >
            <Square size={18} /> Parar Processo
          </button>

          <button className="outlineButton" onClick={() => setBomba1(!bomba1)}>
            <Power size={18} /> {bomba1 ? "Desligar" : "Ligar"} Bomba 1
          </button>

          <button className="outlineButton" onClick={() => setBomba2(!bomba2)}>
            <Power size={18} /> {bomba2 ? "Desligar" : "Ligar"} Bomba 2
          </button>

          <button
            className="outlineButton"
            onClick={() => alert("Emergência resetada!")}
          >
            <AlertTriangle size={18} /> Reset Emergência
          </button>
        </div>
      </div>

      <section className="twoGrid">
        <Card titulo="Bomba 1">
          <p className={bomba1 ? "greenText" : "red"}>
            {bomba1 ? "Ligada" : "Desligada"}
          </p>
        </Card>

        <Card titulo="Bomba 2">
          <p className={bomba2 ? "greenText" : "red"}>
            {bomba2 ? "Ligada" : "Desligada"}
          </p>
        </Card>
      </section>
    </>
  );
}

/* EQUIPAMENTOS
   Estado dos dispositivos*/
function Equipamentos({ cargo }) {
  const equipamentos = [
    "Sensor de Vácuo",
    "ESP32",
    "Bomba 1",
    "Bomba 2",
    "Relé 1",
    "Relé 2",
    "Wi-Fi",
    "Fonte de Alimentação",
    "Painel de Controle",
  ];

  return (
    <>
      <PageTitle cargo={cargo}>EQUIPAMENTOS</PageTitle>

      <section className="equipGridFull">
        {equipamentos.map((item, i) => (
          <Card key={item} titulo={item}>
            <p className={i === 5 ? "muted" : "greenText"}>
              {i === 5 ? "Inativo" : "Online / Operante"}
            </p>
            <small>Funcionando normalmente</small>
          </Card>
        ))}
      </section>
    </>
  );
}

/* PROBLEMAS / CHAMADOS*/
function Problemas({ cargo }) {
  return (
    <>
      <PageTitle cargo={cargo}>PROBLEMAS / CHAMADOS</PageTitle>

      <button
        className="addButton"
        onClick={() => alert("Aqui futuramente abrirá o cadastro de chamado.")}
      >
        <Plus size={16} /> NOVO CHAMADO
      </button>

      <Tabela
        colunas={[
          "ID",
          "Título",
          "Descrição",
          "Data",
          "Prioridade",
          "Status",
          "Responsável",
        ]}
      />
    </>
  );
}

/* SUPORTE*/
function Duvidas({ cargo }) {
  return (
    <>
      <PageTitle cargo={cargo}>DÚVIDAS / SUPORTE</PageTitle>

      <button
        className="addButton"
        onClick={() => alert("Aqui futuramente abrirá o cadastro de dúvida.")}
      >
        <Plus size={16} /> NOVA DÚVIDA
      </button>

      <Tabela colunas={["Pergunta", "Resposta", "Data", "Status"]} />
    </>
  );
}

/* RELATÓRIOS*/
function Relatorios({ cargo }) {
  return (
    <>
      <PageTitle cargo={cargo}>RELATÓRIOS</PageTitle>

      <div className="filters">
        <select>
          <option>Diário</option>
          <option>Semanal</option>
          <option>Mensal</option>
        </select>

        <input type="date" />

        <button onClick={() => alert("Relatório gerado visualmente!")}>
          GERAR RELATÓRIO
        </button>

        <button className="greenButton">
          <Download size={16} /> BAIXAR PDF
        </button>
      </div>

      <Tabela colunas={["Data", "Tipo", "Período", "Gerado por", "Ações"]} />
    </>
  );
}

/* CONFIGURAÇÕES ADM */
function Configuracoes({ cargo }) {
  return (
    <>
      <PageTitle cargo={cargo}>CONFIGURAÇÕES (ADM)</PageTitle>

      <section className="twoGrid">
        <div className="panel">
          <h2>CONFIGURAÇÕES DO PROCESSO</h2>

          <input placeholder="Vácuo para ligar Bomba 2: 10" />
          <input placeholder="Vácuo final: -2" />
          <input placeholder="Tempo máximo: 30 min" />
          <input placeholder="Limite alerta baixo: 5" />

          <button
            className="primaryButton static"
            onClick={() => alert("Configurações salvas visualmente!")}
          >
            <Save size={16} /> SALVAR CONFIGURAÇÕES
          </button>
        </div>

        <div className="panel">
          <h2>NOTIFICAÇÕES</h2>

          <input placeholder="alerta@exemplo.com" />
          <p>Alertas Críticos: ✅</p>
          <p>Alertas Preventivos: ✅</p>
          <p>Alertas Informativos: ⛔</p>
        </div>
      </section>
    </>
  );
}

/* GERENCIAMENTO USUÁRIOS */
function Usuarios({ cargo }) {
  return (
    <>
      <PageTitle cargo={cargo}>USUÁRIOS (ADM)</PageTitle>

      <button
        className="addButton"
        onClick={() => alert("Aqui futuramente abrirá o cadastro de usuário.")}
      >
        <Plus size={16} /> NOVO USUÁRIO
      </button>

      <Tabela
        colunas={["Nome", "Login", "Cargo", "Último Acesso", "Status", "Ações"]}
      />
    </>
  );
}

/* PERFIL USUÁRIO */
function Perfil({ cargo }) {
  return (
    <>
      <PageTitle cargo={cargo}>PERFIL</PageTitle>

      <section className="threeGrid">
        <Card titulo="DADOS DO USUÁRIO">
          <p>Nome: Mariana Borges</p>
          <p>Login: Mariana</p>
          <p>Cargo: {cargo === "adm" ? "Administrador" : "Operador"}</p>
          <p>Email: bogesmariana091@gmail.com</p>
        </Card>

        <Card titulo="ALTERAR SENHA">
          <input placeholder="Senha atual" />
          <input placeholder="Nova senha" />
          <input placeholder="Confirmar senha" />

          <button
            className="primaryButton static"
            onClick={() => alert("Senha alterada visualmente!")}
          >
            ALTERAR SENHA
          </button>
        </Card>

        <Card titulo="FOTO">
          <div className="profilePic">
            <User size={80} />
          </div>

          <button className="primaryButton static">ALTERAR FOTO</button>
        </Card>
      </section>
    </>
  );
}

/* TABELA */
function Tabela({ colunas }) {
  const linhas = Array.from({ length: 5 });

  return (
    <div className="panel tablePanel">
      <table>
        <thead>
          <tr>
            {colunas.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {linhas.map((_, i) => (
            <tr key={i}>
              {colunas.map((c, j) => (
                <td key={c}>
                  {j === 0
                    ? c.includes("Data")
                      ? "24/05/2025 00:12:30"
                      : `#${i + 1}`
                    : c.includes("Status")
                    ? "Ativo"
                    : c.includes("Prioridade")
                    ? "Média"
                    : c.includes("Bomba")
                    ? "Ligada"
                    : c.includes("Ações")
                    ? "Editar / Excluir"
                    : "Dados do sistema"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* APP PRINCIPAL
   Controle geral do sistema */
function App() {
  // Controle login
const [logado,setLogado]=useState(false);

// Cargo usuário
const [cargo,setCargo]=useState("operador");

// Página atual
const [page,setPage]=useState("dashboard");

// Leitura atual
const [leituraAtual,setLeituraAtual]=useState(null);

// Histórico leituras
const [leituras,setLeituras]=useState([]);

// Alertas
const [alertasApi,setAlertasApi]=useState([]);

  useEffect(() => {
  carregarDados();
  conectarSignalR();
}, []);

// Carrega dados iniciais da API
async function carregarDados() {
  try {
    const atual = await api.get("/vacuo/atual");
    setLeituraAtual(atual.data);

    const ultimas = await api.get("/vacuo/ultimas");
    setLeituras(ultimas.data);

    const alertas = await api.get("/vacuo/alertas");
    setAlertasApi(alertas.data);
  } catch (erro) {
    console.error("Erro ao carregar dados:", erro);
  }
}

// Atualização em tempo real via SignalR
function conectarSignalR() {
  const connection = new signalR.HubConnectionBuilder()
    .withUrl("http://localhost:5120/vacuoHub")
    .withAutomaticReconnect()
    .build();

  connection.start();

  connection.on("NovaLeitura", (novaLeitura) => {
    setLeituraAtual(novaLeitura);

    setLeituras((anteriores) => {
      const novos = [...anteriores, novaLeitura];
      return novos.slice(-50);
    });
  });

  connection.on("NovoAlerta", (novoAlerta) => {
    setAlertasApi((anteriores) => [novoAlerta, ...anteriores]);
  });
}
  // Login usuário
  function fazerLogin(tipo) {
    setCargo(tipo);
    setPage("dashboard");
    setLogado(true);
  }

  // Logout usuário
  function sair() {
    setLogado(false);
    setCargo("operador");
    setPage("dashboard");
  }

  if (!logado) {
    return <Login onLogin={fazerLogin} />;
  }

  const pages = {
  dashboard: (
    <Dashboard
      cargo={cargo}
      leituraAtual={leituraAtual}
      leituras={leituras}
      alertasApi={alertasApi}
    />
  ),

  monitoramento: (
  <Monitoramento
    cargo={cargo}
    leituraAtual={leituraAtual}
    leituras={leituras}
  />
),

  historico: (
    <Historico
      cargo={cargo}
      leituras={leituras}
    />
  ),

  alertas: (
    <Alertas
      cargo={cargo}
      alertasApi={alertasApi}
    />
  ),

  controle: <Controle cargo={cargo} />,
  equipamentos: <Equipamentos cargo={cargo} />,
  problemas: <Problemas cargo={cargo} />,
  duvidas: <Duvidas cargo={cargo} />,
  relatorios: <Relatorios cargo={cargo} />,
  configuracoes: <Configuracoes cargo={cargo} />,
  usuarios: <Usuarios cargo={cargo} />,
  perfil: <Perfil cargo={cargo} />,
};

  return (
    <div className="app">
      <Sidebar
        page={page}
        setPage={setPage}
        menu={getMenu(cargo)}
        cargo={cargo}
        onLogout={sair}
      />

      <main className="content">{pages[page]}</main>
    </div>
  );
}

export default App;