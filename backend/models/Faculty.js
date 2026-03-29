const mongoose = require('mongoose');

const FacultySchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,  // Ensure the full name is required
  },
  program: {
    type: String,
    required: true,  // Program the faculty is associated with
  },
  email: {
    type: String,
    required: true,
    unique: true,  // Ensure email is unique for each faculty member
  },
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',  // Reference to the User model, assuming faculty are stored in the 'User' collection
    required: true,  // Make sure this field is required
  },
});

const Faculty = mongoose.model('Faculty', FacultySchema);

module.exports = Faculty;
