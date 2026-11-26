import { supabase } from "./supabase.js";

const lista = document.getElementById("listaHistorico");
const status = document.getElementById("statusHistorico");
const botaoAtualizar = document.getElementById("atualizarHistorico");
const nomesTipos = {
    forro: "Forro",
    concreto: "Concreto",
    tijolo: "Tijolos"
};

function exibirJson(titulo, dados) {
    const bloco = document.createElement("details");
    const resumo = document.createElement("summary");
    const conteudo = document.createElement("pre");

    resumo.textContent = titulo;
    conteudo.textContent = JSON.stringify(dados, null, 2);
    bloco.append(resumo, conteudo);
    return bloco;
}

function exibirRegistro(registro) {
    const item = document.createElement("article");
    const cabecalho = document.createElement("div");
    const titulo = document.createElement("h3");
    const data = document.createElement("time");

    item.className = "item-historico";
    cabecalho.className = "item-historico-cabecalho";
    titulo.textContent = registro.titulo || `Cálculo de ${nomesTipos[registro.tipo] || registro.tipo}`;
    data.dateTime = registro.criado_em;
    data.textContent = new Date(registro.criado_em).toLocaleString("pt-BR");
    cabecalho.append(titulo, data);
    item.append(cabecalho);

    const tipo = document.createElement("p");
    tipo.className = "tipo-historico";
    tipo.textContent = nomesTipos[registro.tipo] || registro.tipo;
    item.append(tipo);
    item.append(
        exibirJson("Medidas usadas", registro.entradas),
        exibirJson("Resultado", registro.resultado)
    );
    lista.append(item);
}

async function carregarHistorico() {
    status.textContent = "Carregando histórico...";
    lista.replaceChildren();

    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError || !userData.user) {
        status.textContent = "Sua sessão expirou. Entre novamente para consultar o histórico.";
        return;
    }

    const { data, error } = await supabase
        .from("historico_calculos")
        .select("id, tipo, titulo, entradas, resultado, criado_em")
        .order("criado_em", { ascending: false });

    if (error) {
        console.error("Falha ao carregar o histórico:", error);
        status.textContent = "Não foi possível carregar. Confira se a tabela existe e se a política SELECT de RLS foi criada.";
        return;
    }

    if (data.length === 0) {
        status.textContent = "Ainda não há cálculos salvos. Faça um cálculo de forro, concreto ou tijolos para ele aparecer aqui.";
        return;
    }

    status.textContent = `${data.length} cálculo(s) salvo(s).`;
    data.forEach(exibirRegistro);
}

botaoAtualizar.addEventListener("click", carregarHistorico);
carregarHistorico();