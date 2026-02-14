
import React ,{useContext} from 'react'
import { AppContext } from '../App';


const Context = () => {

    const deatails = useContext(AppContext);




  return (
    <div>
        {deatails && (

            <div>
                <h2>Linguagem: {deatails.language}</h2>
                <h2>Framework: {deatails.framework}</h2>
                <p>QTD: {deatails.projects}</p>
            </div>  
        )}
    </div>
  )
}

export default Context