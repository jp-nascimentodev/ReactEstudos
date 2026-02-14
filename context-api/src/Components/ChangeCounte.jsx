import { useContext } from "react";
import CounterContext from "../Context/CounterContext"


const ChangeCounter = () =>{

    const {counter,setCounter} = useContext(CounterContext)

    return(
        <>
        <button onClick={() => setCounter(counter+1)}>Adicionar o valor</button>
        </>
    )
}

export default ChangeCounter