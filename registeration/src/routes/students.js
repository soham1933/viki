const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// GET students with pagination, search, filter
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20, search, standard, division, house } = req.query;

    const query = {};

    if (search) query.S_name = { $regex: search, $options: 'i' };
    if (standard) query.S_catg = standard; // example
    if (division) query.S_caste = division; // example
    if (house) query.S_bg = house; // example

    const students = await Student.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Student.countDocuments(query);

    res.json({ students, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST add student
router.post('/', async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update student
router.put('/:id', async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE student
router.delete('/:id', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
