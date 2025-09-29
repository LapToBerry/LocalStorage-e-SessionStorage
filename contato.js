const nome = document.getElementById("nome");
const email = document.getElementById("email");
const mensagem = document.getElementById("mensagem");

[nome, email, mensagem].forEach(campo => {
  campo.addEventListener("input", () => {
    localStorage.setItem("formNome", nome.value);
    localStorage.setItem("formEmail", email.value);
    localStorage.setItem("formMensagem", mensagem.value);
  });
});

nome.value = localStorage.getItem("formNome") || "";
email.value = localStorage.getItem("formEmail") || "";
mensagem.value = localStorage.getItem("formMensagem") || "";

function enviarFormulario() {
  const dados = {
    nome: nome.value,
    email: email.value,
    mensagem: mensagem.value
  };
  sessionStorage.setItem("dadosContato", JSON.stringify(dados));
  mostrarDadosEnviados();
  alert("Dados enviados!");
}

function mostrarDadosEnviados() {
  const dados = sessionStorage.getItem("dadosContato");
  if (dados) {
    document.getElementById("dadosEnviados").textContent = JSON.stringify(JSON.parse(dados), null, 2);
  }
}
mostrarDadosEnviados();