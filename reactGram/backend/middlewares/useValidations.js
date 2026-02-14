const { body } = require("express-validator")


const userCreateValidation = () => {
    return [
        body("name").isString().withMessage("O nome e obrigatorio.").isLength({ min: 3 }).withMessage("o nome precisa ter no minimo 3 caracteres"),
        body("email").isString().withMessage("o Email e obrigatorio ").isEmail().withMessage("Insira um email valido"),
        body("password").isString().withMessage("a SENHA E OBRIGATORIA").isLength({ min: 5 }).withMessage("Precisa ter no minimo 5 caracteres"),
        body("confirmPassword").isString().withMessage("a  confirmacao de SENHA E OBRIGATORIA").custom((value, { req }) => {
            if (value != req.body.password) {
                throw new Error("AS SENHAS NAO SAO IGUAIS")
            }
            return true
        })

    ]
}

const loginValidation = () => {
    return [
        body("email").
            isString().withMessage("o email e obirgatorio").
            isEmail().withMessage("insira um email valido"),
        body("password")
            .isString().withMessage("A senha e obrigatoria")
    ]
}

const userUptadeValidation = () => {

    return [
        body("name").optional().isLength({ min: 3 }).withMessage("O nome precisa ter o minimo 3 caracteres"),
        body("password").optional().isString().withMessage("A senha e obrigatoria").isLength({ min: 5 }).withMessage("A senha precisa de 5  caracteres")


    ]

}



module.exports = {
    userCreateValidation,
    loginValidation,
    userUptadeValidation
}