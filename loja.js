const produtoSelect = document.getElementById("produtoSelect");
const qtdInput = document.getElementById("quantidade");
const carrinhoUl = document.getElementById("carrinho");

let carrinho = [];

produtosRef.onSnapshot(snapshot => {
  produtoSelect.innerHTML = "";

  snapshot.forEach(doc => {
    const p = doc.data();
    produtoSelect.innerHTML += `
      <option value="${doc.id}">
        ${p.nome} - R$ ${p.preco} (Estoque: ${p.quantidade})
      </option>
    `;
  });
});

function adicionarCarrinho() {
  const idProduto = produtoSelect.value;
  const nome = produtoSelect.options[produtoSelect.selectedIndex].text;
  const quantidade = Number(qtdInput.value);

  if (!quantidade || quantidade <= 0) {
    alert("Quantidade inválida");
    return;
  }

  carrinho.push({ idProduto, nome, quantidade });
  renderCarrinho();
  qtdInput.value = "";
}

function renderCarrinho() {
  carrinhoUl.innerHTML = "";
  carrinho.forEach(item => {
    carrinhoUl.innerHTML += `
      <li>${item.nome} - ${item.quantidade} un.</li>
    `;
  });
}

async function finalizarCompra() {
  const clienteNome = document.getElementById("clienteNome").value;
  const clienteCpf = document.getElementById("clienteCpf").value;

  if (!clienteNome || !clienteCpf) {
    alert("Informe nome e CPF");
    return;
  }

  if (carrinho.length === 0) {
    alert("Carrinho vazio");
    return;
  }

  let total = 0;

  for (const item of carrinho) {
    const produtoDoc = await produtosRef.doc(item.idProduto).get();
    const produto = produtoDoc.data();

    if (produto.quantidade < item.quantidade) {
      alert(`Estoque insuficiente para ${produto.nome}`);
      return;
    }

    total += produto.preco * item.quantidade;

    await produtosRef.doc(item.idProduto).update({
      quantidade: produto.quantidade - item.quantidade
    });
  }

  await vendasRef.add({
    clienteNome,
    clienteCpf,
    itens: carrinho,
    total,
    data: new Date()
  });

  carrinho = [];
  renderCarrinho();

  alert("✅ Compra realizada com sucesso!");
}
