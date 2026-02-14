import { useState } from 'react'
import './App.css'
import CarDetails from './components/CarDetails'

function App() {
  const  carros =[{
    modelo: "Marea Turbo",
    marca: "Fiat",
    ano: "1999"
  }, {
    modelo: "Fusca",
    marca: "Volsk",
    ano: "1980"
  },{
    modelo: "Kia",
    marca: "Ford",
    ano: "2006"
  }]

  return (
    <>
     <h1>CARROS</h1>

     {carros.map((carro)=>(
      <div key={carro.id} className='cardApp'>

        <CarDetails  marca ={carro.marca} modelo = {carro.modelo} ano={carro.ano}/>
      </div>
     ))}
    </>
  )
}

export default App
