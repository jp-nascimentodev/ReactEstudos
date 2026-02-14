import { useState, useEffect } from "react";


//4 CUSTOM HOOK

//Refatorando o POST



export const useFetch = (url) =>{
    const [data,setData] = useState(null)



    //REFATORANDO O POST
    const [config,setConfig] = useState(null)
    const [method, setMethod] = useState(null)
    const [callFetch, setCallFetch] = useState(false)


    const [loading,setLoading] = useState(false)

    const [error, setError] = useState(null)

    const [itemId,setItemId] = useState(null)

    const httpConfig = (data, method) => {
        if(method == "POST"){
            setConfig({
                method,
                headers: {
                    "Content-Type": "application/json"

                },
                body : JSON.stringify(data)
            })
           
        }
        if(method == "DELETE"){
            setConfig({
                method,
                headers: {
                    "Content-Type": "application/json"

                }
                
            })
        }
        setMethod(method)
        setItemId(data)
    }
    useEffect(() =>{

        const fetchData = async () => {

            setLoading(true)
            try{
                const res = await fetch (url)
                const json = await res.json()
                setData(json)

            }catch(error){
                setError("HOUVE UM ERRO AO CARREGAR OS DADOS")
            }




            setLoading(false)
        }
        fetchData()
    },[url, callFetch])


    //REFATORANDO O POST 
    useEffect(() =>{
        
        const httpRequest = async () =>{

            if(method == "POST"){
                let fetchOpitons = [url,config]
                const res = await fetch(...fetchOpitons)

                const json =  await res.json()

                setCallFetch(json)
            }
        }
        httpRequest()
        }, [config, method,url] )

        


    return {data,httpConfig, loading, error}
}