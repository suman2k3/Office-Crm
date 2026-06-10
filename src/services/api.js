import axios from 'axios';

// --- MOCK DATABASE SEED DATA ---
const DEFAULT_DEPARTMENTS = [
  { id: 'dept-1', name: 'Information Technology', manager: 'Robert Chen', employeesCount: 4, budget: 150000 },
  { id: 'dept-2', name: 'Human Resources', manager: 'Sarah Jenkins', employeesCount: 2, budget: 80000 },
  { id: 'dept-3', name: 'Finance & Accounts', manager: 'Michael Brown', employeesCount: 2, budget: 120000 },
  { id: 'dept-4', name: 'Operations', manager: 'Jessica Davis', employeesCount: 2, budget: 90000 },
  { id: 'dept-5', name: 'Sales & Marketing', manager: 'James Smith', employeesCount: 2, budget: 110000 },
];

const DEFAULT_EMPLOYEES = [
  {
    id: 'EMP001',
    firstName: 'John',
    lastName: 'Doe',
    email: 'admin@enterprise.com',
    role: 'super-admin',
    department: 'Information Technology',
    designation: 'Director of Technology',
    phone: '+1 (555) 019-2834',
    joiningDate: '2022-01-15',
    status: 'Active',
    baseSalary: 12000,
    allowances: 1800,
    deductions: 1200,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    performanceRate: 4.8,
  },
  {
    id: 'EMP002',
    firstName: 'Sarah',
    lastName: 'Jenkins',
    email: 'hr@enterprise.com',
    role: 'admin',
    department: 'Human Resources',
    designation: 'HR Manager',
    phone: '+1 (555) 014-9921',
    joiningDate: '2022-06-10',
    status: 'Active',
    baseSalary: 7500,
    allowances: 1000,
    deductions: 800,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    performanceRate: 4.5,
  },
  {
    id: 'EMP003',
    firstName: 'Robert',
    lastName: 'Chen',
    email: 'manager@enterprise.com',
    role: 'manager',
    department: 'Information Technology',
    designation: 'IT Tech Lead',
    phone: '+1 (555) 017-8833',
    joiningDate: '2023-02-01',
    status: 'Active',
    baseSalary: 9500,
    allowances: 1400,
    deductions: 1000,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    performanceRate: 4.6,
  },
  {
    id: 'EMP004',
    firstName: 'Emily',
    lastName: 'Taylor',
    email: 'employee@enterprise.com',
    role: 'employee',
    department: 'Information Technology',
    designation: 'Senior Frontend Developer',
    phone: '+1 (555) 012-7744',
    joiningDate: '2023-08-15',
    status: 'Active',
    baseSalary: 6800,
    allowances: 800,
    deductions: 600,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    performanceRate: 4.9,
  },
  {
    id: 'EMP005',
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'finance@enterprise.com',
    role: 'manager',
    department: 'Finance & Accounts',
    designation: 'Finance Lead',
    phone: '+1 (555) 013-1122',
    joiningDate: '2022-11-20',
    status: 'Active',
    baseSalary: 8200,
    allowances: 1100,
    deductions: 900,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    performanceRate: 4.4,
  },
  {
    id: 'EMP006',
    firstName: 'Jessica',
    lastName: 'Davis',
    email: 'jessica@enterprise.com',
    role: 'employee',
    department: 'Operations',
    designation: 'Operations Specialist',
    phone: '+1 (555) 015-3344',
    joiningDate: '2024-01-10',
    status: 'Active',
    baseSalary: 5500,
    allowances: 600,
    deductions: 500,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    performanceRate: 4.2,
  },
  {
    id: 'EMP007',
    firstName: 'David',
    lastName: 'Wilson',
    email: 'sales@enterprise.com',
    role: 'employee',
    department: 'Sales & Marketing',
    designation: 'Account Executive',
    phone: '+1 (555) 016-5566',
    joiningDate: '2023-05-12',
    status: 'Active',
    baseSalary: 5200,
    allowances: 2200, // higher allowances due to commissions
    deductions: 500,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    performanceRate: 4.7,
  },
  {
    id: 'EMP008',
    firstName: 'James',
    lastName: 'Smith',
    email: 'james@enterprise.com',
    role: 'manager',
    department: 'Sales & Marketing',
    designation: 'Sales Director',
    phone: '+1 (555) 018-7788',
    joiningDate: '2021-09-01',
    status: 'Active',
    baseSalary: 9800,
    allowances: 3000,
    deductions: 1100,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    performanceRate: 4.3,
  },
  {
    id: 'EMP009',
    firstName: 'Linda',
    lastName: 'Johnson',
    email: 'linda@enterprise.com',
    role: 'employee',
    department: 'Human Resources',
    designation: 'Recruiting Specialist',
    phone: '+1 (555) 011-8899',
    joiningDate: '2023-10-01',
    status: 'On Leave',
    baseSalary: 4800,
    allowances: 500,
    deductions: 400,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    performanceRate: 4.1,
  },
  {
    id: 'EMP010',
    firstName: 'William',
    lastName: 'Martinez',
    email: 'william@enterprise.com',
    role: 'employee',
    department: 'Information Technology',
    designation: 'QA Engineer',
    phone: '+1 (555) 019-3355',
    joiningDate: '2024-03-01',
    status: 'Active',
    baseSalary: 5100,
    allowances: 600,
    deductions: 450,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    performanceRate: 4.5,
  }
];

