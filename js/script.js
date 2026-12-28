const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function() {
    menu.classList.toggle("ativo");

    const menuAberto = menu.classList.contains("ativo");

    menuToggle.textContent = menuAberto ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", menuAberto);
});

const servicosContainer = document.querySelector('.servicos-container');

const btnAnterior = document.querySelector('#servicosAnterior');
const btnProximo = document.querySelector('#servicosProximo');

btnProximo.addEventListener('click', () => {
    servicosContainer.scrollBy({
        left: servicosContainer.clientWidth * 0.9,
        behavior: 'smooth'
    });
});

btnAnterior.addEventListener('click', () => {
    servicosContainer.scrollBy({
        left: -servicosContainer.clientWidth * 0.9,
        behavior: 'smooth'
    });
    
});

window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    document.getElementById("btnTopo").style.display = "block";
  } else {
    document.getElementById("btnTopo").style.display = "none";
  }
}

// Função para voltar ao topo
function topFunction() {
  window.scrollTo({top: 0, behavior: 'smooth'});
}