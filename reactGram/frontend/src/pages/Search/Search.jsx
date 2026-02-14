import "./Search.css"

//HOOKS 
import { useEffect} from "react"
import { useDispatch, useSelector } from "react-redux"
import { useResetMessage } from "../../hook/useResetMessage"
import { useQuery } from "../../hook/useQuery"
//COMPONENTS
import LikeContainer from "../../components/LikeContainer"
import PhotoItem from "../../components/PhotoItem"
import { Link } from "react-router-dom"

//REDUX
import { searchPhoto, like } from "../../slices/photoSlice"

const Search = () => {

    const query = useQuery()
    const search = query.get("q")

    const dispatch = useDispatch()
    const resetMessage = useResetMessage(dispatch)

    const {user} = useSelector((state) => state.auth)
    const {photos, loading} = useSelector((state) => state.photo)

    //LOADING PHOTOS
    useEffect(() => {
        if(search){
            dispatch(searchPhoto(search))
        }
    }, [dispatch, search])

    const handleLike = (photo) => {
        dispatch(like(photo._id))
         resetMessage()
    }



  return (
    <div id="search">
      <h1>Voce esta buscando por: {search}</h1>
      {photos && photos.map((photo) =>(
        <div key={photo._id} className='photo'>

            <PhotoItem photo={photo} />
            <LikeContainer photo={photo} user={user} handleLike={handleLike} />
            <Link to={`/photos/${photo._id}`} className='btn'>Ver detalhes</Link>
          </div>
      ))}
      {photos && photos.length === 0 && (
          <h2>Não há fotos publicadas, {" "}
            <Link to={`/users/${user._id}`}>Clique aqui</Link>
          </h2>
        )}
    </div>
  )
}

export default Search