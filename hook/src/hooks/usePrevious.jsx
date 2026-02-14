import { useRef, useEffect, useDebugValue } from "react";


export const usePrevious = (value) =>{
    const ref = useRef()

    useDebugValue("----Custom Hook------")
    useDebugValue("o numero anteriro eh" + value)
    useEffect(() =>{
        ref.current = value
    })

    return ref.current
}