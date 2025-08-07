import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import 'bootstrap/dist/css/bootstrap.min.css'


import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'

import HomeScreen from './screens/HomeScreen.tsx'
import AddRecipeScreen from './screens/AddRecipeScreen.tsx'
import EditRecipeScreen from './screens/EditRecipeScreen.tsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={ <App /> }>
      <Route index={true} path='/' element={ <HomeScreen /> }/>
      <Route path='/addRecipe' element={ <AddRecipeScreen /> }/>
      <Route path='/editRecipe/:id' element={ <EditRecipeScreen /> }/>
    </Route>
  )
)


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