// Helper to generate attendance log for last 30 days
const generateSeedAttendance = () => {
  const attendance = [];
  const statusOptions = ['On-Time', 'On-Time', 'On-Time', 'Late', 'On-Time'];
  const today = new Date();

  DEFAULT_EMPLOYEES.forEach((emp) => {
    // Generate records for the past 20 working days
    for (let i = 25; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dayOfWeek = date.getDay();
      
      // Skip weekends
      if (dayOfWeek === 0 || dayOfWeek === 6) continue;

      const dateStr = date.toISOString().split('T')[0];
      const isAbsent = Math.random() < 0.05 && emp.id !== 'EMP001'; // 5% absence, except admin
      
      if (isAbsent) {
        attendance.push({
          id: `att-${emp.id}-${dateStr}`,
          employeeId: emp.id,
          employeeName: `${emp.firstName} ${emp.lastName}`,
          date: dateStr,
          clockIn: '',
          clockOut: '',
          totalHours: 0,
          status: 'Absent',
        });
      } else {
        const isLate = Math.random() < 0.15; // 15% late clock-ins
        const clockInHour = isLate ? 9 + Math.floor(Math.random() * 2) : 8;
        const clockInMin = Math.floor(Math.random() * 60);
        const clockInStr = `${clockInHour.toString().padStart(2, '0')}:${clockInMin.toString().padStart(2, '0')}`;
        
        const clockOutHour = 17 + Math.floor(Math.random() * 2);
        const clockOutMin = Math.floor(Math.random() * 60);
        const clockOutStr = `${clockOutHour.toString().padStart(2, '0')}:${clockOutMin.toString().padStart(2, '0')}`;
        
        const inDecimal = clockInHour + clockInMin / 60;
        const outDecimal = clockOutHour + clockOutMin / 60;
        const hours = parseFloat((outDecimal - inDecimal).toFixed(2));

        attendance.push({
          id: `att-${emp.id}-${dateStr}`,
          employeeId: emp.id,
          employeeName: `${emp.firstName} ${emp.lastName}`,
          date: dateStr,
          clockIn: clockInStr,
          clockOut: clockOutStr,
          totalHours: hours,
          status: isLate ? 'Late' : 'On-Time',
        });
      }
    }
  });

  return attendance;
};

const DEFAULT_ATTENDANCE = generateSeedAttendance();

