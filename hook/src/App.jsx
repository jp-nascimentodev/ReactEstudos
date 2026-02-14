import './App.css'



import { useState } from 'react'
import { BrowserRouter,Routes, Route, Link } from 'react-router-dom'
//pages
import Home from './pages/Home'
import About from './pages/About'
import { HookUseContext } from './components/HookuseContext'
function App() {
  

  return (
    <>
      <HookUseContext>
              <h1>REACT HOOKS</h1>
      <BrowserRouter>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
          </ul>

          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
          </Routes>
      </BrowserRouter>
      </HookUseContext>
    </>
  )
}

export default App
