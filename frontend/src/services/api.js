// src/services/api.js
import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const loginUser = async (userData) => {
  return axios.post(`${API_URL}/auth/login`, userData);
};

export const registerUser = async (userData) => {
  return axios.post(`${API_URL}/auth/register`, userData);
};

export const getAllUsers = async () => {
  return axios.get(`${API_URL}/users`);
};

export const getAssignedStudents = async () => {
  return axios.get(`${API_URL}/faculty/assigned-students`);
};

export const getStudentDetails = async () => {
  return axios.get(`${API_URL}/student/details`);
};

export const getStudentActivities = async () => {
  return axios.get(`${API_URL}/student/activities`);
};
