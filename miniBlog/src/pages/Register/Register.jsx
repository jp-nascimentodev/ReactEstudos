import {useState, useEffect} from 'react'
import styles from "./Register.module.css"
import { useAuthentication } from '../../hooks/useAuthetication'
const Register = () => {


    const [displayName, setDisplayName] = useState("")
    const [email, setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const[error,setError] = useState("")

    const {createrUser,error: authError, loading} = useAuthentication()

    const handleSubmit = async (e) => {
        e.preventDefault()



        setError("")
        const user ={
            displayName : displayName,
            email:email,
            password: password
        }

        if(password !== confirmPassword){
            setError("As senhas precisam  ser iguais")
            return
        }

        const res = await createrUser(user)

        console.log(user)
    }

    useEffect(() =>{

        if(authError){
            setError(authError)
        }

    },[authError])



  return (
    <div className={styles.register}>
        <h1>Cadastra-se</h1>
        <p>Crie seu usuario e compartilhe suas historias</p>
        <form onSubmit={handleSubmit}>
            <label>
                <span>Nome:</span>
                <input type="text" name="dispalyname"  placeholder='Nome do usuario' required
                    value={displayName} onChange={(e) => setDisplayName(e.target.value)}
                />
            </label>

            <label>
                <span>Email:</span>
                <input type="email" name="email"  placeholder='Email do usuario' required
                    value={email} onChange={(e) => setEmail(e.target.value)}
                />
            </label>

            <label>
                <span>Senha</span>
                <input type="password" name="password"  placeholder='Insira senha do usuario' required
                    value={password} onChange={(e) => setPassword(e.target.value)}
                />
            </label>
            <label>
                <span>Confirma a senha</span>
                <input type="password" name="confirmPassword"  placeholder='Confirma a sua senha' required
                    value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                />
            </label>
            {!loading && <button className='btn'>Cadastrar</button>}
            {loading && <button className='btn' disabled>Aguarde..</button>}
            {error && <p className="error"> {error}</p>}
        </form>
    </div>
  )
}

export default Register