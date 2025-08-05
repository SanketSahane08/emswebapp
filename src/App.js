import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import Employee from './pages/Employee';
import AdminPermissions from './pages/AdminPermissions';
import Manager from './pages/Manager';
import EmployeeDashboard from './pages/Employee';
import EmployeeForm from './pages/addemployee';
import FinancialDashboard from './pages/FinancialDashboard'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/adminpermissions" element={<AdminPermissions />} />
        <Route path="/manager" element={<Manager />} /> {/* Assuming Home is the Manager Dashboard */}
        {/* Add other routes as needed */}
      <Route path="/employee"element={<EmployeeDashboard/>}/>

      <Route path="/financialdashboard" element={<FinancialDashboard />}/> 
        <Route path="/attendance/mark" element={<div>Mark Attendance</div>} />
         <Route path="/attendance/history" element={<div>Attendance History</div>} />
         <Route path="/leave/apply" element={<div>Apply for Leave</div>} />
         <Route path="/leave/status" element={<div>Leave Status</div>} />
         <Route path="/salary" element={<div>Salary & Payslips</div>} />
         <Route path="/calendar" element={<div>Holiday Calendar</div>} />
         <Route path="/logout" element={<div>Logging out...</div>} />
         <Route path ="/addemployee" element={<EmployeeForm/>}/>


      </Routes>
    </Router>
  );
}

export default App;
