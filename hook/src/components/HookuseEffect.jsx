import React, { useEffect,useState } from 'react'

const HookuseEffect = () => {

    //useEffect sem dependencia

    useEffect(()=>{
        console.log('oi')
    })

    //useEffect com dependencia VAZIA
    useEffect(()=>{

        console.log("SEREI EXECUTADO APENAS UMA VEZ")

    },[])

    //CLEANUP useEEFFECT


    //useEffect com array dependencia
    const [anotherNumber, setAnotherNumber] = useState(1)

    useEffect(() =>{

        console.log("Sou executado apenas quando another number muda")


    },[anotherNumber])


        //CLEANUP useEEFFECT
         useEffect(() =>{


        // const time = setTimeout(() => {
        //     console.log("ola mundo")
        //     // setAnotherNumber(1+anotherNumber)
        // }, 2000);

        //  return () => clearTimeout(time)

        },[anotherNumber])


    const [number, setNumber] = useState(0)

    const sumOne = () =>{
        setNumber(1+number)
    }
  return (
    <div>
        <hr />
        <h2>Use effect</h2>
        <p>Number: {number}</p>
        <button onClick={sumOne}>Executar</button>
        <p>ANOTHER NUMBER: {anotherNumber}</p>
        <button onClick={()=> setAnotherNumber( anotherNumber+1)}>Mudar Another number </button>
        <hr />
    </div>
  )
}

export default HookuseEffect