import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FacultyDashboard = () => {
  const [facultyDetails, setFacultyDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const email = localStorage.getItem('email'); // Get email from localStorage

    if (email) {
      fetchFacultyData(email);
    } else {
      setError('No faculty email found in localStorage.');
      setIsLoading(false);
    }
  }, []);

  const fetchFacultyData = async (email) => {
    try {
      setIsLoading(true);
      const response = await axios.get(`http://localhost:5000/api/faculty-data?email=${email}`);
      setFacultyDetails(response.data);
      setIsLoading(false);
    } catch (err) {
      setError('Error fetching faculty data');
      setIsLoading(false);
    }
  };

  if (isLoading) return <div className="text-center text-lg font-semibold">Loading...</div>;
  if (error) return <div className="text-center text-red-500 font-semibold">{error}</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-semibold text-center text-gray-800 mb-6">Faculty Dashboard</h1>
        {facultyDetails ? (
          <div className="space-y-4">
            <div className="text-lg text-gray-700">
              <h2 className="text-2xl font-semibold text-blue-600">{facultyDetails.fullName}</h2>
              <p className="mt-2"><strong>Name:</strong> {facultyDetails.name}</p>
              <p className="mt-2"><strong>Email:</strong> {facultyDetails.email}</p>
              {/* <p><strong>Department:</strong> {facultyDetails.department}</p> */}
              {/* Check if courses exist and is an array before calling join */}
              {/* <p><strong>Courses:</strong> {Array.isArray(facultyDetails.courses) ? facultyDetails.courses.join(', ') : 'No courses assigned'}</p>
              <p><strong>Office Hours:</strong> {facultyDetails.officeHours}</p> */}
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500">No faculty data available.</p>
        )}
      </div>
    </div>
  );
};

export default FacultyDashboard;
