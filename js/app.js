// ===============================
// NAVEGAÇÃO ENTRE AS SEÇÕES
// ===============================

const botoesNavegacao = document.querySelectorAll(".botao-navegacao");
const secoes = document.querySelectorAll(".secao");
const botoesAbrir = document.querySelectorAll("[data-abrir]");

function abrirSecao(nomeSecao) {
    // Esconde todas as seções
    secoes.forEach(function(secao) {
        secao.classList.remove("ativa");
    });

    // Mostra somente a seção escolhida
    const secaoEscolhida = document.getElementById(nomeSecao);

    if (secaoEscolhida) {
        secaoEscolhida.classList.add("ativa");
    }

    // Atualiza o botão ativo da barra lateral
    botoesNavegacao.forEach(function(botao) {
        botao.classList.remove("ativo");

        if (botao.dataset.secao === nomeSecao) {
            botao.classList.add("ativo");
        }
    });

    // Fecha a barra lateral no celular
    document.getElementById("barraLateral").classList.remove("aberta");
}

// Eventos dos botões da barra lateral
botoesNavegacao.forEach(function(botao) {
    botao.addEventListener("click", function() {
        if (botao.dataset.link) {
            window.location.href = botao.dataset.link;
            return;
        }

        abrirSecao(botao.dataset.secao);
    });
});

// Eventos dos cartões da página inicial
botoesAbrir.forEach(function(botao) {
    botao.addEventListener("click", function() {
        if (botao.dataset.link) {
            window.location.href = botao.dataset.link;
            return;
        }

        abrirSecao(botao.dataset.abrir);
    });
});

const botoes = document.querySelectorAll(".cartao");
botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        const link = botao.dataset.link;

        if (link) {
            window.location.href = link;
        }
    });
}

);
// ===============================
// FUNÇÕES AUXILIARES
// ===============================

function obterNumero(id) {
    return Number(document.getElementById(id).value);
}

function arredondar(numero, casas = 2) {
    return Number(numero.toFixed(casas));
}

function mostrarErro(id, mensagem) {
    const elemento = document.getElementById(id);

    elemento.className = "resultado erro";
    elemento.innerHTML = `<strong>Erro:</strong> ${mensagem}`;
}

function mostrarResultado(id, conteudo) {
    const elemento = document.getElementById(id);

    elemento.className = "resultado";
    elemento.innerHTML = conteudo;
}


// ===============================
// CALCULADORA DE FORRO
// ===============================

document.getElementById("formularioForro")?.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const comprimento = obterNumero("comprimentoForro");
    const largura = obterNumero("larguraForro");
    const comprimentoPlaca = obterNumero("comprimentoPlaca");
    const larguraPlaca = obterNumero("larguraPlaca");
    const perda = obterNumero("perdaForro");

    if (
        comprimento <= 0 ||
        largura <= 0 ||
        comprimentoPlaca <= 0 ||
        larguraPlaca <= 0 ||
        perda < 0
    ) {
        mostrarErro(
            "resultadoForro",
            "Informe valores maiores que zero e uma perda válida."
        );

        return;
    }

    const areaAmbiente = comprimento * largura;
    const areaPlaca = comprimentoPlaca * larguraPlaca;

    // Adiciona a porcentagem de perda
    const areaComPerda = areaAmbiente * (1 + perda / 100);

    const quantidadePlacas = Math.ceil(areaComPerda / areaPlaca);

    mostrarResultado(
        "resultadoForro",
        `
        <strong>Resultado do forro</strong>
        <ul>
            <li>Área do ambiente: <strong>${arredondar(areaAmbiente)} m²</strong></li>
            <li>Área com perda: <strong>${arredondar(areaComPerda)} m²</strong></li>
            <li>Área de cada placa: <strong>${arredondar(areaPlaca)} m²</strong></li>
            <li>Quantidade estimada de placas: <strong>${quantidadePlacas} unidades</strong></li>
        </ul>
        `
    );
});


// ===============================
// CALCULADORA DE CONCRETO
// ===============================

