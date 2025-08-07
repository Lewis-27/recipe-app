import type { RecipeInterface, RecipeBodyInterface } from "../interfaces/recipeInterface"

const getAllRecipesDB = async() => {
  try {
    const res = await fetch('/api', {
      method: 'GET',
    });
    const recipes: RecipeInterface[] = await res.json()
    return recipes
  } catch (error) {
    throw error
  }
}

const getRecipeDb = async(id: number) => {
  try {
    const res = await fetch(`/api/${id}`, {
      method: 'GET',
    });
    const recipe: RecipeInterface = await res.json()
    return recipe
  } catch (error) {
    throw error
  }
}

const addRecipeDB = async(recipeBody: RecipeBodyInterface) => {
  try {
    const res = await fetch('/api', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: recipeBody.name,
        ingredients: recipeBody.ingredients,
        directions: recipeBody.directions
      })
    })
    const recipe: RecipeInterface = await res.json()
    return recipe
  } catch (error) {
    throw error
  }
}

const updateRecipeDB = async(id:number, recipeBody: RecipeBodyInterface) => {
  try {
    const res = await fetch(`/api/${id}`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: recipeBody.name,
        ingredients: recipeBody.ingredients,
        directions: recipeBody.directions
      })
    })
    const recipe: RecipeInterface = await res.json()
    return recipe
  } catch (error) {
    throw error
  }
}

const deleteRecipeDB = async(id: number) => {
  try {
    const res = await fetch(`/api/${id}`, {
      method: 'DELETE'
    })
    const recipe: RecipeInterface = await res.json()
    return recipe
  } catch (error) {
    throw error
  }
}

export { getAllRecipesDB, getRecipeDb, addRecipeDB, updateRecipeDB, deleteRecipeDB}