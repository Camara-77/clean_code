export function renderIdeas(
  ideas,
  container
) {
  container.innerHTML = "";

  ideas.forEach((idea) => {

    let color = "#00cc77";

    if (idea.categorie === "Pédagogie")
      color = "#0077ff";

    if (idea.categorie === "Événement")
      color = "#ff8800";

    if (idea.categorie === "Amélioration technique")
      color = "#8b5cf6";

    const card =
      document.createElement("div");

    card.classList.add("idea-card");

    card.innerHTML = `
      <span class="category"
            style="background:${color}">
        ${idea.categorie}
      </span>

      <h3>${idea.titre}</h3>
      <p>${idea.description}</p>

      <small>${idea.created_at}</small>

      <div class="idea-actions">
        <button
          class="edit-btn"
          data-id="${idea.id}">
          Modifier
        </button>

        <button
          class="delete-btn"
          data-id="${idea.id}">
          Supprimer
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}