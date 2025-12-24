  import React from 'react'
import { Link } from 'react-router-dom';

  export const Home = () => {
    return (
      <div>
        <h2 className="font-bold text-3xl text-gray-600 text-center mt-4">
          Welcome to Recipe book
        </h2>
        <p className="text-center text-lg mt-4">
          Discover delicious recipes and start cooking today.
        </p>
        <div className="flex gap-4 justify-center mt-4 py-6 px-4 text-white">
          <Link
            to="/Recipes"
            className="bg-rose-500 text-center p-10 cursor-pointer"
          >
            <h2 className="font-bold text-3xl">Browse Recipes</h2>
            <p>Explore our collection of delicious recipes</p>
          </Link>
          <Link
            to="/category"
            className="bg-rose-500 text-center p-10 cursor-pointer"
          >
            <h2 className="font-bold text-3xl">Recipe Category</h2>
            <p>Find Recipes by category</p>
          </Link>
        </div>
      </div>
    );
  }
