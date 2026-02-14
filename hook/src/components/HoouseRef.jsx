import {useState,useRef, useEffect} from 'react'

const HoouseRef = () => {

    const numberRef = useRef(0)
    const [counter , setCounter] = useState(0)
    const [counterb , setCounterb] = useState(0)


    useEffect(() =>{
        numberRef.current = numberRef.current + 1
    })


    //USEREF E DOM
    const inputref = useRef()
    const [text, setText] = useState("")

    const handleSubmit = (e) =>{
        e.preventDefault()

        console.log(inputref)

        inputref.current.focus()
    }
  return (
    <div>
        <h2>USEREF</h2>

        <p>O componente renderizou: {numberRef.current} vezes</p>
        <p>Counter 1: {counter}</p>
        <button onClick={() => setCounter(counter +1)}>Contador A</button>

        <p>Counter 2: {counterb}</p>
        <button onClick={() => setCounterb(counterb +1)}>Contador B </button>
        {/* USEREF e DOM*/}

        <form onSubmit={handleSubmit}>
            <input type="text" ref={inputref} value={text} onChange={(e) => setText(e.target.value)} />
            <input type="submit" value="Enviar" />
        </form>
        <hr/>
    </div>
  )
}

export default HoouseRef