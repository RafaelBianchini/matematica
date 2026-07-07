// 1. Banco de dados de perguntas (Array de Objetos)
const perguntas = [
    { pergunta: "O Brasil é o maior país da América do Sul em extensão territorial?", resposta: true },
    { pergunta: "A água ferve a 50 graus Celsius ao nível do mar?", resposta: false },
    { pergunta: "O Sol é uma estrela?", resposta: true },
    { pergunta: "Os humanos têm quatro pulmões?", resposta: false },
    { pergunta: "A Lua tem luz própria?", resposta: false }
];

// 2. Variáveis de estado do jogo
let indicePerguntaAtual = 0;
let pontuacao = 0;
let tempoRestante = 10;
let cronometro; // Guardará o intervalo do timer

// 3. Captura dos elementos do HTML
const elementoJogo = document.getElementById("jogo");
const elementoFimJogo = document.getElementById("fim-jogo");
const elementoPergunta = document.getElementById("pergunta");
const elementoTimer = document.getElementById("timer");
const elementoResultado = document.getElementById("resultado");

const btnVerdadeiro = document.getElementById("btn-verdadeiro");
const btnFalso = document.getElementById("btn-falso");
const btnReiniciar = document.getElementById("btn-reiniciar");

// 4. Iniciar o jogo pela primeira vez
iniciarJogo();

function iniciarJogo() {
    indicePerguntaAtual = 0;
    pontuacao = 0;
    elementoFimJogo.classList.add("escondido");
    elementoJogo.classList.remove("escondido");
    mostrarPergunta();
}

// 5. Exibir a pergunta e gerenciar o Timer
function mostrarPergunta() {
    // Para qualquer cronômetro que já esteja rodando antes de começar o novo
    clearInterval(cronometro);
    
    // Reseta o tempo e o visual do timer
    tempoRestante = 10;
    elementoTimer.textContent = tempoRestante + "s";
    elementoTimer.classList.remove("alerta");

    // Verifica se o jogo acabou
    if (indicePerguntaAtual >= perguntas.length) {
        finalizarJogo();
        return;
    }

    // Mostra a pergunta atual na tela
    elementoPergunta.textContent = perguntas[indicePerguntaAtual].pergunta;

    // Inicia a contagem regressiva (roda a cada 1 segundo / 1000ms)
    cronometro = setInterval(() => {
        tempoRestante--;
        elementoTimer.textContent = tempoRestante + "s";

        // Ativa o alerta vermelho quando faltar menos de 3 segundos
        if (tempoRestante <= 3) {
            elementoTimer.classList.add("alerta");
        }

        // Se o tempo zerar, o jogador perde a vez e vai para a próxima
        if (tempoRestante <= 0) {
            clearInterval(cronometro);
            proximaPergunta();
        }
    }, 1000);
}

// 6. Verificar a resposta clicada pelo usuário
function checarResposta(respostaUsuario) {
    // Interrompe o cronômetro imediatamente após o clique
    clearInterval(cronometro);

    const respostaCorreta = perguntas[indicePerguntaAtual].resposta;

    if (respostaUsuario === respostaCorreta) {
        pontuacao++;
    }

    // Avança no índice e carrega a próxima estrutura
    proximaPergunta();
}

function proximaPergunta() {
    indicePerguntaAtual++;
    mostrarPergunta();
}

// 7. Tela de Fim de Jogo
function finalizarJogo() {
    elementoJogo.classList.add("escondido");
    elementoFimJogo.classList.remove("escondido");
    elementoResultado.textContent = `Você acertou ${pontuacao} de ${perguntas.length} perguntas.`;
}

// 8. Ouvintes de Eventos (Cliques dos Botões)
btnVerdadeiro.addEventListener("click", () => checarResposta(true));
btnFalso.addEventListener("click", () => checarResposta(false));
btnReiniciar.addEventListener("click", iniciarJogo);