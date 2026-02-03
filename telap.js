function entrar() {
  window.location.href = "planos.html";
};
const frases = [
  "PROTOCOLO DE TREINOS PERSONALIZADOS",
  "ORIENTAÇÃO ALIMENTAR",
  "SUPORTE VIA WHATSAPP"
];

const paragrafos = [
  "  É aqui que assumo a missão de elaborar seu treinamento personalizado, focado totalmente nos seus objetivos! ✓",
  "  Vou te orientar sobre como montar boas escolhas alimentares, mas não faço prescrição nutricional. ✓",
  "  Acompanhamento integral via WhatsApp; foco exclusivo em treinamento e performance física. ✓"
];

let indice = 0;

const navegar = document.getElementById("frase");
const navegarp = document.getElementById("paragrafo");
const anteriorBtn = document.getElementById("anterior");
const proximoBtn = document.getElementById("proximo");

function transicao(elemento, texto) {
  elemento.classList.remove("esconder");
  elemento.classList.add("mostrar");

  setTimeout(() => {
    elemento.textContent = texto;
    elemento.classList.remove("esconder");
    elemento.classList.add("mostrar");
  }, 300)
};

function atualizar() {
  transicao(navegar, frases[indice]);
  transicao(navegarp, paragrafos[indice]);

  anteriorBtn.disabled = indice === 0;
  proximoBtn.disabled = indice === frases.length - 1;
}

proximoBtn.addEventListener("click", () => {
  if (indice < frases.length - 1) {
    indice++;
    atualizar();
  }
});
anteriorBtn.addEventListener("click", () => {
  if (indice > 0) {
    indice--;
    atualizar();
  }
});
navegar.classList.add("mostrar");
navegarp.classList.add("mostrar");
atualizar();






