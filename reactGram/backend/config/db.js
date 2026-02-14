const mongoose = require("mongoose")

const dbUser = process.env.DB_USER
const dbPassowrd = process.env.DB_PASS


const conn = async () =>{
    try {
        const  dbConn = await mongoose.connect(`mongodb+srv://${dbUser}:${dbPassowrd}@cluster0.zary0ii.mongodb.net/?appName=Cluster0`)

        console.log("Conectou ao banco")

        return dbConn
    } catch (error) {
        console.log(error)
    }
}

conn()

module.exports = conn