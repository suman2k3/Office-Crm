import React from 'react';
import { useSelector } from 'react-redux';
import AdminDashboard from './AdminDashboard';
import EmployeeDashboard from './EmployeeDashboard';

export const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  if (user?.role === 'super-admin' || user?.role === 'admin') {
    return <AdminDashboard />;
  }

  return <EmployeeDashboard />;
};

export default Dashboard;
