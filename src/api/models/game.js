const mongoose = require('mongoose')

const gameSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    releaseDate: { type: Date, required: true },
    platform: { type: String, required: true, trim: true },
    genre: { type: String, required: false, trim: true },
    rating: { type: Number, min: 0, max: 10, required: false },
    image: { type: String, required: false },
    imageId: { type: String, required: false },
    description: { type: String, required: false, trim: true }
  },
  {
    timestamps: true
  }
)

const Game = mongoose.model('Game', gameSchema)
module.exports = Game
