require('dotenv').config()
const mongoose = require('mongoose')
const Game = require('../api/models/game')
const games = require('./data/games')

mongoose
  .connect(process.env.DB_URL)
  .then(async () => {
    console.log('Conectado a la base de datos')

    const allGames = await Game.find()

    if (allGames.length) {
      await Game.collection.drop()
      console.log('Colección de juegos eliminada')
    }

    await Game.insertMany(games)
    console.log('Juegos insertados correctamente')
  })
  .catch((err) => console.error('Error en la seed:', err))
  .finally(() => {
    mongoose.disconnect()
    console.log('Desconectado de la base de datos')
  })
