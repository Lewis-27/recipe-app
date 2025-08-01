import express from 'express'

import { getAllRecipes, getRecipe, addRecipe, editRecipe, deleteRecipe } from '../controllers/recipeController'

const router = express.Router()

router.route('/').get(getAllRecipes).post(addRecipe)
router.route('/:id').get(getRecipe).put(editRecipe).delete(deleteRecipe)

export default router