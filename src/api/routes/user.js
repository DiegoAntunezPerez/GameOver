const express = require('express')
const router = express.Router()
const { upload } = require('../../middlewares/file')
const { isAuth } = require('../../middlewares/auth')
const { isAdmin } = require('../../middlewares/admin')

const {
  registerUser,
  loginUser,
  getUserById,
  editUser,
  deleteUser,
  updateUserRole,
  addFavorite,
  removeFavorite
} = require('../controllers/user')

router.post('/register', upload.single('image'), registerUser)
router.post('/login', loginUser)
router.get('/:id', isAuth, getUserById)
router.put('/:id', isAuth, upload.single('image'), editUser)
router.patch('/:id/role', isAuth, isAdmin, updateUserRole)
router.post('/:id/favorites/:gameId', isAuth, addFavorite)
router.delete('/:id/favorites/:gameId', isAuth, removeFavorite)
router.delete('/:id', isAuth, isAdmin, deleteUser)

module.exports = router
