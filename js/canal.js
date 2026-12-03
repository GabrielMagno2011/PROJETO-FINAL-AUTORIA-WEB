const catalogo = [
  // Filmes
  { nome: "Filme 1", tipo: "Filme", imagem: "../img/filmes/filme1.webp", link: "#" },
   { nome: "Filme 2", tipo: "Filme", imagem: "../img/filmes/filme2.webp", link: "#" },
  { nome: "Sonic 3: O Filme", tipo: "Filme", imagem: "../img/filmes/filme3.webp", link: "sinopse.html?id=sonic-3" },
  { nome: "Harry Potter e o Cálice de Fogo", tipo: "Filme", imagem: "../img/filmes/filme4.webp", link: "sinopse.html?id=harry-potter-4" },

  // Séries
   { nome: "Série 1", tipo: "Série", imagem: "../img/series/serie1.webp", link: "#" },
   { nome: "Série 2", tipo: "Série", imagem: "../img/series/serie2.webp", link: "#" },
  { nome: "Pokémon Horizons: Altas Esperanças", tipo: "Série", imagem: "../img/series/serie3.webp", link: "sinopse.html?id=pokemon-horizontes" },
  { nome: "Peixonauta", tipo: "Série", imagem: "../img/series/serie4.webp", link: "sinopse.html?id=peixonauta" },

  // Jogos
   { nome: "Jogo 1", tipo: "Jogo", imagem: "../img/jogos/jogo1.webp", link: "#" },
   { nome: "Jogo 2", tipo: "Jogo", imagem: "../img/jogos/jogo2.webp", link: "#" },
  { nome: "Pokémon Legends: Arceus", tipo: "Jogo", imagem: "../img/jogos/jogo3.webp", link: "sinopse.html?id=pokemon-arceus" },
  { nome: "Deltarune", tipo: "Jogo", imagem: "../img/jogos/jogo4.webp", link: "sinopse.html?id=deltarune" }
];

function sortearLista() {
  // Cria uma cópia do catálogo para podermos remover os já sorteados sem repetir
  const disponiveis = [...catalogo];

  // Pega todos os itens da lista no HTML
  const elementos = document.querySelectorAll(".item-lista");

  elementos.forEach((itemHTML) => {
    if (disponiveis.length === 0) return;

    // Sorteia um número inteiro de 0 até a quantidade de itens restantes
    const indiceAleatorio = Math.floor(Math.random() * disponiveis.length);

    // Retira esse item da lista de disponíveis e guarda em "escolhido"
    const escolhido = disponiveis.splice(indiceAleatorio, 1)[0];

    // Atualiza o HTML com os dados vinculados àquela foto
    itemHTML.href = escolhido.link;
    itemHTML.querySelector("img").src = escolhido.imagem;
    itemHTML.querySelector("img").alt = escolhido.nome;
    itemHTML.querySelector(".nome").textContent = escolhido.nome;
    itemHTML.querySelector(".tipo").textContent = escolhido.tipo;
  });
}

// Executa o sorteio assim que a página carrega
sortearLista();