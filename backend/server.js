// app.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs'); // Import bcrypt for password hashing
const User = require('./models/User'); // Import the User model
const userRoutes = require('./routes/userRoutes');
const adminRouter = require('./routes/adminRouter');
const facultyRouter = require('./routes/facultyRouter');
const studentRoutes = require("./routes/studentRoutes");
// const assignment = require("./routes/assignment")

// Load environment variables
dotenv.config();

// Create an express app
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => console.log('Error connecting to MongoDB:', error));

// Routes
app.use("/api/auth", userRoutes);
app.use('/api', facultyRouter);
app.use('/api', adminRouter); 
app.use("/api/students", studentRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// Function to create admin if not exists
const createAdminIfNotExists = async () => {
  const adminExists = await User.findOne({ role: "admin" });
  if (!adminExists) {
    // Admin details with un-hashed password (NOT SECURE)
    const adminDetails = {
      name: "Admin User",
      email: "admin@example.com",
      password: "Admin@123", // Plaintext password (insecure)
      role: "admin",
    };

    const admin = new User({
      name: adminDetails.name,
      email: adminDetails.email,
      password: adminDetails.password, 
      role: adminDetails.role,
    });

    await admin.save();
    console.log("Admin created without hashing password (NOT SECURE)");
  } else {
    console.log("Admin already exists.");
  }
};

createAdminIfNotExists();

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
