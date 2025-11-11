const Game = require('../models/game')
const { deleteFile } = require('../../utils/deleteImg.js')

const postGame = async (req, res, next) => {
  try {
    const newGame = new Game({
      ...req.body,
      image: req.file?.path,
      imageId: req.file?.filename
    })

    const savedGame = await newGame.save()
    if (!savedGame) {
      return res.status(400).json('El juego no ha sido creado')
    }

    return res.status(201).json(savedGame)
  } catch (error) {
    console.error('Error en postGame:', error)
    if (req.file) {
      await deleteFile(req.file.path)
    }
    return res.status(400).json('El juego no ha sido creado')
  }
}

const getGame = async (req, res, next) => {
  try {
    const { id } = req.params
    const game = await Game.findById(id)
    if (!game) return res.status(404).json('Juego no encontrado')
    return res.status(200).json(game)
  } catch (error) {
    next(error)
  }
}

const getAllGames = async (req, res, next) => {
  try {
    const games = await Game.find()
    return res.status(200).json(games)
  } catch (error) {
    next(error)
  }
}

const editGame = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      return res
        .status(403)
        .json('Acceso denegado: solo un admin puede editar juegos')
    }
    const { id } = req.params
    const updateData = { ...req.body }
    const oldGame = await Game.findById(id)
    if (!oldGame) return res.status(404).json('Juego no encontrado')
    if (req.file) {
      if (oldGame.image) await deleteFile(oldGame.image)
      updateData.image = req.file.path
      updateData.imageId = req.file.filename
    }

    const gameUpdated = await Game.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    })
    if (!gameUpdated) return res.status(404).json('Juego no encontrado')
    return res.status(200).json(gameUpdated)
  } catch (error) {
    return next(error)
  }
}

const deleteGame = async (req, res, next) => {
  try {
    const { id } = req.params
    const game = await Game.findById(id)
    if (!game) return res.status(404).json('Juego no encontrado')
    if (game.image) await deleteFile(game.image)

    await Game.findByIdAndDelete(id)
    return res.status(200).json('Juego eliminado')
  } catch (error) {
    return next(error)
  }
}

module.exports = { postGame, getGame, getAllGames, editGame, deleteGame }
