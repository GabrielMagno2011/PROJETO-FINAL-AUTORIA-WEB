const categorias = {
    filmes: {
        titulo: "Filmes",
        itens: [
            { imagem: "../img/filmes/filme1.webp", alt: "Backrooms", link: "sinopse.html?id=  backrooms" },
            { imagem: "../img/filmes/filme2.webp", alt: "O Show de Truman", link: "sinopse.html?id=show-truman" },
            { imagem: "../img/filmes/filme3.webp", alt: "Sonic 3: O Filme", link: "sinopse.html?id=sonic-3" },
            { imagem: "../img/filmes/filme4.webp", alt: "Harry Potter e o Cálice de Fogo", link: "sinopse.html?id=harry-potter-4" }
        ]
    },
    series: {
        titulo: "Séries",
        itens: [
            { imagem: "../img/series/serie1.webp", alt: "JoJo's Bizarre Adventure: Golden Wind", link: "sinopse.html?id=jojo" },
            { imagem: "../img/series/serie2.webp", alt: "The Disastrous Life of Saiki K.", link: "sinopse.html?id=saikik" },
            { imagem: "../img/series/serie3.webp", alt: "Pokémon Horizontes: Altas Esperanças", link: "sinopse.html?id=pokemon-horizontes" },
            { imagem: "../img/series/serie4.webp", alt: "Peixonauta", link: "sinopse.html?id=peixonauta" }
        ]
    },
    jogos: {
        titulo: "Jogos",
        itens: [
            { imagem: "../img/jogos/jogo1.webp", alt: "Half-Life 2", link: "sinopse.html?id=halflife" },
            { imagem: "../img/jogos/jogo2.webp", alt: "Rain World", link: "sinopse.html?id=rainworld" },
            { imagem: "../img/jogos/jogo3.webp", alt: "Pokémon Legends: Arceus", link: "sinopse.html?id=pokemon-arceus" },
            { imagem: "../img/jogos/jogo4.webp", alt: "Deltarune", link: "sinopse.html?id=deltarune" }
        ]
    }
};

const parametros = new URLSearchParams(window.location.search);
const tipo = parametros.get("tipo");
const dados = categorias[tipo] || categorias.filmes;

document.title = dados.titulo;

const container = document.getElementById("selecao");
dados.itens.forEach((item) => {
    const a = document.createElement("a");
    a.href = item.link;

    const img = document.createElement("img");
    img.src = item.imagem;
    img.alt = item.alt;

    a.appendChild(img);
    container.appendChild(a);
});