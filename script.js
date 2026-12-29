const produtos = [
  { nome: "Arroz 5kg", preco: 15.90, foto: "arroz.jpg" },
  { nome: "Feijão 1kg", preco: 7.45, foto: "feijao.jpg" },
  { nome: "Café 500g", preco: 13.90, foto: "cafe.jpg" },
  { nome: "Óleo 900ml", preco: 6.99, foto: "oleo.jpg" },
  { nome:"Vodka Absolut Watermelon 1 litro", preco: 120.00, foto:"vodka.jpg"}
];

const grade = document.getElementById("grade");

produtos.forEach(function(produto) {
  grade.innerHTML += `
    <div class="produto">
      <img src="${produto.foto}" alt="${produto.nome}">
      <h3>${produto.nome}</h3>
      <p class="preco">R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>
    </div>
  `;    
})

document.getElementById("btn-pagar").addEventListener("click", async function () {
  const botao = document.getElementById("btn-pagar");
  botao.disabled = true;
  botao.textContent = "Abrindo pagamento...";

  const resposta = await fetch("/.netlify/functions/criar-pagamento", {
    method: "POST",
  });
  const dados = await resposta.json();

  if (dados.link) {
    window.location.href = dados.link;
  } else {
    alert("Erro: " + dados.erro);
    botao.disabled = false;
    botao.textContent = "Pagar teste R$ 10";
  }
});