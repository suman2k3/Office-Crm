import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPayroll, generatePayroll, clearPayrollError } from '../../redux/slices/payrollSlice';
import { DollarSign, Plus, X, Search, FileSpreadsheet, CheckCircle2, TrendingUp, AlertCircle } from 'lucide-react';

export const PayrollList = () => {
  const dispatch = useDispatch();
  const { list: payroll, loading, error } = useSelector((state) => state.payroll);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterMonth, setFilterMonth] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [targetMonth, setTargetMonth] = useState('June 2026');

  useEffect(() => {
    dispatch(fetchPayroll());
  }, [dispatch]);

  const handleGeneratePayroll = (e) => {
    e.preventDefault();
    dispatch(generatePayroll({ month: targetMonth }))
      .unwrap()
      .then(() => {
        setIsModalOpen(false);
        dispatch(fetchPayroll());
      })
      .catch(() => {});
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    dispatch(clearPayrollError());
  };

  // Calculations
  const getFilteredPayroll = () => {
    let result = [...payroll];
    if (filterMonth !== 'all') {
      result = result.filter(p => p.month === filterMonth);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.employeeName.toLowerCase().includes(q) || p.department.toLowerCase().includes(q));
    }
    return result;
  };

  const filteredPayroll = getFilteredPayroll();
  const totalPayout = filteredPayroll.reduce((sum, item) => sum + item.netSalary, 0);

  // Dynamic list of processed months in database
  const processedMonths = Array.from(new Set(payroll.map(p => p.month)));

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border-custom pb-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">Enterprise Payroll Desk</h1>
          <p className="text-sm text-text-muted mt-1">Review disbursed compensation slips, analyze expenditure volumes, and process monthly payouts.</p>
        </div>
        
        <button
          onClick={() => {
            setTargetMonth('June 2026');
            setIsModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors shadow-md shadow-primary/15"
        >
          <Plus size={16} />
          <span>Process Monthly Payroll</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="glass-card p-5">
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Total Salaries Processed</span>
          <h2 className="font-display font-extrabold text-3xl mt-1.5">${totalPayout.toLocaleString()}</h2>
          <span className="text-[9px] text-text-muted mt-1 block">Accumulated sum of active selection</span>
        </div>

        <div className="glass-card p-5">
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Total Records Disbursed</span>
          <h2 className="font-display font-extrabold text-3xl mt-1.5">{filteredPayroll.length} Slips</h2>
          <span className="text-[9px] text-text-muted mt-1 block">Active transactions in current scope</span>
        </div>

        <div className="glass-card p-5 border-l-4 border-success">
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">System Bank Gateway</span>
          <div className="flex items-center gap-2 mt-2">
            <CheckCircle2 className="text-success" size={20} />
            <span className="text-sm font-semibold text-success">CONNECTED & OPERATIONAL</span>
          </div>
          <span className="text-[9px] text-text-muted mt-2 block">Disbursal method: Direct ACH Deposit</span>
        </div>
      </div>

      {/* Filter Options */}
      <div className="glass-card p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-3 bg-transparent">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
          <input
            type="text"
            placeholder="Search employee name or department..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-1.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
          />
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <select
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
            className="text-sm border border-border-custom bg-transparent rounded-lg px-3 py-1.5 outline-none focus:border-primary flex-1 sm:flex-initial"
          >
            <option value="all">All Months</option>
            {processedMonths.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Table grid */}
      <div className="glass-card p-5 sm:p-6 flex flex-col">
        <div className="flex items-center justify-between mb-4 border-b border-border-custom pb-3">
          <h3 className="font-display font-bold text-lg">Salaries Directory</h3>
          <span className="text-[10px] text-text-muted">Showing {filteredPayroll.length} line items</span>
        </div>

        <div className="overflow-x-auto">
          {filteredPayroll.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <FileSpreadsheet className="text-text-muted opacity-30 mb-3" size={44} />
              <p className="text-base text-text-muted">No salary distributions logged matching filters.</p>
            </div>
          ) : (
            <table className="w-full text-left text-sm border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-border-custom text-text-muted font-semibold">
                  <th className="py-2.5">Employee ID</th>
                  <th className="py-2.5">Employee Name</th>
                  <th className="py-2.5">Department</th>
                  <th className="py-2.5">Month</th>
                  <th className="py-2.5">Payout Date</th>
                  <th className="py-2.5">Gross Pay</th>
                  <th className="py-2.5">Deductions</th>
                  <th className="py-2.5">Net Disbursed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-custom/50">
                {filteredPayroll.map((item) => (
                  <tr key={item.id} className="hover:bg-primary-light/5 dark:hover:bg-primary-dark/5 transition-colors">
                    <td className="py-3.5 font-mono font-medium text-text-muted">{item.employeeId}</td>
                    <td className="py-3.5 font-semibold text-text-main">{item.employeeName}</td>
                    <td className="py-3.5 text-text-muted">{item.department}</td>
                    <td className="py-3.5 font-medium">{item.month}</td>
                    <td className="py-3.5 text-text-muted">{item.payoutDate}</td>
                    <td className="py-3.5 font-medium">${item.grossSalary.toLocaleString()}</td>
                    <td className="py-3.5 text-rose-500">-${(item.tax + item.deductions).toLocaleString()}</td>
                    <td className="py-3.5 font-bold text-success">${item.netSalary.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* GENERATE PAYROLL MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-xs" onClick={handleCloseModal} />
          
          <div className="relative w-full max-w-sm bg-sidebar-bg border border-border-custom p-6 rounded-2xl shadow-2xl glass-panel animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3.5 border-b border-border-custom mb-4">
              <h3 className="font-display font-bold text-lg flex items-center gap-1.5">
                <DollarSign className="text-primary" size={18} />
                <span>Bulk Disburse Salaries</span>
              </h3>
              <button
                onClick={handleCloseModal}
                className="p-1 rounded-md hover:bg-primary-light dark:hover:bg-primary-dark/20 text-text-muted hover:text-primary"
              >
                <X size={20} />
              </button>
            </div>

            {error && (
              <div className="mb-4 flex items-center gap-2 p-2.5 rounded-lg bg-danger/10 border border-danger/20 text-rose-500 text-[11px] font-semibold">
                <AlertCircle size={15} className="flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleGeneratePayroll} className="space-y-4">
              <p className="text-sm text-text-muted leading-relaxed">
                Triggering compensation disburser will bulk calculate net pay, allowances, and tax withholdings, preloading payslips for all active corporate employee listings.
              </p>

              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Target Pay Month</label>
                <select
                  value={targetMonth}
                  onChange={(e) => setTargetMonth(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                >
                  <option value="June 2026">June 2026</option>
                  <option value="July 2026">July 2026</option>
                  <option value="August 2026">August 2026</option>
                </select>
              </div>

              <div className="pt-3 border-t border-border-custom flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-3.5 py-1.5 text-sm font-semibold border border-border-custom rounded-lg hover:bg-primary-light/10 text-text-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-1.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover shadow-md disabled:opacity-50 flex items-center gap-1.5"
                >
                  {loading && <div className="h-3 w-3 animate-spin rounded-full border border-white border-t-transparent"></div>}
                  <span>Execute Payouts</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default PayrollList;
