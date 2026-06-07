const OPENROUTER_API_KEY =
  import.meta.env.VITE_OPENROUTER_API_KEY;

export async function suggestCategoryAI(
  title,
  description
) {
  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization:
          `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "google/gemma-3-27b-it",
        messages: [
          {
            role: "user",
            content: `
Titre :
${title}

Description :
${description}

Choisis UNE SEULE catégorie parmi :

- Pédagogie
- Événement
- Vie de campus
- Amélioration technique

Réponds uniquement par le nom exact de la catégorie.
`
          }
        ]
      })
    }
  );

  return await response.json();
}