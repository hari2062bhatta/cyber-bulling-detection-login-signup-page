import Register from "./Home/Register"
import Login from "./Home/Login"
import Dashboard from "./Home/Dashboard"
import {BrowserRouter , Routes,Route} from "react-router-dom"
function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login></Login>}></Route>
      <Route path="register" element={<Register></Register>}></Route>
      <Route path="Dashboard" element={<Dashboard></Dashboard>}></Route>
    </Routes>
    </BrowserRouter>
     </>
  )
}

export default App