document.getElementById("formularioConcreto")?.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const comprimento = obterNumero("comprimentoConcreto");
    const largura = obterNumero("larguraConcreto");
    const altura = obterNumero("alturaConcreto");
    const perda = obterNumero("perdaConcreto");

    if (
        comprimento <= 0 ||
        largura <= 0 ||
        altura <= 0 ||
        perda < 0
    ) {
        mostrarErro(
            "resultadoConcreto",
            "Informe valores maiores que zero e uma perda válida."
        );

        return;
    }

    const volume = comprimento * largura * altura;
    const volumeComPerda = volume * (1 + perda / 100);

    /*
     * Estes coeficientes são apenas estimativas gerais.
     * Podem variar de acordo com o traço e o projeto.
     */
    const sacosCimento = Math.ceil(volumeComPerda * 7);
    const areia = volumeComPerda * 0.50;
    const brita = volumeComPerda * 0.80;

    mostrarResultado(
        "resultadoConcreto",
        `
        <strong>Resultado do concreto</strong>
        <ul>
            <li>Volume calculado: <strong>${arredondar(volume)} m³</strong></li>
            <li>Volume com perda: <strong>${arredondar(volumeComPerda)} m³</strong></li>
            <li>Cimento estimado: <strong>${sacosCimento} sacos</strong></li>
            <li>Areia estimada: <strong>${arredondar(areia)} m³</strong></li>
            <li>Brita estimada: <strong>${arredondar(brita)} m³</strong></li>
        </ul>
        `
    );
});


// ===============================
// CALCULADORA DE TIJOLOS
// ===============================

document.getElementById("formularioTijolo")?.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const comprimentoParede = obterNumero("comprimentoParede");
    const alturaParede = obterNumero("alturaParede");
    const comprimentoTijolo = obterNumero("comprimentoTijolo");
    const alturaTijolo = obterNumero("alturaTijolo");
    const perda = obterNumero("perdaTijolo");

    if (
        comprimentoParede <= 0 ||
        alturaParede <= 0 ||
        comprimentoTijolo <= 0 ||
        alturaTijolo <= 0 ||
        perda < 0
    ) {
        mostrarErro(
            "resultadoTijolo",
            "Informe valores maiores que zero e uma perda válida."
        );

        return;
    }

    const areaParede = comprimentoParede * alturaParede;
    const areaTijolo = comprimentoTijolo * alturaTijolo;

    const quantidadeSemPerda = areaParede / areaTijolo;
    const quantidadeComPerda = quantidadeSemPerda * (1 + perda / 100);
    const quantidadeFinal = Math.ceil(quantidadeComPerda);

    mostrarResultado(
        "resultadoTijolo",
        `
        <strong>Resultado dos tijolos</strong>
        <ul>
            <li>Área da parede: <strong>${arredondar(areaParede)} m²</strong></li>
            <li>Área de cada tijolo: <strong>${arredondar(areaTijolo, 4)} m²</strong></li>
            <li>Quantidade sem perda: <strong>${Math.ceil(quantidadeSemPerda)} unidades</strong></li>
            <li>Quantidade com perda: <strong>${quantidadeFinal} unidades</strong></li>
        </ul>
        `
    );
});


// ===============================
// ANALISADOR BÁSICO DE CÓDIGO
// ===============================

const botaoAnalisar = document.getElementById("botaoAnalisar");

