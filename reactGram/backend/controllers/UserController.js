const User = require("../models/User")

const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const jwtSecret = process.env.JWT_SECRET

const mongoose = require("mongoose")
//GENERATE USER TOKEN

const generateToken = (id) => {
    return jwt.sign({ id }, jwtSecret, {
        expiresIn: "7d"
    })
}


//REGISTER USER AND SIGN IN

const register = async (req, res) => {
    const { name, email, password } = req.body
    //check if user exists
    const user = await User.findOne({ email })
    if (user) {
        res.status(422).json({ errors: ["Por favor,utilize outro e-mail"] })
        return
    }

    //GENARATE PASSSOWORD HASH
    const salt = await bcrypt.genSalt()
    const passwordHash = await bcrypt.hash(password, salt)


    //CREATER USER
    const newUser = await User.create({
        name,
        email,
        password: passwordHash
    })

    //IF USE WAS CREATED SICESSFULLY, RETURN THE TOKEN

    if (!newUser) {
        res.status(422).json({ errors: ["HOUVE UM ERROR, TENTE MAIS TARDE"] })
    }

    res.status(201).json({
        _id: newUser.id,
        token: generateToken(newUser.id)

    })
}

//LOGIN
const login = async (req, res) => {
    const { email, password } = req.body


    const user = await User.findOne({ email })

    //CHECK IF USER EXITS
    if (!user) {
        res.status(422).json({ errors: ["Usuario nao encontrado"] })
        return
    }

    //CHECK IF PASSWORD MATCHES
    if (!(await bcrypt.compare(password, user.password))) {
        res.status(422).json({ errors: ["Senha invalida"] })
        return
    }

    //Return user with token
    res.status(201).json({
        _id: user._id,
        profileImage: user.profileImage,
        token: generateToken(user._id)

    })
}

//GET CURRENT LOGGED IN USER
const getCurrentUser = async (req, res) => {
    const user = req.user

    res.status(200).json(user)
}

//UPTADE AN USER
const update = async (req, res) => {
    const { name, password, bio } = req.body
    let profileIamage = null
    if (req.file) {
        profileIamage = req.file.filename
    }

    const reqUser = req.user

    const user = await User.findById(reqUser._id).select("-password")

    if (name) {
        user.name = name
    }
    if (password) {
        const salt = await bcrypt.genSalt()
        const passwordHash = await bcrypt.hash(password, salt)


        user.password = passwordHash
    }

    if (profileIamage) {
        user.profileImage = profileIamage
    }

    if (bio) {
        user.bio = bio
    }

    await user.save()

    res.status(200).json(user)

    res.status(200).json(user)
}

//GET USER BY ID

const getUserById = async (req, res) => {
    const { id } = req.params

    try {

        const user = await User.findById(id).select("-password")

        if (!user) {
            res.status(404).json({ errors: ["Usuario nao encontrado"] })
            return
        }
        res.status(200).json(user)
    } catch (error) {
        res.status(404).json({ errors: ["Usuario nao encontrado"] })
        return
    }

    //CHECK IF USER

}


module.exports = {
    register,
    login,
    getCurrentUser,
    update,
    getUserById
}
