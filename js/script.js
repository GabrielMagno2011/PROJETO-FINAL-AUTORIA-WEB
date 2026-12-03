const midias = {
    // ===== FILMES =====
    "backrooms": {
        nome: "Backrooms",
        fundo: "../img/filmes/filme1.webp",
        sinopse: "sinopse.html?id=backrooms",
        analise1: "Quando uma anomalia dimensional abre passagem para um labirinto infinito de salas vazias, paredes amareladas e luzes fluorescentes zumbindo sem parar, aqueles que caem fora da realidade precisam encontrar uma saída enquanto descobrem que não estão sozinhos naqueles corredores."
    },
    "show-truman": {
        nome: "O Show de Truman",
        fundo: "../img/filmes/filme2.webp",
        sinopse: "sinopse.html?id=show-truman",
        analise1: "Truman Burbank acredita viver uma vida pacata e comum em uma cidade perfeita, sem imaginar que tudo ao seu redor é um gigantesco estúdio de televisão e que todos à sua volta são atores. Ao notar falhas estranhas em sua rotina, ele começa a questionar a própria realidade e decide buscar a liberdade."
    },
    "sonic-3": {
        nome: "Sonic 3: O Filme",
        fundo: "../img/filmes/filme3.webp",
        sinopse: "sinopse.html?id=sonic-3",
        analise1: "Sonic, Knuckles e Tails se reúnem para enfrentar um novo e poderoso adversário: Shadow, um ouriço misterioso com habilidades diferentes de tudo que já viram. Com seus poderes superados em todos os sentidos, a equipe precisa buscar uma aliança improvável na esperança de deter Shadow e proteger o planeta."
    },
    "harry-potter-4": {
        nome: "Harry Potter e o Cálice de Fogo",
        fundo: "../img/filmes/filme4.webp",
        sinopse: "sinopse.html?id=harry-potter-4",
        analise1: "Em seu quarto ano em Hogwarts, Harry é misteriosamente escolhido pelo Cálice de Fogo para participar do perigoso Torneio Tribruxo, mesmo sem ter idade para competir. Enquanto enfrenta desafios mortais contra campeões de outras escolas de magia, sinais sombrios indicam que Lord Voldemort está cada vez mais perto de retornar."
    },

    // ===== SÉRIES =====
    "jojo": {
        nome: "JoJo's Bizarre Adventure: Golden Wind",
        fundo: "../img/series/serie1.webp",
        sinopse: "sinopse.html?id=jojo",
        analise1: "Ambientada na Itália, a quinta parte de JoJo acompanha Giorno Giovanna, um jovem dono do Stand Gold Experience que sonha em se tornar um 'Gang-Star'. Para acabar com o tráfico de drogas que destrói sua cidade, ele se infiltra na poderosa máfia Passione ao lado da equipe de Bruno Bucciarati, enfrentando inimigos mortais até chegar ao misterioso chefe."
    },
    "saikik": {
        nome: "The Disastrous Life of Saiki K.",
        fundo: "../img/series/serie2.webp",
        sinopse: "sinopse.html?id=saikik",
        analise1: "Kusuo Saiki é um estudante do ensino médio que nasceu com praticamente todos os poderes psíquicos imagináveis, como telepatia, teletransporte e psicocinese. Tudo o que ele quer é levar uma vida pacata e passar despercebido, mas seus planos são constantemente arruinados por colegas excêntricos e situações absurdas."
    },
    "pokemon-horizontes": {
        nome: "Pokémon Horizontes: Altas Esperanças",
        fundo: "../img/series/serie3.webp",
        sinopse: "sinopse.html?id=pokemon-horizontes",
        analise1: "Um ano após os acontecimentos decisivos em Laqua, Liko, Rain e Dot embarcam em uma nova fase de sua jornada pelo mundo Pokémon. Mais maduros e determinados, os jovens treinadores buscam reunir os Trovonautas, desvendar novos mistérios ligados à Megaevolução e enfrentar as ameaças que ainda cercam os Desbravadores."
    },
    "peixonauta": {
        nome: "Peixonauta",
        fundo: "../img/series/serie4.webp",
        sinopse: "sinopse.html?id=peixonauta",
        analise1: "Peixonauta é um peixe agente secreto que usa um traje especial que lhe permite voar e respirar fora d'água. Ao lado de seus melhores amigos, Marina e o macaco Zico, ele segue as pistas misteriosas da POP para desvendar enigmas no Parque das Árvores Felizes, ajudando os animais e protegendo a natureza."
    },

    // ===== JOGOS =====
    "halflife": {
        nome: "Half-Life 2",
        fundo: "../img/jogos/jogo1.webp",
        sinopse: "sinopse.html?id=halflife",
        analise1: "Anos após o incidente em Black Mesa, a Terra foi dominada pelo império alienígena Combine e transformada em um estado policial opressor. Despertado de seu estado de estase, o cientista Gordon Freeman lidera a resistência humana a partir da Cidade 17, usando estratégia e a icônica Gravity Gun para lutar pela sobrevivência da humanidade."
    },
    "rainworld": {
        nome: "Rain World",
        fundo: "../img/jogos/jogo2.webp",
        sinopse: "sinopse.html?id=rainworld",
        analise1: "Em um ecossistema industrial em ruínas castigado por chuvas torrenciais mortais, você controla um pequeno lesma-gato separado de sua família. Sendo presa e predador ao mesmo tempo, é preciso caçar comida suficiente para hibernar antes da tempestade, despistar criaturas inteligentes e explorar um mundo implacável."
    },
    "pokemon-arceus": {
        nome: "Pokémon Legends: Arceus",
        fundo: "../img/jogos/jogo3.webp",
        sinopse: "sinopse.html?id=pokemon-arceus",
        analise1: "Ambientado na antiga região de Hisui, muito antes da existência de Sinnoh como a conhecemos, o jogo coloca você na pele de um viajante recrutado pela Equipe Galáctica. Sua missão é explorar áreas selvagens abertas, estudar o comportamento das criaturas e montar a primeira Pokédex da região enquanto investiga mistérios ligados ao lendário Arceus."
    },
    "deltarune": {
        nome: "Deltarune",
        fundo: "../img/jogos/jogo4.webp",
        sinopse: "sinopse.html?id=deltarune",
        analise1: "Criado por Toby Fox, o RPG acompanha Kris, um jovem humano, e sua colega rebelde Susie, que caem acidentalmente em um misterioso Mundo Sombrio. Lá, eles encontram o príncipe Ralsei e descobrem fazer parte de uma profecia para selar Fontes Sombrias e restaurar o equilíbrio entre luz e escuridão, podendo escolher entre lutar ou poupar cada inimigo."
    }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const dados = midias[id];

if (dados) {
    document.title = dados.nome;
    document.getElementById("abertura").style.backgroundImage = `linear-gradient(to bottom, transparent 40%, #0F0C1B 100%), url('${dados.fundo}')`;
    document.getElementById("nome-midia").textContent = dados.nome;
    document.getElementById("link-sinopse").href = dados.sinopse;
    document.getElementById("texto-analise1").textContent = dados.analise1;
} else {
    document.getElementById("nome-midia").textContent = "Mídia não encontrada";
    document.getElementById("texto-analise1").textContent = "Volte para a página inicial e selecione uma mídia válida.";
}

document.getElementById("btn-salvar").addEventListener("click", () => {
    alert("Função 'Salvar' em desenvolvimento (WIP)!");
});