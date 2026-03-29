import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StudentAssignments = ({ studentId }) => {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const response = await axios.get(`/api/assignments/student/${studentId}`);
        setAssignments(response.data);
      } catch (error) {
        console.error('Error fetching assignments:', error);
      }
    };

    fetchAssignments();
  }, [studentId]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Your Assignments</h2>
      {assignments.length === 0 ? (
        <p className="text-gray-500">No assignments are posted.</p>
      ) : (
        <ul className="space-y-4">
          {assignments.map((assignment) => (
            <li key={assignment._id} className="p-4 border rounded">
              <h3 className="font-semibold">{assignment.title}</h3>
              <p>{assignment.description}</p>
              <p className="text-sm text-gray-500">Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
              <p className="text-sm text-gray-500">Faculty: {assignment.faculty.name}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentAssignments;
