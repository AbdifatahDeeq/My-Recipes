  import React from "react";
  import { NavLink, Outlet } from "react-router-dom";

  export const Nav = () => {
    const navLinkClass = ({ isActive }) =>
      isActive
        ? "text-rose-500 text-2xl"
        : "font-semibold text-2xl p-2 hover:text-rose-400 transition-colors";

    return (
      <div className="flex flex-col ">
        <header className="flex justify-between mx-4 p-4 shadow-lg bg-yellow-50">
          <h2 className="text-rose-500 font-semibold text-3xl">My Recipe</h2>
          <nav className="flex space-x-2 items-center min-h-16">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/Category" className={navLinkClass}>
              Category
            </NavLink>
            <NavLink to="/Recipes" className={navLinkClass}>
              Recipes
            </NavLink>
          </nav>
        </header>
      </div>
    );
  };
