import "./Photo.css"
import { uploads } from "../../utils/config"

//components
import Message from "../../components/Message"
import { Link } from "react-router-dom"
//HOOKS
import { useState, useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import {useParams} from "react-router-dom"
//REDUX
import { getPhoto,like, comment} from "../../slices/photoSlice"
import PhotoItem from "../../components/PhotoItem"
import LikeContainer from "../../components/LikeContainer"
import { useResetMessage } from "../../hook/useResetMessage"
//REDUX

const Photo = () => {

    const {id} = useParams()
    const dispatch = useDispatch()

    const resetMessage = useResetMessage(dispatch)

    const {user} = useSelector((state) => state.auth)
    const {photo, loading, error, message} = useSelector((state) => state.photo)

    //COMENTARTIOS
    const [commentText, setCommentText] = useState("")

    //LOAD PHOTO DATA
    useEffect(() => {
        dispatch(getPhoto(id))
    }, [dispatch, id])

    //LIKE E COMENTARIO
    const handleLike = () => {

        dispatch(like(photo._id))
        resetMessage() 

    }

    const handleComment = (e) => {
        e.preventDefault()
        const commentData = {
            comment: commentText,
            id: photo._id
        }

        dispatch(comment(commentData))
        setCommentText("")
        resetMessage()
    }

    if(loading){
        return <p>Carregando...</p>
    }

  return (
    <div id="photo">
        <PhotoItem photo={photo}/>
        <LikeContainer photo={photo} user={user} handleLike={handleLike}/>
        <div className="message-container">
            {error && <Message msg={error} type="error"/>}
            {message && <Message msg={message} type="success"/>}
        </div>

        <div className="comments">
            {photo.comments && (
                <>
                    <h3>Comentarios: ({photo.comments.length})</h3>
                    <form onSubmit={handleComment}>
                        <input
                            type="text"
                            placeholder="Insira seu comentario..."
                            onChange={(e) => setCommentText(e.target.value)}
                            value={commentText || ""}
                        />
                        <input type="submit" value="Enviar" />
                    </form>
                    {photo.comments.length === 0 && <p>Não há comentarios ainda...</p>}
                    {photo.comments.length > 0 && photo.comments.map((comment) => (
                        <div className="comment" key={comment.comment}>
                            <div className="author">
                                {comment.userImage && (
                                    <img src={`${uploads}/users/${comment.userImage}`} alt={comment.userName} />
                                )}
                                <Link to={`/users/${comment.userId}`}>{comment.userName}</Link>
                            </div>
                            <p>{comment.comment}</p>
                        </div>
                    ))}
                </>
            )}
        </div>
    </div>
  )
}

export default Photo