import "./EditProfile.css"

import { uploads } from "../../utils/config"
//HOOKS
import { useState, useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
//REDUX
import { profile, resetMessage, updateProfile } from "../../slices/UserSlice"

//COMPONENTS
import Message from "../../components/Message"
const EditProfile = () => {

    const dispatch = useDispatch()

    const { user, message, error, loading } = useSelector((state) => state.user)

    //STATES
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [profileImage, setProfileImage] = useState("")
    const [bio, setBio] = useState("")
    const [previewImage, setPreviewImage] = useState("")
    //LOAD USER DATA
    useEffect(() => {
        dispatch(profile())
    }, [dispatch])
    console.log(user)



    const handleSubmit = async (e) => {
        e.preventDefault()

        //GET USER DATA FROM STATES
        const userData = {
            name
        }
        if (profileImage) {
            userData.profileImage = profileImage

        }

        if (bio) {
            userData.bio = bio
        }

        if (password) {
            userData.password = password
        }

        //BUILD FORM DATA
        const formData = new FormData()
        formData.append("name", userData.name)

        if (profileImage) {
            formData.append("profileimage", profileImage)
        }

        if (bio) {
            formData.append("bio", bio)
        }

        if (password) {
            formData.append("password", password)
        }

        await dispatch(updateProfile(formData))


        setTimeout(() => {
            dispatch(resetMessage())
        }, 2000)
    }

    const handleFile = (e) => {
        //IMAGEM PREVIEW
        const image = e.target.files[0]

        setPreviewImage(image)
        //UPTADE IMAGE STATE
        setProfileImage(image)
    }

    //FILL FORM WITH USER DATA
    useEffect(() => {
        if (user) {
            setName(user.name)
            setEmail(user.email)
            setBio(user.bio)
        }
    }, [user])

    return (
        <div id="edit-profile">
            <h2>Edite seus dados</h2>
            <p className="subtitle"> Adicione uma imagem de perfil e conte mais sobre voce</p>
            {(user.profileImage || previewImage) && (
                <img className="profile-image"
                    src={previewImage ? URL.createObjectURL(previewImage) : `${uploads}/users/${user.profileImage}`} alt={user.name} />
            )}
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Nome" onChange={(e) => setName(e.target.value)} value={name || ""} />
                <input type="email" placeholder="E-mail" disabled value={email || ""} />
                <label>
                    <span>Imagem de perfil</span>
                    <input type="file" onChange={handleFile} />
                </label>

                <label>
                    <span>Bio:</span>
                    <input type="text" placeholder="Descricao do perfil" onChange={(e) => setBio(e.target.value)} />
                </label>

                <label>
                    <span>Quer alterar a senha?</span>
                    <input type="password" placeholder="Digite sua nova senha" onChange={(e) => setPassword(e.target.value)} value={password} />
                </label>

                {!loading && <input type="submit" value="Atualizar " />}
                {loading && <input type="submit" value="Aguarde" disabled />}
                {error && <Message msg={error} type="error" />}
                {message && <Message msg={message} type="success" />}
            </form>
        </div>
    )
}

export default EditProfile