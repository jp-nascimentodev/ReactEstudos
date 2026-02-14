import React from 'react'
// import { useContext} from 'react'
// import CounterContext from '../Context/CounterContext'
import ChangeCounter from '../Components/ChangeCounte'
//Refatorando com o hook
import {useCounterContext}  from "../hooks/useCounterContext"

//CONTEXT MAIS COMPLEXO

import { useTitleColorContext } from '../hooks/useTitleColorContext'
const Home = () => {

    // const {counter} = useContext(CounterContext)

    const {counter}  = useCounterContext()

    const {color, dispatch} = useTitleColorContext()
    

    const setTitleColor = (color) =>{
        dispatch({type: color})
    }
    return (
        <div>
            <h1 style={{color:color}}>Home</h1>
            
            <p>Valor do contador: {counter}</p>
        {/*ALTERANDO O VALOR DO Contexto*/} 

            <ChangeCounter/>

            <div>
                <button onClick={() => setTitleColor("RED")}>Vermelho</button>
                <button onClick={() => setTitleColor("GREEN")}>Azul</button>
            </div>
        </div>
  )
}

export default Home