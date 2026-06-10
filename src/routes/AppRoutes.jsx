import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import MainLayout from '../layouts/MainLayout';

// Loading Screen
const PageLoader = () => (
  <div className="flex h-full min-h-[50vh] w-full items-center justify-center">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
  </div>
);

// Lazy-loaded Pages
const Login = lazy(() => import('../pages/auth/Login'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
const Unauthorized = lazy(() => import('../pages/auth/Unauthorized'));

// Core Pages
const Dashboard = lazy(() => import('../pages/dashboard/Dashboard'));
const AttendanceList = lazy(() => import('../pages/attendance/AttendanceList'));
const AttendanceRequests = lazy(() => import('../pages/attendance/AttendanceRequests'));
const SalaryDetails = lazy(() => import('../pages/payroll/SalaryDetails'));
const PayrollList = lazy(() => import('../pages/payroll/PayrollList'));
const DailyReports = lazy(() => import('../pages/reports/DailyReports'));
const LeaveList = lazy(() => import('../pages/leaves/LeaveList'));
const EmployeeList = lazy(() => import('../pages/employees/EmployeeList'));
const EmployeeCreate = lazy(() => import('../pages/employees/EmployeeCreate'));
const DepartmentList = lazy(() => import('../pages/departments/DepartmentList'));
const Profile = lazy(() => import('../pages/profile/Profile'));
const Settings = lazy(() => import('../pages/settings/Settings'));

export const AppRoutes = () => {
  return (
    <Suspense fallback={<div className="flex h-screen w-screen items-center justify-center bg-bg-app"><PageLoader /></div>}>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Protected Routes inside MainLayout */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard Route - renders view based on user role */}
          <Route index element={<Dashboard />} />

          {/* Shared Protected Pages */}
          <Route path="attendance" element={<AttendanceList />} />
          <Route path="salary" element={<SalaryDetails />} />
          <Route path="reports" element={<DailyReports />} />
          <Route path="leaves" element={<LeaveList />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />

          {/* Manager & Admin Pages */}
          <Route
            path="admin/attendance-requests"
            element={
              <ProtectedRoute allowedRoles={['super-admin', 'admin', 'manager']}>
                <AttendanceRequests />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/employees"
            element={
              <ProtectedRoute allowedRoles={['super-admin', 'admin']}>
                <EmployeeList />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/employees/new"
            element={
              <ProtectedRoute allowedRoles={['super-admin', 'admin']}>
                <EmployeeCreate />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/employees/edit/:id"
            element={
              <ProtectedRoute allowedRoles={['super-admin', 'admin']}>
                <EmployeeCreate isEdit />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/departments"
            element={
              <ProtectedRoute allowedRoles={['super-admin', 'admin', 'manager']}>
                <DepartmentList />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/payroll"
            element={
              <ProtectedRoute allowedRoles={['super-admin', 'admin']}>
                <PayrollList />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Fallback to root */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
