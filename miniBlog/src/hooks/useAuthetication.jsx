import{db} from "../firebase/config"

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    signOut
} from 'firebase/auth';

import { useState, useEffect } from 'react'
import { data } from "react-router-dom";


export const useAuthentication = () =>{
    const[error,setError] = useState(null)
    const[loading, setLoading] = useState(false)


    //CLEANUP
    //DEAL WUITH MEMORY LEAK

    const [cancelled, setCanceled]= useState(false)

    const auth = getAuth()

    function checkIfIsCancel(){
        if(cancelled){
            return
        }
    
    }

    const createrUser = async (data) =>{
        checkIfIsCancel()

        setLoading(true)

        try {
            const {user} =  await createUserWithEmailAndPassword(
                auth,
                data.email,
                data.password
            )

            await updateProfile(user,{
                displayName:  data.displayName
            })

            return user
        } catch (error) {
            console.log(error.message)
            console.log(typeof error.message)

            let  systemErrorMessage

            if(error.message.includes('Password')){
                systemErrorMessage = "A senha deve conter  pelo menos  6 caracteres"
            }else if (error.message.includes("email-already")){
                systemErrorMessage  = "E-mail Ja  cadastrado"
            }else{
                systemErrorMessage =    "Ocorreu um    erro, entra mais  tarde"
            }

            setError(systemErrorMessage)
        }

        setLoading(false)
    }



    const logout = () =>{

        checkIfIsCancel()

        signOut(auth)
    }

    const login = async (data) => {
    // checkIfIsCancel() -> Não adianta chamar aqui se ele não para o fluxo
    
    // Verifica cancelamento ANTES de iniciar
    if (cancelled) return;

    setLoading(true)
    setError(null) // Melhor usar null para limpar

    try {
        await signInWithEmailAndPassword(auth, data.email, data.password)
        
        if (!cancelled) {
            setLoading(false)
        }
    } catch (error) {
        if (cancelled) return; 

        console.log(error.message); 
        
        let systemErrorMessage

        if (error.message.includes("user-not-found")) {
            systemErrorMessage = "Usuário não encontrado."
        } else if (error.message.includes("wrong-password")) {
            systemErrorMessage = "Senha incorreta."
        } else if (error.message.includes("invalid-credential")) { 
            // Tratamento para nova mensagem de erro do Firebase
            systemErrorMessage = "Email ou senha incorretos."
        } else {
            systemErrorMessage = "Ocorreu um erro, tente mais tarde."
        }

        setError(systemErrorMessage)
        setLoading(false)
    }
}


    useEffect(() =>{
        return ()  => setCanceled(true)
    },[])


    return{
        auth,
        createrUser,
        error,
        loading,
        logout,
        login
    }
}