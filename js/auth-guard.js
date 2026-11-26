import { supabase } from "./supabase.js";

const { data, error } = await supabase.auth.getSession();

if (error || !data.session) {
    window.location.replace("../index.html");
} else {
    document.getElementById("botaoSair")?.addEventListener("click", async function() {
        const { error: signOutError } = await supabase.auth.signOut();

        if (signOutError) {
            console.error("Não foi possível encerrar a sessão.", signOutError);
            return;
        }

        window.location.replace("../index.html");
    });
}