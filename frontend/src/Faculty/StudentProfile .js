import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Student = () => {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [viewingStudent, setViewingStudent] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setIsLoading(true);
    try {
      // Get the facultyId from localStorage
      const facultyId = localStorage.getItem("id");  // Assuming the logged-in user's ID is the facultyId

      if (!facultyId) {
        console.error("Faculty ID not found in localStorage");
        return;
      }

      // API call to fetch students by matching the facultyId
      const response = await axios.get(`http://localhost:5000/api/students/faculty/${facultyId}`);
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleView = (student) => {
    setViewingStudent(student);
  };

  const closeViewModal = () => {
    setViewingStudent(null);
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
      ) : students.length === 0 ? (
        <div className="text-center text-gray-500">No students available.</div>
      ) : (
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
                      className="text-green-600 hover:underline px-2 py-1"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Student Details Modal */}
      {viewingStudent && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={closeViewModal}
        >
          <div
            className="bg-white p-8 rounded-lg w-full max-w-4xl max-h-screen overflow-y-auto shadow-lg"
            onClick={(e) => e.stopPropagation()} // Prevent modal close when clicking inside
          >
            <h2 className="text-2xl font-semibold mb-6 text-center">Student Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Display student information */}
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

    </motion.div>
  );
};

export default Student;
