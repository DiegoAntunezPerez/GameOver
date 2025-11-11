const cloudinary = require('cloudinary').v2

const deleteFile = async (url) => {
  try {
    const parts = url.split('/')
    const lastPart = parts[parts.length - 1]
    const [public_id] = lastPart.split('.')

    await cloudinary.uploader.destroy(public_id)
    console.log(`Imagen ${public_id} borrada de Cloudinary`)
  } catch (error) {
    console.error('Error al borrar imagen de Cloudinary:', error)
  }
}

module.exports = { deleteFile }
