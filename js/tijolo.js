import { salvarCalculo } from "./historico.js";

// Localiza o formulário
const formularioTijolos = document.getElementById("formularioTijolos");

// Localiza os campos das medidas do bloco
const alturaBloco = document.getElementById("alturaBloco");
const larguraBloco = document.getElementById("larguraBloco");
const comprimentoBloco = document.getElementById("comprimentoBloco");

// Localiza os campos das medidas da parede
const comprimentoParede = document.getElementById("comprimentoParede");
const alturaParede = document.getElementById("alturaParede");

// Localiza os campos adicionais
const juntaArgamassa = document.getElementById("juntaArgamassa");
const percentualPerda = document.getElementById("percentualPerda");
const tipoResultado = document.getElementById("tipoResultado");

// Localiza os elementos de mensagem e resultado
const mensagem = document.getElementById("mensagem");
const resultado = document.getElementById("resultado");
const tituloResultado = document.getElementById("tituloResultado");
const valorResultado = document.getElementById("valorResultado");

const areaParede = document.getElementById("areaParede");
const blocosSemPerda = document.getElementById("blocosSemPerda");
const blocosComPerda = document.getElementById("blocosComPerda");
const areaBloco = document.getElementById("areaBloco");
const volumeBloco = document.getElementById("volumeBloco");

// Formata números no padrão brasileiro
function formatarNumero(numero, casasDecimais = 2) {
    return numero.toLocaleString("pt-BR", {
        minimumFractionDigits: casasDecimais,
        maximumFractionDigits: casasDecimais
    });
}

// Mostra uma mensagem de erro
function mostrarErro(texto) {
    mensagem.textContent = texto;
    mensagem.className = "mensagem erro";
}

// Limpa a mensagem de erro
function limparMensagem() {
    mensagem.textContent = "";
    mensagem.className = "mensagem";
}

// Executa o cálculo quando o formulário for enviado
formularioTijolos.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    limparMensagem();

    // Converte os valores dos campos para números
    const alturaDoBloco = Number(alturaBloco.value);
    const larguraDoBloco = Number(larguraBloco.value);
    const comprimentoDoBloco = Number(comprimentoBloco.value);

    const comprimentoDaParede = Number(comprimentoParede.value);
    const alturaDaParede = Number(alturaParede.value);

    const tamanhoDaJunta = Number(juntaArgamassa.value);
    const perda = Number(percentualPerda.value);

    // Verifica se os valores são válidos
    const valores = [
        alturaDoBloco,
        larguraDoBloco,
        comprimentoDoBloco,
        comprimentoDaParede,
        alturaDaParede,
        tamanhoDaJunta,
        perda
    ];

    const existeValorInvalido = valores.some(function(valor) {
        return !Number.isFinite(valor) || valor < 0;
    });

    if (existeValorInvalido) {
        mostrarErro("Informe somente valores válidos e positivos.");
        resultado.classList.add("oculto");
        return;
    }

    if (
        alturaDoBloco === 0 ||
        larguraDoBloco === 0 ||
        comprimentoDoBloco === 0 ||
        comprimentoDaParede === 0 ||
        alturaDaParede === 0
    ) {
        mostrarErro("As medidas principais devem ser maiores que zero.");
        resultado.classList.add("oculto");
        return;
    }

    if (perda > 100) {
        mostrarErro("A perda não pode ser maior que 100%.");
        resultado.classList.add("oculto");
        return;
    }

    /*
     * A altura e o comprimento do bloco formam a face da parede.
     *
     * A junta é adicionada entre os blocos:
     * altura útil = altura do bloco + junta
     * comprimento útil = comprimento do bloco + junta
     */
    const alturaUtil = alturaDoBloco + tamanhoDaJunta;
    const comprimentoUtil = comprimentoDoBloco + tamanhoDaJunta;

    // Área da face de um bloco em metros quadrados
    const areaDaFaceDoBloco =
        (alturaUtil * comprimentoUtil) / 10000;

    // Área total da parede
    const areaTotalDaParede =
        comprimentoDaParede * alturaDaParede;

    // Quantidade de blocos necessária por metro quadrado
    const blocosPorMetroQuadrado =
        1 / areaDaFaceDoBloco;

    // Quantidade total sem considerar perdas
    const quantidadeSemPerda =
        areaTotalDaParede * blocosPorMetroQuadrado;

    // Acrescenta o percentual de perda
    const quantidadeComPerda =
        quantidadeSemPerda * (1 + perda / 100);

    /*
     * Cálculo linear:
     * considera o comprimento do bloco na horizontal.
     */
    const blocosPorMetroLinear =
        100 / comprimentoUtil;

    const quantidadeLinearSemPerda =
        comprimentoDaParede * blocosPorMetroLinear;

    const quantidadeLinearComPerda =
        quantidadeLinearSemPerda * (1 + perda / 100);

    /*
     * Volume aproximado do bloco.
     * Conversão de centímetros para metros:
     * cm / 100
     */
    const volumeDoBloco =
        (alturaDoBloco / 100) *
        (larguraDoBloco / 100) *
        (comprimentoDoBloco / 100);

    // Exibe informações gerais
    areaParede.textContent =
        `${formatarNumero(areaTotalDaParede)} m²`;

    blocosSemPerda.textContent =
        `${formatarNumero(quantidadeSemPerda, 0)} blocos`;

    blocosComPerda.textContent =
        `${Math.ceil(quantidadeComPerda)} blocos`;

    areaBloco.textContent =
        `${formatarNumero(areaDaFaceDoBloco)} m²`;

    volumeBloco.textContent =
        `${formatarNumero(volumeDoBloco, 4)} m³`;

    // Exibe o resultado escolhido pelo usuário
    if (tipoResultado.value === "m2") {
        tituloResultado.textContent =
            "Quantidade aproximada para a parede:";

        valorResultado.textContent =
            `${Math.ceil(quantidadeComPerda)} blocos`;
    } else {
        tituloResultado.textContent =
            "Quantidade aproximada por medida linear:";

        valorResultado.textContent =
            `${Math.ceil(quantidadeLinearComPerda)} blocos`;
    }

    // Exibe a seção de resultados
    resultado.classList.remove("oculto");

    await salvarCalculo({
        tipo: "tijolo",
        titulo: "Cálculo de tijolos",
        entradas: {
            alturaBloco: alturaDoBloco,
            larguraBloco: larguraDoBloco,
            comprimentoBloco: comprimentoDoBloco,
            comprimentoParede: comprimentoDaParede,
            alturaParede: alturaDaParede,
            juntaArgamassa: tamanhoDaJunta,
            percentualPerda: perda,
            tipoResultado: tipoResultado.value
        },
        resultado: {
            areaParedeM2: areaTotalDaParede,
            blocosSemPerda: quantidadeSemPerda,
            blocosComPerda: Math.ceil(quantidadeComPerda),
            blocosLinearesComPerda: Math.ceil(quantidadeLinearComPerda),
            areaFaceBlocoM2: areaDaFaceDoBloco,
            volumeBlocoM3: volumeDoBloco
        },
        container: resultado
    });
});