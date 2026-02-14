import './Home.css'


//COMPONENTS 
import LikeContainer from '../../components/LikeContainer'
import {Link} from 'react-router-dom'
import PhotoItem from '../../components/PhotoItem'
//HOOKS
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {useResetMessage} from '../../hook/useResetMessage'
//REDUX
import {getPhotos, like} from '../../slices/photoSlice'
const Home = () => {

  const dispatch = useDispatch()
  const resetMessage =  useResetMessage(dispatch)
  const {user} = useSelector((state) => state.auth)
  const {photos, loading} = useSelector((state) => state.photo)
  
  //LOAD ALL PHOTOS
  useEffect(() => {
    dispatch(getPhotos())
  }, [dispatch])

  const handleLike = (photo) => {
    dispatch(like(photo._id))
     resetMessage()
  }

  if(loading) {
    return <p>Carregando...</p>
  }

  return (
    <div id='home'>
        {photos && photos.map((photo) => (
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

export default Home