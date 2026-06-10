import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { fetchAttendance, submitRegularization } from '../../redux/slices/attendanceSlice';
import {
  Calendar,
  Clock,
  Plus,
  X,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  CheckCircle
} from 'lucide-react';

export const AttendanceList = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { logs, requests, loading } = useSelector((state) => state.attendance);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterMonth, setFilterMonth] = useState('all');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      date: '',
      requestedClockIn: '09:00',
      requestedClockOut: '17:00',
      reason: ''
    }
  });

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchAttendance({ employeeId: user.id }));
    }
  }, [user, dispatch]);

  const onSubmitRequest = (data) => {
    const requestPayload = {
      employeeId: user.id,
      employeeName: `${user.firstName} ${user.lastName}`,
      ...data
    };
    dispatch(submitRegularization(requestPayload))
      .unwrap()
      .then(() => {
        setIsModalOpen(false);
        reset();
      });
  };

  // Filter logs by month if needed
  const getFilteredLogs = () => {
    if (filterMonth === 'all') return logs;
    return logs.filter(l => l.date.includes(filterMonth));
  };

  const filteredLogs = getFilteredLogs();

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border-custom pb-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">Shift Attendance Ledger</h1>
          <p className="text-sm text-text-muted mt-1">Review historical punch timings, statuses, and request clock regularization adjustments.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors shadow-md shadow-primary/15"
        >
          <Plus size={16} />
          <span>Regularization Request</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        
        {/* Attendance ledger log */}
        <div className="glass-card p-5 sm:p-6 lg:col-span-2 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-lg">Punch History</h3>
            <select
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="text-sm border border-border-custom bg-transparent rounded-lg px-2.5 py-1.5 outline-none focus:border-primary"
            >
              <option value="all">All Logs</option>
              <option value="2026-06">June 2026</option>
              <option value="2026-05">May 2026</option>
              <option value="2026-04">April 2026</option>
            </select>
          </div>

          <div className="flex-1 overflow-x-auto">
            {filteredLogs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Calendar className="text-text-muted opacity-30 mb-3" size={44} />
                <p className="text-base text-text-muted">No attendance logs found matching filters.</p>
              </div>
            ) : (
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border-custom text-text-muted font-semibold">
                    <th className="py-2.5">Date</th>
                    <th className="py-2.5">Clock In</th>
                    <th className="py-2.5">Clock Out</th>
                    <th className="py-2.5">Total Hours</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-custom/50">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-primary-light/5 dark:hover:bg-primary-dark/5 transition-colors">
                      <td className="py-3 font-medium text-text-main">
                        {new Date(log.date).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                      </td>
                      <td className="py-3 font-mono font-medium">
                        {log.clockIn ? log.clockIn : <span className="text-rose-500 font-sans">--:--</span>}
                      </td>
                      <td className="py-3 font-mono font-medium">
                        {log.clockOut ? log.clockOut : <span className="text-rose-500 font-sans">--:--</span>}
                      </td>
                      <td className="py-3 font-medium">
                        {log.totalHours > 0 ? `${log.totalHours} hrs` : '--'}
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                          log.status === 'On-Time'
                            ? 'bg-success/10 text-success'
                            : log.status === 'Late'
                            ? 'bg-warning/10 text-warning'
                            : 'bg-danger/10 text-danger'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Regularization list state */}
        <div className="glass-card p-5 sm:p-6 flex flex-col">
          <h3 className="font-display font-bold text-lg mb-1">Adjustment Requests</h3>
          <p className="text-[11px] text-text-muted mb-4">Status of clock regularization submittals</p>

          <div className="flex-1 overflow-y-auto space-y-4 max-h-[360px] pr-1">
            {requests.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <HelpCircle className="text-text-muted opacity-30 mb-2.5" size={36} />
                <p className="text-sm text-text-muted">No regularization adjustments filed.</p>
              </div>
            ) : (
              requests.map((req) => (
                <div key={req.id} className="p-3.5 rounded-xl border border-border-custom text-sm relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">{req.date}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                      req.status === 'Approved'
                        ? 'bg-success/15 text-success'
                        : req.status === 'Rejected'
                        ? 'bg-danger/15 text-danger'
                        : 'bg-warning/15 text-warning'
                    }`}>
                      {req.status}
                    </span>
                  </div>
                  <div className="space-y-1 text-text-muted mb-2">
                    <p>Requested Clock: <span className="font-mono font-medium text-text-main">{req.requestedClockIn} - {req.requestedClockOut}</span></p>
                    <p className="italic">"{req.reason}"</p>
                  </div>
                  {req.comments && (
                    <div className="mt-2 pt-2 border-t border-border-custom/60 text-[10px] text-text-muted bg-primary-light/10 dark:bg-primary/5 p-1.5 rounded">
                      <span className="font-semibold text-text-main block">Manager remarks:</span>
                      {req.comments}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* REGULARIZATION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-xs" onClick={() => setIsModalOpen(false)} />
          
          <div className="relative w-full max-w-md bg-sidebar-bg border border-border-custom p-6 rounded-2xl shadow-2xl glass-panel animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3.5 border-b border-border-custom mb-5">
              <h3 className="font-display font-bold text-xl">Regularize Attendance</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md hover:bg-primary-light dark:hover:bg-primary-dark/20 text-text-muted hover:text-primary"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmitRequest)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Adjustment Date</label>
                <input
                  type="date"
                  {...register('date', { required: 'Adjustment date is required' })}
                  className={`w-full p-2 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                    errors.date ? 'border-danger' : 'border-border-custom'
                  }`}
                />
                {errors.date && <p className="text-[10px] text-danger mt-1">{errors.date.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold mb-1 text-text-muted">Clock In Time</label>
                  <input
                    type="time"
                    {...register('requestedClockIn', { required: true })}
                    className="w-full p-2 rounded-lg border text-sm bg-transparent outline-none focus:border-primary border-border-custom"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-text-muted">Clock Out Time</label>
                  <input
                    type="time"
                    {...register('requestedClockOut', { required: true })}
                    className="w-full p-2 rounded-lg border text-sm bg-transparent outline-none focus:border-primary border-border-custom"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Reason for Regularization</label>
                <textarea
                  rows={3}
                  {...register('reason', { required: 'Please describe the reason for adjustment' })}
                  placeholder="e.g. Forgot to punch out due to offsite client deployment..."
                  className={`w-full p-2.5 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                    errors.reason ? 'border-danger' : 'border-border-custom'
                  }`}
                />
                {errors.reason && <p className="text-[10px] text-danger mt-1">{errors.reason.message}</p>}
              </div>

              <div className="pt-3 border-t border-border-custom flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3.5 py-1.5 text-sm font-semibold border border-border-custom rounded-lg hover:bg-primary-light/10 text-text-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover shadow-md"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AttendanceList;
