import { Outlet } from "react-router-dom"
import Header from "./components/Header"
import { ToastContainer } from "react-toastify"

const App = () => {
  return (
    <div>
      <Header />
      <Outlet />
      <ToastContainer />
    </div>
  )
}

export default App
