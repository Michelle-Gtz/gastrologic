import ReactMarkdown from "react-markdown";

//Uso de destructuring { aiRecipe, loading } en lugar de (aiRecipe)
//Se agregó un estado visual cuando loading es true
//Se asegura que ReactMarkdown reciba texto, no un objeto si recibe un objeto da undefined y no mostrará nada

export default function Recipe({ aiRecipe, loading }) {
  if (loading) {
    return (
      <section className="mt-12">
        <div className="bg-[#FFE1C7] border border-[#E6BFA3] rounded-xl p-6 sm:p-8 shadow-[0_8px_20px_rgba(0,0,0,0.05)]">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            Generating recipe...
          </h2>
          <p className="text-sm text-gray-700 mt-1">
            Please wait while the chef creates something delicious 👨‍🍳
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
          Suggested recipe:
        </h2>

        <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black transition">
          🖨 Print
        </button>
      </div>

      <article className="mt-6 text-gray-700 leading-7">
        <div
          className="
            space-y-6
            [&>h1]:text-2xl [&>h1]:font-semibold [&>h1]:text-gray-900 [&>h1]:mt-6
            [&>h2]:text-xl [&>h2]:font-semibold [&>h2]:text-gray-900 [&>h2]:mt-6
            [&>h3]:text-lg [&>h3]:font-semibold [&>h3]:text-gray-900 [&>h3]:mt-6
            [&>p]:text-gray-700 [&>p]:leading-7
            [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2
            [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-2
            [&>strong]:text-gray-900
            [&>hr]:hidden
          "
        >
          <ReactMarkdown>{aiRecipe}</ReactMarkdown>
        </div>
      </article>
    </section>
  );
}
