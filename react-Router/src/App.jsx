
import './App.css'
//CONFIG REACT ROUTER
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'

//PAGES
import Home from './pages/Home'
import About from './pages/About'
import NavBar from './components/NavBar'
import Product from './pages/Product'
import Info from './pages/Info'
import NotFound from './pages/NotFound'
import SearchForm from './components/SearchForm'
import Search from './pages/Search'
function App() {
 

  return (
    <>
     <h1>React</h1>
     <BrowserRouter>
        <NavBar/>
        <SearchForm/>
        <Routes>
          <Route path='/' element = {<Home/>} />
          <Route path='/about' element ={<About/>}/>
          <Route path="/products/:id" element = {<Product/>}/>
          <Route path="/products/:id/info" element = {<Info/>}/>
          <Route path='/search' element={<Search/>}/>
          <Route path='/company' element={<Navigate to={<About/>}/>}/>
          <Route path='*' element={<NotFound/>}/>
        </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
