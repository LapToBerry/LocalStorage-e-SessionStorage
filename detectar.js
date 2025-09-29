const output = document.getElementById("eventoStorage");
const temaAt = document.getElementById("temaAtual");

function atualizarUI(mensagem) {
  output.textContent = mensagem;
  temaAt.textContent = localStorage.getItem("tema") || "claro";
}

window.addEventListener("storage", (e) => {
  atualizarUI(`storage event → chave: ${e.key}, novo valor: ${e.newValue}`);
  aplicarTema();
});

let ultimoTema = localStorage.getItem("tema") || "";
atualizarUI("inicializado");

setInterval(() => {
  const tema = localStorage.getItem("tema") || "claro";
  if (tema !== ultimoTema) {
    ultimoTema = tema;
    atualizarUI(`polling detectou mudança → tema: ${tema}`);
    aplicarTema();
  }
}, 300);