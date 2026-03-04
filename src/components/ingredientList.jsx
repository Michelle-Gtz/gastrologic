export default function ingredientsList(props) {
  const { ingredients, toggleRecipeShown, recipeShown, loading } = props;
  const ingredientsArrayList = ingredients.map((ingredient, index) => (
    <li key={index} className="text-gray-700">
      {ingredient}
    </li>
  ));

  return (
    <section className="mt-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Ingredients:</h2>

      <ul className="list-disc pl-6 space-y-3 mb-8" aria-live="polite">
        {ingredientsArrayList}
      </ul>

      {ingredients.length > 3 && !loading && (
        <div className="bg-[#FFE1C7] border border-[#E6BFA3] rounded-xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Want to get a recipe?
              </h3>
              <p className="text-sm text-gray-700">
                Generate a recipe from your ingredients.
              </p>
            </div>

            <div>
              <button
                onClick={toggleRecipeShown}
                className="bg-[#C83320] hover:brightness-95 text-white font-medium px-6 py-3 rounded-lg transition w-full sm:w-auto"
              >
                Generate Recipe
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
