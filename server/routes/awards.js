const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../utils/uploader');
const Award = require('../models/Award');
const fs = require('fs');
const path = require('path');

// @route   GET api/awards
// @desc    Get all awards
// @access  Public
router.get('/', async (req, res) => {
  try {
    const awards = await Award.find().sort({ date: -1 });
    res.json(awards);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/awards
// @desc    Create an award
// @access  Private (Admin)
router.post('/', [auth, upload.single('image')], async (req, res) => {
  const { title, description, recipient, date } = req.body;

  if (!title || !description) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(400).json({ msg: 'Title and description are required' });
  }

  try {
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const newAward = new Award({
      title,
      description,
      recipient,
      date: date || Date.now(),
      image: imagePath
    });

    const award = await newAward.save();
    res.json(award);
  } catch (err) {
    console.error(err.message);
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).send('Server error');
  }
});

// @route   PUT api/awards/:id
// @desc    Update an award
// @access  Private (Admin)
router.put('/:id', [auth, upload.single('image')], async (req, res) => {
  const { title, description, recipient, date } = req.body;

  try {
    let award = await Award.findById(req.params.id);
    if (!award) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(404).json({ msg: 'Award not found' });
    }

    if (title !== undefined) award.title = title;
    if (description !== undefined) award.description = description;
    if (recipient !== undefined) award.recipient = recipient;
    if (date !== undefined) award.date = date;

    if (req.file) {
      // delete old image
      if (award.image) {
        const oldImagePath = path.join(__dirname, '..', award.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      award.image = `/uploads/${req.file.filename}`;
    }

    await award.save();
    res.json(award);
  } catch (err) {
    console.error(err.message);
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/awards/:id
// @desc    Delete an award
// @access  Private (Admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const award = await Award.findById(req.params.id);
    if (!award) {
      return res.status(404).json({ msg: 'Award not found' });
    }

    if (award.image) {
      const imagePath = path.join(__dirname, '..', award.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await award.deleteOne();
    res.json({ msg: 'Award removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
