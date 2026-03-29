const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment'); // Ensure the model path is correct

// ✅ Route to handle adding an assignment
router.post('/assignments/add', async (req, res) => {
  try {
    const { title, description, dueDate, facultyId } = req.body;

    // Validate input fields
    if (!title || !description || !dueDate || !facultyId) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Save to database
    const newAssignment = new Assignment({ title, description, dueDate, facultyId });
    await newAssignment.save();

    res.status(201).json({ message: 'Assignment added successfully' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});
router.get('/assignments/faculty/:facultyId', async (req, res) => {
  try {
    const assignments = await Assignment.find({ facultyId: req.params.facultyId });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching assignments' });
  }
});


module.exports = router;
