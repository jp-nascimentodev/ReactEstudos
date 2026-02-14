import { useContext} from "react";
import { TitleColorContext } from "../Context/TitleContext";


export const useTitleColorContext = () => {

    const context = useContext(TitleColorContext)
    if(!context){
        console.log("Contexto nao encontrado")
    }

    return context
}