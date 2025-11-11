require('dotenv').config()
const express = require('express')
const { connectDB } = require('./src/config/db.js')
const { connectCloudinary } = require('./src/config/cloudinary.js')

const gameRoutes = require('./src/api/routes/game')
const userRoutes = require('./src/api/routes/user')

connectDB()
connectCloudinary()
const PORT = 3000
const app = express()

app.use(express.json())

app.use('/api/users', userRoutes)
app.use('/api/games', gameRoutes)

app.use((req, res, next) => {
  const error = new Error('Ruta no encontrada')
  error.status = 404
  next(error)
})

app.use((err, req, res, next) => {
  console.error('Error:', err.message)
  return res
    .status(err.status || 500)
    .json(err.message || 'Error interno del servidor')
})

app.listen(PORT, () => {
  console.log(`Server running in http://localhost:${PORT}`)
})
