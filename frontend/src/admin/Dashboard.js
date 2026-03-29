import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [studentCount, setStudentCount] = useState(0);
  const [facultyCount, setFacultyCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserCounts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/auth/user-counts');
        setStudentCount(response.data.studentCount);
        setFacultyCount(response.data.facultyCount);
        setLoading(false);
      } catch (error) {
        setError('Error fetching user counts');
        setLoading(false);
      }
    };

    fetchUserCounts();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-semibold text-gray-800">Admin Dashboard</h1>

      {/* Display user counts */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="p-4 bg-blue-100 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-blue-800">Total Students</h2>
          <p className="mt-2 text-lg">{studentCount}</p>
        </div>
        <div className="p-4 bg-green-100 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-green-800">Total Faculty</h2>
          <p className="mt-2 text-lg">{facultyCount}</p>
        </div>
        <div className="p-4 bg-yellow-100 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-yellow-800">Pending Reports</h2>
          <p className="mt-2 text-lg">15</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
