import React, { useState, useEffect } from "react";
import axios from "axios";

const AssignedFaculty = () => {
  const [facultyDetails, setFacultyDetails] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAssignedFaculty = async () => {
      const email = localStorage.getItem("email");  // Get email from localStorage

      if (!email) {
        setError("Email not found in localStorage.");
        return;
      }

      try {
        // Send GET request to fetch the assigned faculty based on email
        const response = await axios.get("http://localhost:5000/api/assignedFaculty", {
          params: { email },  // Pass email as query parameter
        });

        setFacultyDetails(response.data);  // Set the response data in state
      } catch (err) {
        console.error("Error fetching assigned faculty details:", err);
        setError(err.response?.data?.message || "Error fetching details.");
      }
    };

    fetchAssignedFaculty();  // Call the function to fetch data
  }, []);

  return (
    <div className="min-h-400 bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-3xl">
        {error && (
          <div className="bg-red-100 text-red-800 p-4 rounded mb-4">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {facultyDetails && (
          <div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-6">
              Assigned Faculty Details
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Name:</span>
                <span className="text-gray-600">{facultyDetails.faculty.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Email:</span>
                <span className="text-gray-600">{facultyDetails.faculty.email}</span>
              </div>
              {/* You can add more details about the faculty here */}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignedFaculty;
