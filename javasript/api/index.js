const express = require('express');
const app = express();



app.use(
    express.urlencoded({
        extended: true
    })
)

app.use(express.json());
app.listen(3000)

//ROTAS
app.get('/api', (req, res) => {
    res.json({message: 'Olá, seja bem vindo a minha API'}) 
})