const express = require('express');
const router = express.Router();
const Faculty = require('../models/Faculty');
const Student = require('../models/Student'); // Assuming Student is your model
const User = require('../models/User'); // Assuming User model has the role field for faculty

// GET all students
router.get('/dot', async (req, res) => {
  try {
    const students = await Student.find(); // Fetch all students
    res.json(students); // Send students as response
  } catch (err) {
    res.status(500).json({ message: err.message }); // Error handling
  }
});

// GET all faculty members (role: 'faculty')
router.get('/faculty', async (req, res) => {
    try {
      const facultyMembers = await User.find({ role: 'faculty' }).select('name _id');
      res.json(facultyMembers);
      
    } catch (error) {
      console.error("Error fetching faculty members:", error);
      res.status(500).json({ message: "Error fetching faculty members" });
    }
  });
  router.put("/assignFaculty/:studentId", async (req, res) => {
    const { studentId } = req.params;
    const { facultyId } = req.body; // Faculty ID sent in the request body
  
    try {
      // Verify the faculty exists and is a valid faculty
      const faculty = await User.findById(facultyId);
      if (!faculty || faculty.role !== "faculty") {
        return res.status(400).json({ message: "Invalid faculty ID or user is not a faculty." });
      }
  
      // Find the student and assign the faculty
      const student = await Student.findById(studentId);
      if (!student) {
        return res.status(404).json({ message: "Student not found." });
      }
  
      student.facultyId = facultyId; // Assign the faculty
      await student.save(); // Save the updated student record
  
      res.json({ message: "Faculty successfully assigned to the student.", student });
    } catch (error) {
      console.error("Error assigning faculty:", error);
      res.status(500).json({ message: "Internal server error." });
    }
  });
  router.get("/assignedFaculty", async (req, res) => {
    const { email } = req.query; // Extract email from query parameters
  
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }
  
    try {
      // Find the student by email and populate the facultyId field to get faculty details
      const student = await Student.findOne({ "personalInfo.email": email }).populate("facultyId");
  
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
  
      if (!student.facultyId) {
        return res.status(404).json({ message: "No faculty assigned to this student" });
      }
  
      // Send the student details along with the populated faculty details
      return res.status(200).json({
        student: student.personalInfo,  // Student's personal information
        faculty: student.facultyId,      // Faculty details (populated from User model)
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal Server Error" });
    }
  });
  router.get('/students/faculty/:facultyId', async (req, res) => {
    try {
      const { facultyId } = req.params;  // Extract the facultyId from the request parameters
  
      // Query the Student model where the facultyId matches
      const students = await Student.find({ facultyId });
  
      if (!students || students.length === 0) {
        return res.status(404).json({ message: "No students found for this faculty." });
      }
  
      res.status(200).json(students);  // Send the students as a response
    } catch (error) {
      console.error("Error fetching students:", error);
      res.status(500).json({ message: "Error fetching students." });
    }
  });
  
  
module.exports = router; // Export the router to use it in your server
