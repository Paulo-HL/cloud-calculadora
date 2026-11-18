// Áreas da tela
const areaLogin = document.getElementById("areaLogin");
const areaCadastro = document.getElementById("areaCadastro");
const areaRecuperacao = document.getElementById("areaRecuperacao");

// Formulários
const formularioLogin = document.getElementById("formularioLogin");
const formularioCadastro = document.getElementById("formularioCadastro");
const formularioRecuperacao = document.getElementById("formularioRecuperacao");

// Campos do login
const campoUsuario = document.getElementById("usuario");
const campoSenha = document.getElementById("senha");

// Campos do cadastro
const novoUsuario = document.getElementById("novoUsuario");
const emailCadastro = document.getElementById("emailCadastro");
const novaSenha = document.getElementById("novaSenha");
const confirmarSenha = document.getElementById("confirmarSenha");

// Botões
const botaoCriarUsuario =
    document.getElementById("botaoCriarUsuario");

const botaoEsqueciSenha =
    document.getElementById("botaoEsqueciSenha");

const botaoVoltarLogin =
    document.getElementById("botaoVoltarLogin");

const botaoVoltarRecuperacao =
    document.getElementById("botaoVoltarRecuperacao");

// Mensagem
const mensagem = document.getElementById("mensagem");

// Nome usado para salvar os usuários no navegador
const CHAVE_USUARIOS = "usuariosSistema";


// Busca os usuários salvos no navegador
function obterUsuarios() {
    const usuariosSalvos =
        localStorage.getItem(CHAVE_USUARIOS);

    if (!usuariosSalvos) {
        return [];
    }

    return JSON.parse(usuariosSalvos);
}


// Salva a lista de usuários no navegador
function salvarUsuarios(usuarios) {
    localStorage.setItem(
        CHAVE_USUARIOS,
        JSON.stringify(usuarios)
    );
}


// Exibe mensagem na tela
function exibirMensagem(texto, cor) {
    mensagem.textContent = texto;
    mensagem.style.color = cor;
}


// Abre a tela de cadastro
botaoCriarUsuario.addEventListener("click", function() {
    areaLogin.classList.add("oculto");
    areaCadastro.classList.remove("oculto");
    areaRecuperacao.classList.add("oculto");

    formularioCadastro.reset();
    exibirMensagem("", "black");
});

// Abre a recuperação de senha
botaoEsqueciSenha.addEventListener("click", function() {
    areaLogin.classList.add("oculto");
    areaCadastro.classList.add("oculto");
    areaRecuperacao.classList.remove("oculto");

    formularioRecuperacao.reset();
    exibirMensagem("", "black");
});


// Volta para a tela de login
botaoVoltarLogin.addEventListener("click", function() {
    areaCadastro.classList.add("oculto");
    areaRecuperacao.classList.add("oculto");
    areaLogin.classList.remove("oculto");

    formularioLogin.reset();
    exibirMensagem("", "black");
});

// Volta da recuperação para o login
botaoVoltarRecuperacao.addEventListener("click", function() {
    areaRecuperacao.classList.add("oculto");
    areaLogin.classList.remove("oculto");

    formularioLogin.reset();
    exibirMensagem("", "black");
});


// Realiza o login
formularioLogin.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const usuarioDigitado = campoUsuario.value.trim();
    const senhaDigitada = campoSenha.value;

    const usuarios = obterUsuarios();

    const usuarioEncontrado = usuarios.find(function(usuario) {
        return (
            usuario.nome.toLowerCase() ===
            usuarioDigitado.toLowerCase() &&
            usuario.senha === senhaDigitada
        );
    });

    if (!usuarioEncontrado) {
        exibirMensagem(
            "Usuário ou senha incorretos.",
            "red"
        );

        return;
    }

    exibirMensagem(
        "Login realizado com sucesso!",
        "green"
    );

    // Guarda apenas o nome do usuário conectado
    sessionStorage.setItem(
        "usuarioLogado",
        usuarioEncontrado.nome
    );

    setTimeout(function() {
        window.location.href = "dashboard/dashboard.html";
    }, 800);
});


// Cria um novo usuário
formularioCadastro.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const usuarioDigitado = novoUsuario.value.trim();
    const emailDigitado = emailCadastro.value.trim();
    const senhaDigitada = novaSenha.value;
    const senhaConfirmada = confirmarSenha.value;

    if (usuarioDigitado.length < 3) {
        exibirMensagem(
            "O usuário deve ter pelo menos 3 caracteres.",
            "red"
        );

        return;
    }

    if (senhaDigitada.length < 6) {
        exibirMensagem(
            "A senha deve ter pelo menos 6 caracteres.",
            "red"
        );

        return;
    }

    if (senhaDigitada !== senhaConfirmada) {
        exibirMensagem(
            "As senhas não são iguais.",
            "red"
        );

        return;
    }

    const usuarios = obterUsuarios();

    const usuarioJaExiste = usuarios.some(function(usuario) {
        return (
            usuario.nome.toLowerCase() ===
            usuarioDigitado.toLowerCase()
        );
    });

    const emailJaExiste = usuarios.some(function(usuario) {
        return (
            usuario.email &&
            usuario.email.toLowerCase() === emailDigitado.toLowerCase()
        );
    });

    if (usuarioJaExiste) {
        exibirMensagem(
            "Esse usuário já está cadastrado.",
            "red"
        );

        return;
    }

    if (emailJaExiste) {
        exibirMensagem(
            "Esse e-mail já está cadastrado.",
            "red"
        );

        return;
    }

    usuarios.push({
        nome: usuarioDigitado,
        email: emailDigitado,
        senha: senhaDigitada
    });

    salvarUsuarios(usuarios);

    exibirMensagem(
        "Usuário criado com sucesso!",
        "green"
    );

    formularioCadastro.reset();

    setTimeout(function() {
        areaCadastro.classList.add("oculto");
        areaLogin.classList.remove("oculto");

        exibirMensagem("", "black");
    }, 1200);
});

// Informa que a recuperação por e-mail depende de integração futura
formularioRecuperacao.addEventListener("submit", function(evento) {
    evento.preventDefault();

    exibirMensagem(
        "O envio do código por e-mail ainda não está disponível.",
        "#b45309"
    );
});