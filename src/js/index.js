const Icones = document.querySelectorAll(".personagens .img");

const cards = document.querySelectorAll(".personagem");

Icones.forEach(function (icone, indice) {
  icone.addEventListener("click", function () {
    cards.forEach(function (carta) {
      carta.classList.remove("visible");
    });

    cards[indice].classList.add("visible");
  });
});