botaoAnalisar?.addEventListener("click", function() {
    const linguagem = document.getElementById("linguagem").value;
    const codigo = document.getElementById("codigo").value.trim();

    if (codigo === "") {
        mostrarErro(
            "resultadoReparo",
            "Cole algum código antes de iniciar a análise."
        );

        return;
    }

    let problemas = [];

    if (linguagem === "html") {
        problemas = analisarHTML(codigo);
    }

    if (linguagem === "css") {
        problemas = analisarCSS(codigo);
    }

    if (linguagem === "javascript") {
        problemas = analisarJavaScript(codigo);
    }

    if (problemas.length === 0) {
        const resultado = document.getElementById("resultadoReparo");

        resultado.className = "resultado sucesso";

        resultado.innerHTML = `
            <strong>Nenhum problema básico encontrado.</strong>
            <p>
                Isso não garante que o código esteja completamente correto,
                mas não foram encontradas falhas simples.
            </p>
        `;

        return;
    }

    mostrarResultado(
        "resultadoReparo",
        `
        <strong>Possíveis problemas encontrados:</strong>
        <ul>
            ${problemas.map(function(problema) {
                return `<li>${problema}</li>`;
            }).join("")}
        </ul>
        `
    );
});

function analisarHTML(codigo) {
    const problemas = [];

    if (!codigo.includes("<")) {
        problemas.push("O código não parece conter tags HTML.");
    }

    const tagsAbertas = codigo.match(/<([a-zA-Z][a-zA-Z0-9]*)(?:\b[^>]*?)?>/g) || [];
    const tagsFechadas = codigo.match(/<\/([a-zA-Z][a-zA-Z0-9]*)>/g) || [];

    if (
        tagsAbertas.length > 0 &&
        tagsFechadas.length === 0 &&
        !codigo.includes("<!DOCTYPE")
    ) {
        problemas.push("Verifique se as tags abertas possuem fechamento.");
    }

    if (
        codigo.includes("<html") &&
        !codigo.includes("</html>")
    ) {
        problemas.push("A tag html parece não estar fechada.");
    }

    if (
        codigo.includes("<body") &&
        !codigo.includes("</body>")
    ) {
        problemas.push("A tag body parece não estar fechada.");
    }

    if (
        codigo.includes("<head") &&
        !codigo.includes("</head>")
    ) {
        problemas.push("A tag head parece não estar fechada.");
    }

    if (
        codigo.includes("<img") &&
        !codigo.includes("alt=")
    ) {
        problemas.push("Considere adicionar o atributo alt na imagem.");
    }

    return problemas;
}

function analisarCSS(codigo) {
    const problemas = [];

    const quantidadeAberturas = (codigo.match(/{/g) || []).length;
    const quantidadeFechamentos = (codigo.match(/}/g) || []).length;

    if (quantidadeAberturas !== quantidadeFechamentos) {
        problemas.push("A quantidade de chaves { e } não é igual.");
    }

    if (!codigo.includes("{")) {
        problemas.push("Nenhum bloco de regra CSS foi encontrado.");
    }

    if (
        codigo.includes("color:") &&
        !codigo.includes(";") &&
        !codigo.includes("}")
    ) {
        problemas.push("Verifique se as propriedades CSS terminam com ponto e vírgula.");
    }

    if (codigo.includes("background") && !codigo.includes(":")) {
        problemas.push("A propriedade background parece estar sem dois-pontos.");
    }

    return problemas;
}

function analisarJavaScript(codigo) {
    const problemas = [];

    const quantidadeAberturas = (codigo.match(/{/g) || []).length;
    const quantidadeFechamentos = (codigo.match(/}/g) || []).length;

    if (quantidadeAberturas !== quantidadeFechamentos) {
        problemas.push("A quantidade de chaves { e } não é igual.");
    }

    const parentesesAbertos = (codigo.match(/\(/g) || []).length;
    const parentesesFechados = (codigo.match(/\)/g) || []).length;

    if (parentesesAbertos !== parentesesFechados) {
        problemas.push("A quantidade de parênteses ( e ) não é igual.");
    }

    if (
        codigo.includes("document.getElementById") &&
        !codigo.includes("addEventListener") &&
        !codigo.includes("textContent")
    ) {
        problemas.push("Verifique se os elementos da página estão sendo utilizados corretamente.");
    }

    if (codigo.includes("var ")) {
        problemas.push("Considere usar const ou let no lugar de var.");
    }

    if (codigo.includes("==") && !codigo.includes("===")) {
        problemas.push("Considere usar === para uma comparação mais segura.");
    }

    return problemas;
}