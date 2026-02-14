import { createContext, useReducer } from "react";


export const TitleColorContext = createContext()

export const TitleColorReducer = (state,action) => {
    //switch

    switch(action.type) {
        case "RED":
            return {...state, color: "green"};
        case "GREEN":
            return {...state, color: "red"};
        default:
            return state
    }
}


export const TitleColorContextProvider = ({children}) =>{

    const [state, dispatch] = useReducer(TitleColorReducer, {color: "purple"} )

    console.log("Title  color context:", state)
    return(
        <TitleColorContext.Provider value={{...state, dispatch}}>{children}</TitleColorContext.Provider>
    )
}