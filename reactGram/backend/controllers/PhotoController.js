const Photo = require("../models/Photo")

const mongoose = require("mongoose")
const User = require("../models/User")


//INSERT A PHOTO, WITH AN USER RELATED TO IT 

const insertPhoto = async (req, res) => {
    const { title } = req.body

    if (!req.file) {
        return res.status(422).json({
            errors: ["Imagem não foi enviada"]
        })
    }

    const image = req.file.filename


    const reqUser = req.user
    const user = await User.findById(reqUser._id)

    //CREATE A PHOTO

    const newPhoto = await Photo.create({
        image,
        title,
        userId: user._id,
        userName: user.name,
    })

    //IF PHOTO WAS CREATED SUCESSFULLY RETURN DATA

    if (!newPhoto) {
        return res.status(422).json({
            errors: ["Houve um problema"]
        })
    }

    res.status(201).json(newPhoto)
}


//Remove a photo FROM db
const deletePhoto = async (req, res) => {
    const { id } = req.params
    const reqUser = req.user

    console.log(`[DELETE] Request to delete photo with ID: ${id}`);
    console.log(`[DELETE] User triggering delete: ${reqUser._id}`);

    try {
        const photo = await Photo.findById(id)

        //CHECK IF PHOTOS EXISTS

        if (!photo) {
            console.log(`[DELETE] Photo not found in DB with ID: ${id}`);
            res.status(404).json({ errors: ["FOTO NAO ENCONTRADA"] })
            return
        }

        //CHECK IF PHOTO BELONGS TO USER

        if (!photo.userId.equals(reqUser._id)) {
            res.status(422).json({ errors: ["Ocorreu um erro, por favor tente novamente"] })
            return
        }

        await Photo.findByIdAndDelete(photo._id)

        res.status(200).json({ id: photo._id, message: "Foto excluida com sucesso" })
    } catch (error) {
        res.status(404).json({ errors: ["FOTO NAO ENCONTRADA"] })
        return
    }
}


//GET ALL PHOTOS

const getAllPhotos = async (req, res) => {
    try {
        const photos = await Photo.find({}).sort({ createdAt: -1 }).exec()
        return res.status(200).json(photos)
    } catch (error) {
        return res.status(500).json({ errors: ["Erro ao buscar fotos"] })
    }
}

//GET USER PHOTOS

const getUserPhotos = async (req, res) => {

    const { id } = req.params

    const photos = await Photo.find({ userId: id }).sort([['createdAt', -1]]).exec()

    return res.status(200).json(photos)



}

const getPhotobyId = async (req, res) => {

    const { id } = req.params

    try {
        const photo = await Photo.findById(id)

        //CHECK    IF PHOTO EXITS

        if (!photo) {
            res.status(404).json({ errors: ["FOTO NAO ENCONTRADO"] })
            return
        }
        res.status(200).json(photo)
    } catch (error) {
        res.status(404).json({ errors: ["FOTO NAO ENCONTRADO"] })
    }
}

//UPTADE PHOTO

const updatePhoto = async (req, res) => {
    const { id } = req.params
    const { title } = req.body
    const reqUser = req.user

    const photo = await Photo.findById(id)

    //CHECK IF PHOTO EXITS

    if (!photo) {
        res.status(404).json({ errors: ['FOTO NAO ENCONTRADA'] })
        return
    }


    //CHECK IF PHOTO  BELONG TO USER

    if (!photo.userId.equals(reqUser._id)) {
        res.status(422).json({ errors: ["OCORREU UM ERRO, POR FAVOR TENTE NOVAMENTE"] })
        return
    }

    if (title) {
        photo.title = title
    }

    await photo.save()

    res.status(200).json({ photo, message: "FOTO ATUALIZADA COM SUCESSO" })
}


//LIKE FUNCTIONALLY


const likePhoto = async (req, res) => {
    const { id } = req.params

    const reqUser = req.user
    const photo = await Photo.findById(id)

    //CHECK IF PHOTO EXISTS
    if (!photo) {
        res.status(404).json({ errors: ['FOTO NAO ENCONTRADA'] })
        return
    }

    //CHECK IF USER ALREADY LIKED THE PHOTO
    if (photo.likes.includes(reqUser._id)) {
        res.status(422).json({ errors: ["Voce ja curtiu a foto"] })
        return
    }
    //PUT  USER ID IN LIKES ARRAY

    photo.likes.push(reqUser._id)

    photo.save()
    res.status(200).json({ photoId: id, userId: reqUser._id, message: "A foto foi  curtida" })

}

//COMMENT FUNCTIONALity

const commentPhoto = async (req, res) => {
    const { id } = req.params
    const { comment } = req.body

    const reqUser = req.user
    const user = await User.findById(reqUser._id)

    const photo = await Photo.findById(id)


    if (!photo) {
        res.status(404).json({ errors: ['FOTO NAO ENCONTRADA'] })
        return
    }

    //PUT COMMENT IN THE ARRAY COMMENTS

    const userComment = {
        comment,
        userName: user.name,
        userImage: user.profileImage,
        userId: user._id
    }

    photo.comments.push(userComment)

    await photo.save()

    res.status(200).json({
        comment: userComment,
        message: "O comentario foi adicionado com sucesso"

    })
}

//SEARCH PHOTOS BY TITLE
const searchPhotos = async (req, res) => {
    const { q } = req.query
    const photos = await Photo.find({ title: new RegExp(q, "i") }).exec()

    res.status(200).json(photos)
}

module.exports = {
    insertPhoto,
    deletePhoto,
    getAllPhotos,
    getUserPhotos,
    getPhotobyId,
    updatePhoto,
    likePhoto,
    commentPhoto,
    searchPhotos
}