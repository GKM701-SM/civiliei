const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../utils/uploader');
const Event = require('../models/Event');
const fs = require('fs');
const path = require('path');

// @route   GET api/events
// @desc    Get all events
// @access  Public
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: -1 });
    res.json(events);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/events
// @desc    Create an event with a photo
// @access  Private (Admin)
router.post('/', [auth, upload.single('image')], async (req, res) => {
  const { title, description, date, location, registrationLink } = req.body;

  if (!title || !description || !date || !location) {
    // If an image was uploaded, delete it because the request is invalid
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(400).json({ msg: 'Please enter all required fields' });
  }

  try {
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const newEvent = new Event({
      title,
      description,
      date,
      location,
      image: imagePath,
      registrationLink: registrationLink || ''
    });

    const event = await newEvent.save();
    res.json(event);
  } catch (err) {
    console.error(err.message);
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).send('Server error');
  }
});

// @route   PUT api/events/:id
// @desc    Update an event (with optional photo replacement)
// @access  Private (Admin)
router.put('/:id', [auth, upload.single('image')], async (req, res) => {
  const { title, description, date, location, registrationLink } = req.body;

  try {
    let event = await Event.findById(req.params.id);
    if (!event) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(404).json({ msg: 'Event not found' });
    }

    // Update text fields
    if (title !== undefined) event.title = title;
    if (description !== undefined) event.description = description;
    if (date !== undefined) event.date = date;
    if (location !== undefined) event.location = location;
    if (registrationLink !== undefined) event.registrationLink = registrationLink;

    // Handle image update
    if (req.file) {
      // Delete old image if exists
      if (event.image) {
        const oldImagePath = path.join(__dirname, '..', event.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      event.image = `/uploads/${req.file.filename}`;
    }

    await event.save();
    res.json(event);
  } catch (err) {
    console.error(err.message);
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/events/:id
// @desc    Delete an event
// @access  Private (Admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    // Delete image file if exists
    if (event.image) {
      const imagePath = path.join(__dirname, '..', event.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await event.deleteOne();
    res.json({ msg: 'Event removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
