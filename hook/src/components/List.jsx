import {useState,useEffect} from 'react'

const List = ({getItems}) => {
    const [myItems, setMyitems] = useState([])

    useEffect(() =>{
        
        setMyitems(getItems())
    },[getItems])


  return (
    <div>
        {myItems && myItems.map((item) =>(
            <p key={item}>{item}</p>
        ))}
    </div>
  )
}

export default List