import styles from "./Home.module.css"

//hoooks
import { useNavigate, Link } from "react-router-dom"
import { useState } from "react"
import { useFetchDocuments } from "../../hooks/useFechtDocuments"
import PostDetails from "../../components/PostDetails"

//Components

const Home = () => {

  const [query, setQuery] = useState("")
  const {documents: posts, loading} = useFetchDocuments("posts")

  const navigate = useNavigate()
  const handleSubmit = (e) =>{
    e.preventDefault()

    if(query){
      return navigate(`/search?q=${query}`)
    }
  }


  return (
      <div className={styles.home}>
        <h1>Veja nosso posts mais recentes</h1>
          <form  className={styles.search_form} onSubmit={handleSubmit}>
              <input type="text" placeholder="Ou busque por tags..."  onChange={(e) =>  setQuery(e.target.value)}/>
              <button className="btn btn-dark">Pesquisar</button>
          </form>

        <div>
          {loading && <p>Carregando</p>} 
          {posts && posts.map((post) =>
            <PostDetails key={post.id} post={post}/>

          )}
          {posts && posts.length === 0 && (
            <div className={styles.noposts}> 
                  <p>Nao foi encontrado posts</p>
                  <Link to={"/posts/create"} className="btn">Criar primeiro post</Link>
            </div>
          )}
        </div>

      </div>
  )
}

export default Home