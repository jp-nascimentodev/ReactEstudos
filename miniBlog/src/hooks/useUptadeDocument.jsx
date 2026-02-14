
import { useState, useEffect, useReducer } from "react";
import { db } from '../firebase/config';
import { updateDoc, doc } from "firebase/firestore";

const initialState = {
    loading: null,
    error: null
}

const updatedReducer = (state, action) => {
    switch(action.type){
        case "LOADING":
            return{ loading: true, error: null}
        case "UPDATED_DOC":
            return{ loading: false, error: null}
        case "ERROR":
            return { loading: false, error: action.payload}
        default:
            return state
    }
}

export const useUpdatedDocument = (docCollection) => {

    const [response, dispatch] = useReducer(updatedReducer, initialState)

    // deal memory leak
    const [cancell, setCancell] = useState(false)

    const checkCancellBeforeDispatch = (action) => {
        if(!cancell){
            dispatch(action)
        }
    }

    // CORREÇÃO 1: Nome da função corrigido de uptade para update
    const updateDocument = async(id, data) => {

         checkCancellBeforeDispatch({
                type: "LOADING",
            })

        try{
            // Nota: certifique-se que 'uid' está acessível aqui ou remova se não for usar no doc()
            // O doc geralmente pede: doc(db, collection, id)
            const docRef = await doc(db, docCollection, id) 

            const updatedDocument = await updateDoc(docRef, data)

             // CORREÇÃO 2: Removido o 'Dispatch' duplicado no final do nome da função
             checkCancellBeforeDispatch({
                type: "UPDATED_DOC",
                payload: updatedDocument
            })
        } catch(error){

             checkCancellBeforeDispatch({
                type: "ERROR",
                payload: error.message
            })
        }
    }

    useEffect(() => {
        return () => setCancell(true)
    }, [])

    // CORREÇÃO 3: Retornando o nome correto
    return { updateDocument, response }
}