const cloudinary = require('cloudinary').v2

const connectCloudinary = () => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  })

  cloudinary.api
    .ping()
    .then(() => console.log('Conectado a Cloudinary'))
    .catch(() => console.log('Error al conectar con Cloudinary'))
}

module.exports = { connectCloudinary, cloudinary }
