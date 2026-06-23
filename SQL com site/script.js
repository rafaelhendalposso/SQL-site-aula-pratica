async function cadastrarPatrimonio() {
  const patrimonio = {
    nome: document.getElementById("nome").value,
    tipo: document.getElementById("tipo").value,
    valor: Number(document.getElementById("valor").value),
    data_compra: document.getElementById("data_compra").value
  };

  const resposta = await fetch("http://localhost:3000/patrimonios", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(patrimonio)
  });

  const resultado = await resposta.json();

  alert(resultado.mensagem);
  listarPatrimonios();
}

async function listarPatrimonios() {
  const resposta = await fetch("http://localhost:3000/patrimonios");
  const patrimonios = await resposta.json();

  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  patrimonios.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.id} - ${item.nome} - ${item.tipo} - R$ ${item.valor}`;
    lista.appendChild(li);
  });
}