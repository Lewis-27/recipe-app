import { Pool } from 'pg'
import { dbCredentials, Recipe, RecipeBody } from './config'

const pool = new Pool({
  user: dbCredentials.user,
  password: dbCredentials.password,
  host: dbCredentials.host,
  port: dbCredentials.port,
  database: dbCredentials.database 
})

export const getAllRecipesDB = async () => {
  try {
    const client = await pool.connect();
    const res = await client.query('SELECT * FROM recipes')
    const recipes: Recipe[] = res.rows;
    return recipes;  
  } catch (error) {
    console.log(error)
    throw error
  }
  
}

export const getRecipeDB = async (id: number) => {
  try {
    const client = await pool.connect();
    const query = {
      text: 'SELECT * FROM recipes WHERE id = $1',
      values: [id]
    }
    const res = await client.query(query);
    if(res.rows.length !== 0) {
      const recipe: Recipe = res.rows[0];
      return recipe;
    } else {
      throw new Error('Recipe not found')
    }
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const addRecipeDB = async (recipe : RecipeBody) => {
  try {
    const client = await pool.connect()
    try {
      await client.query('BEGIN')
      const query = {
        text: 'INSERT INTO recipes(name, ingredients, directions) VALUES ($1, $2, $3) RETURNING *',
        values: [recipe.name, recipe.ingredients, recipe.directions]
      }
      const res = await client.query(query)
      const addedRecipe = res.rows[0]
      await client.query('COMMIT')
      return addedRecipe
    } catch (error) {
      await client.query('ROLLBACK')
      throw error
    } finally {
      client.release()
    }
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const updateRecipeDB = async (id: number,recipe : RecipeBody) => {
  try {
    const client = await pool.connect()
    try {
      await client.query('BEGIN')
      const query = {
        text: 'UPDATE recipes SET name=$2, ingredients=$3, directions=$4 WHERE id=$1 RETURNING *',
        values: [id, recipe.name, recipe.ingredients, recipe.directions]
      }
      const res = await client.query(query)
      const addedRecipe = res.rows[0]
      await client.query('COMMIT')
      return addedRecipe
    } catch (error) {
      await client.query('ROLLBACK')
      throw error
    } finally {
      client.release()
    }
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const deleteRecipeDB = async (id: number) => {
  try {
    const client = await pool.connect()
    const query = {
      text: ('DELETE FROM recipes WHERE id=$1 RETURNING *'),
      values: [id]
    }
    const res = await client.query(query)
    return res.rows[0]
  } catch (error) {
    console.log(error)
    throw error
  }
}
