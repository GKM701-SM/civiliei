const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../utils/uploader');
const PanelMember = require('../models/PanelMember');
const fs = require('fs');
const path = require('path');

// @route   GET api/panel
// @desc    Get all panel members
// @access  Public
router.get('/', async (req, res) => {
  try {
    const members = await PanelMember.find().sort({ order: 1, name: 1 });
    res.json(members);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/panel
// @desc    Create a panel member
// @access  Private (Admin)
router.post('/', [auth, upload.single('image')], async (req, res) => {
  const { name, designation, order } = req.body;

  if (!name || !designation) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(400).json({ msg: 'Name and designation are required' });
  }

  try {
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const newMember = new PanelMember({
      name,
      designation,
      order: order || 0,
      image: imagePath
    });

    const member = await newMember.save();
    res.json(member);
  } catch (err) {
    console.error(err.message);
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).send('Server error');
  }
});

// @route   PUT api/panel/:id
// @desc    Update a panel member (Edit photo)
// @access  Private (Admin)
router.put('/:id', [auth, upload.single('image')], async (req, res) => {
  const { name, designation, order } = req.body;

  try {
    let member = await PanelMember.findById(req.params.id);
    if (!member) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(404).json({ msg: 'Panel member not found' });
    }

    if (name !== undefined) member.name = name;
    if (designation !== undefined) member.designation = designation;
    if (order !== undefined) member.order = order;

    if (req.file) {
      // delete old image
      if (member.image) {
        const oldImagePath = path.join(__dirname, '..', member.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      member.image = `/uploads/${req.file.filename}`;
    }

    await member.save();
    res.json(member);
  } catch (err) {
    console.error(err.message);
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/panel/:id
// @desc    Delete a panel member
// @access  Private (Admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const member = await PanelMember.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ msg: 'Panel member not found' });
    }

    if (member.image) {
      const imagePath = path.join(__dirname, '..', member.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await member.deleteOne();
    res.json({ msg: 'Panel member removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
