import {Request, Response, NextFunction} from 'express'
import asyncHandler from 'express-async-handler'
import { Recipe, RecipeBody } from '../config/config'

import { getAllRecipesDB, getRecipeDB, addRecipeDB, updateRecipeDB, deleteRecipeDB } from '../config/db'

const getAllRecipes = asyncHandler( async (req: Request, res: Response, next: NextFunction) => {
  try {
    const recipes: Recipe[] = await getAllRecipesDB()
    if(recipes) {
      res.status(200).json(recipes)
    } else {
      res.status(404).json({error: 'No recipes found'})
    }
  } catch (error) {
    res.status(500).json({error: 'Error fetching recipes'})
  }
})

const getRecipe = asyncHandler( async (req: Request, res: Response, next: NextFunction) => {
  const id = Number(req.params.id)
  try {
    const recipe: Recipe = await getRecipeDB(id)
    if(recipe) {
      res.status(200).json(recipe)
    } else {
      res.status(404).json({error: 'No recipe found'})
    }
  } catch (error) {
    res.status(500).json({error: 'Error fetching recipes'})
  }
})

const addRecipe = asyncHandler( async (req: Request, res: Response, next: NextFunction) => {
  try {
    const recipe: RecipeBody = {
      name: req.body.name,
      ingredients: req.body.ingredients,
      directions: req.body.ingredients
    }
    const addedRecipe: Recipe = await addRecipeDB(recipe)
    res.status(201).json(addedRecipe)
  } catch (error) {
    res.status(500).json({error: 'Error adding recipe'})
  }
  
  
})

const editRecipe = asyncHandler( async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    const currenRecipe: Recipe = await getRecipeDB(id)
    const recipe: RecipeBody = {
      name: req.body.name || currenRecipe.name,
      ingredients: req.body.ingredients || currenRecipe.ingredients,
      directions: req.body.ingredients || currenRecipe.directions
    }
    const updatedRecipe = await updateRecipeDB(id, recipe)
    res.status(201).json(updatedRecipe)
  } catch (error) {
    res.status(500).json({error: 'Error adding recipe'})
  }
  
})

const deleteRecipe = asyncHandler( async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    const deletedRecipe:Recipe = await deleteRecipeDB(id)
    res.status(200).json(deletedRecipe)
  } catch (error) {
    console.log(error)
    res.status(500).json({msg: 'Error deleting from database'})
  }
  
}
)
export { getAllRecipes, getRecipe, addRecipe, editRecipe, deleteRecipe }