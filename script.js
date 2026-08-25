// Pega a referência do campo de display (input) da calculadora
let display = document.getElementById("display");

// Lista dos operadores matemáticos aceitos
const OPERADORES = ["+", "-", "*", "/"];

// Função chamada ao clicar em números ou operadores
function adicionar(valor) {
    const ultimo = display.value.slice(-1); // último caractere digitado
    const ehOperador = OPERADORES.includes(valor); // valor clicado é um operador?

    // Impede que a expressão comece com um operador (ex: "+5")
    if (ehOperador && display.value === "") {
        return;
    }

    // Impede dois operadores seguidos (ex: "5++2")
    // Se o último caractere já for operador, substitui pelo novo
    if (ehOperador && OPERADORES.includes(ultimo)) {
        display.value = display.value.slice(0, -1) + valor;
        return;
    }

    // Caso normal: apenas adiciona o valor ao display
    display.value += valor;
}

// Limpa todo o conteúdo do display (botão "C")
function limpar() {
    display.value = "";
}

// Apaga o último caractere digitado (botão "⌫")
function apagar() {
    display.value = display.value.slice(0, -1);
}

// Calcula o resultado da expressão (botão "=")
function calcular() {
    const ultimo = display.value.slice(-1);

    // Evita calcular expressão vazia ou terminada em operador (ex: "5+")
    if (display.value === "" || OPERADORES.includes(ultimo)) {
        display.value = "Erro";
        return;
    }

    // Tenta calcular a expressão; se falhar, mostra "Erro"
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Erro";
    }
}