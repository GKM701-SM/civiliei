const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../utils/uploader');
const Gallery = require('../models/Gallery');
const fs = require('fs');
const path = require('path');

// @route   GET api/gallery
// @desc    Get all gallery images
// @access  Public
router.get('/', async (req, res) => {
  try {
    const galleryItems = await Gallery.find().sort({ date: -1 });
    res.json(galleryItems);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/gallery
// @desc    Add a gallery photo with a title
// @access  Private (Admin)
router.post('/', [auth, upload.single('image')], async (req, res) => {
  const { title, category } = req.body;

  if (!title || !req.file) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(400).json({ msg: 'Please provide a title and select an image file' });
  }

  try {
    const imagePath = `/uploads/${req.file.filename}`;

    const newGalleryItem = new Gallery({
      title,
      category: category || 'General',
      image: imagePath
    });

    const galleryItem = await newGalleryItem.save();
    res.json(galleryItem);
  } catch (err) {
    console.error(err.message);
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/gallery/:id
// @desc    Delete a gallery photo
// @access  Private (Admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const galleryItem = await Gallery.findById(req.params.id);
    if (!galleryItem) {
      return res.status(404).json({ msg: 'Gallery item not found' });
    }

    // Delete image file if exists
    if (galleryItem.image) {
      const imagePath = path.join(__dirname, '..', galleryItem.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await galleryItem.deleteOne();
    res.json({ msg: 'Gallery item removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
