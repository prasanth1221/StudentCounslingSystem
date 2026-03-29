import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [facultyList, setFacultyList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [assigningFacultyStudent, setAssigningFacultyStudent] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [searchQuery, setSearchQuery] = useState(""); // State for search query

  useEffect(() => {
    fetchStudents();
    fetchFaculty();
  }, []);

  const fetchStudents = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get("http://localhost:5000/api/dot");
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchFaculty = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/faculty");
      setFacultyList(response.data);
    } catch (error) {
      console.error("Error fetching faculty:", error);
    }
  };

  const filteredStudents = students.filter((student) =>
    student.personalInfo.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAssignFaculty = async () => {
    if (assigningFacultyStudent && selectedFaculty) {
      try {
        const response = await axios.put(
          `http://localhost:5000/api/assignFaculty/${assigningFacultyStudent._id}`,
          { facultyId: selectedFaculty }
        );
        alert(response.data.message);
        fetchStudents();
        setAssigningFacultyStudent(null);
      } catch (error) {
        console.error("Error assigning faculty:", error);
        alert("Error assigning faculty: " + error.response?.data?.message || error.message);
      }
    }
  };

  const handleView = (student) => {
    setViewingStudent(student);
  };

  const closeViewModal = () => {
    setViewingStudent(null);
  };

  const closeAssignFacultyModal = () => {
    setAssigningFacultyStudent(null);
    setSelectedFaculty("");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg"
    >
      <h1 className="text-3xl font-bold text-center mb-6">Student Dashboard</h1>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by student name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full p-3 border rounded-md"
        />
      </div>

      {isLoading ? (
        <div className="text-center text-gray-500">Loading students...</div>
      ) : filteredStudents.length === 0 ? (
        <div className="text-center text-gray-500">No students found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse mb-6">
            <thead>
              <tr>
                <th className="px-4 py-2 text-left border-b">Full Name</th>
                <th className="px-4 py-2 text-left border-b">Program</th>
                <th className="px-4 py-2 text-left border-b">Email</th>
                <th className="px-4 py-2 text-left border-b">Assign Faculty</th>
                <th className="px-4 py-2 text-left border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student._id}>
                  <td className="px-4 py-2 border-b">{student.personalInfo.fullName}</td>
                  <td className="px-4 py-2 border-b">{student.personalInfo.program}</td>
                  <td className="px-4 py-2 border-b">{student.personalInfo.email}</td>
                  <td className="px-4 py-2 border-b">
                    <button
                      onClick={() => setAssigningFacultyStudent(student)}
                      className="text-green-600 hover:underline px-2 py-1"
                    >
                      Assign Faculty
                    </button>
                  </td>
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
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-semibold mb-6 text-center">Student Details</h2>
            {/* Modal content */}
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

      {/* Assign Faculty Modal */}
      {assigningFacultyStudent && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={closeAssignFacultyModal}
        >
          <div
            className="bg-white p-8 rounded-lg w-full max-w-4xl shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-semibold mb-6 text-center">
              Assign Faculty to {assigningFacultyStudent.personalInfo.fullName}
            </h2>
            <div className="mb-6">
              <select
                onChange={(e) => setSelectedFaculty(e.target.value)}
                value={selectedFaculty}
                className="p-2 border rounded-md w-full"
              >
                <option value="">Select Faculty</option>
                {facultyList.map((faculty) => (
                  <option key={faculty._id} value={faculty._id}>
                    {faculty.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex justify-center">
              <button
                onClick={handleAssignFaculty}
                className="px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300"
              >
                Assign Faculty
              </button>
            </div>
            <div className="mt-4 text-center">
              <button
                onClick={closeAssignFacultyModal}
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

export default Dashboard;
