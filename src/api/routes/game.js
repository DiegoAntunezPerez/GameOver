const express = require('express')
const router = express.Router()
const { isAuth } = require('../../middlewares/auth')
const { isAdmin } = require('../../middlewares/admin')
const { upload } = require('../../middlewares/file')

const {
  getGame,
  getAllGames,
  postGame,
  editGame,
  deleteGame
} = require('../controllers/game')

router.get('/', getAllGames)
router.get('/:id', getGame)
router.post('/', isAuth, isAdmin, upload.single('image'), postGame)
router.put('/:id', isAuth, isAdmin, upload.single('image'), editGame)
router.delete('/:id', isAuth, isAdmin, deleteGame)

module.exports = router
