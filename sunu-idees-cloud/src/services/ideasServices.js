import { client } from "../api/supabase";

export async function getIdeas() {
  return await client
    .from("Idee")
    .select("*")
    .order("created_at", {
      ascending: false
    });
}

export async function addIdea(
  title,
  category,
  description
) {
  return await client
    .from("Idee")
    .insert([
      {
        titre: title,
        categorie: category,
        description
      }
    ]);
}

export async function deleteIdea(id) {
  return await client
    .from("Idee")
    .delete()
    .eq("id", id);
}