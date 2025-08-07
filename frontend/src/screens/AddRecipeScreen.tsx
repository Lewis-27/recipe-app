import { Container, Form, Card, Button } from 'react-bootstrap'
import { useState, useEffect, type FormEvent } from 'react'
import { type RecipeBodyInterface } from '../interfaces/recipeInterface';
import { addRecipeDB } from '../functions/dbFunctions';
import { useNavigate } from 'react-router-dom';
import {toast} from 'react-toastify'

const AddRecipeScreen = () => {
  const [name, setName] = useState('');
  const [ingredients, setIngredients] = useState('')
  const [directions, setDirections] = useState('')
  
  const [recipeBody, setRecipeBody]= useState<RecipeBodyInterface | null>()

  const navigate = useNavigate()

  useEffect(() => {
    setRecipeBody({
      name,
      ingredients,
      directions
    })
  }, [name, ingredients, directions])

  const submitHandler = (e:FormEvent) => {
    e.preventDefault()
    const submitRecipe = async () => {
      if(recipeBody){
        const addedRecipe = await addRecipeDB(recipeBody)
        toast.success(`Added recipe: ${addedRecipe.name}`)
        navigate('/')
      }
    }
    submitRecipe()
  }

  return (
    <Container className='my-5 w-50'>
      <Card className='shadow rounded'>
        <Card.Header> <h2 className='text-center'>Add New Recipe</h2> </Card.Header>
        <Card.Body>
          <Form className='d-flex flex-column gap-4' onSubmit={submitHandler}>
            <Form.Group className='d-flex flex-column '>
              <Form.Label><h4 className='fw-normal m-0'>Recipe name</h4></Form.Label>
              <Form.Control type='text' placeholder='Recipe name...' value={name} onChange={(e) => {setName(e.target.value)}}/>
            </Form.Group>
            <Form.Group className='d-flex flex-column'>
              <Form.Label><h4 className='fw-normal m-0'>Ingredients</h4></Form.Label>
              <Form.Control as='textarea' rows={5} placeholder='Ingredients...' value={ingredients} onChange={(e) => {setIngredients(e.target.value)}}/>
            </Form.Group>
            <Form.Group className='d-flex flex-column '>
              <Form.Label><h4 className='fw-normal m-0'>Directions</h4></Form.Label>
              <Form.Control as='textarea' rows={5} placeholder='Directions...' value={directions} onChange={(e) => {setDirections(e.target.value)}}/>
            </Form.Group>
            <Container className='text-center'>
              <Button className='w-50' type='submit'>Submit Recipe</Button>
            </Container>
          </Form>        
        </Card.Body>
      </Card>
    </Container>
  )
}

export default AddRecipeScreen
