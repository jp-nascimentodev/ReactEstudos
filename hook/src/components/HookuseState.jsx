import React from 'react'
import { useState } from 'react'
const HookuseState = () => {

    //1 useState
    let name = "Joao"
    const [usename,setUseName] = useState("Matheus")


    const changeName = () =>{
        name = "Jose Pedro"

        setUseName("Souza")
    }

    //useState e input

    const [age, setAge] = useState(18)

    const handleSubmit = (e) =>{
        e.preventDefault()
        //envio ao api

        console.log(age)
    }



  return (
    <div>
        <h2>UseState</h2>
        <p>Variavel : {name}</p>
        <p>useState : {usename}</p>
        <button onClick={changeName}>Mudar nomes</button>

        {/*useState e input*/}
        <p>Digite sua idade</p>
        <form onSubmit={handleSubmit}>
            <input type="number" name="age" value={age} onChange={(e) =>setAge(e.target.value)}/>
            <input type="submit" value="Enviar" />
        </form>

        <p>Voce tem : {age} anos</p>
        <hr />
    </div>
  )
}

export default HookuseState