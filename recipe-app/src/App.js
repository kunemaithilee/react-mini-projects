import { useState } from "react";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // Add Recipe
  const addRecipe = () => {
    if (!name || !description) {
      alert("Please fill all fields");
      return;
    }

    const newRecipe = {
      id: Date.now(),
      name,
      description
    };

    setRecipes([...recipes, newRecipe]);
    setName("");
    setDescription("");
  };

  // Delete Recipe
  const deleteRecipe = (id) => {
    const updated = recipes.filter((recipe) => recipe.id !== id);
    setRecipes(updated);
  };

  return (
    <div className="container">
      <h1>Recipe Book</h1>

      {/* Add Recipe */}
      <div className="form">
        <input
          type="text"
          placeholder="Recipe Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button onClick={addRecipe}>Add Recipe</button>
      </div>

      {/* View Recipes */}
      <h2>All Recipes</h2>

      {recipes.length === 0 ? (
        <p>No recipes added</p>
      ) : (
        <ul>
          {recipes.map((recipe) => (
            <li key={recipe.id}>
              <strong>{recipe.name}</strong> - {recipe.description}
              <button onClick={() => deleteRecipe(recipe.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;