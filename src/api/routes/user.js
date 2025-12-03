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
  getAllUsers,
  deleteUser,
  updateUserRole,
  updateFavorite
} = require('../controllers/user')

router.post('/register', upload.single('image'), registerUser)
router.post('/login', loginUser)
router.get('/:id', isAuth, getUserById)
router.get('/', isAuth, isAdmin, getAllUsers);
router.put('/:id', isAuth, upload.single('image'), editUser)
router.patch('/:id/role', isAuth, isAdmin, updateUserRole)
router.put('/:id/favorites/:gameId/:action', isAuth, updateFavorite)
router.delete('/:id', isAuth, deleteUser)

module.exports = router
