const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../utils/uploader');
const JoinRequest = require('../models/JoinRequest');
const fs = require('fs');
const path = require('path');

// @route   POST api/join
// @desc    Submit student application
// @access  Public
router.post('/', upload.fields([
  { name: 'photo', maxCount: 1 },
  { name: 'signature', maxCount: 1 }
]), async (req, res) => {
  const {
    name,
    class: className,
    division,
    year,
    gender,
    startingYear,
    graduationYear,
    fathersName,
    dob,
    age,
    address,
    pin,
    state,
    country,
    mobile,
    email
  } = req.body;

  // Check files
  if (!req.files || !req.files['photo'] || !req.files['signature']) {
    // Delete any files that were uploaded
    if (req.files) {
      if (req.files['photo']) fs.unlinkSync(req.files['photo'][0].path);
      if (req.files['signature']) fs.unlinkSync(req.files['signature'][0].path);
    }
    return res.status(400).json({ msg: 'Both student photo and signature are required' });
  }

  // Validate required text fields
  if (!name || !className || !division || !year || !gender || !startingYear || !graduationYear || !fathersName || !dob || !age || !address || !pin || !state || !country || !mobile || !email) {
    // Delete files
    fs.unlinkSync(req.files['photo'][0].path);
    fs.unlinkSync(req.files['signature'][0].path);
    return res.status(400).json({ msg: 'Please fill in all details' });
  }

  try {
    const photoPath = `/uploads/${req.files['photo'][0].filename}`;
    const signaturePath = `/uploads/${req.files['signature'][0].filename}`;

    const newRequest = new JoinRequest({
      name,
      class: className,
      division,
      year,
      gender,
      startingYear: parseInt(startingYear),
      graduationYear: parseInt(graduationYear),
      photo: photoPath,
      signature: signaturePath,
      fathersName,
      dob: new Date(dob),
      age: parseInt(age),
      address,
      pin,
      state,
      country,
      mobile,
      email
    });

    const request = await newRequest.save();
    res.json({ msg: 'Application submitted successfully', id: request.id });
  } catch (err) {
    console.error(err.message);
    // Cleanup files on error
    if (req.files['photo']) fs.unlinkSync(req.files['photo'][0].path);
    if (req.files['signature']) fs.unlinkSync(req.files['signature'][0].path);
    res.status(500).send('Server error');
  }
});

// @route   GET api/join
// @desc    Get all applications
// @access  Private (Admin)
router.get('/', auth, async (req, res) => {
  try {
    const requests = await JoinRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/join/:id/status
// @desc    Approve or Reject an application
// @access  Private (Admin)
router.put('/:id/status', auth, async (req, res) => {
  const { status } = req.body;

  if (!['Approved', 'Rejected'].includes(status)) {
    return res.status(400).json({ msg: 'Invalid status' });
  }

  try {
    let request = await JoinRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ msg: 'Application not found' });
    }

    request.status = status;
    await request.save();
    res.json(request);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/join/:id
// @desc    Delete/Remove an application
// @access  Private (Admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const request = await JoinRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ msg: 'Application not found' });
    }

    // Delete photo file
    if (request.photo) {
      const photoPath = path.join(__dirname, '..', request.photo);
      if (fs.existsSync(photoPath)) fs.unlinkSync(photoPath);
    }

    // Delete signature file
    if (request.signature) {
      const signaturePath = path.join(__dirname, '..', request.signature);
      if (fs.existsSync(signaturePath)) fs.unlinkSync(signaturePath);
    }

    await request.deleteOne();
    res.json({ msg: 'Application removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
