const categorias = {
    filmes: {
        titulo: "PLACEHOLDER - Filmes",
        itens: [
            { imagem: "../img/filmes/filme3.webp", alt: "Filme 3", link: "#" },
            { imagem: "../img/filmes/filme4.webp", alt: "Filme 4", link: "#" },
            { imagem: "../img/filmes/filme3.webp", alt: "Filme 3", link: "#" },
            { imagem: "../img/filmes/filme4.webp", alt: "Filme 4", link: "#" }
        ]
    },
    series: {
        titulo: "PLACEHOLDER - Séries",
        itens: [
            { imagem: "../img/series/serie3.webp", alt: "Série 3", link: "#" },
            { imagem: "../img/series/serie4.webp", alt: "Série 4", link: "#" },
            { imagem: "../img/series/serie3.webp", alt: "Série 3", link: "#" },
            { imagem: "../img/series/serie4.webp", alt: "Série 4", link: "#" }
        ]
    },
    jogos: {
        titulo: "PLACEHOLDER - Jogos",
        itens: [
            { imagem: "../img/jogos/jogo3.webp", alt: "Jogo 3", link: "#" },
            { imagem: "../img/jogos/jogo4.webp", alt: "Jogo 4", link: "#" },
            { imagem: "../img/jogos/jogo3.webp", alt: "Jogo 3", link: "#" },
            { imagem: "../img/jogos/jogo4.webp", alt: "Jogo 4", link: "#" }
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