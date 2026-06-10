import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { fetchReports, submitReport } from '../../redux/slices/reportSlice';
import { fetchEmployees } from '../../redux/slices/employeesSlice';
import { FileSpreadsheet, Search, FileText, Calendar, Clock, BarChart3, AlertCircle, Save } from 'lucide-react';

export const DailyReports = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { list: reports, loading } = useSelector((state) => state.reports);
  const { list: employees } = useSelector((state) => state.employees);

  const [filterEmployee, setFilterEmployee] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      project: '',
      duration: 8,
      description: ''
    }
  });

  useEffect(() => {
    dispatch(fetchEmployees());
    if (user?.role === 'super-admin' || user?.role === 'admin' || user?.role === 'manager') {
      dispatch(fetchReports());
    } else if (user?.id) {
      dispatch(fetchReports({ employeeId: user.id }));
    }
  }, [user, dispatch]);

  const onSubmitReport = (data) => {
    const reportPayload = {
      employeeId: user.id,
      employeeName: `${user.firstName} ${user.lastName}`,
      ...data
    };

    dispatch(submitReport(reportPayload))
      .unwrap()
      .then(() => {
        reset({
          date: new Date().toISOString().split('T')[0],
          project: '',
          duration: 8,
          description: ''
        });
        // Refresh report lists
        if (user?.role === 'super-admin' || user?.role === 'admin' || user?.role === 'manager') {
          dispatch(fetchReports());
        } else if (user?.id) {
          dispatch(fetchReports({ employeeId: user.id }));
        }
      });
  };

  const isManagerOrAdmin = ['super-admin', 'admin', 'manager'].includes(user?.role);

  // Filter calculations
  const getFilteredReports = () => {
    let result = [...reports];
    if (isManagerOrAdmin) {
      if (filterEmployee !== 'all') {
        result = result.filter(r => r.employeeId === filterEmployee);
      }
    } else {
      result = result.filter(r => r.employeeId === user.id);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(r => 
        r.project.toLowerCase().includes(q) || 
        r.description.toLowerCase().includes(q) ||
        r.employeeName.toLowerCase().includes(q)
      );
    }
    return result;
  };

  const filteredReports = getFilteredReports();
  const totalHoursLogged = filteredReports.reduce((sum, item) => sum + Number(item.duration), 0);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-border-custom pb-4">
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Work Diaries & Reports</h1>
        <p className="text-sm text-text-muted mt-1">Write daily diaries directly, track work hours, and monitor team activities.</p>
      </div>

      {/* Main Grid: Form Left, Table & KPIs Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ================= LEFT COLUMN: PERSISTENT FORM ================= */}
        <div className="lg:col-span-1">
          <div className="glass-card p-5 sm:p-6 sticky top-24 space-y-4">
            <h3 className="font-display font-bold text-lg border-b border-border-custom pb-3.5 flex items-center gap-2">
              <FileText className="text-primary" size={18} />
              <span>Write Daily Diary</span>
            </h3>

            <form onSubmit={handleSubmit(onSubmitReport)} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase mb-1 text-text-muted">Work Date</label>
                  <input
                    type="date"
                    {...register('date', { required: 'Date required' })}
                    className={`w-full p-2 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                      errors.date ? 'border-danger' : 'border-border-custom'
                    }`}
                  />
                  {errors.date && <p className="text-[10px] text-danger mt-1">{errors.date.message}</p>}
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase mb-1 text-text-muted">Logged Hours</label>
                  <input
                    type="number"
                    step="0.5"
                    min="1"
                    max="24"
                    {...register('duration', {
                      required: 'Hours logged required',
                      min: { value: 0.5, message: 'Min 0.5 hrs' },
                      max: { value: 24, message: 'Max 24 hrs' }
                    })}
                    className={`w-full p-2 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                      errors.duration ? 'border-danger' : 'border-border-custom'
                    }`}
                  />
                  {errors.duration && <p className="text-[10px] text-danger mt-1">{errors.duration.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1 text-text-muted">Project Name</label>
                <input
                  type="text"
                  {...register('project', { required: 'Project name required' })}
                  placeholder="e.g. Employee Portal Redesign"
                  className={`w-full p-2.5 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                    errors.project ? 'border-danger' : 'border-border-custom'
                  }`}
                />
                {errors.project && <p className="text-[10px] text-danger mt-1">{errors.project.message}</p>}
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1 text-text-muted">Task Description & Details</label>
                <textarea
                  rows={5}
                  {...register('description', { required: 'Task description is required' })}
                  placeholder="Describe your achievements, completed modules, or bug fixes resolved today..."
                  className={`w-full p-2.5 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                    errors.description ? 'border-danger' : 'border-border-custom'
                  }`}
                />
                {errors.description && <p className="text-[10px] text-danger mt-1">{errors.description.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Save size={14} />
                <span>Submit Diary Entry</span>
              </button>
            </form>
          </div>
        </div>

        {/* ================= RIGHT COLUMN: KPIs + LEDGER ================= */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* KPI summaries */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="glass-card p-5">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Hours Worked Logged</span>
              <h2 className="font-display font-extrabold text-3xl mt-1.5">{totalHoursLogged} Hours</h2>
              <span className="text-[9px] text-text-muted mt-1 block">Sum in active scope</span>
            </div>

            <div className="glass-card p-5">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Reports Compiled</span>
              <h2 className="font-display font-extrabold text-3xl mt-1.5">{filteredReports.length} Diaries</h2>
              <span className="text-[9px] text-text-muted mt-1 block">Active entries list</span>
            </div>

            <div className="glass-card p-5">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Productivity Index</span>
              <div className="flex items-center gap-2 mt-2">
                <BarChart3 className="text-primary" size={20} />
                <span className="text-sm font-semibold text-primary">94.8% AVG efficiency</span>
              </div>
              <span className="text-[9px] text-text-muted mt-2 block">Company weekly baseline</span>
            </div>
          </div>

          {/* Filters bar */}
          <div className="glass-card p-4 flex flex-col sm:flex-row items-center gap-3 bg-transparent">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
              <input
                type="text"
                placeholder="Search project, keywords or employee..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
              />
            </div>

            {isManagerOrAdmin && (
              <div className="w-full sm:w-auto">
                <select
                  value={filterEmployee}
                  onChange={(e) => setFilterEmployee(e.target.value)}
                  className="text-sm border border-border-custom bg-transparent rounded-lg px-3 py-2 outline-none focus:border-primary w-full"
                >
                  <option value="all">All Employees</option>
                  {employees.map(e => (
                    <option key={e.id} value={e.id}>{e.firstName} {e.lastName}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Main Reports Table list */}
          <div className="glass-card p-5 sm:p-6 flex flex-col">
            <h3 className="font-display font-bold text-lg mb-4">Daily Logs Directory</h3>

            <div className="overflow-x-auto">
              {filteredReports.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <FileSpreadsheet className="text-text-muted opacity-30 mb-3" size={44} />
                  <p className="text-base text-text-muted">No diaries submitted matching criteria.</p>
                </div>
              ) : (
                <table className="w-full text-left text-sm border-collapse min-w-[500px]">
                  <thead>
                    <tr className="border-b border-border-custom text-text-muted font-semibold">
                      {isManagerOrAdmin && <th className="py-2.5">Employee</th>}
                      <th className="py-2.5">Date</th>
                      <th className="py-2.5">Project</th>
                      <th className="py-2.5">Duration</th>
                      <th className="py-2.5">Description</th>
                      <th className="py-2.5 text-right">Submitted Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-custom/50">
                    {filteredReports.map((item) => (
                      <tr key={item.id} className="hover:bg-primary-light/5 dark:hover:bg-primary-dark/5 transition-colors">
                        {isManagerOrAdmin && (
                          <td className="py-3.5 font-semibold text-text-main">{item.employeeName}</td>
                        )}
                        <td className="py-3.5 font-medium text-text-muted">
                          {new Date(item.date).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                        </td>
                        <td className="py-3.5 font-semibold text-primary">{item.project}</td>
                        <td className="py-3.5 font-bold">{item.duration} hrs</td>
                        <td className="py-3.5 text-text-muted max-w-xs leading-normal whitespace-pre-line">
                          {item.description}
                        </td>
                        <td className="py-3.5 text-right text-[10px] text-text-muted">
                          {new Date(item.submissionTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default DailyReports;
