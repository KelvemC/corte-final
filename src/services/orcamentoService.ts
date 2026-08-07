import { supabase } from "../lib/supabase";

export async function enviarOrcamento(
  nome: string,
  email: string,
  descricao: string
) {

  const { error } = await supabase
    .from("orcamentos")
    .insert({
      nome,
      email,
      descricao,
    });

  if (error)
    throw error;
}

