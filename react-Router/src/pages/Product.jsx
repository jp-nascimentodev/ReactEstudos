import { useParams,Link } from "react-router-dom"
import { useFetch } from "../hooks/useFetch"

const Product = () => {

    const {id} = useParams()

    const url = "http://localhost:3000/products/" + id

    const {data : product, loading, error } = useFetch(url)

  
    
    //carregamento de dado Individual
  return (
   <div>
    <h1>Id do produto {id}</h1>


    {error && <p>Ocorreu um erro</p>}
    {loading && <p>Carregando...</p>}
    {product &&(
        <div>
            <h1>{product.name}</h1>
            <p>R${product.price}</p>
            {/*Mested rouite */}
            <Link to= {`/products/${product.id}/info`}>Mais informacoes</Link>
        </div>
    )}
   </div>
  )
}

export default Product