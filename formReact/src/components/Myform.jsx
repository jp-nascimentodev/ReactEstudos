import { useState } from 'react'
import './Myform.css'
import { use } from 'react'

const Myform = ({user}) => {


    //6-Controledd inputs
    
    
    //Gereciamento de dados
    const[name, setname] = useState(user ? user.name : "")
    const[email , setemail] = useState(user ? user.email : "")

    const[bio, setBio] = useState("")

    const [role ,setRole] = useState("")
    const handleName = (e) => {
        setname(e.target.value)
    }

// console.log(name)
// console.log(email)

const handleSubmit = (event) =>{
    event.preventDefault();
    console.log("Enviando o formulario")
    console.log(name,email, bio, role)
    setname("")
    setemail("")
}



  return (
      <div>
        {/* Envio do form */}

        {/* 1 -CRAICAO DE FORM */}
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Nome</label>
                <input type="text" name='name' placeholder='Digite seu nome: ' onChange={handleName}  value={name}/>
                
            </div>

            {/* 2- Label envolvido */}
            <label>
                <span>Email</span>
                {/* Simplificacao do onchanfe */}
                <input type="email" name="email" placeholder='Digite seu email' onChange={(e) =>setemail(e.target.value)} value={email}/>
            </label>
            
            
            {/* TEXTAREA */}
            <label>
                <textarea name="bio" placeholder='Descricao de usuario' onChange={(e) => setBio(e.target.value)} value={bio}></textarea>
            </label>

            {/* SELECT */}
            <label>
                <span>Funcao do sistema</span>
                <select name="role" onChange={(e) => setRole(e.target.value)}>
                    <option value="user">Usuario</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Adm</option>
                    

                </select>
            </label>
            
            <input type="submit" value="Enviar" />


        </form>
    </div>
  )
}

export default Myform