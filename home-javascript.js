/**************************************************
 * HOME – ÁREA DO CLIENTE
 * Cristiano Basílio Advocacia
 **************************************************/

// Simulação de dados vindos do servidor (API)
const dadosProcesso = {
  numero: "0000000-00.0000.0.00.0000",
  tipo: "Ação Trabalhista",
  vara: "2ª Vara do Trabalho",
  status: "Em andamento",
  andamento: [
    {
      titulo: "Distribuição do processo",
      descricao: "Processo protocolado e aguardando análise inicial.",
      data: "10/01/2026",
    },
    {
      titulo: "Designação de audiência",
      descricao: "Audiência marcada para tentativa de conciliação.",
      data: "02/02/2026",
    },
    {
      titulo: "Aguardando decisão",
      descricao: "O juiz analisará as provas apresentadas.",
      data: null,
    },
  ],
  documentos: ["Petição Inicial", "Contestação", "Ata de Audiência"],
  avisos: [
    "Audiência marcada para o dia 15/03/2026. Comparecimento obrigatório.",
    "Documentos adicionais podem ser solicitados. Fique atento às atualizações.",
  ],
};

/**************************************************
 * FUNÇÕES DE RENDERIZAÇÃO
 **************************************************/

function renderResumo() {
  const resumo = document.querySelector("section article");

  resumo.innerHTML = `
        <p><strong>Número do Processo:</strong> ${dadosProcesso.numero}</p>
        <p><strong>Tipo de Ação:</strong> ${dadosProcesso.tipo}</p>
        <p><strong>Vara:</strong> ${dadosProcesso.vara}</p>
        <p><strong>Status Atual:</strong> ${dadosProcesso.status}</p>
    `;
}

function renderAndamento() {
  const lista = document.querySelector("section ul");
  lista.innerHTML = "";

  dadosProcesso.andamento.forEach((item) => {
    const li = document.createElement("li");

    li.innerHTML = `
            <p><strong>${item.titulo}</strong></p>
            <p>${item.descricao}</p>
            <span>${item.data ? item.data : "—"}</span>
        `;

    lista.appendChild(li);
  });
}

function renderDocumentos() {
  const listas = document.querySelectorAll("section ul");
  const listaDocs = listas[1];

  listaDocs.innerHTML = "";

  dadosProcesso.documentos.forEach((doc) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="#">${doc}</a>`;
    listaDocs.appendChild(li);
  });
}

function renderAvisos() {
  const avisosSection = document.querySelectorAll("section")[4];
  avisosSection.innerHTML = "<h2>Avisos Importantes</h2>";

  dadosProcesso.avisos.forEach((texto) => {
    const article = document.createElement("article");
    article.innerHTML = `<p>${texto}</p>`;
    avisosSection.appendChild(article);
  });
}

/**************************************************
 * CONTROLE DE SESSÃO (SIMPLIFICADO)
 **************************************************/

function verificarSessao() {
  const logado = localStorage.getItem("cliente_logado");

  if (!logado) {
    window.location.href = "login.html";
  }
}

function sair() {
  localStorage.removeItem("cliente_logado");
  window.location.href = "login.html";
}

/**************************************************
 * EVENTOS
 **************************************************/

document.addEventListener("DOMContentLoaded", () => {
  verificarSessao();
  renderResumo();
  renderAndamento();
  renderDocumentos();
  renderAvisos();

  const botaoSair = document.querySelector("nav a:last-child");
  if (botaoSair) {
    botaoSair.addEventListener("click", (event) => {
      event.preventDefault();
      sair();
    });
  }
});
