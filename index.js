require('dotenv').config()
const express = require('express')
const cors = require('cors')
const router = require('./Routes/router')

// import DB connection
require('./Db/dbConnection')

// create server
const Fserver = express()

// middleware
Fserver.use(cors())
Fserver.use(express.json())

// routes
Fserver.use(router)

Fserver.use('/uploads', express.static('uploads'));




// port
const PORT = process.env.PORT || 3000

// listen
Fserver.listen(PORT, () => {
  console.log(`Fserver running at port ${PORT}`)
})

// test route
Fserver.get('/', (req, res) => {
  res
    .status(200)
    .send('<h1>Fserver running and waiting for client request</h1>')
})
