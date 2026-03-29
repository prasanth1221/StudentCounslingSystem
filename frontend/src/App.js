// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./admin/Dashboard";
import AdminSidebar from './admin/Sidebar'; // Admin Sidebar
import StudentSidebar from './Student/StudentSidebar';// Student Sidebar
import FacultySidebar from "./Faculty/FacultySidebar";
//import User from "./admin/User";

const App = () => {
  return (
    <Router>
      <Routes>
       
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
     
        <Route path="/admin/:id" element={<AdminSidebar />} />  
        <Route path="/Student/:id" element={<StudentSidebar />} /> 
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="/Faculty/:id" element={<FacultySidebar />} /> 
        
        
      </Routes>
    </Router>
  );
};

export default App;
