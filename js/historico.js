import { supabase } from "./supabase.js";

export async function salvarCalculo({ tipo, titulo, entradas, resultado, container }) {
    let status = container.querySelector(".status-historico");

    if (!status) {
        status = document.createElement("p");
        status.className = "status-historico";
        status.setAttribute("role", "status");
        status.style.marginTop = "12px";
        status.style.fontSize = "14px";
        container.append(status);
    }

    status.style.color = "#475569";
    status.textContent = "Salvando no histórico...";

    try {
        const { data, error: authError } = await supabase.auth.getUser();

        if (authError || !data.user) {
            throw authError || new Error("Faça login novamente para salvar o cálculo.");
        }

        const { error } = await supabase.from("historico_calculos").insert({
            usuario_id: data.user.id,
            tipo,
            titulo,
            entradas,
            resultado
        });

        if (error) {
            throw error;
        }

        status.style.color = "#166534";
        status.textContent = "Cálculo salvo no seu histórico.";
    } catch (error) {
        console.error("Falha ao salvar cálculo no Supabase:", error);
        status.style.color = "#b91c1c";
        status.textContent = `O cálculo foi feito, mas não foi salvo: ${error.message || "erro desconhecido"}`;
    }
}