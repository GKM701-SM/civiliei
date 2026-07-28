const mongoose = require('mongoose');

const AnnouncementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  isImportant: {
    type: Boolean,
    default: false
  },
  date: {
    type: Date,
    default: Date.now
  },
  registrationLink: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Announcement', AnnouncementSchema);
