import React from "react";
import { Link, Outlet } from "react-router-dom";

const Cat = [
  { id: 1, name: "Breakfast", description: "Start your day " },
  { id: 2, name: "Lunch", description: "Midday favorites" },
  { id: 3, name: "Dinner", description: "Evening meals" },
  { id: 4, name: "Dessert", description: "After food" },
  { id: 5, name: "Drinks", description: "After food" },
];

export const Category = () => {
  return (
    <div className="min-h-1/2 bg-rose-200 p-4">
      <h2 className="text-3xl font-bold text-center mb-6">All Categories</h2>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-6 w-full max-w-5xl mx-auto">
        {Cat.map((item) => (
          <Link key={item.id} to={`${item.name}`}>
            <div className="p-4 bg-amber-50 rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col items-center text-center">
              <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
              <p className="text-gray-700">{item.description}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Render child route */}
      <div className="mt-6">
        <Outlet />
      </div>
    </div>
  );
};
