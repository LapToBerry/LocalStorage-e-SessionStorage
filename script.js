function setTema(tema) {
  localStorage.setItem("tema", tema);
  localStorage.setItem("tema_update", String(Date.now()));
  aplicarTema();
}
function aplicarTema() {
  const tema = localStorage.getItem("tema") || "claro";
  document.body.className = tema;
}
aplicarTema();