import {Navbar, Container, Nav, Button} from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FaPlus } from 'react-icons/fa'

const Header = () => {
  return (
    <Navbar bg='dark' sticky='top' className='shadow'>
      <Container>
        <Navbar.Brand as={Link} to={'/'} className='text-light'>
          <h3 className='fw-normal'>Recipe Book</h3>
        </Navbar.Brand>
        <Nav>
          <Nav.Link as={Link} to='/'>
            <Button variant='primary'>
              Recipes
            </Button>
          </Nav.Link>
          <Nav.Link as={Link} to='/addRecipe'>
            <Button variant='secondary' className='d-flex justify-content-center align-items-center gap-1'>
                <FaPlus size={14}/>
                Recipe
            </Button>
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default Header
