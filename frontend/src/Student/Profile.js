import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const initialFormData = {
  fullName: "",
  studentId: "",
  program: "",
  year: "",
  contactNumber: "",
  email: "",
  dateOfBirth: "",
  gender: "Male",
  address: "",
  cgpa: "",
  academicStanding: "",
  attendance: "",
  academicGoals: "",
  subjectsOfInterest: "",
  areasForImprovement: "",
  activities: "",
  clubs: "",
  leadershipRoles: "",
  competitions: "",
  certifications: "",
  participationFrequency: "",
  skillsDeveloped: "",
  workshops: "",
  technicalCompetitions: "",
  projects: "",
  internships: "",
  publishedPapers: "",
};

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setIsLoading(true);
    try {
        const token = localStorage.getItem("token"); // Retrieve token
        const userEmail = localStorage.getItem("email"); // Assuming user's email is stored in localStorage

        if (!userEmail) {
            console.error("User email not found in localStorage");
            return;
        }

        const response = await axios.get("http://localhost:5000/api/students", {
            params: { email: userEmail }, // Pass email as query parameter
            headers: {
                Authorization: `Bearer ${token}`, // Pass token for authentication
            },
        });
        setStudents(response.data);
    } catch (error) {
        console.error("Error fetching students:", error);
    } finally {
        setIsLoading(false);
    }
};

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        const token = localStorage.getItem("token");  // Assuming the token is stored in localStorage
        await axios.delete(`http://localhost:5000/api/students/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,  // Add the token in the headers
          },
        });
        fetchStudents();
      } catch (error) {
        console.error("Error deleting student:", error);
      }
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setFormData({ ...student.personalInfo });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/api/students/${editingStudent._id}`,
        { personalInfo: formData }
      );
      fetchStudents();
      setEditingStudent(null);
      resetForm();
    } catch (error) {
      console.error("Error updating student:", error);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleView = (student) => {
    setViewingStudent(student);
  };

  const closeViewModal = () => {
    setViewingStudent(null);
  };

  const closeEditModal = () => {
    setEditingStudent(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData(initialFormData);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg"
    >
      <h1 className="text-3xl font-bold text-center mb-6">Student Dashboard</h1>

      {isLoading ? (
        <div className="text-center text-gray-500">Loading students...</div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full table-auto border-collapse mb-6">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left border-b">Full Name</th>
                  <th className="px-4 py-2 text-left border-b">Program</th>
                  <th className="px-4 py-2 text-left border-b">Email</th>
                  <th className="px-4 py-2 text-left border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td className="px-4 py-2 border-b">{student.personalInfo.fullName}</td>
                    <td className="px-4 py-2 border-b">{student.personalInfo.program}</td>
                    <td className="px-4 py-2 border-b">{student.personalInfo.email}</td>
                    <td className="px-4 py-2 border-b">
                      <button
                        onClick={() => handleView(student)}
                        className="text-green-600 hover:underline px-2 py-1 mr-2"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleEdit(student)}
                        className="text-blue-600 hover:underline px-2 py-1 mr-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(student._id)}
                        className="text-red-600 hover:underline px-2 py-1"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Viewing Student Details Modal */}
          {viewingStudent && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
              <div className="bg-white p-8 rounded-lg w-full max-w-4xl max-h-screen overflow-y-auto shadow-lg">
                <h2 className="text-2xl font-semibold mb-6 text-center">Student Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { label: "Full Name", value: viewingStudent.personalInfo.fullName },
                    { label: "Student ID", value: viewingStudent.personalInfo.studentId },
                    { label: "Program", value: viewingStudent.personalInfo.program },
                    { label: "Year", value: viewingStudent.personalInfo.year },
                    { label: "Contact Number", value: viewingStudent.personalInfo.contactNumber },
                    { label: "Email", value: viewingStudent.personalInfo.email },
                    { label: "Date of Birth", value: viewingStudent.personalInfo.dateOfBirth },
                    { label: "Gender", value: viewingStudent.personalInfo.gender },
                    { label: "Address", value: viewingStudent.personalInfo.address },
                    { label: "Academic Standing", value: viewingStudent.academicInfo.academicStanding },
                    { label: "Attendance", value: viewingStudent.academicInfo.attendance },
                    { label: "Academic Goals", value: viewingStudent.academicInfo.academicGoals },
                    { label: "Subjects of Interest", value: viewingStudent.academicInfo.subjectsOfInterest },
                    { label: "Areas for Improvement", value: viewingStudent.academicInfo.areasForImprovement },
                    { label: "Activities", value: viewingStudent.extracurricularActivities.activities },
                    { label: "Clubs", value: viewingStudent.extracurricularActivities.clubs },
                    { label: "Leadership Roles", value: viewingStudent.extracurricularActivities.leadershipRoles },
                    { label: "Competitions", value: viewingStudent.extracurricularActivities.competitions },
                    { label: "Certifications", value: viewingStudent.extracurricularActivities.certifications },
                    { label: "Participation Frequency", value: viewingStudent.extracurricularActivities.participationFrequency },
                    { label: "Skills Developed", value: viewingStudent.extracurricularActivities.skillsDeveloped },
                    { label: "Workshops", value: viewingStudent.coCurricularActivities.workshops },
                    { label: "Technical Competitions", value: viewingStudent.coCurricularActivities.technicalCompetitions },
                    { label: "Projects", value: viewingStudent.coCurricularActivities.projects },
                    { label: "Internships", value: viewingStudent.coCurricularActivities.internships },
                    { label: "Published Papers", value: viewingStudent.coCurricularActivities.publishedPapers },
                  ].map((field, index) => (
                    <div key={index} className="flex flex-col">
                      <label className="text-sm font-medium mb-1">{field.label}</label>
                      <input
                        type="text"
                        value={field.value || ""}
                        readOnly
                        className="p-3 border rounded-md bg-gray-200 text-gray-700"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-6 text-center">
                  <button
                    onClick={closeViewModal}
                    className="px-8 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition duration-300"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

        {/* Edit Student Modal */}
{editingStudent && (
  <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
    <div className="bg-white p-8 rounded-lg w-full max-w-4xl max-h-screen overflow-y-auto shadow-lg">
      <h2 className="text-2xl font-semibold mb-6 text-center">Edit Student Details</h2>
      <form onSubmit={handleUpdate}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { label: "Full Name", value: formData.fullName, field: "fullName" },
            { label: "Student ID", value: formData.studentId, field: "studentId" },
            { label: "Program", value: formData.program, field: "program" },
            { label: "Year", value: formData.year, field: "year" },
            { label: "Contact Number", value: formData.contactNumber, field: "contactNumber" },
            { label: "Email", value: formData.email, field: "email" },
            { label: "Date of Birth", value: formData.dateOfBirth, field: "dateOfBirth" },
            { 
              label: "Gender", 
              value: formData.gender, 
              field: "gender", 
              isSelect: true, 
              options: ["Male", "Female", "Other"] 
            },
            { label: "Address", value: formData.address, field: "address" },
            { label: "Academic Standing", value: formData.academicStanding, field: "academicStanding" },
            { label: "Attendance", value: formData.attendance, field: "attendance" },
            { label: "Academic Goals", value: formData.academicGoals, field: "academicGoals" },
            { label: "Subjects of Interest", value: formData.subjectsOfInterest, field: "subjectsOfInterest" },
            { label: "Areas for Improvement", value: formData.areasForImprovement, field: "areasForImprovement" },
            { label: "Activities", value: formData.activities, field: "activities" },
            { label: "Clubs", value: formData.clubs, field: "clubs" },
            { label: "Leadership Roles", value: formData.leadershipRoles, field: "leadershipRoles" },
            { label: "Competitions", value: formData.competitions, field: "competitions" },
            { label: "Certifications", value: formData.certifications, field: "certifications" },
            { label: "Participation Frequency", value: formData.participationFrequency, field: "participationFrequency" },
            { label: "Skills Developed", value: formData.skillsDeveloped, field: "skillsDeveloped" },
            { label: "Workshops", value: formData.workshops, field: "workshops" },
            { label: "Technical Competitions", value: formData.technicalCompetitions, field: "technicalCompetitions" },
            { label: "Projects", value: formData.projects, field: "projects" },
            { label: "Internships", value: formData.internships, field: "internships" },
            { label: "Published Papers", value: formData.publishedPapers, field: "publishedPapers" },
          ].map((field, index) => (
            <div key={index} className="flex flex-col">
              <label className="text-sm font-medium mb-1">{field.label}</label>
              {field.isSelect ? (
                <select
                  value={formData[field.field] || ""}
                  onChange={(e) => handleChange(field.field, e.target.value)}
                  className="p-3 border rounded-md text-gray-700"
                >
                  <option value="" disabled>Select Gender</option>
                  {field.options.map((option, idx) => (
                    <option key={idx} value={option}>{option}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={formData[field.field] || ""}
                  onChange={(e) => handleChange(field.field, e.target.value)}
                  className="p-3 border rounded-md text-gray-700"
                  readOnly={field.field === "email"} // Make the email field read-only
                />
              )}
            </div>
          ))}
        </div>

<div className="mt-6 text-center">
  <button
    type="submit"
    className="px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300"
  >
    Update
  </button>
  <button
    type="button"
    onClick={closeEditModal}
    className="ml-4 px-8 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition duration-300"
  >
    Cancel
  </button>
</div>
</form>
</div>
</div>
)}
</>
)}
</motion.div>
  );
};

export default Dashboard;
