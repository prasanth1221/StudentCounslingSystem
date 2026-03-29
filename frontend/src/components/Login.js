import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
  
      // Log the response to check the data structure
      console.log("Login Response:", response.data);
  
      // Check if email exists in the response
      if (response.data && response.data.email) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);
        localStorage.setItem("id", response.data.id)
        localStorage.setItem("email", response.data.email); // Ensure email is here
      } else {
        console.error("Email is missing in the response");
      }
  
      const role = response.data.role;
  
      // Conditional navigation based on user role
      if (role === "faculty") {
        navigate("faculty/facultydashboard");
      } else if (role === "admin") {
        navigate("/admin/Dashboard");
      } else if (role === "student") {
        navigate("/student/profile");
      } else {
        navigate("/hod-dashboard");
      }
    } catch (err) {
      if (err.response && err.response.status === 400) {
        setError("Invalid credentials. Please try again.");
      } else if (err.response && err.response.status === 500) {
        setError("Server error. Please try again later.");
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    }
  };
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 ">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-xl transform transition-all duration-500 hover:scale-105 hover:shadow-2xl">
        <h2 className="text-2xl font-semibold text-center mb-6 animate__animated animate__fadeIn animate__delay-1s">Login</h2>
        {error && <p className="text-red-600 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500 transition-all duration-300"
            required
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500 transition-all duration-300"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-600"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-indigo-500 text-white font-semibold rounded-md hover:bg-indigo-600 transition duration-200 transform hover:scale-105"
          >
            Login
          </button>
        </form>
        <p className="text-center mt-4 text-gray-600">
          Don’t have an account?{" "}
          <a
            href="/register"
            className="text-indigo-500 hover:text-indigo-600 transition duration-300"
          >
            Register here
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
