import {useLayoutEffect, useEffect, useState} from 'react'

const HookuseLayoutEffect = () => {
    const [name, setName] = useState("jose")

    useEffect(()=>{
        console.log("2")
        setName("joao")
    },[])

    useLayoutEffect(()=>{
        console.log("1")
        setName("outro nome")
    },[])

    console.log(name)

    


  return (
    <div>
        <h2>UseLayoutEfefect</h2>
        <p>Nome: {name}</p>
    </div>
  )
}

export default HookuseLayoutEffect