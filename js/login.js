import { supabase } from "./supabase.js";

const areaLogin = document.getElementById("areaLogin");
const areaCadastro = document.getElementById("areaCadastro");
const areaRecuperacao = document.getElementById("areaRecuperacao");
const formularioLogin = document.getElementById("formularioLogin");
const formularioCadastro = document.getElementById("formularioCadastro");
const formularioRecuperacao = document.getElementById("formularioRecuperacao");
const formularioNovaSenha = document.getElementById("formularioNovaSenha");
const campoEmailLogin = document.getElementById("emailLogin");
const campoSenha = document.getElementById("senha");
const novoUsuario = document.getElementById("novoUsuario");
const emailCadastro = document.getElementById("emailCadastro");
const novaSenha = document.getElementById("novaSenha");
const confirmarSenha = document.getElementById("confirmarSenha");
const mensagem = document.getElementById("mensagem");

function exibirMensagem(texto, cor = "#1f2937") {
    mensagem.textContent = texto;
    mensagem.style.color = cor;
}

document.getElementById("botaoCriarUsuario").addEventListener("click", function() {
    areaLogin.classList.add("oculto");
    areaRecuperacao.classList.add("oculto");
    areaCadastro.classList.remove("oculto");
    formularioCadastro.reset();
    exibirMensagem("");
});

document.getElementById("botaoEsqueciSenha").addEventListener("click", function() {
    areaLogin.classList.add("oculto");
    areaCadastro.classList.add("oculto");
    areaRecuperacao.classList.remove("oculto");
    formularioRecuperacao.reset();
    exibirMensagem("");
});

document.getElementById("botaoVoltarLogin").addEventListener("click", function() {
    areaCadastro.classList.add("oculto");
    areaRecuperacao.classList.add("oculto");
    areaLogin.classList.remove("oculto");
    formularioLogin.reset();
    exibirMensagem("");
});

document.getElementById("botaoVoltarRecuperacao").addEventListener("click", function() {
    areaRecuperacao.classList.add("oculto");
    formularioNovaSenha.classList.add("oculto");
    formularioRecuperacao.classList.remove("oculto");
    areaLogin.classList.remove("oculto");
    formularioLogin.reset();
    exibirMensagem("");
});

formularioLogin.addEventListener("submit", async function(evento) {
    evento.preventDefault();
    exibirMensagem("Entrando...");

    const { error } = await supabase.auth.signInWithPassword({
        email: campoEmailLogin.value.trim(),
        password: campoSenha.value
    });

    if (error) {
        exibirMensagem(`Não foi possível entrar: ${error.message}`, "#b91c1c");
        return;
    }

    window.location.href = "dashboard/dashboard.html";
});

formularioCadastro.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const username = novoUsuario.value.trim();
    const email = emailCadastro.value.trim();
    const password = novaSenha.value;

    if (username.length < 3) {
        exibirMensagem("O nome de usuário precisa ter pelo menos 3 caracteres.", "#b91c1c");
        return;
    }

    if (password.length < 6) {
        exibirMensagem("A senha precisa ter pelo menos 6 caracteres.", "#b91c1c");
        return;
    }

    if (password !== confirmarSenha.value) {
        exibirMensagem("As senhas não são iguais.", "#b91c1c");
        return;
    }

    exibirMensagem("Criando sua conta...");

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { username } }
    });

    if (error) {
        const mensagemErro = error.message.toLowerCase();

        if (mensagemErro.includes("email rate limit exceeded") || mensagemErro.includes("over_email_send_rate_limit")) {
            exibirMensagem(
                "O Supabase atingiu o limite temporário de envio de e-mails. Aguarde o limite liberar ou desative a confirmação de e-mail enquanto testa o projeto.",
                "#b91c1c"
            );
            return;
        }

        exibirMensagem(`Não foi possível criar a conta: ${error.message}`, "#b91c1c");
        return;
    }

    formularioCadastro.reset();

    if (data.session) {
        window.location.href = "dashboard/dashboard.html";
        return;
    }

    areaCadastro.classList.add("oculto");
    areaLogin.classList.remove("oculto");
    exibirMensagem("Conta criada. Confira seu e-mail para confirmar o cadastro e depois entre.", "#166534");
});

formularioRecuperacao.addEventListener("submit", async function(evento) {
    evento.preventDefault();
    exibirMensagem("Enviando solicitação...");

    const email = document.getElementById("emailRecuperacao").value.trim();
    const redirectTo = `${window.location.origin}${window.location.pathname}`;
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });

    if (error) {
        exibirMensagem(`Não foi possível enviar o e-mail: ${error.message}`, "#b91c1c");
        return;
    }

    exibirMensagem("Se esse e-mail estiver cadastrado, você receberá uma mensagem para redefinir a senha.", "#166534");
});

formularioNovaSenha.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const password = document.getElementById("senhaRedefinida").value;
    const passwordConfirmation = document.getElementById("confirmarSenhaRedefinida").value;

    if (password.length < 6) {
        exibirMensagem("A senha precisa ter pelo menos 6 caracteres.", "#b91c1c");
        return;
    }

    if (password !== passwordConfirmation) {
        exibirMensagem("As senhas não são iguais.", "#b91c1c");
        return;
    }

    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
        exibirMensagem(`Não foi possível atualizar a senha: ${error.message}`, "#b91c1c");
        return;
    }

    await supabase.auth.signOut();
    formularioNovaSenha.reset();
    formularioNovaSenha.classList.add("oculto");
    formularioRecuperacao.classList.remove("oculto");
    areaRecuperacao.classList.add("oculto");
    areaLogin.classList.remove("oculto");
    exibirMensagem("Senha alterada. Entre com sua nova senha.", "#166534");
});

supabase.auth.onAuthStateChange(function(event) {
    if (event === "PASSWORD_RECOVERY") {
        areaLogin.classList.add("oculto");
        areaCadastro.classList.add("oculto");
        areaRecuperacao.classList.remove("oculto");
        formularioRecuperacao.classList.add("oculto");
        formularioNovaSenha.classList.remove("oculto");
        exibirMensagem("Defina uma nova senha para sua conta.");
    }
});