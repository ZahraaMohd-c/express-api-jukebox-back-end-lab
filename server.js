const express = require('express')
const app = express()
const mongoose = require('mongoose')
const dotenv = require('dotenv').config()
const logger = require('morgan')

const tracksRoutes = require('./routes/tracksRoutes')

mongoose.connect(process.env.DB_URI)
mongoose.connection.on('connected', ()=>{
    console.log('connected to MongoDB')
})

app.use(express.json())

app.use(logger('dev'))

app.use('/tracks',tracksRoutes)



app.listen(3000, () =>{
    console.log('app is listening')
})