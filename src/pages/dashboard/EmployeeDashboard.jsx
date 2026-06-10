import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link as RouterLink } from 'react-router-dom';
import {
  Clock,
  Calendar,
  FileSpreadsheet,
  Award,
  AlertCircle,
  Play,
  Square,
  ArrowRight,
  ClipboardList
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import { clockIn, clockOut, fetchAttendance } from '../../redux/slices/attendanceSlice';
import { fetchLeaveBalances } from '../../redux/slices/leavesSlice';
import { fetchReports } from '../../redux/slices/reportSlice';

export const EmployeeDashboard = () => {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { todayRecord, logs: attendanceLogs } = useSelector((state) => state.attendance);
  const { balances: leaveBalances } = useSelector((state) => state.leaves);
  const { list: reportsList } = useSelector((state) => state.reports);

  const [greeting, setGreeting] = useState('Welcome');
  const [elapsedTime, setElapsedTime] = useState('00:00:00');
  const timerRef = useRef(null);

  // Sync personal data
  
  useEffect(() => {
    if (user?.id) {
      dispatch(fetchAttendance({ employeeId: user.id }));
      dispatch(fetchLeaveBalances(user.id));
      dispatch(fetchReports({ employeeId: user.id }));
    }
  }, [user, dispatch]);

  

  // Timer effect for clocked-in stopwatch
  useEffect(() => {
    if (todayRecord?.clockIn && !todayRecord?.clockOut) {
      const startSecs = convertTimeToSeconds(todayRecord.clockIn);
      
      const updateTimer = () => {
        const now = new Date();
        const nowHour = now.getHours();
        const nowMin = now.getMinutes();
        const nowSec = now.getSeconds();
        
        const nowSecs = nowHour * 3600 + nowMin * 60 + nowSec;
        const diff = Math.max(0, nowSecs - startSecs);
        
        const h = Math.floor(diff / 3600).toString().padStart(2, '0');
        const m = Math.floor((diff % 3600) / 60).toString().padStart(2, '0');
        const s = (diff % 60).toString().padStart(2, '0');
        
        setElapsedTime(`${h}:${m}:${s}`);
      };

      updateTimer();
      timerRef.current = setInterval(updateTimer, 1000);
    } else {
      clearInterval(timerRef.current);
      if (todayRecord?.clockIn && todayRecord?.clockOut) {
        setElapsedTime(formatHoursToHMS(todayRecord.totalHours));
      } else {
        setElapsedTime('00:00:00');
      }
    }

    return () => clearInterval(timerRef.current);
  }, [todayRecord]);

  const convertTimeToSeconds = (timeStr) => {
    const [h, m] = timeStr.split(':').map(Number);
    return h * 3600 + m * 60;
  };

  const formatHoursToHMS = (hoursDecimal) => {
    const totalSecs = Math.round(hoursDecimal * 3600);
    const h = Math.floor(totalSecs / 3600).toString().padStart(2, '0');
    const m = Math.floor((totalSecs % 3600) / 60).toString().padStart(2, '0');
    const s = (totalSecs % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  // Clock Actions
  const handleClockIn = () => {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    dispatch(clockIn({ employeeId: user.id, clockInTime: timeStr }));
  };

  const handleClockOut = () => {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    dispatch(clockOut({ employeeId: user.id, clockOutTime: timeStr }));
  };

  // Recharts Chart Data: Personal attendance logs over past 5 working days
  const chartData = [...attendanceLogs]
    .filter(a => a.status !== 'Absent')
    .slice(-5)
    .map(a => ({
      date: new Date(a.date).toLocaleDateString([], { weekday: 'short', month: 'numeric', day: 'numeric' }),
      Hours: a.totalHours,
    }));

  const lastFiveReports = reportsList.slice(0, 3);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-text-main">Employee Console</h1>
        <p className="text-sm text-text-muted mt-1">
          Designation: <span className="font-semibold text-text-main">{user?.designation}</span> • Department: <span className="font-semibold text-text-main">{user?.department}</span>
        </p>
      </div>

      {/* Clock Panel and Leave balances */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        
        {/* Live Attendance Clock-In/Out Card */}
        <div className="glass-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-border-custom pb-3">
              <h3 className="font-display font-bold text-lg">Punch Station</h3>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                todayRecord?.clockIn && !todayRecord?.clockOut
                  ? 'bg-success/15 text-success'
                  : todayRecord?.clockOut
                  ? 'bg-primary-light dark:bg-primary-dark/30 text-primary'
                  : 'bg-danger/15 text-danger'
              }`}>
                {todayRecord?.clockIn && !todayRecord?.clockOut
                  ? 'Active Session'
                  : todayRecord?.clockOut
                  ? 'Shift Ended'
                  : 'Clocked Out'}
              </span>
            </div>

            {/* Elapsed stopwatch */}
            <div className="flex flex-col items-center py-6 text-center">
              <span className="text-sm font-bold text-text-muted uppercase tracking-wider mb-2">Shift Clock Time</span>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold font-mono tracking-wider tabular-nums text-primary">
                {elapsedTime}
              </h1>
              {todayRecord?.clockIn && (
                <p className="text-[11px] text-text-muted mt-2">
                  First punch today: <span className="font-semibold">{todayRecord.clockIn}</span> 
                  {todayRecord?.clockOut && <span> • Last punch: <span className="font-semibold">{todayRecord.clockOut}</span></span>}
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-border-custom">
            {!todayRecord?.clockIn ? (
              <button
                onClick={handleClockIn}
                className="w-full py-2.5 bg-success text-white text-base font-semibold rounded-lg hover:bg-green-600 transition-colors shadow-md shadow-success/10 flex items-center justify-center gap-2"
              >
                <Play size={16} />
                <span>Clock In Shift</span>
              </button>
            ) : !todayRecord?.clockOut ? (
              <button
                onClick={handleClockOut}
                className="w-full py-2.5 bg-danger text-white text-base font-semibold rounded-lg hover:bg-rose-600 transition-colors shadow-md shadow-danger/10 flex items-center justify-center gap-2"
              >
                <Square size={14} />
                <span>Clock Out Shift</span>
              </button>
            ) : (
              <div className="w-full py-2.5 bg-primary-light/50 dark:bg-primary/5 text-primary text-sm font-semibold rounded-lg border border-primary/15 text-center flex items-center justify-center gap-2">
                <AlertCircle size={16} />
                <span>Daily shift completed</span>
              </div>
            )}
          </div>
        </div>

        {/* Leave Balances panels */}
        <div className="glass-card p-5 sm:p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4 border-b border-border-custom pb-3">
            <h3 className="font-display font-bold text-lg">Leave Balances</h3>
            <RouterLink to="/leaves" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
              <span>Apply Leave</span>
              <ArrowRight size={14} />
            </RouterLink>
          </div>

          <div className="grid grid-cols-3 gap-3.5 mt-6">
            
            {/* Casual Leave */}
            <div className="p-4 rounded-xl bg-primary-light/60 dark:bg-primary/5 border border-primary/10 text-center">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider block">Casual Leave</span>
              <h2 className="font-display font-extrabold text-3xl mt-2">{leaveBalances.casual}</h2>
              <span className="text-[9px] text-text-muted mt-1 block">Days Available</span>
            </div>

            {/* Medical Leave */}
            <div className="p-4 rounded-xl bg-accent-light/60 dark:bg-accent/5 border border-accent/10 text-center">
              <span className="text-[10px] font-bold text-accent uppercase tracking-wider block">Medical Leave</span>
              <h2 className="font-display font-extrabold text-3xl mt-2">{leaveBalances.medical}</h2>
              <span className="text-[9px] text-text-muted mt-1 block">Days Available</span>
            </div>

            {/* Paid Leave */}
            <div className="p-4 rounded-xl bg-success-light/60 dark:bg-success/5 border border-success/10 text-center">
              <span className="text-[10px] font-bold text-success uppercase tracking-wider block">Paid Leave</span>
              <h2 
              
              Name="font-display font-extrabold text-3xl mt-2">{leaveBalances.paid}</h2>
              <span className="text-[9px] text-text-muted mt-1 block">Days Available</span>
            </div>

          </div>
        </div>

      </div>

      {/* Analytics Weekly & Reports Logs */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        
        {/* Weekly hours worked Line Chart */}
        <div className="glass-card p-5 sm:p-6 lg:col-span-2">
          <h3 className="font-display font-bold text-lg mb-1.5">Hours Logged (Past 5 Shifts)</h3>
          <p className="text-[11px] text-text-muted mb-6">Daily work duration tracker index</p>
          
          <div className="h-64 w-full relative">
            {chartData.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Clock className="text-text-muted opacity-35 mb-2.5" size={36} />
                <p className="text-sm text-text-muted">No attendance logs found for this week.</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                  <XAxis dataKey="date" stroke="currentColor" className="text-[10px] text-text-muted" tickLine={false} />
                  <YAxis stroke="currentColor" className="text-[10px] text-text-muted" tickLine={false} />
                  <Tooltip
                    formatter={(value) => [`${value} hrs`, 'Work Duration']}
                    contentStyle={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-main)',
                      borderRadius: '8px',
                      fontSize: '13px',
                    }}
                  />
                  <Line type="monotone" dataKey="Hours" stroke="#2563eb" strokeWidth={3} dot={{ fill: '#2563eb', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Recent reports submitted */}
        <div className="glass-card p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4 border-b border-border-custom pb-3">
            <h3 className="font-display font-bold text-lg">Recent Work Diaries</h3>
            <RouterLink to="/reports" className="text-sm font-semibold text-primary hover:underline">
              Submit Diary
            </RouterLink>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3.5 max-h-[250px] pr-1">
            {lastFiveReports.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <ClipboardList className="text-text-muted opacity-35 mb-2.5" size={36} />
                <p className="text-sm text-text-muted">No reports submitted this week.</p>
              </div>
            ) : (
              lastFiveReports.map((rep) => (
                <div key={rep.id} className="p-3 rounded-lg border border-border-custom text-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-primary">{rep.project}</span>
                    <span className="text-[10px] text-text-muted font-mono">{rep.duration} hrs</span>
                  </div>
                  <p className="text-text-muted line-clamp-2 mt-1">{rep.description}</p>
                  <span className="text-[9px] text-text-muted mt-2 block font-medium">
                    Submitted on: {new Date(rep.submissionTime).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default EmployeeDashboard;
