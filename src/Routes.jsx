// router.jsx
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import { Home } from "./pages/Home";
import { RecipeList } from "./pages/RecipeList";
import { RecipesDetails } from "./pages/Recipesdetails";
import { Category } from "./pages/Category";
import { CategoryRecipes } from "./pages/CategoryRecipes";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },

      {
  path: "Category",
  element: <Category />,
  children: [
    { path: ":CategoryId", element: <CategoryRecipes /> },
  ],
}
,

      { path: "recipes", element: <RecipeList /> },
      { path: "recipes/:id", element: <RecipesDetails /> },
    ],
  },
]);
