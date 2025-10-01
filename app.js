const express = require('express');
const teamsRouters = require('./routes/teamsRouters');
const authRouter = require('./routes/authRouter');

const app = express();

app.use(express.json())
app.use('/students/auth',authRouter)
app.use('/students',teamsRouters)
module.exports=app;