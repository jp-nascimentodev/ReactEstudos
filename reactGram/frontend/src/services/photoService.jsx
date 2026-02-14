import { api, requestConfig } from "../utils/config"

//PUBLISHER AN USER PHOTO
const publishPhoto = async (data, token) => {
    const config = requestConfig("POST", data, token, true)

    try {
        const res = await fetch(api + "/photos/", config)
        const data_res = await res.json()
        return data_res
    } catch (error) {
        console.log(error)
        throw error
    }
}

//GET USER PHOTOS
const getUserPhotos = async (id, token) => {

    const config = requestConfig("GET", null, token)

    try {
        const res = await fetch(api + "/photos/user/" + id, config)
        const data = await res.json()
        return data
    } catch (error) {
        console.log(error)
        throw error
    }
}


//DELETE A PHOTO
const deletePhoto = async (id,token) =>{
    const config = requestConfig("DELETE", null, token)

    try {
        const res = await fetch(api + "/photos/" + id, config)
        const data = await res.json()
        return data
    } catch (error) {
        console.log(error)
        throw error
    }   
}   
        
//UPDATE A PHOTO
const updatePhoto = async(data, id, token) => {
    const config = requestConfig("PUT",data,token)

    try {
        const res = await fetch(api + "/photos/" + id, config)
        const data_res = await res.json()
        return data_res
    } catch (error) {
        console.log(error)
        throw error
    }   
}


//GET A PHOTO BY ID 
const  getPhoto = async(id, token)  =>{
    const config = requestConfig("GET", null, token)

    try {
        const res = await fetch(api + "/photos/" + id, config)
        const data = await res.json()
        return data
    } catch (error) {
        console.log(error)
        throw error
    }
}

//LIKE a PHOTO
const like = async (id, token) => {
    const config = requestConfig("PUT", null, token)

    try {
        const res = await fetch(api + "/photos/like/" + id, config)
        const data = await res.json()
        return data
    } catch (error) {
        console.log(error)
        throw error
    }
}

const comment = async (data, id, token) => {
    const config = requestConfig("PUT", data, token)

    try {
        const res = await fetch(api + "/photos/comment/" + id, config)
        const data_res = await res.json()
        return data_res
    } catch (error) {
        console.log(error)
        throw error
    }
}

//SEARCH PHOTO  BY TITLE
const searchPhoto = async (query, token) => {
    const config = requestConfig("GET", null, token)

    try {
        
        const res = await fetch(api + "/photos/search?q=" + query, config)
        .then((res) => res.json())
        .catch((err) => console.log(err))
        return res
    } catch (error) {
        console.log(error)
    }
}



//GET ALL PHOTOS 
const getPhotos = async (token) => {
    const config = requestConfig("GET", null, token)
    
    try {
        const res = await fetch(api + "/photos/", config)
        const data = await res.json()
        return data
    } catch (error) {
        console.log(error)
        throw error
    }
}

const photoService = {
    publishPhoto,
    getUserPhotos,
    deletePhoto,
    updatePhoto,
    getPhoto,
    like,
    comment,
    getPhotos,
    searchPhoto
}



export default photoService;