const botoes = document.querySelectorAll(".filter-button");
const cards = document.querySelectorAll(".movie-card");

botoes.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const categoria = botao.dataset.filter;

    cards.forEach(function (card) {
      if (categoria === "todos" || card.dataset.categoria === categoria) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});