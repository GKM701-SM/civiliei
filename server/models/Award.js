const mongoose = require('mongoose');

const AwardSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  recipient: {
    type: String
  },
  date: {
    type: Date,
    default: Date.now
  },
  image: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Award', AwardSchema);
