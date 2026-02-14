const { body } = require("express-validator")

const photoInsertValidation = () => {
    return [
        body("title").notEmpty().withMessage("O titulo e obrigatorio.")
            .isString().withMessage("o titulo e obrigatorio").isLength({ min: 3 }).withMessage("O titulo precisa ter no minimo 3 caracteres"),
        body("image").custom((value, { req }) => {
            if (!req.file) {
                throw new Error("A imagem e obrigatoria")
            }
            return true
        })


    ]
}


const photoUpdateValidation = () => {
    return [
        body("title").optional().isString().withMessage("Titulo e obrigatorio")
            .isLength({ min: 3 }).withMessage("o titulo precisaa ter no minimo 3 caracteres")
    ]
}

const commentValidation = () => {
    return [
        body("comment").isString().withMessage("Comentario e obrigatorio"),

    ]
}

module.exports = {
    photoInsertValidation,
    photoUpdateValidation,
    commentValidation
}