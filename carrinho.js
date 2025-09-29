function getCarrinho() {
  return JSON.parse(sessionStorage.getItem("carrinho")) || [];
}

function salvarCarrinho(carrinho) {
  sessionStorage.setItem("carrinho", JSON.stringify(carrinho));
  mostrarCarrinho();
}

function adicionarProduto(produto) {
  const carrinho = getCarrinho();
  carrinho.push(produto);
  salvarCarrinho(carrinho);
}

function removerProduto(produto) {
  let carrinho = getCarrinho();
  carrinho = carrinho.filter(item => item !== produto);
  salvarCarrinho(carrinho);
}

function mostrarCarrinho() {
  const lista = document.getElementById("listaCarrinho");
  lista.innerHTML = "";
  const carrinho = getCarrinho();
  carrinho.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    lista.appendChild(li);
  });
}
mostrarCarrinho();