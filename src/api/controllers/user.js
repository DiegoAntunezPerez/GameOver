const User = require('../models/user')
const bcrypt = require('bcryptjs')
const { generateToken } = require('../../utils/token')
const { deleteFile } = require('../../utils/deleteImg.js')

const registerUser = async (req, res, next) => {
  try {
    const user = new User(req.body)
    user.role = 'user'
    if (req.file) {
      user.image = req.file.path
    }
    const userExist = await User.findOne({ email: user.email })
    if (userExist) {
      return res.status(400).json('El usuario ya existe')
    }
    const userDB = await user.save()
    return res.status(201).json(userDB)
  } catch (error) {
    return res.status(400).json('Error en el registro')
  }
}

const loginUser = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email })
    if (!user) {
      return res.status(400).json('Usuario o contraseña incorrecta')
    }
    if (bcrypt.compareSync(req.body.password, user.password)) {
      const token = generateToken(user._id, user.email)
      return res.status(200).json(token)
    } else {
      res.status(400).json('Usuario o contraseña incorrecta')
    }
  } catch (error) {
    return res.status(400).json('Error en el login')
  }
}

const getUserById = async (req, res) => {
  try {
    const { id } = req.params
    const user = await User.findById(id).select('-password')
    if (!user) return res.status(404).json('Usuario no encontrado')
    res.status(200).json(user)
  } catch (error) {
    console.log('GET USER ERROR:', error)
    res.status(500).json('Error al obtener usuario')
  }
}

const editUser = async (req, res, next) => {
  try {
    const { id } = req.params
    if (req.user.role !== 'admin' && req.user._id.toString() !== id) {
      return res.status(403).json('No puedes editar esta cuenta')
    }

    const updateData = { ...req.body }
    const oldUser = await User.findById(id)
    if (!oldUser) return res.status(404).json('Usuario no encontrado')
    if (req.file) {
      if (oldUser.image) await deleteFile(oldUser.image)
      updateData.image = req.file.path
      updateData.imageId = req.file.filename
    }

    const userUpdated = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    })

    return res.status(200).json(userUpdated)
  } catch (error) {
    console.error('Error en editUser:', error)
    return next(error)
  }
}

const updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params
    const { role } = req.body
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json('Rol inválido')
    }
    const updated = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true, runValidators: true }
    ).select('-password')
    if (!updated) return res.status(404).json('Usuario no encontrado')
    return res.status(200).json(updated)
  } catch (e) {
    return next(e)
  }
}

const addFavorite = async (req, res, next) => {
  try {
    const { id, gameId } = req.params
    if (req.user.role !== 'admin' && req.user._id.toString() !== id) {
      return res.status(403).json('No puedes editar esta cuenta')
    }
    const updated = await User.findByIdAndUpdate(
      id,
      { $addToSet: { favorites: gameId } },
      { new: true }
    ).select('-password')
    if (!updated) return res.status(404).json('Usuario no encontrado')
    return res.status(200).json(updated)
  } catch (e) {
    return next(e)
  }
}

const removeFavorite = async (req, res, next) => {
  try {
    const { id, gameId } = req.params
    if (req.user.role !== 'admin' && req.user._id.toString() !== id) {
      return res.status(403).json('No puedes editar esta cuenta')
    }
    const updated = await User.findByIdAndUpdate(
      id,
      { $pull: { favorites: gameId } },
      { new: true }
    ).select('-password')
    if (!updated) return res.status(404).json('Usuario no encontrado')
    return res.status(200).json(updated)
  } catch (e) {
    return next(e)
  }
}

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params
    if (req.user.role !== 'admin' && req.user._id.toString() !== id) {
      return res.status(403).json('No puedes borrar esta cuenta')
    }

    const user = await User.findById(id)
    if (!user) return res.status(404).json('Usuario no encontrado')
    if (user.image) await deleteFile(user.image)

    await User.findByIdAndDelete(id)
    return res.status(200).json('Usuario eliminado correctamente')
  } catch (error) {
    return next(error)
  }
}

module.exports = {
  registerUser,
  loginUser,
  getUserById,
  editUser,
  updateUserRole,
  deleteUser,
  addFavorite,
  removeFavorite
}