const DEFAULT_LEAVES = [
  {
    id: 'LV001',
    employeeId: 'EMP004',
    employeeName: 'Emily Taylor',
    leaveType: 'Medical Leave',
    startDate: '2026-06-01',
    endDate: '2026-06-03',
    totalDays: 3,
    status: 'Approved',
    reason: 'Severe flu and dental appointment',
    comments: 'Approved based on submitted medical certificate.',
    appliedOn: '2026-05-30',
  },
  {
    id: 'LV002',
    employeeId: 'EMP006',
    employeeName: 'Jessica Davis',
    leaveType: 'Casual Leave',
    startDate: '2026-06-12',
    endDate: '2026-06-15',
    totalDays: 2,
    status: 'Pending',
    reason: 'Family gathering in hometown',
    comments: '',
    appliedOn: '2026-06-07',
  },
  {
    id: 'LV003',
    employeeId: 'EMP007',
    employeeName: 'David Wilson',
    leaveType: 'Paid Leave',
    startDate: '2026-06-20',
    endDate: '2026-06-25',
    totalDays: 5,
    status: 'Pending',
    reason: 'Summer vacation trip',
    comments: '',
    appliedOn: '2026-06-08',
  },
  {
    id: 'LV004',
    employeeId: 'EMP010',
    employeeName: 'William Martinez',
    leaveType: 'Casual Leave',
    startDate: '2026-05-10',
    endDate: '2026-05-11',
    totalDays: 1,
    status: 'Rejected',
    reason: 'Personal errands',
    comments: 'Rejected due to critical release scheduled on that date.',
    appliedOn: '2026-05-08',
  }
];

const DEFAULT_LEAVE_BALANCES = {
  EMP001: { casual: 12, medical: 8, paid: 25 },
  EMP002: { casual: 10, medical: 6, paid: 20 },
  EMP003: { casual: 9, medical: 7, paid: 18 },
  EMP004: { casual: 8, medical: 5, paid: 14 },
  EMP005: { casual: 11, medical: 8, paid: 22 },
  EMP006: { casual: 10, medical: 8, paid: 24 },
  EMP007: { casual: 7, medical: 6, paid: 15 },
  EMP008: { casual: 12, medical: 8, paid: 20 },
  EMP009: { casual: 6, medical: 2, paid: 10 },
  EMP010: { casual: 11, medical: 8, paid: 23 },
};

const generateSeedPayroll = () => {
  const payroll = [];
  const months = ['March 2026', 'April 2026', 'May 2026'];
  
  DEFAULT_EMPLOYEES.forEach(emp => {
    months.forEach((month, idx) => {
      const basic = Math.round(emp.baseSalary * 0.5);
      const hra = Math.round(emp.baseSalary * 0.25);
      const allowance = Math.round(emp.allowances);
      const tax = Math.round((emp.baseSalary + allowance) * 0.1);
      const gross = emp.baseSalary + allowance;
      const net = gross - emp.deductions - tax;

      payroll.push({
        id: `pr-${emp.id}-${month.replace(' ', '-')}`,
        employeeId: emp.id,
        employeeName: `${emp.firstName} ${emp.lastName}`,
        department: emp.department,
        designation: emp.designation,
        month,
        basic,
        hra,
        allowance,
        deductions: emp.deductions,
        tax,
        grossSalary: gross,
        netSalary: net,
        status: 'Paid',
        payoutDate: `2026-0${3 + idx}-30`,
      });
    });
  });

  return payroll;
};

const DEFAULT_PAYROLL = generateSeedPayroll();

const DEFAULT_REPORTS = [
  {
    id: 'rep-1',
    employeeId: 'EMP004',
    employeeName: 'Emily Taylor',
    date: '2026-06-08',
    project: 'Employee CRM Core UI',
    duration: 8,
    description: 'Designed and implemented the primary glassmorphic layouts, sidebar expansion, and theme toggler using Redux.',
    submissionTime: '2026-06-08T18:15:00Z',
  },
  {
    id: 'rep-2',
    employeeId: 'EMP004',
    employeeName: 'Emily Taylor',
    date: '2026-06-09',
    project: 'Employee CRM API Bindings',
    duration: 7.5,
    description: 'Wrote API mock service adapters using LocalStorage and Axios interceptors for testing front-end authentication.',
    submissionTime: '2026-06-09T17:40:00Z',
  },
  {
    id: 'rep-3',
    employeeId: 'EMP007',
    employeeName: 'David Wilson',
    date: '2026-06-09',
    project: 'SaaS Marketing Campaign',
    duration: 6,
    description: 'Conducted demo calls with 3 potential customers. Updated sales logs and followed up on contract renewals.',
    submissionTime: '2026-06-09T16:00:00Z',
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    recipientId: 'EMP004',
    title: 'Leave Approved',
    message: 'Your medical leave request for June 1st - 3rd has been approved by Sarah Jenkins.',
    type: 'success',
    read: false,
    timestamp: '2026-06-01T09:00:00Z',
  },
  {
    id: 'notif-2',
    recipientId: 'EMP001',
    title: 'New Leave Request',
    message: 'Jessica Davis applied for Casual Leave from June 12th - 15th.',
    type: 'info',
    read: false,
    timestamp: '2026-06-07T14:30:00Z',
  },
  {
    id: 'notif-3',
    recipientId: 'EMP004',
    title: 'Payslip Available',
    message: 'Your salary slip for the month of May 2026 is generated and available to download.',
    type: 'info',
    read: true,
    timestamp: '2026-05-31T18:00:00Z',
  }
];

