import { useState } from 'react'



const State = () =>{
    
    const [text, setText] = useState<string>('')
    
    
    return(
        <div>
            <p>texto: {text}</p>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)}/>
        </div>
    )
}

export default State