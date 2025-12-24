import React from "react";
import { useParams, Link } from "react-router-dom";

export const RecipesDetails = () => {
  const { id } = useParams();

  const recipe = {
    id,
    title: "Sample Recipe",
    ingredients: ["2 cups flour", "1 cup sugar", "3 eggs", "1 cup milk"],
    instructions: [
      "Mix dry ingredients",
      "Add wet ingredients",
      "Bake at 350°F for 25 minutes",
    ],
  };

  return (
    <div className="min-h-1/2 bg-rose-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        {/* Back Link */}
        <Link
          to="/recipes"
          className="inline-flex items-center text-rose-600 font-medium hover:text-rose-700 mb-6"
        >
          ← Back to Recipes
        </Link>

       
        <h2 className="text-4xl font-extrabold text-gray-900 mb-8">
          {recipe.title}
        </h2>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Ingredients */}
          <div className="bg-rose-50 rounded-xl p-6">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Ingredients
            </h3>
            <ul className="space-y-3 text-gray-700">
              {recipe.ingredients.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Instructions
            </h3>
            <ol className="space-y-4 text-gray-700 list-decimal list-inside">
              {recipe.instructions.map((step, index) => (
                <li key={index} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