const DEFAULT_AUDIT_LOGS = [
  {
    id: 'aud-1',
    user: 'Sarah Jenkins (HR Manager)',
    action: 'Employee Added',
    details: 'Created new employee profile for William Martinez (EMP010).',
    timestamp: '2026-06-05T10:15:00Z',
    ip: '192.168.1.45',
  },
  {
    id: 'aud-2',
    user: 'John Doe (Director of Technology)',
    action: 'Settings Updated',
    details: 'Changed system-wide payroll tax rate to 10% defaults.',
    timestamp: '2026-06-06T15:20:00Z',
    ip: '192.168.1.10',
  },
  {
    id: 'aud-3',
    user: 'Sarah Jenkins (HR Manager)',
    action: 'Leave Approved',
    details: 'Approved leave request LV001 for Emily Taylor.',
    timestamp: '2026-06-01T09:00:00Z',
    ip: '192.168.1.45',
  }
];

const DEFAULT_ATTENDANCE_REQUESTS = [
  {
    id: 'req-1',
    employeeId: 'EMP004',
    employeeName: 'Emily Taylor',
    date: '2026-06-05',
    requestedClockIn: '09:00',
    requestedClockOut: '17:30',
    reason: 'Client call ran late; forgot to punch out on site.',
    status: 'Pending',
    appliedOn: '2026-06-06',
  }
];

// --- INITIALIZE LOCAL STORAGE ---
const initializeDB = () => {
  if (!localStorage.getItem('ems_employees')) {
    localStorage.setItem('ems_employees', JSON.stringify(DEFAULT_EMPLOYEES));
  }
  if (!localStorage.getItem('ems_departments')) {
    localStorage.setItem('ems_departments', JSON.stringify(DEFAULT_DEPARTMENTS));
  }
  if (!localStorage.getItem('ems_attendance')) {
    localStorage.setItem('ems_attendance', JSON.stringify(DEFAULT_ATTENDANCE));
  }
  if (!localStorage.getItem('ems_leaves')) {
    localStorage.setItem('ems_leaves', JSON.stringify(DEFAULT_LEAVES));
  }
  if (!localStorage.getItem('ems_leave_balances')) {
    localStorage.setItem('ems_leave_balances', JSON.stringify(DEFAULT_LEAVE_BALANCES));
  }
  if (!localStorage.getItem('ems_payroll')) {
    localStorage.setItem('ems_payroll', JSON.stringify(DEFAULT_PAYROLL));
  }
  if (!localStorage.getItem('ems_reports')) {
    localStorage.setItem('ems_reports', JSON.stringify(DEFAULT_REPORTS));
  }
  if (!localStorage.getItem('ems_notifications')) {
    localStorage.setItem('ems_notifications', JSON.stringify(DEFAULT_NOTIFICATIONS));
  }
  if (!localStorage.getItem('ems_audit_logs')) {
    localStorage.setItem('ems_audit_logs', JSON.stringify(DEFAULT_AUDIT_LOGS));
  }
  if (!localStorage.getItem('ems_attendance_requests')) {
    localStorage.setItem('ems_attendance_requests', JSON.stringify(DEFAULT_ATTENDANCE_REQUESTS));
  }
};

initializeDB();

// --- MOCK DATABASE GETTERS/SETTERS ---
const getDBData = (key) => JSON.parse(localStorage.getItem(key));
const setDBData = (key, data) => localStorage.setItem(key, JSON.stringify(data));

// --- AXIOS MOCK API ADAPTER ---
const MOCK_DELAY = 400; // ms

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const mockAxiosInstance = axios.create({
  baseURL: '/api'
});

