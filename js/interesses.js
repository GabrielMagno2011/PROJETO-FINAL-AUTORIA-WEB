const catalogo = [
  // Filmes
  { nome: "Backrooms", imagem: "../img/filmes/filme1.webp", link: "../pages/sinopse.html?id=backrooms" },
  { nome: "O Show de Truman", imagem: "../img/filmes/filme2.webp", link: "pages/sinopse.html?id=show-truman" },
  { nome: "Sonic 3: O Filme", imagem: "../img/filmes/filme3.webp", link: "../pages/sinopse.html?id=sonic-3" },
  { nome: "Harry Potter e o Cálice de Fogo"  , imagem: "../img/filmes/filme4.webp", link: "../pages/sinopse.html?id=harry-potter-4" },

  // Séries
  { nome: "JoJo's Bizarre Adventure: Golden Wind", imagem: "../img/series/serie1.webp", link: "../pages/pages/sinopse.html?id=jojo" },
  { nome: "The Disastrous Life of Saiki K.", imagem: "../img/series/serie2.webp", link: "../pages/sinopse.html?id=saikik" },
  { nome: "Pokémon Horizons: Altas Esperanças", imagem: "../img/series/serie3.webp", link: "../pages/sinopse.html?id=pokemon-horizontes" },
  { nome: "Peixonauta", imagem: "../img/series/serie4.webp", link: "../pages/sinopse.html?id=peixonauta" },

  // Jogos
  { nome: "Half-Life 2",imagem: "../img/jogos/jogo1.webp", link: "../pages/sinopse.html?id=halflife" },
  { nome: "Rain World",imagem: "../img/jogos/jogo2.webp", link: "../pages/sinopse.html?id=rainworld" },
  { nome: "Pokémon Legends: Arceus",imagem: "../img/jogos/jogo3.webp", link: "../pages/sinopse.html?id=pokemon-arceus" },
  { nome: "Deltarune",imagem: "../img/jogos/jogo4.webp", link: "../pages/sinopse.html?id=deltarune" }
];
function carregarInteresses() {
  const container = document.querySelector(".lista-interesses");
  if (!container) return;

  const disponiveis = [...catalogo];
  const quantidade = 4;

  for (let i = 0; i < quantidade && disponiveis.length > 0; i++) {
    const indiceAleatorio = Math.floor(Math.random() * disponiveis.length);
    const escolhido = disponiveis.splice(indiceAleatorio, 1)[0];

    const link = document.createElement("a");
    link.href = escolhido.link;
    link.className = "item-interesse";

    const img = document.createElement("img");
    img.src = escolhido.imagem;

    link.appendChild(img);
    container.appendChild(link);
  }
}

carregarInteresses(); 