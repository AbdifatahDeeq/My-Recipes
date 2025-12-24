import React from "react";
import { Link } from "react-router-dom";

export const RecipeList = () => {
  const recipes = [
    {
      id: 1,
      title: "Classic Chocolate Cake",
      description: "Rich and moist chocolate cake perfect for any occasion",
      category: "desserts",
    },
    {
      id: 2,
      title: "Spaghetti Carbonara",
      description: "Traditional Italian pasta with creamy egg sauce",
      category: "dinner",
    },
    {
      id: 3,
      title: "Greek Salad",
      description: "Fresh Mediterranean salad with feta cheese",
      category: "lunch",
    },
    {
      id: 4,
      title: "Breakfast Smoothie Bowl",
      description: "Healthy and colorful breakfast bowl",
      category: "breakfast",
    },
  ];

  return (
    <div className=" bg-rose-200 max-w-full mx-auto py-6 px-6">
      <h2 className="text-3xl font-bold mb-8 text-center">All Recipes</h2>

      <div className="flex gap-3 py-6 px-10">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-6">
            <Link
              to={`/recipes/${recipe.id}`}
              className="block bg-white p-6 rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-1 h-full"
            >
              <h3 className="text-xl font-semibold mb-2">{recipe.title}</h3>
              <p className="text-gray-600 mb-4">{recipe.description}</p>
              <span className="inline-block bg-rose-100 text-rose-700 text-sm px-3 py-1 rounded-full capitalize">
                {recipe.category}
              </span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