// Intercept requests and return mock responses from LocalStorage
mockAxiosInstance.interceptors.request.use(async (config) => {
  const { url, method, data, params } = config;
  
  // Custom response builder
  const respond = (status, responseData) => {
    return Promise.reject({
      isMockResponse: true,
      status,
      data: responseData,
      config
    });
  };

  await sleep(MOCK_DELAY);

  // --- AUTH ENDPOINTS ---
  if (url === '/auth/login' && method === 'post') {
    const { email, password } = data;
    const employees = getDBData('ems_employees');
    const user = employees.find(e => e.email.toLowerCase() === email.toLowerCase());
    
    if (user) {
      // Simulate successful login (passwords are mock accepted)
      const token = `mock-jwt-token-for-${user.id}`;
      return respond(200, { user, token });
    }
    return respond(401, { message: 'Invalid email or password' });
  }

  if (url === '/auth/me' && method === 'get') {
    const authHeader = config.headers.Authorization || config.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer mock-jwt-token-for-')) {
      const empId = authHeader.replace('Bearer mock-jwt-token-for-', '');
      const employees = getDBData('ems_employees');
      const user = employees.find(e => e.id === empId);
      if (user) {
        return respond(200, { user });
      }
    }
    return respond(401, { message: 'Unauthorized session' });
  }

  // --- EMPLOYEES ENDPOINTS ---
  if (url.startsWith('/employees') && method === 'get') {
    const employees = getDBData('ems_employees');
    const parts = url.split('/');
    
    if (parts.length > 2) {
      // GET /employees/:id
      const id = parts[2];
      const employee = employees.find(e => e.id === id);
      return employee ? respond(200, employee) : respond(404, { message: 'Employee not found' });
    }
    return respond(200, employees);
  }

  if (url === '/employees' && method === 'post') {
    const employees = getDBData('ems_employees');
    const newEmp = {
      ...data,
      id: `EMP${(employees.length + 1).toString().padStart(3, '0')}`,
      status: 'Active',
      performanceRate: 5.0,
      avatar: data.avatar || `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random()*100000)}?w=150`
    };
    employees.push(newEmp);
    setDBData('ems_employees', employees);
    
    // Seed leave balance
    const balances = getDBData('ems_leave_balances');
    balances[newEmp.id] = { casual: 12, medical: 8, paid: 20 };
    setDBData('ems_leave_balances', balances);

    // Audit Log
    addAuditLog('System / HR', 'Employee Created', `Created profile for ${newEmp.firstName} ${newEmp.lastName} (${newEmp.id}).`);

    return respond(201, newEmp);
  }

  if (url.startsWith('/employees/') && method === 'put') {
    const id = url.split('/')[2];
    const employees = getDBData('ems_employees');
    const idx = employees.findIndex(e => e.id === id);
    if (idx !== -1) {
      employees[idx] = { ...employees[idx], ...data };
      setDBData('ems_employees', employees);
      addAuditLog('System / HR', 'Employee Updated', `Updated profile data for ${employees[idx].firstName} ${employees[idx].lastName} (${id}).`);
      return respond(200, employees[idx]);
    }
    return respond(404, { message: 'Employee not found' });
  }

  if (url.startsWith('/employees/') && method === 'delete') {
    const id = url.split('/')[2];
    const employees = getDBData('ems_employees');
    const filtered = employees.filter(e => e.id !== id);
    if (filtered.length !== employees.length) {
      setDBData('ems_employees', filtered);
      addAuditLog('System / HR', 'Employee Deleted', `Archived/deleted profile of employee (${id}).`);
      return respond(200, { message: 'Employee deleted successfully' });
    }
    return respond(404, { message: 'Employee not found' });
  }

  // --- DEPARTMENTS ENDPOINTS ---
  if (url === '/departments' && method === 'get') {
    const depts = getDBData('ems_departments');
    return respond(200, depts);
  }

  if (url === '/departments' && method === 'post') {
    const depts = getDBData('ems_departments');
    const newDept = {
      ...data,
      id: `dept-${depts.length + 1}`,
      employeesCount: 0
    };
    depts.push(newDept);
    setDBData('ems_departments', depts);
    addAuditLog('System', 'Department Created', `Created department ${newDept.name}.`);
    return respond(201, newDept);
  }

  // --- ATTENDANCE ENDPOINTS ---
  if (url === '/attendance' && method === 'get') {
    const attendance = getDBData('ems_attendance');
    if (params && params.employeeId) {
      const filtered = attendance.filter(a => a.employeeId === params.employeeId);
      return respond(200, filtered);
    }
    return respond(200, attendance);
  }

  if (url === '/attendance/clock-in' && method === 'post') {
    const { employeeId, clockInTime } = data;
    const employees = getDBData('ems_employees');
    const employee = employees.find(e => e.id === employeeId);
    if (!employee) return respond(404, { message: 'Employee not found' });

    const attendance = getDBData('ems_attendance');
    const todayStr = new Date().toISOString().split('T')[0];
    
    // Check if already clocked in today
    const existing = attendance.find(a => a.employeeId === employeeId && a.date === todayStr);
    if (existing) {
      return respond(400, { message: 'Already clocked in today' });
    }

    const clockInHour = parseInt(clockInTime.split(':')[0]);
    const status = clockInHour > 9 ? 'Late' : 'On-Time';

    const newRecord = {
      id: `att-${employeeId}-${todayStr}`,
      employeeId,
      employeeName: `${employee.firstName} ${employee.lastName}`,
      date: todayStr,
      clockIn: clockInTime,
      clockOut: '',
      totalHours: 0,
      status
    };

    attendance.push(newRecord);
    setDBData('ems_attendance', attendance);
    return respond(200, newRecord);
  }

  if (url === '/attendance/clock-out' && method === 'post') {
    const { employeeId, clockOutTime } = data;
    const attendance = getDBData('ems_attendance');
    const todayStr = new Date().toISOString().split('T')[0];
    
    const idx = attendance.findIndex(a => a.employeeId === employeeId && a.date === todayStr);
    if (idx === -1) {
      return respond(400, { message: 'No clock-in record found for today' });
    }

    const record = attendance[idx];
    record.clockOut = clockOutTime;
    
    const inHour = parseInt(record.clockIn.split(':')[0]) + parseInt(record.clockIn.split(':')[1]) / 60;
    const outHour = parseInt(clockOutTime.split(':')[0]) + parseInt(clockOutTime.split(':')[1]) / 60;
    record.totalHours = parseFloat((outHour - inHour).toFixed(2));

    attendance[idx] = record;
    setDBData('ems_attendance', attendance);
    return respond(200, record);
  }

  if (url === '/attendance/requests' && method === 'get') {
    const reqs = getDBData('ems_attendance_requests');
    return respond(200, reqs);
  }

  if (url === '/attendance/requests' && method === 'post') {
    const reqs = getDBData('ems_attendance_requests');
    const newReq = {
      ...data,
      id: `req-${reqs.length + 1}`,
      status: 'Pending',
      appliedOn: new Date().toISOString().split('T')[0]
    };
    reqs.push(newReq);
    setDBData('ems_attendance_requests', reqs);
    
    // Add manager notification
    addNotification('EMP003', 'Attendance Regularization Request', `${newReq.employeeName} submitted a clock adjustment request for ${newReq.date}.`, 'info');
    
    return respond(201, newReq);
  }

  if (url.startsWith('/attendance/requests/') && method === 'put') {
    const id = url.split('/')[3];
    const { status, comments, approvedBy } = data;
    const reqs = getDBData('ems_attendance_requests');
    const idx = reqs.findIndex(r => r.id === id);

    if (idx !== -1) {
      reqs[idx].status = status;
      reqs[idx].comments = comments || '';
      setDBData('ems_attendance_requests', reqs);

      // If approved, update matching attendance log
      if (status === 'Approved') {
        const attendance = getDBData('ems_attendance');
        const targetDate = reqs[idx].date;
        const empId = reqs[idx].employeeId;
        const attId = `att-${empId}-${targetDate}`;
        
        const inHour = parseInt(reqs[idx].requestedClockIn.split(':')[0]) + parseInt(reqs[idx].requestedClockIn.split(':')[1]) / 60;
        const outHour = parseInt(reqs[idx].requestedClockOut.split(':')[0]) + parseInt(reqs[idx].requestedClockOut.split(':')[1]) / 60;
        const hours = parseFloat((outHour - inHour).toFixed(2));

        const existingIdx = attendance.findIndex(a => a.id === attId);
        if (existingIdx !== -1) {
          attendance[existingIdx].clockIn = reqs[idx].requestedClockIn;
          attendance[existingIdx].clockOut = reqs[idx].requestedClockOut;
          attendance[existingIdx].totalHours = hours;
          attendance[existingIdx].status = 'On-Time'; // regularized
        } else {
          attendance.push({
            id: attId,
            employeeId: empId,
            employeeName: reqs[idx].employeeName,
            date: targetDate,
            clockIn: reqs[idx].requestedClockIn,
            clockOut: reqs[idx].requestedClockOut,
            totalHours: hours,
            status: 'On-Time'
          });
        }
        setDBData('ems_attendance', attendance);
      }

      // Notify employee
      addNotification(reqs[idx].employeeId, 'Attendance Log Status', `Your clock regularization request for ${reqs[idx].date} has been ${status.toLowerCase()}.`, status === 'Approved' ? 'success' : 'danger');

      return respond(200, reqs[idx]);
    }
    return respond(404, { message: 'Request not found' });
  }

  // --- LEAVES ENDPOINTS ---
  if (url === '/leaves' && method === 'get') {
    const leaves = getDBData('ems_leaves');
    if (params && params.employeeId) {
      return respond(200, leaves.filter(l => l.employeeId === params.employeeId));
    }
    return respond(200, leaves);
  }

  if (url.startsWith('/leaves/balances/') && method === 'get') {
    const employeeId = url.split('/')[3];
    const balances = getDBData('ems_leave_balances');
    const userBalance = balances[employeeId] || { casual: 10, medical: 6, paid: 15 };
    return respond(200, userBalance);
  }

  if (url === '/leaves' && method === 'post') {
    const leaves = getDBData('ems_leaves');
    const balances = getDBData('ems_leave_balances');
    const newLeave = {
      ...data,
      id: `LV${(leaves.length + 1).toString().padStart(3, '0')}`,
      status: 'Pending',
      appliedOn: new Date().toISOString().split('T')[0]
    };

    leaves.push(newLeave);
    setDBData('ems_leaves', leaves);

    // Notify manager
    addNotification('EMP003', 'New Leave Request', `${newLeave.employeeName} applied for ${newLeave.leaveType} from ${newLeave.startDate} to ${newLeave.endDate}.`, 'info');

    return respond(201, newLeave);
  }

  if (url.startsWith('/leaves/') && method === 'put') {
    const id = url.split('/')[2];
    const { status, comments } = data;
    const leaves = getDBData('ems_leaves');
    const idx = leaves.findIndex(l => l.id === id);

    if (idx !== -1) {
      leaves[idx].status = status;
      leaves[idx].comments = comments || '';
      setDBData('ems_leaves', leaves);

      // If approved, deduct from employee's leave balance
      if (status === 'Approved') {
        const balances = getDBData('ems_leave_balances');
        const empId = leaves[idx].employeeId;
        const totalDays = leaves[idx].totalDays;
        
        let typeKey = 'paid';
        if (leaves[idx].leaveType.toLowerCase().includes('casual')) typeKey = 'casual';
        else if (leaves[idx].leaveType.toLowerCase().includes('medical')) typeKey = 'medical';

        if (balances[empId]) {
          balances[empId][typeKey] = Math.max(0, balances[empId][typeKey] - totalDays);
          setDBData('ems_leave_balances', balances);
        }
      }

      // Notify employee
      addNotification(leaves[idx].employeeId, 'Leave Request Update', `Your leave request for ${leaves[idx].startDate} has been ${status.toLowerCase()}.`, status === 'Approved' ? 'success' : 'danger');

      return respond(200, leaves[idx]);
    }
    return respond(404, { message: 'Leave request not found' });
  }

  // --- PAYROLL ENDPOINTS ---
  if (url === '/payroll' && method === 'get') {
    const payroll = getDBData('ems_payroll');
    if (params && params.employeeId) {
      return respond(200, payroll.filter(p => p.employeeId === params.employeeId));
    }
    return respond(200, payroll);
  }

  if (url === '/payroll/generate' && method === 'post') {
    const { month } = data;
    const payroll = getDBData('ems_payroll');
    const employees = getDBData('ems_employees');

    // Check if payroll already generated for this month
    const exists = payroll.some(p => p.month === month);
    if (exists) {
      return respond(400, { message: `Payroll already processed for ${month}` });
    }

    const newRecords = [];
    employees.forEach(emp => {
      const basic = Math.round(emp.baseSalary * 0.5);
      const hra = Math.round(emp.baseSalary * 0.25);
      const allowance = Math.round(emp.allowances);
      const tax = Math.round((emp.baseSalary + allowance) * 0.1);
      const gross = emp.baseSalary + allowance;
      const net = gross - emp.deductions - tax;

      const record = {
        id: `pr-${emp.id}-${month.replace(' ', '-')}`,
        employeeId: emp.id,
        employeeName: `${emp.firstName} ${emp.lastName}`,
        department: emp.department,
        designation: emp.designation,
        month,
        basic,
        hra,
        allowance,
        deductions: emp.deductions,
        tax,
        grossSalary: gross,
        netSalary: net,
        status: 'Paid',
        payoutDate: new Date().toISOString().split('T')[0],
      };
      newRecords.push(record);
      payroll.push(record);

      // Notify employee
      addNotification(emp.id, 'Salary Credited', `Your salary slip for ${month} has been generated. Net pay credited: $${net}.`, 'success');
    });

    setDBData('ems_payroll', payroll);
    addAuditLog('System / Finance', 'Payroll Generated', `Successfully generated monthly salaries for ${month} across all departments.`);
    return respond(201, { message: `Generated payroll for ${newRecords.length} employees`, records: newRecords });
  }

  // --- REPORTS ENDPOINTS ---
  if (url === '/reports' && method === 'get') {
    const reports = getDBData('ems_reports');
    if (params && params.employeeId) {
      return respond(200, reports.filter(r => r.employeeId === params.employeeId));
    }
    return respond(200, reports);
  }

  if (url === '/reports' && method === 'post') {
    const reports = getDBData('ems_reports');
    const newReport = {
      ...data,
      id: `rep-${reports.length + 1}`,
      submissionTime: new Date().toISOString(),
    };
    reports.push(newReport);
    setDBData('ems_reports', reports);
    return respond(201, newReport);
  }

  // --- NOTIFICATIONS ENDPOINTS ---
  if (url === '/notifications' && method === 'get') {
    const notifs = getDBData('ems_notifications');
    if (params && params.recipientId) {
      return respond(200, notifs.filter(n => n.recipientId === params.recipientId));
    }
    return respond(200, notifs);
  }

  if (url.startsWith('/notifications/read-all/') && method === 'put') {
    const recipientId = url.split('/')[3];
    const notifs = getDBData('ems_notifications');
    notifs.forEach(n => {
      if (n.recipientId === recipientId) n.read = true;
    });
    setDBData('ems_notifications', notifs);
    return respond(200, { message: 'All notifications marked as read' });
  }

  // --- AUDIT LOGS ENDPOINT ---
  if (url === '/audit-logs' && method === 'get') {
    const logs = getDBData('ems_audit_logs');
    return respond(200, logs);
  }

  // Fallback for actual server requests or unhandled urls
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Intercept mock errors and convert them to valid mock responses
mockAxiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error && error.isMockResponse) {
      return Promise.resolve({
        status: error.status,
        data: error.data,
        headers: {},
        config: error.config
      });
    }
    return Promise.reject(error);
  }
);

// --- DB CONVENIENCE HELPER FUNCTIONS ---
function addNotification(recipientId, title, message, type) {
  const notifs = getDBData('ems_notifications') || [];
  notifs.push({
    id: `notif-${notifs.length + 1}-${Date.now()}`,
    recipientId,
    title,
    message,
    type,
    read: false,
    timestamp: new Date().toISOString()
  });
  setDBData('ems_notifications', notifs);
}

function addAuditLog(user, action, details) {
  const logs = getDBData('ems_audit_logs') || [];
  logs.unshift({
    id: `aud-${logs.length + 1}-${Date.now()}`,
    user,
    action,
    details,
    timestamp: new Date().toISOString(),
    ip: '192.168.1.' + Math.floor(Math.random() * 254)
  });
  setDBData('ems_audit_logs', logs);
}

export default mockAxiosInstance;
export { getDBData, setDBData, addNotification, addAuditLog };
