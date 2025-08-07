import {Container, Spinner} from 'react-bootstrap'
import { useState, useEffect } from 'react'
import { getAllRecipesDB } from '../functions/dbFunctions'
import type { RecipeInterface } from '../interfaces/recipeInterface'
import Recipe from '../components/Recipe'

const HomeScreen = () => {

  const [recipes, setRecipes] = useState<RecipeInterface[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipes = async () => {
      const recipes: RecipeInterface[] = await getAllRecipesDB()
      setRecipes(recipes)
      setLoading(false)
    }
    fetchRecipes()
  }, [])

  return (
    <Container className='d-flex justify-content-center my-5'>
      {loading 
        ? <Container className='text-center justify-content-center'><Spinner></Spinner></Container>  
        : <Container>
          <div className="d-flex flex-column gap-4">
            {recipes.map((recipe:RecipeInterface) => {
              return <Recipe key={recipe.id} recipe={recipe}></Recipe>
            })}
          </div>
          
        </Container>}
    </Container>
  )
}

export default HomeScreen
