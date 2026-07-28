const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Announcement = require('../models/Announcement');

// @route   GET api/announcements
// @desc    Get all announcements
// @access  Public
router.get('/', async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ isImportant: -1, date: -1 });
    res.json(announcements);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/announcements
// @desc    Create an announcement
// @access  Private (Admin)
router.post('/', auth, async (req, res) => {
  const { title, content, isImportant, registrationLink } = req.body;

  if (!title || !content) {
    return res.status(400).json({ msg: 'Please enter all required fields' });
  }

  try {
    const newAnnouncement = new Announcement({
      title,
      content,
      isImportant: isImportant || false,
      registrationLink: registrationLink || ''
    });

    const announcement = await newAnnouncement.save();
    res.json(announcement);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/announcements/:id
// @desc    Update an announcement
// @access  Private (Admin)
router.put('/:id', auth, async (req, res) => {
  const { title, content, isImportant, date, registrationLink } = req.body;

  try {
    let announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ msg: 'Announcement not found' });
    }

    // Update fields
    if (title !== undefined) announcement.title = title;
    if (content !== undefined) announcement.content = content;
    if (isImportant !== undefined) announcement.isImportant = isImportant;
    if (date !== undefined) announcement.date = date;
    if (registrationLink !== undefined) announcement.registrationLink = registrationLink;

    await announcement.save();
    res.json(announcement);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/announcements/:id
// @desc    Delete an announcement
// @access  Private (Admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ msg: 'Announcement not found' });
    }

    await announcement.deleteOne();
    res.json({ msg: 'Announcement removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
