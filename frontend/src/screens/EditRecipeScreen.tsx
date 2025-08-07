import { Button, Container, Card, Form } from 'react-bootstrap'
import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { RecipeInterface, RecipeBodyInterface } from '../interfaces/recipeInterface';
import { getRecipeDb, updateRecipeDB } from '../functions/dbFunctions';
import { toast } from 'react-toastify';

const EditRecipeScreen = () => {
  const params = useParams<string>()
  const id:number = Number(params.id)
  const [currentRecipe, setCurrentRecipe] = useState<RecipeInterface | null>()

  const [name, setName] = useState('');
  const [ingredients, setIngredients] = useState('')
  const [directions, setDirections] = useState('')  

  useEffect(() => {
    const fetchCurrentRecipe = async () => {
      const recipe = await getRecipeDb(id)
      setCurrentRecipe(recipe)
    }
    fetchCurrentRecipe()
  }, [])

  useEffect(() => {
    if(currentRecipe){
      setName(currentRecipe.name)
      setIngredients(currentRecipe.ingredients)
      setDirections(currentRecipe.directions)
    }
  }, [currentRecipe])
  
  const [recipeBody, setRecipeBody]= useState<RecipeBodyInterface | null>()

  const navigate = useNavigate()

  useEffect(() => {
    setRecipeBody({
      name,
      ingredients,
      directions
    })
  }, [name, ingredients, directions])

  const submitHandler = async (e:FormEvent) => {
    e.preventDefault()
    if(recipeBody && currentRecipe){
      const recipe:RecipeBodyInterface = {
        name: recipeBody.name || currentRecipe.name,
        ingredients: recipeBody.ingredients || currentRecipe.ingredients,
        directions: recipeBody.directions || currentRecipe.directions
      }
      const updatedRecipe = await updateRecipeDB(id, recipe)
      toast.success(`Updated recipe ${updatedRecipe.name}`)
      navigate('/')
    }
    
  }

  return (
      <Container className='my-5 w-50'>
      <Card className='shadow rounded'>
        <Card.Header> <h2 className='text-center'>Edit Recipe</h2> </Card.Header>
        <Card.Body>
          <Form className='d-flex flex-column gap-4' onSubmit={submitHandler}>
            <Form.Group className='d-flex flex-column '>
              <Form.Label><h4 className='fw-normal m-0'>Recipe name</h4></Form.Label>
              <Form.Control type='text' placeholder='Recipe name...' value={name} onChange={(e) => {setName(e.target.value)}}/>
            </Form.Group>
            <Form.Group className='d-flex flex-column'>
              <Form.Label><h4 className='fw-normal m-0'>Ingredients</h4></Form.Label>
              <Form.Control as='textarea' rows={16} placeholder='Ingredients...' value={ingredients} onChange={(e) => {setIngredients(e.target.value)}}/>
            </Form.Group>
            <Form.Group className='d-flex flex-column '>
              <Form.Label><h4 className='fw-normal m-0'>Directions</h4></Form.Label>
              <Form.Control as='textarea' rows={16} placeholder='Directions...' value={directions} onChange={(e) => {setDirections(e.target.value)}}/>
            </Form.Group>
            <Container className='text-center'>
              <Button className='w-50' type='submit'>Submit Changes</Button>
            </Container>
          </Form>        
        </Card.Body>
      </Card>
    </Container>
  )
}

export default EditRecipeScreen
