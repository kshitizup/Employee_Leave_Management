// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import ResetPassword from './components/ResetPassword';
import AdminDashboard from './components/AdminDashboard';
import EmployeeDashboard from './components/EmployeeDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import ManageOffices from './components/ManageOffices';
import ManageLeavePolicies from './components/ManageLeavePolicies';
import ManageEmployees from './components/ManageEmployee';
import CreateEmployee from './components/CreateEmployee';
import ListEmployees from './components/ListEmployees';
import DeleteEmployee from './components/DeleteEmployee';
import AssignOffice from './components/AssignOffice';
import AssignManager from './components/AssignManager';
import ViewPendingRequests from './components/ViewPendingRequests';
import ViewHandledRequests from './components/ViewHandledRequests';
import ViewProfile from './components/ViewProfile';
import AssignedOfficeManager from './components/AssignedOfficeManager';
import ApplyLeave from './components/ApplyLeave';
import LeaveHistory from './components/LeaveHistory';
import SessionManager from './components/SessionManager';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Protected routes wrapped with SessionManager */}
        <Route
          path="/*"
          element={
            <SessionManager>
              <Routes>
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
                <Route path="/manager-dashboard" element={<ManagerDashboard />} />
                <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
                <Route path="/admin/manage-offices" element={<ManageOffices />} />
                <Route path="/admin/manage-leave-policies" element={<ManageLeavePolicies />} />
                <Route path="/admin/manage-employees" element={<ManageEmployees />} />
                <Route path="/admin/manage-employees/create" element={<CreateEmployee />} />
                <Route path="/admin/manage-employees/list" element={<ListEmployees />} />
                <Route path="/admin/manage-employees/delete" element={<DeleteEmployee />} />
                <Route path="/admin/manage-employees/assign-office" element={<AssignOffice />} />
                <Route path="/admin/manage-employees/assign-manager" element={<AssignManager />} />
                <Route path="/manager/:managerId/pending" element={<ViewPendingRequests />} />
                <Route path="/manager/:managerId/history" element={<ViewHandledRequests />} />
                <Route path="/employee/assigned/:employeeId" element={<AssignedOfficeManager />} />
                <Route path="/leave/apply/:employeeId" element={<ApplyLeave />} />
                <Route path="/employee/leavehistory/:employeeId" element={<LeaveHistory />} />
                <Route path="/employee/profile/:id" element={<ViewProfile />} />
              </Routes>
            </SessionManager>
          }
        />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
