
import styles from "./EditPost.module.css"

import { useState, useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthValue } from '../../context/AuthContext'
import { useInsertDocument } from '../../hooks/useInsertDocument'
import {useFetchDocument} from '../../hooks/useFetchDocument'
import { useParams } from 'react-router-dom'
import { useUpdatedDocument } from "../../hooks/useUptadeDocument"


const EditPost = () => {
  
    const {id} = useParams()
    const {document: post} = useFetchDocument("posts", id)

    const [title, setTitle] = useState("")
    const [image, setImage] = useState("")
    const [body, setBody] = useState("")
    const [tags,setTags] = useState([])
    const [formError, setFormError] = useState("")


    useEffect(()=>{

        if(post){
            setTitle(post.title)
            setBody(post.body)
            setImage(post.image)
            
            const textTags = post.tagsArray.join(", ")

            setTags(textTags)
        }


    },[post])


    const navigate = useNavigate()

    const {user} = useAuthValue()
    const {updateDocument, response} = useUpdatedDocument("posts")
  

    
    const  handleSubmit = (e) =>{
        e.preventDefault()
        setFormError("")


     
            //VALIDANDOA  URL IMAGE
            try {
                new URL(image)
            } catch (error) {
                setFormError("A IMAGEM PRECISA SER UMA URL")
            }
            //ARRAY DE TAGS
            const  tagsArray = tags.split(",").map((tag) => tag.trim().toLowerCase())

            //Chegar todos os valores
            if(!title || !image || !tags || !body){
                setFormError("Por favor, preencha todos os campos!")
            }

            if(formError){return}


        const  data = {
            title,
            image,
            body,
            tagsArray,
            uid : user.uid,
            createdBy: user.displayName
        }

        updateDocument(id,data)

        //redirect 
        navigate("/dashboard")
    }


    return (
    <div className={styles.edit_post}>
        {post &&(
            <>
            <h2>Editar post</h2>
        <p>Escreva sobre o  que quiser e compartilhe o seu conhecimento</p>

        <form onSubmit={handleSubmit}>

        <label>
            <span>Titulo:</span>
            <input type="text" name="title" 
            required placeholder='Nome do titulo'
             onChange={(e) => setTitle(e.target.value)} value={title}/>
        </label>


        <label>
            <span>URL IMAGEM:</span>
            <input type="text" name="image" 
            required placeholder='insirir imagem'
             onChange={(e) => setImage(e.target.value)} value={image}/>
        </label>
            <p className={styles.preview}>PREVIEW DA IMAGEM ATUAL:</p>
            <img src={post.image} alt={post.title}  className={styles.image_preview}/>

        <label>
            <span>Conteudo:</span>
            <textarea name="body" required placeholder='Insira o conteudo do posto' onChange={(e) =>setBody(e.target.value)} value={body} ></textarea>
        </label>


        <label>
            <span>Tags:</span>
            <input type="text" name="tags" 
            required placeholder='insere as tags separadas por virgulas'
             onChange={(e) => setTags(e.target.value)} value={tags}/>
        </label>

        

            {!response.loading && <button className='btn'>Editar</button>}
            {response.loading && <button className='btn' disabled>Aguarde..</button>}
            {response.error && <p className="error"> {response.error}</p>}  
            {formError && <p className="error"> {formError}</p>} 

        </form>
            </>
        )}


    </div>
  )
}

export default EditPost