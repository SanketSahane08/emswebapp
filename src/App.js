import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import AdminPermissions from './pages/AdminPermissions';
import ManagerDashboard from './pages/Manager';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/adminpermissions" element={<AdminPermissions />} />
        <Route path="/manager" element={<ManagerDashboard />} /> {/* Assuming Home is the Manager Dashboard */}
        {/* Add other routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;
