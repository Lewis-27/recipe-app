import { Accordion, Container, Button, Modal } from "react-bootstrap"
import { type RecipeInterface } from "../interfaces/recipeInterface"
import { FaPenToSquare, FaTrash } from "react-icons/fa6"
import {LinkContainer} from "react-router-bootstrap"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { useState } from "react"

import { deleteRecipeDB } from '../functions/dbFunctions'

const Recipe = ({recipe}:{recipe: RecipeInterface}) => {

  const navigate = useNavigate()

  const [showConfirm, setShowConfirm] = useState(false)

  const handleShowConfirm = () => setShowConfirm(true)
  const handleHideConfirm = () => setShowConfirm(false)

  const deleteHandler = async() => {
    try {
      const deletedRecipe: RecipeInterface = await deleteRecipeDB(recipe.id)
      console.log(deletedRecipe)
      toast.success(`Deleted recipe: ${deletedRecipe.name}`)
      handleHideConfirm()
      navigate(0)
    } catch (error) {
      console.log(error)
    }
    
  }

  return (
    <>
      <Modal show={showConfirm} onHide={handleHideConfirm}>
        <Modal.Header>Are you sure you want to delete this recipe?</Modal.Header>
        <Modal.Body>This will permanently delete the recipe: {recipe.name}! This action cannot be undone</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleHideConfirm}>Cancel</Button>
          <Button variant="danger" onClick={deleteHandler}>Delete recipe</Button>
        </Modal.Footer>
      </Modal>
      <Accordion className="">
        <Container className="">
          <Accordion.Item className="" eventKey={JSON.stringify(recipe.id)}>
            <Accordion.Header className="accordion-header-white"><h3 className="m-0 text-capitalize">{ recipe.name }</h3></Accordion.Header>
            <Accordion.Body>
              <Accordion flush defaultActiveKey={['1', '2']} alwaysOpen={true}>
                <Accordion.Item eventKey="1">
                  <Accordion.Header className="accordion-header-white"><h3 className="m-0 fw-normal">Ingredients</h3></Accordion.Header>
                  <Accordion.Body style={{'whiteSpace': 'pre-wrap'}}>{recipe.ingredients}</Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header className="accordion-header-white" ><h3 className="m-0 fw-normal">Directions</h3></Accordion.Header>
                  <Accordion.Body style={{'whiteSpace': 'pre-wrap'}}>{recipe.directions}</Accordion.Body>
                </Accordion.Item>
              </Accordion>
            <Container className="d-flex justify-content-end gap-4 pt-3">
              <LinkContainer to={`/editRecipe/${recipe.id}`} className="" style={{textDecoration: 'none'}}>
                <Button variant="secondary" className="d-flex align-items-center gap-2"> <FaPenToSquare size={14}/> <div className="">Edit</div></Button>
              </LinkContainer>
              <Button variant="danger" className="d-flex align-items-center gap-2" onClick={handleShowConfirm}> <FaTrash size={14}/> Delete</Button>
            </Container>
            </Accordion.Body>
          </Accordion.Item>        
        </Container>

      </Accordion>    
    </>

  )
}

export default Recipe
