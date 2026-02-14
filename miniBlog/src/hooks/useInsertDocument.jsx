import { useState,useEffect, useReducer } from "react";
import {db} from '../firebase/config'
import { collection,addDoc,Timestamp } from "firebase/firestore";
import { type } from "firebase/firestore/pipelines";


const initialState = {
    loading: null,
    error: null
}

const insertReducer = (state,action) =>{



    switch(action.type){

        case "LOADING":
            return{ loading:  true, error: null}
        case "INSERTED_DOC":
            return{loading: false, error: null}
        case "ERROR":
            return {loading : false, error: action.payload}
        default:
            return state

    }
}


export const useInsertDocument = (docCollection) =>{



    const [response, dispatch] = useReducer(insertReducer, initialState)

    //deal memory leak
    const[cancell,setCancell] = useState(false)

    const checkCancellBeforeDispatch = (action) =>{
        if(!cancell){
            dispatch(action)
        }
    }

    const insertDocument  = async(document) =>{

         checkCancellBeforeDispatch({
                type: "LOADING",
                payload: insertDocument
            })


        try{
            const  newDocument = {...document, createdAt :  Timestamp.now()}
            const  insertedDcoument = await   addDoc(
                collection(db, docCollection),
                newDocument
            )
            checkCancellBeforeDispatch({
                type: "INSERTED_DOC",
                payload: insertDocument
            })
        }catch(error){

             checkCancellBeforeDispatch({
                type: "ERROR",
                payload: error.message
            })
        }
    }


    useEffect(() =>{
        return   ()  => setCancell(true)
    }, [])

    return {insertDocument, response}
}