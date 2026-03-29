const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  personalInfo: {
    fullName: String,
    studentId: String,
    program: String,
    year: String,
    contactNumber: String,
    email: String,
    dateOfBirth: Date,
    gender: String,
    address: String,
  },
  academicInfo: {
    cgpa: String,
    academicStanding: String,
    attendance: String,
    academicGoals: String,
    subjectsOfInterest: String,
    areasForImprovement: String,
  },
  extracurricularActivities: {
    activities: String,
    clubs: String,
    leadershipRoles: String,
    competitions: String,
    certifications: String,
    participationFrequency: String,
    skillsDeveloped: String,
  },
  coCurricularActivities: {
    workshops: String,
    certifications: String,
    technicalCompetitions: String,
    projects: String,
    internships: String,
    publishedPapers: String,
  },
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Refers to the 'User' model for faculty
    required: false, // Faculty may not always be assigned initially
  },
});

module.exports = mongoose.model("Student", studentSchema);
