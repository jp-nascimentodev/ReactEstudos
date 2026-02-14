import './Auth.css'
import { Link } from "react-router-dom"
import Message from "../../components/Message"
import { useState, useEffect } from "react"
import {useSelector, useDispatch} from "react-redux"

//REDUX
import{login, reset}  from "../../slices/authSlice"


const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const dispatch = useDispatch()

  const {loading, error} = useSelector((state) => state.auth)

  const handleSubmit = (e)=>{
    e.preventDefault( )

    const user = {
      email,
      password
    }

    dispatch(login(user))
  }

  //CLEAAN AUTH AAUTH STATES
  useEffect(() =>{
      dispatch(reset())
  }, [dispatch])

  return (
    <div id='login'>
        <h2>ReactGram</h2>

        <p className='subtitle'>Faca o login para ver o ha denovo</p>
        <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} value={email || ""}/>
        <input type="password" placeholder='Digite sua senha'   onChange={(e) => setPassword(e.target.value)} value={password || ""}/>
        {!loading && <input type="submit" value="Entrar "/>}
        {loading &&    <input type="submit" value="Aguarde" disabled/>}
        {error && <Message msg={error} type="error"/>}
        </form>

        <p>Nao tem uma conta? <Link to ="/register">Clique aqui</Link></p>
    </div>
  )
}

export default Login