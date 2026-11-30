
import { etapas } from "./dados.js";

import {
    sortearNome,
    sortearAfimacao,
    criarMensagem,
    verificarResultado
} from "./sorteio.js";

// Seleciona os elementos do HTML
const inicio = document.getElementById("inicio");
const resultado = document.getElementById("resultado");

const botaoIniciar = document.getElementById("botaoIniciar");
const botaoNovamente = document.getElementById("botaoNovamente");

const nomeJogador = document.getElementById("nomeJogador");
const afirmacao = document.getElementById("afirmacao");
const listaEtapas = document.getElementById("listaEtapas");
const mensagemFinal = document.getElementById("mensagemFinal");

// Função para iniciar a missão
function iniciarMissao() {

    // Sorteia o nome e a afirmação
    const nome = sortearNome();
    const frase = sortearAfimacao();

    // Personaliza a mensagem
    nomeJogador.textContent = criarMensagem(nome);

    afirmacao.textContent = frase;

    // Limpa a lista anterior
    listaEtapas.innerHTML = "";

    // Percorre as etapas da missão
    for (const etapa of etapas) {

        // Condição de parada
        if (etapa === "FIM") {
            break;
        }

        const item = document.createElement("li");

        item.textContent = etapa;

        listaEtapas.appendChild(item);
    }

    // Mostra uma mensagem aleatória
    mensagemFinal.textContent = verificarResultado();

    // Troca a tela inicial pela tela da missão
    inicio.classList.add("escondido");
    resultado.classList.remove("escondido");
}

// Evento do botão iniciar
botaoIniciar.addEventListener("click", iniciarMissao);

// Evento do botão jogar novamente
botaoNovamente.addEventListener("click", iniciarMissao);
