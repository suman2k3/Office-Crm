import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../slices/authSlice';
import employeesReducer from '../slices/employeesSlice';
import attendanceReducer from '../slices/attendanceSlice';
import leavesReducer from '../slices/leavesSlice';
import payrollReducer from '../slices/payrollSlice';
import reportsReducer from '../slices/reportSlice';
import notificationsReducer from '../slices/notificationSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    employees: employeesReducer,
    attendance: attendanceReducer,
    leaves: leavesReducer,
    payroll: payrollReducer,
    reports: reportsReducer,
    notifications: notificationsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Turn off serialization warnings for Date objects if needed
    }),
});

export default store;
