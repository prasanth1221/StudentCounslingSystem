const express = require('express');
const User = require('../models/User');
const router = express.Router();

router.get('/faculty-data', async (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  try {
    const user = await User.findOne({ email, role: 'faculty' });

    if (!user) {
      return res.status(404).json({ message: 'Faculty not found' });
    }

    res.json({
      name: user.name,
      email: user.email,
      department: user.department,
      courses: user.courses,
      officeHours: user.officeHours,
    });
  } catch (error) {
    console.error('Error fetching faculty data:', error);
    res.status(500).json({ message: 'Error fetching faculty data' });
  }
});

module.exports = router;
