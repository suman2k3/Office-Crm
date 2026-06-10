import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { fetchLeaves, fetchLeaveBalances, submitLeave, processLeave } from '../../redux/slices/leavesSlice';
import { Calendar, Plus, X, AlertCircle, CheckCircle, HelpCircle, FileClock, Eye } from 'lucide-react';

export const LeaveList = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { list: leaves, balances, loading } = useSelector((state) => state.leaves);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('personal'); // 'personal' or 'team'
  const [activeLeave, setActiveLeave] = useState(null); // for review comments
  const [comments, setComments] = useState('');
  const [actionType, setActionType] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
      leaveType: 'Casual Leave',
      startDate: '',
      endDate: '',
      reason: ''
    }
  });

  const startDateWatch = watch('startDate');
  const endDateWatch = watch('endDate');

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchLeaves());
      dispatch(fetchLeaveBalances(user.id));
    }
  }, [user, dispatch]);

  const onSubmitLeave = (data) => {
    // Calculate total days
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const leavePayload = {
      employeeId: user.id,
      employeeName: `${user.firstName} ${user.lastName}`,
      totalDays: diffDays,
      ...data
    };

    dispatch(submitLeave(leavePayload))
      .unwrap()
      .then(() => {
        setIsModalOpen(false);
        reset();
      });
  };

  const handleActionInitiate = (leave, type) => {
    setActiveLeave(leave);
    setActionType(type);
    setComments('');
  };

  const handleActionSubmit = () => {
    if (!activeLeave) return;

    dispatch(processLeave({
      id: activeLeave.id,
      status: actionType,
      comments: comments || `${actionType} by manager ${user.firstName}`
    }))
    .unwrap()
    .then(() => {
      setActiveLeave(null);
      setActionType('');
      // Reload lists
      dispatch(fetchLeaves());
    });
  };

  const isManagerOrAdmin = ['super-admin', 'admin', 'manager'].includes(user?.role);
  
  // Filter lists
  const personalLeaves = leaves.filter(l => l.employeeId === user?.id);
  const teamLeaves = leaves.filter(l => l.employeeId !== user?.id);
  const pendingTeamLeaves = teamLeaves.filter(l => l.status === 'Pending');

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border-custom pb-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">Time Off & Leaves</h1>
          <p className="text-sm text-text-muted mt-1">Submit time-off applications, check active balances, and clear pending requests.</p>
        </div>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors shadow-md shadow-primary/15"
        >
          <Plus size={16} />
          <span>Apply for Time Off</span>
        </button>
      </div>

      {/* Leave Balances Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="glass-card p-5 border-l-4 border-primary">
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider block">Casual Leave Balance</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-display font-extrabold text-4xl">{balances.casual}</span>
            <span className="text-sm text-text-muted">/ 12 days</span>
          </div>
        </div>

        <div className="glass-card p-5 border-l-4 border-accent">
          <span className="text-[10px] font-bold text-accent uppercase tracking-wider block">Medical Leave Balance</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-display font-extrabold text-4xl">{balances.medical}</span>
            <span className="text-sm text-text-muted">/ 8 days</span>
          </div>
        </div>

        <div className="glass-card p-5 border-l-4 border-success">
          <span className="text-[10px] font-bold text-success uppercase tracking-wider block">Paid Annual Leave</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-display font-extrabold text-4xl">{balances.paid}</span>
            <span className="text-sm text-text-muted">/ 25 days</span>
          </div>
        </div>
      </div>

      {/* Tab Switcher if manager */}
      {isManagerOrAdmin && (
        <div className="flex border-b border-border-custom gap-4 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('personal')}
            className={`pb-3.5 border-b-2 px-1 transition-colors ${
              activeTab === 'personal' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'
            }`}
          >
            My Leave Requests
          </button>
          <button
            onClick={() => setActiveTab('team')}
            className={`pb-3.5 border-b-2 px-1 transition-colors flex items-center gap-1.5 ${
              activeTab === 'team' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'
            }`}
          >
            <span>Team Applications</span>
            {pendingTeamLeaves.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-warning text-white text-[9px] font-bold">
                {pendingTeamLeaves.length}
              </span>
            )}
          </button>
        </div>
      )}

      {/* RENDER ACTIVE TAB TABLE */}
      {activeTab === 'personal' ? (
        <div className="glass-card p-5 sm:p-6">
          <h3 className="font-display font-bold text-lg mb-4">My Leave Ledger</h3>
          
          <div className="overflow-x-auto">
            {personalLeaves.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Calendar className="text-text-muted opacity-30 mb-3" size={44} />
                <p className="text-base text-text-muted font-medium">No time off applications filed.</p>
              </div>
            ) : (
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border-custom text-text-muted font-semibold">
                    <th className="py-2.5">Leave Type</th>
                    <th className="py-2.5">Start Date</th>
                    <th className="py-2.5">End Date</th>
                    <th className="py-2.5">Duration</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5">Applied On</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-custom/50">
                  {personalLeaves.map((leave) => (
                    <tr key={leave.id} className="hover:bg-primary-light/5 dark:hover:bg-primary-dark/5 transition-colors">
                      <td className="py-3 font-semibold text-text-main">{leave.leaveType}</td>
                      <td className="py-3 text-text-muted">{leave.startDate}</td>
                      <td className="py-3 text-text-muted">{leave.endDate}</td>
                      <td className="py-3 font-medium">{leave.totalDays} days</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                          leave.status === 'Approved'
                            ? 'bg-success/10 text-success'
                            : leave.status === 'Rejected'
                            ? 'bg-danger/10 text-danger'
                            : 'bg-warning/10 text-warning'
                        }`}>
                          {leave.status}
                        </span>
                      </td>
                      <td className="py-3 text-text-muted">{leave.appliedOn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      ) : (
        <div className="glass-card p-5 sm:p-6">
          <h3 className="font-display font-bold text-lg mb-4">Team Leave Clearance desk</h3>
          
          <div className="overflow-x-auto">
            {teamLeaves.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <FileClock className="text-text-muted opacity-30 mb-3" size={44} />
                <p className="text-base text-text-muted font-medium">No team leave requests found.</p>
              </div>
            ) : (
              <table className="w-full text-left text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-border-custom text-text-muted font-semibold">
                    <th className="py-2.5">Employee</th>
                    <th className="py-2.5">Leave Type</th>
                    <th className="py-2.5">Duration</th>
                    <th className="py-2.5">Days</th>
                    <th className="py-2.5">Reason</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-custom/50">
                  {teamLeaves.map((leave) => (
                    <tr key={leave.id} className="hover:bg-primary-light/5 dark:hover:bg-primary-dark/5 transition-colors">
                      <td className="py-3.5 font-semibold text-text-main">{leave.employeeName}</td>
                      <td className="py-3.5">
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-primary-light dark:bg-primary-dark/20 text-primary font-medium">
                          {leave.leaveType}
                        </span>
                      </td>
                      <td className="py-3.5 text-text-muted">
                        {leave.startDate} to {leave.endDate}
                      </td>
                      <td className="py-3.5 font-medium">{leave.totalDays} days</td>
                      <td className="py-3.5 italic max-w-xs truncate" title={leave.reason}>
                        "{leave.reason}"
                      </td>
                      <td className="py-3.5">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                          leave.status === 'Approved'
                            ? 'bg-success/10 text-success'
                            : leave.status === 'Rejected'
                            ? 'bg-danger/10 text-danger'
                            : 'bg-warning/10 text-warning'
                        }`}>
                          {leave.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        {leave.status === 'Pending' ? (
                          <div className="inline-flex gap-1.5">
                            <button
                              onClick={() => handleActionInitiate(leave, 'Approved')}
                              className="px-2.5 py-1 bg-success/10 text-success hover:bg-success hover:text-white border border-success/15 rounded-lg transition-colors font-semibold"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleActionInitiate(leave, 'Rejected')}
                              className="px-2.5 py-1 bg-danger/10 text-danger hover:bg-danger hover:text-white border border-danger/15 rounded-lg transition-colors font-semibold"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-[10px] text-text-muted">Cleared</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* TIME OFF SUBMISSION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-xs" onClick={() => setIsModalOpen(false)} />
          
          <div className="relative w-full max-w-md bg-sidebar-bg border border-border-custom p-6 rounded-2xl shadow-2xl glass-panel animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3.5 border-b border-border-custom mb-5">
              <h3 className="font-display font-bold text-xl">Apply for Time Off</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md hover:bg-primary-light dark:hover:bg-primary-dark/20 text-text-muted hover:text-primary"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmitLeave)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Leave Type Category</label>
                <select
                  {...register('leaveType', { required: true })}
                  className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                >
                  <option value="Casual Leave">Casual Leave (Personal errands)</option>
                  <option value="Medical Leave">Medical Leave (Sick / Recovery)</option>
                  <option value="Paid Leave">Paid Annual Leave (Vacation)</option>
                  <option value="Unpaid Leave">Unpaid Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-sm font-semibold mb-1 text-text-muted">Start Date</label>
                  <input
                    type="date"
                    {...register('startDate', { required: 'Start date required' })}
                    className={`w-full p-2 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                      errors.startDate ? 'border-danger' : 'border-border-custom'
                    }`}
                  />
                  {errors.startDate && <p className="text-[10px] text-danger mt-1">{errors.startDate.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-text-muted">End Date</label>
                  <input
                    type="date"
                    {...register('endDate', {
                      required: 'End date required',
                      validate: (val) => new Date(val) >= new Date(startDateWatch) || 'End date cannot be prior to start date'
                    })}
                    className={`w-full p-2 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                      errors.endDate ? 'border-danger' : 'border-border-custom'
                    }`}
                  />
                  {errors.endDate && <p className="text-[10px] text-danger mt-1">{errors.endDate.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Reason for Leave Request</label>
                <textarea
                  rows={3}
                  {...register('reason', { required: 'Please state the reason for leave' })}
                  placeholder="e.g. Travel details or medical recovery details..."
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
                  Apply Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* LEAVE CLEARANCE COMMENTS MODAL */}
      {activeLeave && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-xs" onClick={() => setActiveLeave(null)} />
          
          <div className="relative w-full max-w-md bg-sidebar-bg border border-border-custom p-6 rounded-2xl shadow-2xl glass-panel animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3.5 border-b border-border-custom mb-4">
              <h3 className="font-display font-bold text-lg flex items-center gap-1.5">
                <span>Confirm Leave {actionType}</span>
              </h3>
              <button
                onClick={() => setActiveLeave(null)}
                className="p-1 rounded-md hover:bg-primary-light dark:hover:bg-primary-dark/20 text-text-muted hover:text-primary"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-primary-light/20 dark:bg-primary/5 p-3 rounded-lg text-sm leading-normal">
                <p><span className="font-bold">Applicant:</span> {activeLeave.employeeName}</p>
                <p><span className="font-bold">Leave Type:</span> {activeLeave.leaveType}</p>
                <p><span className="font-bold">Dates:</span> {activeLeave.startDate} to {activeLeave.endDate} ({activeLeave.totalDays} days)</p>
                <p className="mt-1.5 italic">"{activeLeave.reason}"</p>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5 text-text-muted">Clearance Remarks</label>
                <textarea
                  rows={3}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder={`Optional comments for ${activeLeave.employeeName}...`}
                  className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                />
              </div>

              <div className="pt-3 border-t border-border-custom flex justify-end gap-2.5">
                <button
                  onClick={() => setActiveLeave(null)}
                  className="px-3.5 py-1.5 text-sm font-semibold border border-border-custom rounded-lg hover:bg-primary-light/10 text-text-muted"
                >
                  Cancel
                </button>
                <button
                  onClick={handleActionSubmit}
                  className={`px-4 py-1.5 text-white text-sm font-semibold rounded-lg shadow-md ${
                    actionType === 'Approved' ? 'bg-success hover:bg-green-600' : 'bg-danger hover:bg-rose-600'
                  }`}
                >
                  Confirm {actionType}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default LeaveList;
