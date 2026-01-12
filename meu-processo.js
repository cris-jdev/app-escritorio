/**************************************************
 * MEU PROCESSO – ÁREA DO CLIENTE
 * Cristiano Basílio Advocacia
 **************************************************/

// ===============================
// DADOS SIMULADOS (API)
// ===============================
const processo = {
  numero: "0000000-00.0000.0.00.0000",
  tipo: "Ação Trabalhista",
  tribunal: "TRT da 2ª Região",
  vara: "2ª Vara do Trabalho",
  status: "Em andamento",
  faseAtual:
    "O processo encontra-se em fase de análise pelo juiz. No momento, não é necessária nenhuma providência por parte do cliente.",
  timeline: [
    {
      titulo: "Distribuição",
      descricao: "Processo protocolado e registrado no sistema judicial.",
      data: "10/01/2026",
    },
    {
      titulo: "Audiência de Conciliação",
      descricao: "Audiência realizada sem acordo entre as partes.",
      data: "02/02/2026",
    },
    {
      titulo: "Aguardando Sentença",
      descricao: "O juiz analisará as provas e proferirá decisão.",
      data: "Em andamento",
    },
  ],
};

// ===============================
// SEGURANÇA (MVP)
// ===============================
function verificarSessao() {
  const logado = localStorage.getItem("cliente_logado");

  if (!logado) {
    window.location.href = "login.html";
  }
}

// ===============================
// RENDERIZAÇÕES
// ===============================
function renderDadosProcesso() {
  const dados = document.querySelector("section:nth-of-type(2) article");

  dados.innerHTML = `
        <h2>Dados do Processo</h2>
        <p><strong>Número:</strong> ${processo.numero}</p>
        <p><strong>Tipo de Ação:</strong> ${processo.tipo}</p>
        <p><strong>Tribunal:</strong> ${processo.tribunal}</p>
        <p><strong>Vara:</strong> ${processo.vara}</p>
        <p><strong>Status Atual:</strong> ${processo.status}</p>
    `;
}

function renderFaseAtual() {
  const destaque = document.querySelector("section:nth-of-type(3) article");

  destaque.innerHTML = `
        <h2>O que está acontecendo agora?</h2>
        <p>${processo.faseAtual}</p>
    `;
}

function renderTimeline() {
  const lista = document.querySelector("ol");
  lista.innerHTML = "";

  processo.timeline.forEach((evento) => {
    const li = document.createElement("li");

    li.innerHTML = `
            <h3>${evento.titulo}</h3>
            <p>${evento.descricao}</p>
            <span>${evento.data}</span>
        `;

    lista.appendChild(li);
  });
}

// ===============================
// LOGOUT
// ===============================
function sair() {
  localStorage.removeItem("cliente_logado");
  localStorage.removeItem("numero_processo");
  window.location.href = "login.html";
}

// ===============================
// EVENTOS
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  verificarSessao();
  renderDadosProcesso();
  renderFaseAtual();
  renderTimeline();

  const botaoSair = document.querySelector("nav a:last-child");
  if (botaoSair) {
    botaoSair.addEventListener("click", (e) => {
      e.preventDefault();
      sair();
    });
  }
});
