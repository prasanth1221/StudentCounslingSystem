import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FacultyAssignments = ({ facultyId }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [message, setMessage] = useState('');
  const [assignments, setAssignments] = useState([]); // Stores old assignments

  // 📌 Fetch existing assignments
  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/assignments/faculty/${facultyId}`);
        setAssignments(response.data);
      } catch (error) {
        console.error('❌ Error fetching assignments:', error);
      }
    };

    fetchAssignments();
  }, [facultyId]);

  // 📌 Handle new assignment submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/assignments/add', {
        title,
        description,
        dueDate,
        facultyId,
      });

      setMessage('✅ Assignment added successfully');
      setAssignments([...assignments, response.data]); // Update list with new assignment
      setTitle('');
      setDescription('');
      setDueDate('');
    } catch (error) {
      setMessage('❌ Error adding assignment');
    }
  };

  return (
    <div className="grid grid-cols-2 gap-8 p-6">
      {/* 📌 Left Half: View Assignments */}
      <div className="border p-4 rounded shadow-md">
        <h2 className="text-xl font-bold mb-4">Old Assignments</h2>
        {assignments.length > 0 ? (
          <ul className="space-y-2">
            {assignments.map((assignment) => (
              <li key={assignment._id} className="border p-2 rounded">
                <h3 className="font-semibold">{assignment.title}</h3>
                <p>{assignment.description}</p>
                <p className="text-sm text-gray-500">Due: {new Date(assignment.dueDate).toDateString()}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No assignments found.</p>
        )}
      </div>

      {/* 📌 Right Half: Post Assignment */}
      <div className="border p-4 rounded shadow-md">
        <h2 className="text-xl font-bold mb-4">Post New Assignment</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Title</label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea
              className="w-full p-2 border rounded"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Due Date</label>
            <input
              type="date"
              className="w-full p-2 border rounded"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Post Assignment
          </button>
        </form>
        {message && <p className="mt-4">{message}</p>}
      </div>
    </div>
  );
};

export default FacultyAssignments;
