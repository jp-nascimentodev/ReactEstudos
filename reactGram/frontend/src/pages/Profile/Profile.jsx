import "./Profile.css"

import { uploads } from "../../utils/config"
import { Link, useParams } from "react-router-dom"
import { BsFillEyeFill, BsPencilFill, BsXLg } from "react-icons/bs"


//HOOKS
import { useState, useEffect, useRef } from "react"
import { useSelector, useDispatch } from "react-redux"

//REDUX
import { getUserDetails, resetMessage as resetUserMessage } from "../../slices/UserSlice"
import { publishPhoto, resetMessage, getUserPhotos, deletePhoto, updatePhoto} from "../../slices/photoSlice"

//COMPONENTS
import Message from "../../components/Message"

const Profile = () => {

    const { id } = useParams()
    const dispatch = useDispatch()


    const { user, loading } = useSelector((state) => state.user)
    const { user: userAuth } = useSelector((state) => state.auth)
    const { photos, loading: loadingPhoto, message: messagePhoto, error: errorPhoto } = useSelector((state) => state.photo)

    const [title, setTitle] = useState("")
    const [image, setImage] = useState("")

    const [editTitle, setEditTitle] = useState("")
    const [editId, setEditId] = useState("")
    const [editImage, setEditImage] = useState("")  
    //NEW FFOOMR AND AND EDIT FORM REFS
    const newPhotoForm = useRef()
    const editForm = useRef()

    //LOAD YSER DATA
    useEffect(() => {
        dispatch(getUserDetails(id))
        dispatch(getUserPhotos(id))
    }, [dispatch, id])


    const resetComponentsMessage =  () => {
        setTimeout(() => {
            dispatch(resetMessage())
            dispatch(resetUserMessage())
        }, 2000)
    }

    const handleFile = (e) => {
        //IMAGEM PREVIEW
        const image = e.target.files[0]

        setImage(image)
        //UPTADE IMAGE STATE

    }



    const submitHandle = (e) => {
        e.preventDefault()
        const photoData = {
            title,
            image,
        }

        //build form data
        const formData = new FormData()
        formData.append("title", photoData.title)
        formData.append("image", photoData.image)

        dispatch(publishPhoto(formData))
        setTitle("")

        resetComponentsMessage()
    }

    //DELETE A PHOTO
    const handleDelete = (id) => {
        dispatch(deletePhoto(id))
        resetComponentsMessage()
    }

//SHOR OR HIDE  FORMS
const hideOrShowForms = () =>{
    newPhotoForm.current.classList.toggle("hide")
    editForm.current.classList.add("hide")
}


//UPDATE A PHOTO
const handleUpdate = async (e)=>{
    e.preventDefault()
    
    const photoData = {
        title: editTitle,
        id: editId
    }
    await dispatch(updatePhoto(photoData))

    resetComponentsMessage()

    // Reload photos to reflect changes
    dispatch(getUserPhotos(id))

    // Close edit form
    editForm.current.classList.add("hide")
    newPhotoForm.current.classList.remove("hide")
}
//OPEN EDIT FORM
const handleEdit = (photo) => {
    if (editForm.current.classList.contains("hide")) {
        editForm.current.classList.remove("hide")
        newPhotoForm.current.classList.add("hide")
    }

    setEditId(photo._id)
    setEditTitle(photo.title)
    setEditImage(photo.image)
}


const handleCancelEdit = (e) =>{
    e.preventDefault()
    hideOrShowForms()
}

    if (loading) {
        return <p>Carregando...</p>
    }

    if (!user || !user._id) {
        return <p>Usuário não encontrado</p>
    }

    return (
        <div id="profile">
            <div className="profile-header">
                {user.profileImage && (
                    <img src={`${uploads}/users/${user.profileImage}`} alt={user.name} />
                )}

                <div className="profile-description">
                    <h2>{user.name || "Sem nome"}</h2>
                    <p>{user.bio || "Sem bio"}</p>
                </div>
                {id === userAuth._id && (
                    <>
                        <div className="new-photo" ref={newPhotoForm}>
                            <h3>Compartilhe algum momento seu: </h3>
                            <form onSubmit={submitHandle}>
                                <label>
                                    <span>Titulo para foto</span>
                                    <input type="text" placeholder="Insira um titulo" onChange={(e) => setTitle(e.target.value)} value={title || ""} />
                                </label>

                                <label>
                                    <span>Imagem:</span>
                                    <input type="file" onChange={handleFile} />
                                </label>

                                {!loadingPhoto && <input type="submit" value="Postar" />}
                                {loadingPhoto && <input type="submit" value="Aguarde" disabled />}
                            </form>
                        </div>

                        <div className="edit-photo hide" ref={editForm}>
                            <p>Editar foto</p>
                            {editImage && (
                                <img src={`${uploads}/photos/${editImage}`} alt={editTitle}/>
                            )}

                            <form onSubmit={handleUpdate}>
                            
                                 <span>Titulo para foto</span>
                                    <input type="text"  onChange={(e) => setEditTitle(e.target.value)} value={editTitle || ""} />
                              

                                 
                                <input type="submit" value="Atualizar" />
                                <button className="cancel-btn" onClick={handleCancelEdit}>Cancelar edicao</button>
                            </form>
                        </div>
                        {errorPhoto && <Message msg={errorPhoto} type="error" />}
                        {messagePhoto && <Message msg={messagePhoto} type="sucesso" />}
                    </>
                )}

                <div className="user-Photos">
                    <h2>Fotos Publicadas</h2>
                    <div className="photos=container">
                        {photos && photos.map((photo)=>(
                            <div className="photo" key={photo._id}>
                                {photo.image && (<img src={`${uploads}/photos/${photo.image}`}  alt={photo.title}/>)}
                                
                                {id === userAuth._id ? (
                                    <div className="actions">
                                        <Link className= "btn" to={`/photos/${photo._id}`}><BsFillEyeFill /></Link>
                                        <BsPencilFill onClick={() => handleEdit(photo)} />
                                        <BsXLg onClick={() => handleDelete(photo._id)} />
                                    </div>
                                ) 
                                : (<Link className= "btn" to={`/photos/${photo._id}`}>Veja mais...</Link>)}
                            </div>
                        ))}
                        {photos.length === 0 && <p>Esse usuário ainda não publicou nenhuma foto</p>}
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Profile