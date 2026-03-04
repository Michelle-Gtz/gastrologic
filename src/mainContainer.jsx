import { useState } from "react";
import IngredientsList from "./components/ingredientList";
import Recipe from "./components/recipe";
import ReactMarkdown from "react-markdown";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

export default function Main() {
  const [ingredients, setIngredients] = useState([]);
  const [recipeShown, setRecipeShown] = useState(false);
  const [aiRecipe, setAiRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newIngredient = formData.get("ingredient").trim();
    // VALIDATE AND UPDATE STATE
    // Only update state if the input isn't empty
    if (newIngredient !== "") {
      setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
      event.currentTarget.reset();
    }
  }

  async function toggleRecipeShown() {
    if (ingredients.length < 3) {
      alert("¡Añade al menos 3 ingredientes para generar una receta!");
      return;
    }

    setLoading(true);
    setRecipeShown(true);
    setAiRecipe(null);

    const ingredientsString = ingredients.join(", ");

    const userQuery = `You are an expert chef. Create a simple, delicious recipe using ONLY these ingredients: ${ingredientsString}. The response should be formatted as a recipe with a title, ingredients list, and step-by-step instructions.`;

    const payload = {
      contents: [{ parts: [{ text: userQuery }] }],
      systemInstruction: {
        parts: [
          {
            text: "Act as a world-class chef and provide recipes in clear, easy-to-read Markdown format.",
          },
        ],
      },
    };

    try {
      const response = await fetch(`${API_URL}?key=${GEMINI_API_KEY}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();

      const generatedText = result.candidates?.[0]?.content?.parts?.[0]?.text;

      if (generatedText) {
        setAiRecipe(generatedText);
      } else if (result.candidates && result.candidates.length > 0) {
        setAiRecipe(
          "El chef no pudo generar una receta. Por favor, intenta con ingredientes diferentes.",
        );
      } else {
        throw new Error(
          "API returned an invalid or empty response structure, or was filtered.",
        );
      }
    } catch (error) {
      console.error("Fetch failed:", error);
      setAiRecipe("Hubo un problema de conexión. Intenta de nuevo más tarde.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F8F8F8] px-4 py-12">
      <div className="max-w-3xl mx-auto p-6 sm:p-10">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 mb-10"
          action=""
        >
          <input
            type="text"
            placeholder="e.g. oregano"
            aria-label="add ingredient"
            name="ingredient"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6A27] focus:border-transparent transition"
          />

          <button
            type="submit"
            className="bg-[#EA6A27] hover:brightness-95 text-white font-medium px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition w-full sm:w-auto"
          >
            <span className="text-lg font-bold">+</span>
            Add ingredient
          </button>
        </form>

        <IngredientsList
          ingredients={ingredients}
          toggleRecipeShown={toggleRecipeShown}
          recipeShown={recipeShown}
          loading={loading}
        />

        {(loading || aiRecipe) && (
          <Recipe aiRecipe={aiRecipe} loading={loading} />
        )}
      </div>
    </main>
  );
}
