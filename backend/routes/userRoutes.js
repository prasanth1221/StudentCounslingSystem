// routes/userRoutes.js
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const csv  = require("csv-parser");
const fs = require("fs");
const User = require("../models/User");
const path = require("path");
require("dotenv").config();  // For using environment variables

const router = express.Router();

const upload = multer({
  dest: 'uploads/',  // Files will be temporarily stored in 'uploads/' folder
  limits: { fileSize: 10 * 1024 * 1024 }, // Max file size (10MB)
  fileFilter: (req, file, cb) => {
    // Only allow CSV files
    if (file.mimetype !== 'text/csv') {
      return cb(new Error('Only CSV files are allowed'));
    }
    cb(null, true);
  }
});

// CSV file upload endpoint
router.post('/upload', upload.single('file'), async (req, res) => {
  // Check if a file was uploaded
  if (!req.file) {
    return res.status(400).send({ message: 'No file uploaded' });
  }

  const users = [];

  // Log the path of the uploaded file
  console.log('Uploaded file path:', path.join(__dirname, '..', req.file.path));

  // Create a readable stream to parse the CSV file
  fs.createReadStream(path.join(__dirname, '..', req.file.path))
    .pipe(csv()) // Pipe the file content to the csv-parser
    .on('data', (row) => {
      // Log each row to ensure proper CSV parsing
      console.log("Row data:", row);
      
      // Add each user data to the 'users' array
      const user = {
        name: row.name,
        email: row.email,
        password: row.password,
        role: row.role,
      };
      users.push(user);
    })
    .on('end', async () => {
      try {
        // Log that we are inserting the users into the database
        console.log("Inserting users into the database...");

        // Insert users into the database in bulk
        await User.insertMany(users);

        // Log successful insertion
        console.log("Users inserted successfully!");

        // Delete the uploaded file after processing
        fs.unlinkSync(path.join(__dirname, '..', req.file.path));

        // Send success message with the number of users processed
        res.send({
          message: `CSV uploaded successfully. ${users.length} users processed.`,
        });
      } catch (error) {
        // Log database insertion errors
        console.error("Database insertion error:", error);

        // Clean up by deleting the uploaded file
        fs.unlinkSync(path.join(__dirname, '..', req.file.path));

        // Send error message
        res.status(500).send({ message: 'Error inserting users into the database', error: error.message });
      }
    })
    .on('error', (error) => {
      // Log errors while parsing the CSV file
      console.error("Error parsing CSV file:", error);

      // Clean up by deleting the uploaded file
      fs.unlinkSync(path.join(__dirname, '..', req.file.path));

      // Send error message
      res.status(500).send({ message: 'Error parsing CSV file', error: error.message });
    });
});

router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword, role });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Error during registration:", error); // Log the full error
    res.status(500).json({ message: "Error registering user", error: error.message });
  }
});
// Login route
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find the user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // Check if the user is an admin
    if (user.role === 'admin') {
      // For Admin, compare the password directly (since it's stored in plain text)
      if (user.password === password) {
        console.log("Admin login successful!");
      } else {
        return res.status(400).json({ message: "Incorrect admin password" });
      }
    } else {
      // For Student or Faculty, compare using bcrypt (password is hashed)
      const isPasswordMatch = await bcrypt.compare(password, user.password);

      if (!isPasswordMatch) {
        return res.status(400).json({ message: "Incorrect password" });
      }

      console.log("User login successful!");
    }

    // Generate a token if login is successful
    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });

    // Send the response with token, role, and email
    return res.status(200).json({
      message: "Login successful!",
      token,
      role: user.role,
      email: user.email,
      id: user._id  // Add email here to return to the frontend
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "An error occurred during login", error: error.message });
  }
});
router.get('/user-counts', async (req, res) => {
  try {
    // Count the number of users by role
    const studentCount = await User.countDocuments({ role: 'student' });
    const facultyCount = await User.countDocuments({ role: 'faculty' });

    // Send the counts as a response
    res.status(200).json({ studentCount, facultyCount });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving user counts', error: error.message });
  }
});
module.exports = router;
