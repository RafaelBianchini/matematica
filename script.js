// ==========================================
// 1. BANCO DE DADOS COM AS 50 PERGUNTAS
// ==========================================
const bancoDePerguntas = [
    // Ciências e Biologia
    { pergunta: "O Sol é uma estrela?", resposta: true },
    { pergunta: "Os humanos têm quatro pulmões?", resposta: false },
    { pergunta: "A Lua tem luz própria?", resposta: false },
    { pergunta: "A água ferve a 100 graus Celsius ao nível do mar?", resposta: true },
    { pergunta: "O oxigênio é o gás mais abundante na atmosfera terrestre?", resposta: false },
    { pergunta: "Os tubarões são mamíferos?", resposta: false },
    { pergunta: "O maior órgão do corpo humano é a pele?", resposta: true },
    { pergunta: "As plantas produzem seu próprio alimento através da fotossíntese?", resposta: true },
    { pergunta: "O DNA fica guardado dentro do núcleo das células?", resposta: true },
    { pergunta: "Os dinossauros e os primeiros humanos viveram na mesma época?", resposta: false },

    // Geografia
    { pergunta: "O Brasil é o maior país da América do Sul?", resposta: true },
    { pergunta: "A capital da Austrália é Sydney?", resposta: false },
    { pergunta: "O Rio Amazonas é o mais longo do mundo?", resposta: true },
    { pergunta: "A linha do Equador divide a Terra em hemisférios Norte e Sul?", resposta: true },
    { pergunta: "O Monte Everest é a montanha mais alta do mundo?", resposta: true },
    { pergunta: "A África é um país único?", resposta: false },
    { pergunta: "O Oceano Pacífico é o maior oceano da Terra?", resposta: true },
    { pergunta: "O Alasca faz parte do território do Canadá?", resposta: false },
    { pergunta: "A Groenlândia é a maior ilha do mundo?", resposta: true },
    { pergunta: "O Chile é um país que não tem costa para o oceano?", resposta: false },

    // História
    { pergunta: "O Brasil foi colonizado por espanhóis?", resposta: false },
    { pergunta: "A Primeira Guerra Mundial começou em 1914?", resposta: true },
    { pergunta: "D. Pedro I proclamou a Independência do Brasil?", resposta: true },
    { pergunta: "Os egípcios antigos construíram as pirâmides como túmulos para os faraós?", resposta: true },
    { pergunta: "A Lei Áurea decretou o fim da escravidão no Brasil?", resposta: true },
    { pergunta: "Santos Dumont inventou o avião 14-Bis?", resposta: true },
    { pergunta: "A Revolução Francesa aconteceu no século XX?", resposta: false },
    { pergunta: "Os maias, astecas e incas viviam na América antes da chegada dos europeus?", resposta: true },
    { pergunta: "A capital do Brasil sempre foi Brasília?", resposta: false },
    { pergunta: "A queda do Muro de Berlim aconteceu em 1989?", resposta: true },

    // Matemática
    { pergunta: "O número 7 é um número primo?", resposta: true },
    { pergunta: "A raiz quadrada de 81 é 9?", resposta: true },
    { pergunta: "Um triângulo equilátero possui todos os lados de tamanhos diferentes?", resposta: false },
    { pergunta: "O resultado de 15 multiplicado por 4 é 60?", resposta: true },
    { pergunta: "Um século tem exatamente 1000 anos?", resposta: false },
    { pergunta: "O número pi (π) vale aproximadamente 3,14?", resposta: true },
    { pergunta: "Um ângulo reto mede exatamente 90 graus?", resposta: true },
    { pergunta: "A soma dos ângulos internos de um triângulo é sempre 180 graus?", resposta: true },
    { pergunta: "O número zero é considerado um número positivo?", resposta: false },
    { pergunta: "Se uma pizza tem 8 pedaços e você comeu 2, você comeu 25% da pizza?", resposta: true },

    // Português e Literatura
    { pergunta: "O livro 'Dom Casmurro' foi escrito por Machado de Assis?", resposta: true },
    { pergunta: "A palavra 'paralelepípedo' é uma proparoxítona?", resposta: true },
    { pergunta: "O plural da palavra 'cidadão' é 'cidadões'?", resposta: false },
    { pergunta: "A letra 'H' no início de palavras como 'hoje' tem som próprio?", resposta: false },
    { pergunta: "O sujeito de uma frase é sempre uma pessoa?", resposta: false },
    { pergunta: "Sinônimos são palavras que têm significados parecidos?", resposta: true },
    { pergunta: "Antônimos são palavras com significados opostos?", resposta: true },
    { pergunta: "A palavra 'casa' é um substantivo abstrato?", resposta: false },
    { pergunta: "A literatura de cordel é muito popular na região Nordeste do Brasil?", resposta: true },
    { pergunta: "A sigla 'MEC' significa Ministério da Educação e Cultura?", resposta: true }
];

