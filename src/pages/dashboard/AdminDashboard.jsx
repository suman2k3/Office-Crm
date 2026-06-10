import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Users,
  Clock,
  Calendar,
  DollarSign,
  TrendingUp,
  ArrowRight,
  Check,
  X,
  FileClock
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid
} from 'recharts';
import { fetchEmployees, fetchDepartments } from '../../redux/slices/employeesSlice';
import { fetchAttendance } from '../../redux/slices/attendanceSlice';
import { fetchLeaves, processLeave } from '../../redux/slices/leavesSlice';
import { fetchPayroll } from '../../redux/slices/payrollSlice';

export const AdminDashboard = () => {
  const dispatch = useDispatch();

  const { list: employees, departments } = useSelector((state) => state.employees);
  const { logs: attendance } = useSelector((state) => state.attendance);
  const { list: leaves } = useSelector((state) => state.leaves);
  const { list: payroll } = useSelector((state) => state.payroll);

  useEffect(() => {
    dispatch(fetchEmployees());
    dispatch(fetchDepartments());
    dispatch(fetchAttendance());
    dispatch(fetchLeaves());
    dispatch(fetchPayroll());
  }, [dispatch]);

  // Calculations
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(e => e.status === 'Active').length;
  const onLeaveEmployees = employees.filter(e => e.status === 'On Leave').length;

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.filter(a => a.date === todayStr);
  const presentToday = todayAttendance.filter(a => a.status !== 'Absent' && a.clockIn).length;
  const absentToday = totalEmployees - presentToday - onLeaveEmployees;

  const pendingLeaves = leaves.filter(l => l.status === 'Pending');
  const totalPayrollBudget = employees.reduce((sum, emp) => sum + emp.baseSalary + emp.allowances - emp.deductions, 0);

  // Chart 1: Department Statistics
  const deptChartData = departments.map(d => {
    const count = employees.filter(e => e.department === d.name).length;
    return {
      name: d.name.replace('Information ', 'IT ').replace('Resources', 'HR').replace(' & Accounts', ''),
      Employees: count,
    };
  });

  // Chart 2: Payroll Spending over past months
  const monthlySalaryMap = {};
  payroll.forEach(p => {
    monthlySalaryMap[p.month] = (monthlySalaryMap[p.month] || 0) + p.netSalary;
  });
  const payrollChartData = Object.keys(monthlySalaryMap).map(month => ({
    month,
    Payout: monthlySalaryMap[month],
  })).reverse(); // Order from oldest to newest

  const handleApproveLeave = (id) => {
    dispatch(processLeave({ id, status: 'Approved', comments: 'Approved via Admin Quick Desk' }));
  };

  const handleRejectLeave = (id) => {
    dispatch(processLeave({ id, status: 'Rejected', comments: 'Rejected via Admin Quick Desk' }));
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-text-main">Operations Terminal</h1>
        <p className="text-sm text-text-muted mt-1">Real-time visual monitoring of workforce division metrics, attendance punches, and payroll expenditures.</p>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        
        {/* Total staff */}
        <div className="glass-card p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-text-muted uppercase tracking-wider">Total Headcount</p>
            <h3 className="font-display font-extrabold text-3xl mt-1.5">{totalEmployees}</h3>
            <span className="text-[10px] text-text-muted mt-1.5 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-success inline-block" /> {activeEmployees} active profiles
            </span>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Users size={22} />
          </div>
        </div>

        {/* Present Today */}
        <div className="glass-card p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-text-muted uppercase tracking-wider">Present Today</p>
            <h3 className="font-display font-extrabold text-3xl mt-1.5">{presentToday}</h3>
            <span className="text-[10px] text-text-muted mt-1.5 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-danger inline-block" /> {Math.max(0, absentToday)} absent or unpunched
            </span>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-success/10 text-success">
            <Clock size={22} />
          </div>
        </div>

        {/* Pending Leaves */}
        <div className="glass-card p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-text-muted uppercase tracking-wider">Pending Leaves</p>
            <h3 className="font-display font-extrabold text-3xl mt-1.5">{pendingLeaves.length}</h3>
            <span className="text-[10px] text-text-muted mt-1.5 flex items-center gap-1">
              {onLeaveEmployees} employees on approved leave
            </span>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-warning/10 text-warning">
            <Calendar size={22} />
          </div>
        </div>

        {/* Total Salary outflow */}
        <div className="glass-card p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-text-muted uppercase tracking-wider">Monthly Outflow</p>
            <h3 className="font-display font-extrabold text-3xl mt-1.5">${totalPayrollBudget.toLocaleString()}</h3>
            <span className="text-[10px] text-text-muted mt-1.5 flex items-center gap-1">
              <TrendingUp size={12} className="text-success" /> Gross monthly budget base
            </span>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <DollarSign size={22} />
          </div>
        </div>

      </div>

      {/* Visual Analytics Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        
        {/* Department Distribution Bar Chart */}
        <div className="glass-card p-5 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-bold text-lg">Departmental Headcount</h3>
              <p className="text-[11px] text-text-muted mt-0.5">Staff counts partitioned by active divisions</p>
            </div>
            <Link to="/admin/departments" className="text-sm font-semibold text-primary inline-flex items-center gap-1 hover:text-primary-hover">
              <span>View details</span>
              <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="h-64 sm:h-72 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptChartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="name" stroke="currentColor" className="text-[10px] text-text-muted" tickLine={false} />
                <YAxis stroke="currentColor" className="text-[10px] text-text-muted" tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-main)',
                    borderRadius: '8px',
                    fontSize: '13px',
                  }}
                />
                <Bar dataKey="Employees" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payout Trend Area Chart */}
        <div className="glass-card p-5 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-bold text-lg">Net Salary Disbursed</h3>
              <p className="text-[11px] text-text-muted mt-0.5">Three-month operational financial summary</p>
            </div>
            <Link to="/admin/payroll" className="text-sm font-semibold text-primary inline-flex items-center gap-1 hover:text-primary-hover">
              <span>Payroll panel</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="h-64 sm:h-72 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={payrollChartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="payoutGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="month" stroke="currentColor" className="text-[10px] text-text-muted" tickLine={false} />
                <YAxis stroke="currentColor" className="text-[10px] text-text-muted" tickLine={false} />
                <Tooltip
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Total Outflow']}
                  contentStyle={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-main)',
                    borderRadius: '8px',
                    fontSize: '13px',
                  }}
                />
                <Area type="monotone" dataKey="Payout" stroke="#14b8a6" strokeWidth={2.5} fillOpacity={1} fill="url(#payoutGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Grid of Leave Approval & Recent Logs */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        
        {/* Quick Leave approvals */}
        <div className="glass-card p-5 sm:p-6 xl:col-span-2 flex flex-col">
          <div className="flex items-center justify-between mb-4 border-b border-border-custom pb-3.5">
            <div>
              <h3 className="font-display font-bold text-lg">Pending Leave Requests</h3>
              <p className="text-[11px] text-text-muted mt-0.5">Awaiting manager clearance approvals</p>
            </div>
            <Link to="/leaves" className="text-sm font-semibold text-primary hover:underline">
              View all
            </Link>
          </div>

          <div className="flex-1 overflow-x-auto">
            {pendingLeaves.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <FileClock className="text-text-muted opacity-35 mb-2.5" size={36} />
                <p className="text-sm text-text-muted font-medium">All leave queues cleared!</p>
              </div>
            ) : (
              <table className="w-full min-w-[550px] text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border-custom text-text-muted font-semibold">
                    <th className="py-2.5">Employee</th>
                    <th className="py-2.5">Leave Type</th>
                    <th className="py-2.5">Duration</th>
                    <th className="py-2.5">Days</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-custom/50">
                  {pendingLeaves.map((leave) => (
                    <tr key={leave.id} className="hover:bg-primary-light/10 dark:hover:bg-primary-dark/5 transition-colors">
                      <td className="py-3 font-semibold text-text-main">{leave.employeeName}</td>
                      <td className="py-3">
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-primary-light dark:bg-primary-dark/30 text-primary font-medium">
                          {leave.leaveType}
                        </span>
                      </td>
                      <td className="py-3 text-text-muted">
                        {leave.startDate} to {leave.endDate}
                      </td>
                      <td className="py-3 font-medium">{leave.totalDays} days</td>
                      <td className="py-3 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            onClick={() => handleApproveLeave(leave.id)}
                            className="p-1 rounded-md bg-success/10 text-success border border-success/20 hover:bg-success hover:text-white transition-all"
                            title="Approve Leave"
                          >
                            <Check size={14} />
                          </button>
                          <button
                            onClick={() => handleRejectLeave(leave.id)}
                            className="p-1 rounded-md bg-danger/10 text-danger border border-danger/20 hover:bg-danger hover:text-white transition-all"
                            title="Reject Leave"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Quick Audit Logs card */}
        <div className="glass-card p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4 border-b border-border-custom pb-3.5">
            <div>
              <h3 className="font-display font-bold text-lg">System Audit Log</h3>
              <p className="text-[11px] text-text-muted mt-0.5">Recent admin activity triggers</p>
            </div>
            <Link to="/settings" className="text-sm font-semibold text-primary hover:underline">
              Full logs
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 max-h-[250px] pr-1">
            {/* Quick pre-seeded items or generic render */}
            <div className="space-y-3.5 text-sm">
              <div className="border-l-2 border-primary pl-2.5">
                <p className="font-semibold text-text-main">Employee created successfully</p>
                <p className="text-[10px] text-text-muted mt-0.5">Admin added William Martinez to IT department.</p>
                <span className="text-[9px] opacity-75 mt-1 block">2 hours ago • IP: 192.168.1.45</span>
              </div>
              <div className="border-l-2 border-accent pl-2.5">
                <p className="font-semibold text-text-main">Monthly salaries disbursed</p>
                <p className="text-[10px] text-text-muted mt-0.5">Bulk processed May payroll slips for 10 employees.</p>
                <span className="text-[9px] opacity-75 mt-1 block">1 day ago • IP: System Scheduler</span>
              </div>
              <div className="border-l-2 border-success pl-2.5">
                <p className="font-semibold text-text-main">Leave request LV001 cleared</p>
                <p className="text-[10px] text-text-muted mt-0.5">Approved medical leave for developer Emily Taylor.</p>
                <span className="text-[9px] opacity-75 mt-1 block">2 days ago • IP: 192.168.1.100</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
