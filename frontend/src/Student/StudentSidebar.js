import React, { useState, useEffect } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import axios from 'axios';
import Profile from './Profile';
import StudentForm from './StudentForm';
import AssignedFaculty from './AssignedFaculty';
import StudentAssignments from './Activities';
import { Menu, X, User, Users, Activity, Calendar, LogOut } from 'lucide-react';


const StudentSidebar = () => {
  const { id } = useParams();
  const [studentName, setStudentName] = useState('');
  const [error, setError] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { path: '/student/profile', label: 'Profile', icon: User },
    { path: '/student/studentform', label: 'StudentForm', icon: User },
    { path: '/student/assignedfaculty', label: 'Assigned Faculty', icon: Users },
    { path: '/student/activities', label: 'Activities', icon: Activity },
    { path: '/student/counseling', label: 'Counseling', icon: Calendar },
  ];

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Fetch student details
  useEffect(() => {
    const fetchStudentDetails = async () => {
      try {
        const token = localStorage.getItem('authToken'); // Retrieve token from localStorage
        const response = await axios.get('http://localhost:5000/api/profile', {
          headers: {
            Authorization: `Bearer ${token}`, // Send token in Authorization header
          },
        });
        setStudentName(response.data.name); // Set the logged-in student's name
      } catch (err) {
        console.error('Error fetching student details:', err);
        setError(err.response?.data?.message || 'Error fetching student details.');
      }
    };

    fetchStudentDetails();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row" style={{ height: "100vh" }}>
      {/* Mobile Header */}
      <div className="lg:hidden bg-[#2c3e50] text-white p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Student Dashboard</h1>
        <button onClick={toggleSidebar} className="p-2 rounded-md hover:bg-[#34495e] transition-colors">
          {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 transform lg:relative lg:translate-x-0
          w-64 bg-[#2c3e50] p-6 transition-transform duration-300 ease-in-out z-30
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:flex lg:flex-col lg:justify-between lg:static lg:translate-x-0`}
      >
        {/* Sidebar Header */}
        <div className="hidden lg:block mb-8">
          <h2 className="text-2xl font-bold text-white">Welcome, {studentName || "Student"}</h2>
        </div>

        {/* Navigation */}
        <nav className="flex-1">
          <ul className="space-y-4">
            {navItems.map(({ path, label, icon: Icon }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 p-2 rounded-lg transition-colors ${
                      isActive
                        ? 'text-[#f39c12] bg-[#34495e]'
                        : 'text-gray-300 hover:text-[#f39c12] hover:bg-[#34495e]'
                    }`
                  }
                >
                  <Icon className="h-5 w-5" />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout Button */}
        <button
          onClick={() => {
            localStorage.removeItem('authToken');
            window.location.href = '/';
          }}
          className="mt-8 w-full flex items-center justify-center space-x-2 bg-[#e74c3c] hover:bg-[#c0392b] text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 lg:p-8 p-4" style={{ overflow: "auto" }}>
        {/* Dynamic Content based on Route */}
        {id === 'profile' && <Profile />}
        {id === 'studentform' && <StudentForm />}
        {id === 'assignedfaculty' && <AssignedFaculty />}
        {id === 'studentassignments' && <StudentAssignments />}
        {/* Add more components based on the 'id' if needed */}
      </div>
    </div>
  );
};

export default StudentSidebar;
