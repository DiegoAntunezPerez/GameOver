const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    age: { type: Number, required: false },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    },
    image: { type: String, required: false },
    imageId: { type: String, required: false },
    favorites: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'game'
      }
    ]
  },
  {
    timestamps: true
  }
)
userSchema.pre('save', function (next) {
  this.password = bcrypt.hashSync(this.password, 10)
  next()
})

const User = mongoose.model('User', userSchema)
module.exports = User
