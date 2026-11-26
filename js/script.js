import { salvarCalculo } from "./historico.js";

const el = {
  ladoA: document.getElementById('ladoA'),
  ladoB: document.getElementById('ladoB'),
  largura: document.getElementById('largura'),
  barra: document.getElementById('barra'),
  calcular: document.getElementById('calcular'),
  limpar: document.getElementById('limpar'),
  saida: document.getElementById('saida')
};

function num(value) {
  const parsed = parseFloat(String(value).replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : 0;
}

function fmt(value) {
  return Number(value).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function exibirErro(mensagem) {
  el.saida.innerHTML = `
    <div class="erro">
      <p>${mensagem}</p>
    </div>
  `;
}

function exibirResultado(resultado) {
  el.saida.innerHTML = `
    <div class="resultado-container">
      <h3>Resultado do Cálculo</h3>
      <div class="resultado-info">
        <p><strong>Orientação:</strong> ${resultado.sentido === 'A' ? 'Lado A' : 'Lado B'}</p>
        <p><strong>Comprimento da régua:</strong> ${fmt(resultado.comprimento)} m</p>
        <p><strong>Quantidade de peças necessárias:</strong> ${resultado.pecas}</p>
        <p><strong>Peças por barra:</strong> ${resultado.pecasPorBarra}</p>
        <p><strong>Quantidade de barras:</strong> ${resultado.barras}</p>
        <p><strong>Desperdício total:</strong> ${fmt(resultado.desperdicio)} m</p>
        <p><strong>Perda estimada:</strong> ${fmt(resultado.perdaPercentual)}%</p>
      </div>
    </div>
  `;
}

function calcularOrientacao(sentido, ladoA, ladoB, largura, barra) {
  const comprimento = sentido === 'A' ? ladoA : ladoB;
  const larguraTotal = sentido === 'A' ? ladoB : ladoA;
  const pecas = Math.ceil(larguraTotal / largura);
  const pecasPorBarra = Math.floor(barra / comprimento);

  if (pecasPorBarra < 1) {
    return null;
  }

  const barras = Math.ceil(pecas / pecasPorBarra);
  const metrosUteis = pecas * comprimento;
  const desperdicio = barras * barra - metrosUteis;
  const perdaPercentual = barras * barra > 0 ? (desperdicio / (barras * barra)) * 100 : 0;

  return {
    sentido,
    comprimento,
    pecas,
    pecasPorBarra,
    barras,
    desperdicio,
    perdaPercentual
  };
}

function validarEntradas(ladoA, ladoB, largura, barra) {
  if (ladoA <= 0 || ladoB <= 0) {
    exibirErro('Informe valores maiores que zero para Lado A e Lado B.');
    return false;
  }

  if (largura <= 0) {
    exibirErro('Informe uma largura de forro válida maior que zero.');
    return false;
  }

  if (barra <= 0) {
    exibirErro('Informe o comprimento da barra maior que zero.');
    return false;
  }

  if (largura > Math.min(ladoA, ladoB)) {
    exibirErro('A largura do forro não pode ser maior que o menor lado do ambiente.');
    on
  }

  return true;
}

async function calcular() {
  const ladoA = num(el.ladoA.value);
  const ladoB = num(el.ladoB.value);
  const largura = num(el.largura.value);
  const barra = num(el.barra.value);

  if (!validarEntradas(ladoA, ladoB, largura, barra)) {
    return;
  }

  const resultadoA = calcularOrientacao('A', ladoA, ladoB, largura, barra);
  const resultadoB = calcularOrientacao('B', ladoA, ladoB, largura, barra);

  if (!resultadoA && !resultadoB) {
    exibirErro('O comprimento da barra é menor que o comprimento do forro em ambas as orientações. Escolha uma barra maior.');
    return;
  }

  let melhor = resultadoA;
  if (resultadoB && (!melhor || resultadoB.desperdicio < melhor.desperdicio)) {
    melhor = resultadoB;
  }

  exibirResultado(melhor);

  await salvarCalculo({
    tipo: 'forro',
    titulo: 'Cálculo de forro',
    entradas: { ladoA, ladoB, largura, comprimentoBarra: barra },
    resultado: melhor,
    container: el.saida
  });
}

function limpar() {
  el.ladoA.value = '';
  el.ladoB.value = '';
  el.largura.value = '0.20';
  el.barra.value = '6';
  el.saida.innerHTML = `
    <div class="empty">
      Informe as medidas e toque em <b>Calcular</b> para ver o resultado.
    </div>
  `;
  el.ladoA.focus();
}

function init() {
  el.calcular.addEventListener('click', calcular);
  el.limpar.addEventListener('click', limpar);

  [el.ladoA, el.ladoB, el.largura, el.barra].forEach(input => {
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter') {
        event.preventDefault();
        calcular();
      }
    });
  });

  limpar();
}

document.addEventListener('DOMContentLoaded', init);
