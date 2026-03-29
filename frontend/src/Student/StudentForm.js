import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const StudentForm = () => {
  const [formData, setFormData] = useState({
    personalInfo: {
      fullName: "",
      studentId: "",
      program: "",
      year: "",
      contactNumber: "",
      email: "",
      dateOfBirth: "",
      gender: "Male",
      address: "",
    },
    academicInfo: {
      cgpa: "",
      academicStanding: "",
      attendance: "",
      academicGoals: "",
      subjectsOfInterest: "",
      areasForImprovement: "",
    },
    extracurricularActivities: {
      activities: "",
      clubs: "",
      leadershipRoles: "",
      competitions: "",
      certifications: "",
      participationFrequency: "",
      skillsDeveloped: "",
    },
    coCurricularActivities: {
      workshops: "",
      certifications: "",
      technicalCompetitions: "",
      projects: "",
      internships: "",
      publishedPapers: "",
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const userEmail = localStorage.getItem("email");
    if (userEmail) {
      setFormData((prevFormData) => ({
        ...prevFormData,
        personalInfo: {
          ...prevFormData.personalInfo,
          email: userEmail,
        },
      }));
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};
    for (const section in formData) {
      for (const field in formData[section]) {
        if (!formData[section][field]) {
          newErrors[`${section}.${field}`] = true;
        }
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
    setErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      delete updatedErrors[`${section}.${field}`]; // Clear error if field is updated
      return updatedErrors;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionSuccess(false);

    if (!validateForm()) {
      alert("Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post("http://localhost:5000/api/students", formData);
      setSubmissionSuccess(true);
      setFormData({
        personalInfo: {
          fullName: "",
          studentId: "",
          program: "",
          year: "",
          contactNumber: "",
          email: "",
          dateOfBirth: "",
          gender: "Male",
          address: "",
        },
        academicInfo: {
          cgpa: "",
          academicStanding: "",
          attendance: "",
          academicGoals: "",
          subjectsOfInterest: "",
          areasForImprovement: "",
        },
        extracurricularActivities: {
          activities: "",
          clubs: "",
          leadershipRoles: "",
          competitions: "",
          certifications: "",
          participationFrequency: "",
          skillsDeveloped: "",
        },
        coCurricularActivities: {
          workshops: "",
          certifications: "",
          technicalCompetitions: "",
          projects: "",
          internships: "",
          publishedPapers: "",
        },
      });
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderFields = (section, fields) =>
    Object.keys(fields).map((field) => (
      <motion.div
        key={field}
        className="mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <label className="block text-sm font-medium mb-1 capitalize">
          {field.replace(/([A-Z])/g, " $1")}
        </label>
        {field === "gender" ? (
          <select
            value={formData[section][field]}
            onChange={(e) => handleChange(section, field, e.target.value)}
            className={`w-full px-3 py-2 border ${
              errors[`${section}.${field}`] ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500`}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Non-Binary">Non-Binary</option>
            <option value="Prefer Not to Say">Prefer Not to Say</option>
          </select>
        ) : field === "email" ? (
          <input
            type="text"
            value={formData[section][field]}
            readOnly
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-200 cursor-not-allowed"
          />
        ) : (
          <input
            type={field === "dateOfBirth" ? "date" : "text"}
            value={formData[section][field]}
            placeholder={getFieldPlaceholder(field)}
            onChange={(e) => handleChange(section, field, e.target.value)}
            className={`w-full px-3 py-2 border ${
              errors[`${section}.${field}`] ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500`}
          />
        )}
        {errors[`${section}.${field}`] && (
          <p className="text-red-500 text-sm mt-1">This field is required.</p>
        )}
      </motion.div>
    ));

  const getFieldPlaceholder = (field) => {
    const examples = {
      fullName: "e.g., John Doe",
      studentId: "e.g., S12345",
      program: "e.g., Computer Science",
      year: "e.g., 3rd",
      contactNumber: "e.g., 9876543210",
      dateOfBirth: "e.g., Select a date",
      address: "e.g., 123 Main Street, Cityville",
      // Academic Information
    cgpa: "e.g., 3.8",
    academicStanding: "e.g., Excellent/Good/Average",
    attendance: "e.g., 95%",
    academicGoals: "e.g., To graduate with honors",
    subjectsOfInterest: "e.g., Artificial Intelligence, Data Science",
    areasForImprovement: "e.g., Time management, Programming skills",

    // Extracurricular Activities
    activities: "e.g., Sports, Debate Club",
    clubs: "e.g., Robotics Club, Drama Society",
    leadershipRoles: "e.g., Club President, Team Captain",
    competitions: "e.g., Hackathons, Debate Competitions",
    certifications: "e.g., Python Programming Certification",
    participationFrequency: "e.g., Weekly, Monthly",
    skillsDeveloped: "e.g., Teamwork, Communication, Leadership",

    // Co-Curricular Activities
    workshops: "e.g., AI Workshop, Web Development Bootcamp",
    certifications: "e.g., Certified Data Scientist, AWS Cloud Certification",
    technicalCompetitions: "e.g., Coding Competitions, Robotics Challenges",
    projects: "e.g., Smart Home Automation System",
    internships: "e.g., Software Development Intern at XYZ Corp.",
    publishedPapers: "e.g., Research Paper on Machine Learning in IEEE",
    };
    return examples[field] || "Enter value";
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg"
    >
      <h1 className="text-3xl font-bold text-center mb-6">Student Information Form</h1>
      <form onSubmit={handleSubmit}>
        <fieldset className="mb-6">
          <legend className="text-xl font-semibold mb-2">1. Personal Information</legend>
          {renderFields("personalInfo", formData.personalInfo)}
        </fieldset>

        <fieldset className="mb-6">
          <legend className="text-xl font-semibold mb-2">2. Academic Information</legend>
          {renderFields("academicInfo", formData.academicInfo)}
        </fieldset>

        <fieldset className="mb-6">
          <legend className="text-xl font-semibold mb-2">3. Extracurricular Activities</legend>
          {renderFields("extracurricularActivities", formData.extracurricularActivities)}
        </fieldset>

        <fieldset className="mb-6">
          <legend className="text-xl font-semibold mb-2">4. Co-curricular Activities</legend>
          {renderFields("coCurricularActivities", formData.coCurricularActivities)}
        </fieldset>

        <button
          type="submit"
          className={`w-full py-2 px-4 text-white font-bold rounded-md transition-all ${
            isSubmitting ? "bg-gray-500 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
      {submissionSuccess && (
        <div className="mt-4 text-center text-green-600 font-semibold">
          Student data submitted successfully!
        </div>
      )}
    </motion.div>
  );
};

export default StudentForm;
