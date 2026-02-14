import { requestConfig, api} from "../utils/config";

//REGISTER
const register = async(data) =>{
    const config = requestConfig("POST", data)

    try {
        const res = await fetch(api + "/users/register", config)
        .then((res) => res.json())
        .catch((err) => err)
        
        if(res){
            localStorage.setItem("user", JSON.stringify(res))
        }

        return res
        
    } catch (error) {
        console.log(error)
    }

   

}

//LOGOUT AN USER

const logout = () =>{
    localStorage.removeItem("user")
}

//SIGN IN AN USER
const login = async(data) =>{
    const config = requestConfig("POST", data)
    
    try {
        const res = await fetch(api + "/users/login", config)
        .then((res) => res.json())
        .catch((err) => err)

        if(res){
            localStorage.setItem("user", JSON.stringify(res))
        }

        return res
    }catch(error){

    }    
}





const authService = {
    register,
    logout,
    login
}

export default authService
