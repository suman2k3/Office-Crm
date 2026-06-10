import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAuditLogs } from '../../redux/slices/reportSlice';
import { ShieldAlert, RefreshCw, CheckCircle, Database, ToggleLeft, ToggleRight, Sliders, Eye } from 'lucide-react';
import { addNotification } from '../../services/api';

export const Settings = () => {
  const dispatch = useDispatch();
  const { auditLogs } = useSelector((state) => state.reports);
  const { user } = useSelector((state) => state.auth);

  const [toggles, setToggles] = useState({
    emailNotifications: true,
    weeklyDigest: false,
    auditTracking: true
  });
  const [dbResetStatus, setDbResetStatus] = useState('');

  useEffect(() => {
    dispatch(fetchAuditLogs());
  }, [dispatch]);

  const handleToggle = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleResetDB = () => {
    if (window.confirm('WARNING: This will clear all modifications in your sandbox browser storage and restore the database to its pre-seeded 10 employee profiles. Proceed?')) {
      localStorage.clear();
      setDbResetStatus('Clearing sandbox LocalStorage...');
      
      setTimeout(() => {
        setDbResetStatus('Re-seeding database tables...');
        setTimeout(() => {
          setDbResetStatus('Success! Reloading portal...');
          setTimeout(() => {
            window.location.reload();
          }, 600);
        }, 600);
      }, 600);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="border-b border-border-custom pb-4">
        <h1 className="font-display text-3xl font-extrabold tracking-tight">System Settings & Controls</h1>
        <p className="text-sm text-text-muted mt-1">Configure workspace alert rules, monitor administration audit logs, and manage storage tables.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        
        {/* Controls Column */}
        <div className="space-y-6 lg:col-span-1">
          
          {/* System toggles */}
          <div className="glass-card p-5 sm:p-6 space-y-4">
            <h3 className="font-display font-bold text-lg border-b border-border-custom/60 pb-2.5 flex items-center gap-1.5">
              <Sliders size={16} className="text-primary" />
              <span>Workspace Toggles</span>
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-text-main">Email Notifications</p>
                  <p className="text-[10px] text-text-muted mt-0.5">Alert leaves and payroll reports via SMTP</p>
                </div>
                <button onClick={() => handleToggle('emailNotifications')} className="text-primary hover:scale-105 transition-transform">
                  {toggles.emailNotifications ? <ToggleRight size={28} /> : <ToggleLeft size={28} className="text-text-muted" />}
                </button>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-text-main">Weekly digest logs</p>
                  <p className="text-[10px] text-text-muted mt-0.5">Disburse weekly attendance summaries to lead managers</p>
                </div>
                <button onClick={() => handleToggle('weeklyDigest')} className="text-primary hover:scale-105 transition-transform">
                  {toggles.weeklyDigest ? <ToggleRight size={28} /> : <ToggleLeft size={28} className="text-text-muted" />}
                </button>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-text-main">Continuous Security Audits</p>
                  <p className="text-[10px] text-text-muted mt-0.5">Logs all IP accesses and credential changes</p>
                </div>
                <button onClick={() => handleToggle('auditTracking')} className="text-primary hover:scale-105 transition-transform">
                  {toggles.auditTracking ? <ToggleRight size={28} /> : <ToggleLeft size={28} className="text-text-muted" />}
                </button>
              </div>
            </div>
          </div>

          {/* Database management */}
          <div className="glass-card p-5 sm:p-6 space-y-4 border-l-4 border-danger">
            <h3 className="font-display font-bold text-lg border-b border-border-custom/60 pb-2.5 flex items-center gap-1.5 text-rose-500">
              <Database size={16} />
              <span>Sandbox Storage Controls</span>
            </h3>

            <div className="text-sm space-y-3">
              <p className="text-text-muted leading-relaxed">
                If you create, delete, or modify database entries and wish to restore the portal to its pre-seeded 10 employee logs, execute a storage re-seed.
              </p>
              
              {dbResetStatus ? (
                <div className="flex items-center gap-2 p-2 rounded bg-primary-light/20 dark:bg-primary-dark/20 text-primary font-semibold">
                  <RefreshCw size={13} className="animate-spin" />
                  <span>{dbResetStatus}</span>
                </div>
              ) : (
                <button
                  onClick={handleResetDB}
                  className="w-full py-2 border border-danger/25 hover:bg-danger/5 text-rose-500 font-semibold rounded-lg text-sm transition-colors flex items-center justify-center gap-1.5"
                >
                  <RefreshCw size={14} />
                  <span>Re-seed Local Database</span>
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Audit Logs Table Column */}
        <div className="glass-card p-5 sm:p-6 lg:col-span-2 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-lg border-b border-border-custom pb-3.5 mb-4 flex items-center gap-1.5">
              <ShieldAlert size={16} className="text-primary" />
              <span>Security Access Logs</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border-custom text-text-muted font-semibold">
                    <th className="py-2">User / Issuer</th>
                    <th className="py-2">Action Event</th>
                    <th className="py-2">Details</th>
                    <th className="py-2">Time</th>
                    <th className="py-2 text-right">IP Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-custom/50">
                  {auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-primary-light/5 dark:hover:bg-primary-dark/5 transition-colors">
                      <td className="py-3 font-semibold text-text-main">{log.user}</td>
                      <td className="py-3">
                        <span className="px-1.5 py-0.5 rounded text-[9px] bg-primary-light dark:bg-primary-dark/20 text-primary font-medium uppercase">
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3 text-text-muted">{log.details}</td>
                      <td className="py-3 text-[10px] text-text-muted">
                        {new Date(log.timestamp).toLocaleDateString()} {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="py-3 text-right font-mono text-text-muted text-[10px]">{log.ip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Settings;
