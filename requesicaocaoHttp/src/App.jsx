import { useState,useEffect } from 'react'
import './App.css'




//CUSTOM HOOK
import { useFetch } from './hooks/useFetch'

//REFATORANDO POST



const url = "http://localhost:3000/products"
function App() {


  const {data: items, httpConfig, loading, error} = useFetch(url)


  const[products,setProducts] = useState([])
  const[name, setName] = useState("")
  const[price,setPrice] = useState("")
  //RESGATANDO DADOS 
  // useEffect( () =>{

  //   const fecthProducts = async () =>{
  //     try{
  //       const res = await fetch(url)
  //       const data = await res.json()
  //       setProducts(data)
  //     }
  //     catch(error){
  //       console.log("ERRO AO PROCUARAR PRODUTOS: ", error)
  //     }

  //   }
  //   fecthProducts()

  // },[])


  //ADICIONAR PRODUTOS

const remove = async (e) => {
  e.preventDefault()

  const product = {
    name,
    price
  }
}


  const handleSubmit = async (e) =>{
    e.preventDefault()
    const product = {
      name,
      price,
    }
    // const res = await fetch (url, {
    //   method: "POST",
    //   headersd: {
    //     "Content-Type" : "application/json"
    //   },
    //   body:JSON.stringify(product),
    // })

    // const addProduct =  await res.json()

    // //CARREGAMENTO DINAMICO
    // setProducts((prevProducts) => [...prevProducts,addProduct])

    //REFATORANDO O POST
    httpConfig(product, "POST")

    setName("")
    setPrice("")
  }
  return (
    <>
    <h1>Lista de Produtos</h1>

    
    {loading && <p>Carregando ...</p>}
    {error && <p>{error}</p>}
    {!loading &&   <ul>
      {items && items.map((product) =>(
        <li key={product.id}>{product.name} - R${product.price} 
          <button  onClick={remove}  style={{margin: "10px" ,  backgroundColor: "gray", borderRadius: "15px"}}>Remover</button>
        </li>
      ))}
    </ul>}

    <div className="add-product">
        <form onSubmit={handleSubmit}>
          <label>
            Nome:
            <input type="text" value={name}  name="name" onChange={(e) => setName(e.target.value)}/>
          </label>

           <label>
            Preco
            <input type="number" value={price}  name="price" onChange={(e) => setPrice(e.target.value)}/>
          </label>
          
            {loading && <input type="submit" disabled value="Aguarde" />}
           {!loading && <input type="submit" value="Criar" />}

        </form>
    </div>
    </>
  )
}

export default App
