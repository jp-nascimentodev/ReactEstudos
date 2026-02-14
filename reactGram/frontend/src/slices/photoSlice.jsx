import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import photoService from "../services/photoService"

const initialState = {
    photos: [],
    photo: {},
    error: false,
    sucess: false,
    loading: false,
    message: null
}

//PUBLISH  USER PHOTO
export const publishPhoto = createAsyncThunk("photo/publiish", async (photo, thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token
    const data = await photoService.publishPhoto(photo, token)

    //CHECK FOR ERROR
    if (data.errors) {
        return thunkAPI.rejectWithValue(data.errors[0])
    }

    return data
})

export const getUserPhotos = createAsyncThunk("photo/userPhotos", async (id, thunkAPI) => {


    const token = thunkAPI.getState().auth.user.token
    const data = await photoService.getUserPhotos(id, token)
    return data
})

export const deletePhoto = createAsyncThunk("photo/delete", async (id, thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token
    const data = await photoService.deletePhoto(id, token)

    if (data.errors) {
        return thunkAPI.rejectWithValue(data.errors[0])
    }
    return data
})

export const updatePhoto = createAsyncThunk("photo/update", async (photoData, thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token
    const data = await photoService.updatePhoto({title: photoData.title}, photoData.id, token)

    //CHECK FOR ERROR
    if (data.errors) {
        return thunkAPI.rejectWithValue(data.errors[0])
    }
    return data
})


//GET PHOTO BY ID 
export const getPhoto = createAsyncThunk("photo/getPhoto", async (id, thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token
    const data  = await photoService.getPhoto(id, token)

    //CHECK FOR ERROR
    if (data.errors) {
        return thunkAPI.rejectWithValue(data.errors[0])
    }

    return data 
})

export const like = createAsyncThunk("photo/like", async (id, thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token
    const data  = await photoService.like(id, token)

    if (data.errors) {
        return thunkAPI.rejectWithValue(data.errors[0])
    }

    return data
})



//ADD COMMENT TO A PHOTO
export const comment = createAsyncThunk("photo/comment", async (photoData, thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token
    const data  = await photoService.comment({comment: photoData.comment}, photoData.id, token)

    if (data.errors) {
        return thunkAPI.rejectWithValue(data.errors[0])
    }

    return data
})


//GET ALL PHOTOS 
export const getPhotos = createAsyncThunk("photo/getAllPhotos", async (_,thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token
    const data  = await photoService.getPhotos(token)

  

    return data 
})


export const searchPhoto = createAsyncThunk("photo/search", async (query, thunkAPI) => {
    const token = thunkAPI.getState().auth.user.token
    const data  = await photoService.searchPhoto(query, token)

    return data
})


export const photoSlice = createSlice({
    name: "photo",
    initialState,
    reducers: {
        resetMessage: (state) => {
            state.message = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(publishPhoto.pending, (state) => {
                state.loading = true
                state.error = false
            }).addCase(publishPhoto.fulfilled, (state, action) => {
                state.loading = false
                state.sucess = true
                state.error = null
                state.photo = action.payload
                state.photos.unshift(state.photo)
                state.message = "Foto publicada com sucesso"
            }).addCase(publishPhoto.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.photo = {}
            }).addCase(getUserPhotos.pending, (state) => {
                state.loading = true
                state.error = false
            }).addCase(getUserPhotos.fulfilled, (state, action) => {
                state.loading = false
                state.sucess = true
                state.error = null
                state.photos = action.payload
            }).addCase(deletePhoto.pending, (state) => {
                state.loading = true
                state.error = false
            }).addCase(deletePhoto.fulfilled, (state, action) => {
                state.loading = false
                state.sucess = true
                state.error = null
                state.photos = state.photos.filter((photo) => photo._id !== action.payload.id)
                state.message = action.payload.message
            }).addCase(deletePhoto.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.photo = {}
            }).addCase(updatePhoto.pending, (state) => {
                state.loading = true
                state.error = false
            }).addCase(updatePhoto.fulfilled, (state, action) => {
                state.loading = false
                state.sucess = true
                state.error = null
                state.photos = state.photos.map((photo) => photo._id === action.payload.photo._id ? action.payload.photo : photo)
                state.message = action.payload.message
            }).addCase(updatePhoto.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.photo = {}
            }).addCase(getPhoto.pending, (state) => {
                state.loading = true
                state.error = false
            }).addCase(getPhoto.fulfilled, (state, action) => {
                state.loading = false
                state.sucess = true
                state.error = null
                state.photo = action.payload
            }).addCase(getPhoto.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.photo = {}
            }).addCase(like.fulfilled, (state, action) => {
                state.loading = false
                state.sucess = true
                state.error = null

                if(state.photo.likes){
                    state.photo.likes.push(action.payload.userId)
                }

                state.photos = state.photos.map((photo) => {
                    if(photo._id === action.payload.photoId){
                        return {...photo, likes: [...photo.likes, action.payload.userId]}
                    }
                    return photo
                })
                state.message = action.payload.message
            }).addCase(like.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            }).addCase(comment.fulfilled, (state, action) => {
                state.loading = false
                state.sucess = true
                state.error = null
                state.photo.comments.push(action.payload.comment)
                state.message = action.payload.message
            }).addCase(comment.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            }).addCase(getPhotos.pending, (state) => {
                state.loading = true
                state.error = false
            }).addCase(getPhotos.fulfilled, (state, action) => {
                state.loading = false
                state.sucess = true
                state.error = null
                state.photos = action.payload
            }).addCase(getPhotos.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            }).addCase(searchPhoto.pending, (state) => {
                state.loading = true
                state.error = false
            }).addCase(searchPhoto.fulfilled, (state, action) => {
                state.loading = false
                state.sucess = true
                state.error = null
                state.photos = action.payload
            }).addCase(searchPhoto.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })



    }
})


export const { resetMessage } = photoSlice.actions
export default photoSlice.reducer