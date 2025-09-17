// Pegando elementos
const tabuleiro = document.querySelectorAll(".b");
const status = document.getElementById("status");
const reiniciarBtn = document.getElementById("reiniciar");

let jogador = "X"; // Começa com X
let jogoAtivo = true;

// Possibilidades de vitória
const combinacoes = [
  [0,1,2],[3,4,5],[6,7,8], // linhas
  [0,3,6],[1,4,7],[2,5,8], // colunas
  [0,4,8],[2,4,6]          // diagonais
];

// Jogada
tabuleiro.forEach((celula, i) => {
  celula.addEventListener("click", () => {
    if (celula.textContent === "" && jogoAtivo) {
      celula.textContent = jogador;
      verificarVencedor();
      jogador = jogador === "X" ? "O" : "X";
    }
  });
});

// Verifica vencedor
function verificarVencedor() {
  for (let combo of combinacoes) {
    const [a, b, c] = combo;
    if (
      tabuleiro[a].textContent &&
      tabuleiro[a].textContent === tabuleiro[b].textContent &&
      tabuleiro[a].textContent === tabuleiro[c].textContent
    ) {
      tabuleiro[a].classList.add("vencedor");
      tabuleiro[b].classList.add("vencedor");
      tabuleiro[c].classList.add("vencedor");
      status.textContent = `Jogador ${tabuleiro[a].textContent} venceu!`;
      jogoAtivo = false;
      return;
    }
  }

  // Empate
  if ([...tabuleiro].every(celula => celula.textContent !== "")) {
    status.textContent = "Empate!";
    jogoAtivo = false;
  }
}

// Reiniciar
reiniciarBtn.addEventListener("click", () => {
  tabuleiro.forEach(celula => {
    celula.textContent = "";
    celula.classList.remove("vencedor");
  });
  status.textContent = "";
  jogoAtivo = true;
  jogador = "X";
});
