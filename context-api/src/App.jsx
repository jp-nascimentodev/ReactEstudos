import { BrowserRouter, Routes,Route} from "react-router-dom"
import Home from "./pages/Home.jsx"
import About from "./pages/About"
import Contact from "./pages/Contact"
import NavBar from "./Components/NavBar"


function App() {
  

  return (
    <>
      <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path="/" element = {<Home/>}/>
          <Route path="/about" element = {<About/>}/>
          <Route path="/contact" element = {<Contact/>}/>
        </Routes>
      
      
      </BrowserRouter>
       
      
    </>
  )
}

export default App
