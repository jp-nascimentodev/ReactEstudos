require("dotenv").config()

const express = require("express")
const path = require("path")
const cors = require("cors")

const port = process.env.PORT

const app = express()

// 1. CONFIGURAÇÕES DEVEM VIR PRIMEIRO (JSON e CORS)
// Config JSON and form data response
app.use(express.json())
app.use(express.urlencoded({extended: false}))

// Solve CORS
// Dica: Geralmente precisa do http:// na frente do localhost
app.use(cors({credentials: true, origin: "http://localhost:5173"}))

// Upload directory
app.use("/uploads", express.static(path.join(__dirname, "/uploads")))

// DB CONNECTION
require("./config/db.js") // Ajuste o caminho conforme sua pasta real

// 2. ROTAS VÊM DEPOIS
const router = require("./routes/Router.js")
app.use(router)

app.listen(port, () => {
    console.log(`Rodando na porta ${port}`)
})