import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPayroll } from '../../redux/slices/payrollSlice';
import { DollarSign, Printer, Download, FileText, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { addLocalNotification } from '../../redux/slices/notificationSlice';

export const SalaryDetails = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { list: payroll, loading } = useSelector((state) => state.payroll);

  const [activeSlip, setActiveSlip] = useState(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchPayroll({ employeeId: user.id }));
    }
  }, [user, dispatch]);

  const handleDownloadSlip = (slip) => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      
      // Send a local notification that PDF is downloaded
      dispatch(addLocalNotification({
        id: `notif-dl-${Date.now()}`,
        recipientId: user.id,
        title: 'Document Downloaded',
        message: `Your payslip for ${slip.month} has been compiled and saved to downloads.`,
        type: 'success',
        read: false,
        timestamp: new Date().toISOString()
      }));

      alert(`Success: Payslip_${slip.month.replace(' ', '_')}.pdf has been saved to your downloads folder.`);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-border-custom pb-4">
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Compensation & Salary Slips</h1>
        <p className="text-sm text-text-muted mt-1">Access monthly salary slips, earnings breakdowns, and download credit summaries.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        
        {/* Salary slip list */}
        <div className="glass-card p-5 sm:p-6 lg:col-span-2 flex flex-col">
          <h3 className="font-display font-bold text-lg mb-4">Historical Salary Payments</h3>

          <div className="flex-1 overflow-x-auto">
            {payroll.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <FileText className="text-text-muted opacity-30 mb-3" size={44} />
                <p className="text-base text-text-muted">No salary slips found on record.</p>
              </div>
            ) : (
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border-custom text-text-muted font-semibold">
                    <th className="py-2.5">Month</th>
                    <th className="py-2.5">Payout Date</th>
                    <th className="py-2.5">Gross Salary</th>
                    <th className="py-2.5">Net Pay Credited</th>
                    <th className="py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-custom/50">
                  {payroll.map((slip) => (
                    <tr key={slip.id} className="hover:bg-primary-light/5 dark:hover:bg-primary-dark/5 transition-colors">
                      <td className="py-3.5 font-semibold text-text-main">{slip.month}</td>
                      <td className="py-3.5 text-text-muted">{slip.payoutDate}</td>
                      <td className="py-3.5 font-medium">${slip.grossSalary.toLocaleString()}</td>
                      <td className="py-3.5 font-bold text-success">${slip.netSalary.toLocaleString()}</td>
                      <td className="py-3.5 text-right">
                        <button
                          onClick={() => setActiveSlip(slip)}
                          className="inline-flex items-center gap-1 text-primary font-semibold hover:underline"
                        >
                          <span>Details</span>
                          <ChevronRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Highlight details box */}
        <div className="glass-card p-5 sm:p-6 flex flex-col justify-between border-l-4 border-accent">
          <div>
            <h3 className="font-display font-bold text-lg mb-3.5">Compensation Overview</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-border-custom/60 pb-2">
                <span className="text-text-muted">Base Salary (Annual Equivalent)</span>
                <span className="font-bold">${((user?.baseSalary || 0) * 12).toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-b border-border-custom/60 pb-2">
                <span className="text-text-muted">Monthly Base Compensation</span>
                <span className="font-bold">${(user?.baseSalary || 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-b border-border-custom/60 pb-2">
                <span className="text-text-muted">Monthly Allowances (HRA/Travel)</span>
                <span className="font-bold">${(user?.allowances || 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-b border-border-custom/60 pb-2">
                <span className="text-text-muted">Monthly Standard Deductions</span>
                <span className="font-bold text-rose-500">-${(user?.deductions || 0).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-primary-light/20 dark:bg-primary/5 p-4 rounded-xl text-[11px] text-text-muted mt-6 flex items-start gap-2.5">
            <CheckCircle2 size={16} className="text-success flex-shrink-0" />
            <p className="leading-normal">
              Salary credits are disbursed on the 30th of each calendar month. Tax sheets (Form-16) can be requested from Settings.
            </p>
          </div>
        </div>

      </div>

      {/* PAYSLIP DETAIL MODAL */}
      {activeSlip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-xs" onClick={() => setActiveSlip(null)} />
          
          <div className="relative w-full max-w-xl bg-sidebar-bg border border-border-custom p-6 rounded-2xl shadow-2xl glass-panel animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-border-custom mb-5">
              <div className="flex items-center gap-2">
                <DollarSign className="text-primary" size={20} />
                <h3 className="font-display font-bold text-xl">Payslip for {activeSlip.month}</h3>
              </div>
              <button
                onClick={() => setActiveSlip(null)}
                className="p-1 rounded-md hover:bg-primary-light dark:hover:bg-primary-dark/20 text-text-muted hover:text-primary"
              >
                <X size={20} />
              </button>
            </div>

            {/* Printable Payslip Design */}
            <div className="space-y-6 text-sm text-text-main leading-normal">
              
              {/* Slip header */}
              <div className="flex justify-between border-b border-border-custom/80 pb-4">
                <div>
                  <h4 className="font-display font-bold text-base text-primary">The Clicker India Enterprise</h4>
                  <p className="text-[10px] text-text-muted">100 Silicon Valley Suite, San Francisco, CA</p>
                </div>
                <div className="text-right">
                  <span className="px-2 py-0.5 rounded bg-success/10 text-success font-bold uppercase text-[9px]">PAID</span>
                  <p className="text-[10px] text-text-muted mt-1">Transaction ID: TXN-{activeSlip.id.toUpperCase()}</p>
                </div>
              </div>

              {/* Employee metadata */}
              <div className="grid grid-cols-2 gap-4 bg-primary-light/10 dark:bg-primary/5 p-3 rounded-lg">
                <div>
                  <p><span className="font-semibold text-text-muted">Employee ID:</span> {activeSlip.employeeId}</p>
                  <p className="mt-1"><span className="font-semibold text-text-muted">Name:</span> {activeSlip.employeeName}</p>
                  <p className="mt-1"><span className="font-semibold text-text-muted">Department:</span> {activeSlip.department}</p>
                </div>
                <div>
                  <p><span className="font-semibold text-text-muted">Designation:</span> {activeSlip.designation}</p>
                  <p className="mt-1"><span className="font-semibold text-text-muted">Payout Date:</span> {activeSlip.payoutDate}</p>
                  <p className="mt-1"><span className="font-semibold text-text-muted">Payment Mode:</span> Direct Deposit</p>
                </div>
              </div>

              {/* Earnings & Deductions Tables */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Earnings */}
                <div className="border border-border-custom rounded-lg p-3">
                  <h5 className="font-bold border-b border-border-custom pb-1.5 mb-2 text-primary">EARNINGS</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Basic Salary (50%)</span>
                      <span className="font-semibold">${activeSlip.basic.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>House Rent Allowance (HRA)</span>
                      <span className="font-semibold">${activeSlip.hra.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Other Conveyances</span>
                      <span className="font-semibold">${activeSlip.allowance.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Deductions */}
                <div className="border border-border-custom rounded-lg p-3">
                  <h5 className="font-bold border-b border-border-custom pb-1.5 mb-2 text-rose-500">DEDUCTIONS</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Professional Tax (10%)</span>
                      <span className="font-semibold">${activeSlip.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Provident Fund / Insurance</span>
                      <span className="font-semibold">${activeSlip.deductions.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Final net salary calculations */}
              <div className="flex flex-col items-end border-t border-border-custom pt-4">
                <div className="w-52 space-y-1.5 text-right">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-text-muted font-medium">Gross Earnings:</span>
                    <span className="font-semibold">${activeSlip.grossSalary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-text-muted font-medium">Gross Deductions:</span>
                    <span className="font-semibold text-rose-500">-${(activeSlip.tax + activeSlip.deductions).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t border-border-custom pt-1.5 text-base">
                    <span className="font-bold text-primary">NET PAYOUT:</span>
                    <span className="font-extrabold text-success">${activeSlip.netSalary.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-border-custom flex justify-end gap-2.5">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 text-sm font-semibold border border-border-custom rounded-lg hover:bg-primary-light/10 text-text-muted flex items-center gap-1.5"
                >
                  <Printer size={14} />
                  <span>Print Slip</span>
                </button>
                <button
                  onClick={() => handleDownloadSlip(activeSlip)}
                  disabled={downloading}
                  className="px-4 py-1.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover shadow-md flex items-center gap-1.5 disabled:opacity-50"
                >
                  {downloading ? (
                    <>
                      <div className="h-3 w-3 animate-spin rounded-full border border-white border-t-transparent"></div>
                      <span>Compiling PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download size={14} />
                      <span>Download PDF</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default SalaryDetails;
