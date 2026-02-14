const express = require('express')
const router = express.Router()


//CONTROLLER
const { insertPhoto, deletePhoto, getAllPhotos, getUserPhotos, getPhotobyId, updatePhoto, likePhoto, commentPhoto, searchPhotos } = require("../controllers/PhotoController")

//MIDDLEWARES
const { photoInsertValidation, photoUpdateValidation, commentValidation } = require("../middlewares/photoValidation")
const authGuard = require("../middlewares/authGuard")
const validate = require("../middlewares/handleValidation")
const { imageUpload } = require("../middlewares/imageUpload")



//ROUTES
router.post("/", authGuard, imageUpload.single("image"), photoInsertValidation(), validate, insertPhoto)
router.delete("/:id", authGuard, deletePhoto)
router.get("/", authGuard, getAllPhotos)
router.get("/user/:id", authGuard, getUserPhotos)
router.get("/search", authGuard, searchPhotos)
router.put("/like/:id", authGuard, likePhoto)
router.put("/comment/:id", authGuard, commentValidation(), validate, commentPhoto)

router.get("/:id", authGuard, getPhotobyId)
router.put("/:id", authGuard, photoUpdateValidation(), validate, updatePhoto)

module.exports = router