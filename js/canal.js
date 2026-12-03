const catalogo = [
  // Filmes
  { nome: "Backrooms", tipo: "Filme", imagem: "../img/filmes/filme1.webp", link: "sinopse.html?id=  backrooms" },
   { nome: "O Show de Truman", tipo: "Filme", imagem: "../img/filmes/filme2.webp", link: "sinopse.html?id=show-truman" },
  { nome: "Sonic 3: O Filme", tipo: "Filme", imagem: "../img/filmes/filme3.webp", link: "sinopse.html?id=sonic-3" },
  { nome: "Harry Potter e o Cálice de Fogo", tipo: "Filme", imagem: "../img/filmes/filme4.webp", link: "sinopse.html?id=harry-potter-4" },

  // Séries
   { nome: "JoJo's Bizarre Adventure: Golden Wind", tipo: "Série", imagem: "../img/series/serie1.webp", link: "sinopse.html?id=jojo" },
   { nome: "The Disastrous Life of Saiki K.", tipo: "Série", imagem: "../img/series/serie2.webp", link: "sinopse.html?id=saikik" },
  { nome: "Pokémon Horizons: Altas Esperanças", tipo: "Série", imagem: "../img/series/serie3.webp", link: "sinopse.html?id=pokemon-horizontes" },
  { nome: "Peixonauta", tipo: "Série", imagem: "../img/series/serie4.webp", link: "sinopse.html?id=peixonauta" },

  // Jogos
   { nome: "Half-Life 2", tipo: "Jogo", imagem: "../img/jogos/jogo1.webp", link: "sinopse.html?id=halflife" },
   { nome: "Rain World", tipo: "Jogo", imagem: "../img/jogos/jogo2.webp", link: "sinopse.html?id=rainworld" },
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