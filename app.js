/**************************************************
 * LOGIN – ÁREA DO CLIENTE
 * Cristiano Basílio Advocacia
 **************************************************/

// Aguarda o carregamento da página
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const numeroProcesso = document
      .getElementById("numero_processo")
      .value.trim();
    const cpf = document.getElementById("cpf").value.trim();

    // Validação básica
    if (!numeroProcesso || !cpf) {
      alert("Por favor, preencha o número do processo e o CPF.");
      return;
    }
    // ===============================
    // SIMULAÇÃO DE LOGIN (MVP)
    // ===============================
    // Em um sistema real:
    // - Isso iria para o back-end
    // - O servidor validaria os dados
    // - Retornaria um token (JWT)

    localStorage.setItem("cliente_logado", "true");
    localStorage.setItem("numero_processo", numeroProcesso);

    // Redirecionamento
    window.location.href = "home.html";
  });
});
