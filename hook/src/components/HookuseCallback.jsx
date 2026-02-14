import React from 'react'
import { useCallback, useState } from 'react'
import List from './List'
const HookuseCallback = () => {

    const [counter, setCounter] = useState(0)
    
    const getItems = useCallback(()=>{
        return["a","b","c","d"]
    },[])
  return (
    <div>
        <h2>useCallback</h2>
        <List getItems={getItems}/>
        <button onClick={() => setCounter(counter+1)}>Alterar</button>
        <p>{counter}</p>
         <hr/>    
    </div>
  )
}

export default HookuseCallback