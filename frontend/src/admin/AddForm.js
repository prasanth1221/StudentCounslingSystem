import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const AddUserForm = () => {
  const [file, setFile] = useState(null);
  const [csvData, setCsvData] = useState([]);
  const [individualUser, setIndividualUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'faculty',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  // Handle individual user registration
  const handleIndividualRegister = async (e) => {
    e.preventDefault();
    const { name, email, password, role } = individualUser;

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', { name, email, password, role });
      setMessage('Registration successful');
      setIndividualUser({ name: '', email: '', password: '', role: 'student' }); // Reset form
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  // Handle CSV file parsing and setting file data
  const handleFileUpload = (data) => {
    const formattedData = data.map((row) => ({
      name: row.name,
      email: row.email,
      password: row.password,
      role: row.role,
    }));
    setCsvData(formattedData);
    setFile(null); // Reset file input after successful parsing
  };

  // Handle file input change for bulk upload
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile); // Store the selected file for uploading
    }
  };

  // Handle bulk upload of CSV or other files
  const handleBulkUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setError('Please select a CSV file');
      return;
    }

    setLoading(true);
    setMessage('');
    setError('');

    const formData = new FormData();
    formData.append('file', file); // Append file to form data

    try {
      // Send the file to the backend using Axios
      const response = await axios.post('http://localhost:5000/api/auth/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setMessage(response.data.message); // Show success message from server
    } catch (error) {
      setError(error.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  // Handle form input change for individual user
  const handleIndividualChange = (e) => {
    const { name, value } = e.target;
    setIndividualUser((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="container mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-lg rounded-lg p-8 md:w-3/4 lg:w-1/2 mx-auto"
      >
        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">Add Users</h2>

        {/* Bulk Upload Section */}
        <form onSubmit={handleBulkUpload}>
          <div className="mb-4">
            <label htmlFor="file" className="block text-sm font-medium text-gray-700">
              Choose CSV File
            </label>
            <input
              type="file"
              id="file"
              name="file"
              accept=".csv"
              onChange={handleFileChange}
              className="mt-2 block w-full text-sm text-gray-700 border border-gray-300 rounded-md p-2"
            />
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-all duration-300"
          >
            {loading ? 'Uploading...' : 'Bulk Upload'}
          </motion.button>
        </form>

        {/* Register Individual User Section */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-gray-600 mb-2">Register Individual User</h3>
          <form onSubmit={handleIndividualRegister}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={individualUser.name}
              onChange={handleIndividualChange}
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-200"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={individualUser.email}
              onChange={handleIndividualChange}
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-200"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={individualUser.password}
              onChange={handleIndividualChange}
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-200"
            />
            <select
  name="role"
  value="faculty"
  onChange={handleIndividualChange}
  className="w-full p-3 mb-4 border border-gray-300 rounded-lg bg-gray-200 cursor-not-allowed"
  disabled
>
  <option value="faculty">Faculty</option>
</select>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300"
            >
              {loading ? 'Registering...' : 'Register User'}
            </motion.button>
          </form>
        </div>

        {/* Display Messages */}
        {message && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-blue-100 border-t border-b border-blue-500 text-blue-700 px-4 py-3 rounded mt-4 text-center"
          >
            <p>{message}</p>
          </motion.div>
        )}

        {/* Display Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-100 border-t border-b border-red-500 text-red-700 px-4 py-3 rounded mt-4 text-center"
          >
            <p>{error}</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default AddUserForm;
