import { useSearchParams, Link } from "react-router-dom"
import { useFetch } from "../hooks/useFetch"

const Search = () => {
  const [searchParams] = useSearchParams()


  const query = searchParams.get("q")

  
  // Isso é mais garantido que usar apenas "q="
  const url = "http://localhost:3000/products?name_like=" + query

  console.log("URL gerada para busca:", url)
  
  const {data: items, loading, error} = useFetch(url)

  return (
    <div>
        <h1>Resultados para: {query}</h1>
        <ul className="products">
            {loading && <p>Carregando...</p>}
            {error && <p>{error}</p>}
            
            {items && items.map((item) => (
                <li key={item.id}>
                    <h2>{item.name}</h2>
                    <p>R$: {item.price}</p>
                    <Link to={`/products/${item.id}`}>Detalhes</Link>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default Search