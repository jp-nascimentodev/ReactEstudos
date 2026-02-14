import { useState, useEffect } from "react";
import { db } from "../firebase/config";
import {doc, getDoc} from "firebase/firestore";




export const useFetchDocument = (docCollection,id) =>{

    const [document, setDocument] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(null)


    const[cancell,setCancell] = useState(false)


    useEffect(() =>{
        async function loadDocument () {
            if(cancell) return

            setLoading(true)

           try{
            const docRef = await doc(db, docCollection, id)
            const docSnap = await getDoc(docRef)

            setDocument(docSnap.data())
            setLoading(false)
           }catch(error){
            setError(error.message)
           }    

           
            
        }
        loadDocument()
    }, [docCollection, id, cancell])

    useEffect(()=>{
        return () => setCancell(true)
    },[])


    return {document,loading,error};
}
