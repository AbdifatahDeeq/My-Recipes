import React from "react";
import { useParams, Link } from "react-router-dom";

const AllRecipes = [
  {
    id: 1,
    title: "Classic Chocolate Cake",
    description: "Rich and moist chocolate cake",
    category: "Dessert",
  },
  {
    id: 2,
    title: "Spaghetti Carbonara",
    description: "Traditional Italian pasta",
    category: "dinner",
  },
  {
    id: 3,
    title: "Greek Salad",
    description: "Fresh Mediterranean salad",
    category: "lunch",
  },
  {
    id: 4,
    title: "Breakfast Smoothie Bowl",
    description: "Healthy breakfast bowl",
    category: "breakfast",
  },
  {
    id: 5,
    title: "Drinks",
    description: "Classic coffee and smoothy",
    category: "Drinks",
  },
];

export const CategoryRecipes = () => {
  const { CategoryId } = useParams();

  const recipes = AllRecipes.filter(
    (recipe) => recipe.category.toLowerCase() === CategoryId.toLowerCase()
  );

  return (
    <div className="bg-rose-50 py-6 px-4 mt-6">
      <h2 className="text-3xl font-bold mb-6 capitalize">{CategoryId}</h2>

      {recipes.length > 0 ? (
        <div className="flex flex-wrap -mx-2">
          {recipes.map((item) => (
            <div key={item.id} className="w-full sm:w-1/2 lg:w-1/4 px-2 mb-4">
              <Link
                to={`/recipes/${item.id}`}
                className="block p-6 bg-white rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-1 h-full"
              >
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
                <span className="mt-4 inline-block bg-rose-100 text-rose-700 text-sm px-3 py-1 rounded-full capitalize">
                  {item.category}
                </span>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No recipes found in this category.</p>
      )}
    </div>
  );
};
