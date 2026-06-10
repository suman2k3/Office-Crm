import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAttendanceRequests, processRegularization } from '../../redux/slices/attendanceSlice';
import { Check, X, FileClock, ShieldAlert, AlertCircle, HelpCircle } from 'lucide-react';

export const AttendanceRequests = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { requests, loading } = useSelector((state) => state.attendance);

  const [activeRequest, setActiveRequest] = useState(null);
  const [comments, setComments] = useState('');
  const [actionType, setActionType] = useState(''); // 'Approved' or 'Rejected'

  useEffect(() => {
    dispatch(fetchAttendanceRequests());
  }, [dispatch]);

  const handleActionInitiate = (req, type) => {
    setActiveRequest(req);
    setActionType(type);
    setComments('');
  };

  const handleActionSubmit = () => {
    if (!activeRequest) return;
    
    dispatch(processRegularization({
      id: activeRequest.id,
      status: actionType,
      comments: comments || `${actionType} by ${user.firstName} ${user.lastName}`,
      approvedBy: `${user.firstName} ${user.lastName}`
    }))
    .unwrap()
    .then(() => {
      setActiveRequest(null);
      setActionType('');
      // Reload requests
      dispatch(fetchAttendanceRequests());
    });
  };

  const pendingRequests = requests.filter(r => r.status === 'Pending');
  const pastRequests = requests.filter(r => r.status !== 'Pending');

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-border-custom pb-4">
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Clock Adjustment Requests</h1>
        <p className="text-sm text-text-muted mt-1">Review, authorize, or decline employee shift clock regularization requests.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        
        {/* Pending Requests Queue */}
        <div className="glass-card p-5 sm:p-6 xl:col-span-2 flex flex-col">
          <h3 className="font-display font-bold text-lg mb-4 border-b border-border-custom pb-2 flex items-center gap-2">
            <span>Pending Approvals</span>
            {pendingRequests.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-warning/10 text-warning text-[10px] font-bold">
                {pendingRequests.length} pending
              </span>
            )}
          </h3>

          <div className="flex-1 overflow-x-auto">
            {pendingRequests.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <FileClock className="text-text-muted opacity-30 mb-3" size={44} />
                <p className="text-base text-text-muted font-medium">All regularization queues are empty.</p>
              </div>
            ) : (
              <table className="w-full text-left text-sm border-collapse min-w-[550px]">
                <thead>
                  <tr className="border-b border-border-custom text-text-muted font-semibold">
                    <th className="py-2.5">Employee</th>
                    <th className="py-2.5">Target Date</th>
                    <th className="py-2.5">Requested Punch</th>
                    <th className="py-2.5">Reason</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-custom/50">
                  {pendingRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-primary-light/5 dark:hover:bg-primary-dark/5 transition-colors">
                      <td className="py-3.5 font-semibold text-text-main">{req.employeeName}</td>
                      <td className="py-3.5 font-medium text-text-muted">{req.date}</td>
                      <td className="py-3.5 font-mono">
                        {req.requestedClockIn} to {req.requestedClockOut}
                      </td>
                      <td className="py-3.5 italic max-w-xs truncate" title={req.reason}>
                        "{req.reason}"
                      </td>
                      <td className="py-3.5 text-right">
                        <div className="inline-flex gap-2">
                          <button
                            onClick={() => handleActionInitiate(req, 'Approved')}
                            className="px-2.5 py-1 bg-success/15 text-success hover:bg-success hover:text-white transition-colors rounded-lg border border-success/10 font-medium"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleActionInitiate(req, 'Rejected')}
                            className="px-2.5 py-1 bg-danger/15 text-danger hover:bg-danger hover:text-white transition-colors rounded-lg border border-danger/10 font-medium"
                          >
                            Reject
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

        {/* Historical requests (Approved/Rejected) logs */}
        <div className="glass-card p-5 sm:p-6 flex flex-col">
          <h3 className="font-display font-bold text-lg mb-4 border-b border-border-custom pb-2">Approval History</h3>
          
          <div className="flex-1 overflow-y-auto space-y-4 max-h-[400px] pr-1">
            {pastRequests.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <HelpCircle className="text-text-muted opacity-30 mb-2.5" size={32} />
                <p className="text-sm text-text-muted">No historical clearances processed yet.</p>
              </div>
            ) : (
              pastRequests.map((req) => (
                <div key={req.id} className="p-3.5 rounded-xl border border-border-custom text-sm">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold text-text-main">{req.employeeName}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                      req.status === 'Approved' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                    }`}>
                      {req.status}
                    </span>
                  </div>
                  <div className="space-y-0.5 text-text-muted mb-2">
                    <p>Date: <span className="font-medium text-text-main">{req.date}</span></p>
                    <p>Punch: <span className="font-mono">{req.requestedClockIn} - {req.requestedClockOut}</span></p>
                  </div>
                  {req.comments && (
                    <div className="bg-primary-light/10 dark:bg-primary/5 p-2 rounded text-[10px] text-text-muted mt-1">
                      <span className="font-bold text-text-main block">Remarks:</span>
                      "{req.comments}"
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* CLEARANCE REMARKS MODAL */}
      {activeRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-xs" onClick={() => setActiveRequest(null)} />
          
          <div className="relative w-full max-w-md bg-sidebar-bg border border-border-custom p-6 rounded-2xl shadow-2xl glass-panel animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3.5 border-b border-border-custom mb-4">
              <h3 className="font-display font-bold text-lg flex items-center gap-1.5">
                <AlertCircle size={18} className={actionType === 'Approved' ? 'text-success' : 'text-danger'} />
                <span>Confirm {actionType} Clearance</span>
              </h3>
              <button
                onClick={() => setActiveRequest(null)}
                className="p-1 rounded-md hover:bg-primary-light dark:hover:bg-primary-dark/20 text-text-muted hover:text-primary"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-primary-light/20 dark:bg-primary/5 p-3 rounded-lg text-sm leading-normal">
                <p><span className="font-bold">Employee:</span> {activeRequest.employeeName}</p>
                <p><span className="font-bold">Shift Date:</span> {activeRequest.date}</p>
                <p><span className="font-bold">Adjusted Clock:</span> {activeRequest.requestedClockIn} - {activeRequest.requestedClockOut}</p>
                <p className="mt-1.5 italic">"{activeRequest.reason}"</p>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5 text-text-muted">Clearance Comments / Feedback</label>
                <textarea
                  rows={3}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder={`Optional comments for ${activeRequest.employeeName}...`}
                  className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                />
              </div>

              <div className="pt-3 border-t border-border-custom flex justify-end gap-2.5">
                <button
                  onClick={() => setActiveRequest(null)}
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
                  Process {actionType}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AttendanceRequests;
