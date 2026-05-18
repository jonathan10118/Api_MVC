const express = require('express');
const app = express();
const sequelize = require('..config/database');
const userRoutes = require('./routes/userRoutes');


//middlewares
app.use(express.json());

//routes
app.use('/api', userRoutes);

sequelize
.authenticate()
.then(() =>{
    console.log('Banco de dados conectado com sucesso.');
    console.log('Servidor rodando na porta 3000');
}
    
) 
     


.catch(err => {
    console.error('Erro ao conectar com o banco de dados:', err);
});


