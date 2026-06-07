import { addIdea, getIdeas, removeIdea } from "./services/ideasService";
import { validateIdea } from "./utils/validation";
import { renderIdeas } from "./ui/renderIdeas";
import { openModal, closeModal } from "./ui/modal";
import { suggestCategoryAI } from "./api/openrouter";
import { cleanCategory } from "./utils/categoryUtils";

const modal = document.getElementById("ideaModal");
const openModalBtn = document.getElementById("openModalBtn");
const heroBtn = document.getElementById("heroBtn");
const cancelBtn = document.getElementById("cancelBtn");
const ideaForm = document.getElementById("ideaForm");
const ideasContainer = document.getElementById("ideasContainer");
const suggestBtn = document.getElementById("suggestBtn");

let ideas = [];

// Ouvrir/Fermer le modal
openModalBtn.addEventListener("click", () => openModal(modal));
heroBtn.addEventListener("click", () => openModal(modal));
cancelBtn.addEventListener("click", () => closeModal(modal, ideaForm));

// Charger les idées
async function loadIdeas() {
    const { data, error } = await getIdeas();

    if (error) {
        console.error(error);
        return;
    }

    ideas = data;
    renderIdeas(ideas, ideasContainer);
}

// Ajouter une idée
ideaForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const title =
        document.getElementById("title").value;

    const category =
        document.getElementById("category").value;

    const description =
        document.getElementById("description").value;

    if (
        !validateIdea(
            title,
            category,
            description
        )
    ) {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    const { error } = await addIdea(
        title,
        category,
        description
    );

    if (error) {
        console.error(error);
        alert("Erreur lors de l'ajout");
        return;
    }

    await loadIdeas();

    closeModal(
        modal,
        ideaForm
    );
});

// Suggestion IA
suggestBtn.addEventListener(
    "click",
    suggestCategory
);

async function suggestCategory() {

    const title =
        document.getElementById("title").value;

    const description =
        document.getElementById("description").value;

    if (
        !title.trim() ||
        !description.trim()
    ) {
        alert(
            "Veuillez saisir un titre et une description."
        );
        return;
    }

    suggestBtn.disabled = true;

    suggestBtn.textContent =
        "Analyse IA en cours...";

    try {

        const data =
            await suggestCategoryAI(
                title,
                description
            );

        const rawCategory =
            data?.choices?.[0]
                ?.message?.content || "";

        const category =
            cleanCategory(
                rawCategory
            );

        document.getElementById(
            "category"
        ).value = category;

        document.getElementById(
            "aiSuggestion"
        ).textContent =
            `Catégorie suggérée : ${category}`;

    } catch (error) {

        console.error(error);

        document.getElementById(
            "aiSuggestion"
        ).textContent =
            "IA indisponible.";

    } finally {

        suggestBtn.disabled = false;

        suggestBtn.textContent =
            "Suggérer une catégorie";
    }
}

// Gestion suppression
window.deleteIdea =
async function(id) {

    const confirmation =
        confirm(
            "Voulez-vous vraiment supprimer cette idée ?"
        );

    if (!confirmation)
        return;

    const { error } =
        await removeIdea(id);

    if (error) {
        console.error(error);
        return;
    }

    await loadIdeas();
};

// Initialisation
loadIdeas();