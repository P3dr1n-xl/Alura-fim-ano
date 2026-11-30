
import { nomes, afirmacoes } from "./dados.js";

// Sorteia um nome
export function sortearNome() {
    const numero = Math.floor(Math.random() * nomes.length);

    return nomes[numero];
}

// Sorteia uma afirmação
export function sortearAfimacao() {
    const numero = Math.floor(Math.random() * afirmacoes.length);

    return afirmacoes[numero];
}

// Cria uma mensagem personalizada
export function criarMensagem(nome) {
    let mensagem = "Olá, NOME! Sua missão está começando!";

    mensagem = mensagem.replace("NOME", nome);

    return mensagem;
}

// Verifica o resultado da missão
export function verificarResultado() {
    const numero = Math.floor(Math.random() * 10);

    if (numero >= 7) {
        return "🏆 Excelente! Você está no caminho certo!";
    } else if (numero >= 4) {
        return "👏 Muito bem! Continue se esforçando!";
    } else {
        return "💪 Não desista! Toda jornada começa com um passo!";
    }
}