// ==========================================
// 2. VARIÁVEIS DE ESTADO E CONFIGURAÇÕES
// ==========================================
let perguntasDaPartida = []; // Guardará as 5 perguntas sorteadas da rodada
let indicePerguntaAtual = 0;
let pontuacao = 0;
let tempoRestante = 10;
let cronometro;

const LIMITE_PERGUNTAS = 5; // O jogo encerra após 5 perguntas

// ==========================================
// 3. CAPTURA DOS ELEMENTOS DO HTML
// ==========================================
const containerCard = document.querySelector(".container");
const elementoJogo = document.getElementById("jogo");
const elementoFimJogo = document.getElementById("fim-jogo");
const elementoPergunta = document.getElementById("pergunta");
const elementoTimer = document.getElementById("timer");
const elementoResultado = document.getElementById("resultado");

const btnVerdadeiro = document.getElementById("btn-verdadeiro");
const btnFalso = document.getElementById("btn-falso");
const btnReiniciar = document.getElementById("btn-reiniciar");

// Inicia o jogo automaticamente ao carregar a página
iniciarJogo();

// ==========================================
// 4. FUNÇÕES DE CONTROLE DO JOGO
// ==========================================
function iniciarJogo() {
    indicePerguntaAtual = 0;
    pontuacao = 0;
    
    // Embaralha e seleciona 5 novas perguntas
    prepararPerguntas();
    
    elementoFimJogo.classList.add("escondido");
    elementoJogo.classList.remove("escondido");
    mostrarPergunta();
}

function prepararPerguntas() {
    // Embaralha o banco inteiro de forma aleatória
    const embaralhado = [...bancoDePerguntas].sort(() => Math.random() - 0.5);
    // Recorta o array para pegar apenas 5
    perguntasDaPartida = embaralhado.slice(0, LIMITE_PERGUNTAS);
}

function mostrarPergunta() {
    // Para qualquer cronômetro ativo antes de gerar o novo
    clearInterval(cronometro);
    
    // Reseta o tempo e o estilo do cronômetro
    tempoRestante = 10;
    elementoTimer.textContent = tempoRestante + "s";
    elementoTimer.classList.remove("alerta");

    // Verifica se chegamos ao fim das 5 perguntas da rodada
    if (indicePerguntaAtual >= perguntasDaPartida.length) {
        finalizarJogo();
        return;
    }

    // Coloca o texto da pergunta na tela
    elementoPergunta.textContent = perguntasDaPartida[indicePerguntaAtual].pergunta;

    // Inicia a contagem regressiva
    cronometro = setInterval(() => {
        tempoRestante--;
        elementoTimer.textContent = tempoRestante + "s";

        // Alerta visual de urgência quando faltar 3 segundos ou menos
        if (tempoRestante <= 3) {
            elementoTimer.classList.add("alerta");
        }

        // Se o tempo esgotar
        if (tempoRestante <= 0) {
            clearInterval(cronometro);
            
            // Feedback visual de erro por tempo esgotado
            containerCard.classList.add("erro");
            setTimeout(() => {
                containerCard.classList.remove("erro");
                proximaPergunta();
            }, 600);
        }
    }, 1000);
}

// ==========================================
// 5. VALIDAÇÃO E EVENTOS DE CLIQUE
// ==========================================
function checarResposta(respostaUsuario) {
    // Interrompe o cronômetro imediatamente no clique
    clearInterval(cronometro);

    const respostaCorreta = perguntasDaPartida[indicePerguntaAtual].resposta;

    // Verifica se o palpite bate com o gabarito
    if (respostaUsuario === respostaCorreta) {
        pontuacao++;
        containerCard.classList.add("acerto"); // Pisca Verde
    } else {
        containerCard.classList.add("erro"); // Pisca Vermelho e treme
    }

    // Espera a animação de feedback (600ms) terminar para carregar o próximo passo
    setTimeout(() => {
        containerCard.classList.remove("acerto", "erro");
        proximaPergunta();
    }, 600);
}

function proximaPergunta() {
    indicePerguntaAtual++;
    mostrarPergunta();
}

function finalizarJogo() {
    elementoJogo.classList.add("escondido");
    elementoFimJogo.classList.remove("escondido");
    elementoResultado.textContent = `Você acertou ${pontuacao} de ${LIMITE_PERGUNTAS} perguntas.`;
    if (pontuacao >= 3) {
        confetti(); // Isso faz os confetes explodirem na tela!
    }
}

// Ouvintes de clique para os botões do jogo
btnVerdadeiro.addEventListener("click", () => checarResposta(true));
btnFalso.addEventListener("click", () => checarResposta(false));
btnReiniciar.addEventListener("click", iniciarJogo);