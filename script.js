function salvarProduto() {
    const input = document.getElementById("produto");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Nome inválido!");
        return;
    }

    let listaProdutos = JSON.parse(localStorage.getItem("produtos") || "[]");


    listaProdutos.push({ nome: nome });

    localStorage.setItem("produtos", JSON.stringify(listaProdutos));

    criarTabela(listaProdutos);

    input.value = "";
}

document.getElementById("btnSalvar").addEventListener("click", salvarProduto);


window.addEventListener("load", () => {
    const produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
    criarTabela(produtos);
});

function criarTabela(produtos) {
    const divLista = document.getElementById("lista");
    divLista.innerHTML = "";

    const table = document.createElement("table");
    const header = document.createElement("tr");
    const th = document.createElement("th");
    th.textContent = "Produto";
    header.appendChild(th);
    table.appendChild(header);

    produtos.forEach(produto => {
        const row = document.createElement("tr");
        const td = document.createElement("td");
        td.textContent = produto.nome;
        row.appendChild(td);
        table.appendChild(row);
    });

    divLista.appendChild(table);
}
function excluirProduto(index) {
   let produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
   produtos.splice(index, 1);
   localStorage.setItem("produtos", JSON.stringify(produtos));
   criarTabela(produtos);
        }

function editarProduto(index) {
   let produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
   const novoNome = prompt("Editar produto:", produtos[index].nome);
   if (novoNome === null) return;
   if (novoNome.trim() === "") {
   alert("Nome inválido!");
   return;
   }
   produtos[index].nome = novoNome.trim();
   localStorage.setItem("produtos", JSON.stringify(produtos));
   criarTabela(produtos);
        }