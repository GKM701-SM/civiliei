const mongoose = require('mongoose');

const JoinRequestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  class: { type: String, required: true },
  division: { type: String, required: true },
  photo: { type: String, required: true },
  year: { type: String, required: true },
  gender: { type: String, required: true },
  startingYear: { type: Number, required: true },
  graduationYear: { type: Number, required: true },
  signature: { type: String, required: true },
  fathersName: { type: String, required: true },
  dob: { type: Date, required: true },
  age: { type: Number, required: true },
  address: { type: String, required: true },
  pin: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('JoinRequest', JoinRequestSchema);
