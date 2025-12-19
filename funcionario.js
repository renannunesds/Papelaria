const form = document.getElementById("produto-form");
const lista = document.getElementById("lista-produtos");

const idProduto = document.getElementById("idProduto");
const nome = document.getElementById("nome");
const preco = document.getElementById("preco");
const quantidade = document.getElementById("quantidade");
const funcionario = document.getElementById("funcionario");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const produto = {
    nome: nome.value,
    preco: Number(preco.value),
    quantidade: Number(quantidade.value),
    funcionario: funcionario.value
  };

  if (idProduto.value) {
    await produtosRef.doc(idProduto.value).update(produto);
  } else {
    await produtosRef.add(produto);
  }

  form.reset();
  idProduto.value = "";
});

produtosRef.onSnapshot(snapshot => {
  lista.innerHTML = "";

  snapshot.forEach(doc => {
    const p = doc.data();

    lista.innerHTML += `
      <tr>
        <td>${p.nome}</td>
        <td>R$ ${p.preco}</td>
        <td>${p.quantidade}</td>
        <td>${p.funcionario}</td>
        <td>
          <button class="editar"
            onclick="editarProduto('${doc.id}','${p.nome}','${p.preco}','${p.quantidade}','${p.funcionario}')">
            Editar
          </button>
          <button class="excluir"
            onclick="excluirProduto('${doc.id}')">
            Excluir
          </button>
        </td>
      </tr>
    `;
  });
});

function editarProduto(id, nomeP, precoP, qtdP, funcP) {
  idProduto.value = id;
  nome.value = nomeP;
  preco.value = precoP;
  quantidade.value = qtdP;
  funcionario.value = funcP;
}

async function excluirProduto(id) {
  if (confirm("Deseja excluir este produto?")) {
    await produtosRef.doc(id).delete();
  }
}
