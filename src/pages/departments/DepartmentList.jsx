import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { fetchDepartments, createDepartment } from '../../redux/slices/employeesSlice';
import { Building2, Plus, X, Users, DollarSign, Award, HelpCircle } from 'lucide-react';

export const DepartmentList = () => {
  const dispatch = useDispatch();
  const { departments, list: employees } = useSelector((state) => state.employees);
  const { user } = useSelector((state) => state.auth);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      manager: '',
      budget: 50000
    }
  });

  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);

  const onSubmitDept = (data) => {
    const payload = {
      ...data,
      budget: Number(data.budget)
    };

    dispatch(createDepartment(payload))
      .unwrap()
      .then(() => {
        setIsModalOpen(false);
        reset();
        dispatch(fetchDepartments());
      });
  };

  const isHRorAdmin = ['super-admin', 'admin'].includes(user?.role);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border-custom pb-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">Active Divisions & Departments</h1>
          <p className="text-sm text-text-muted mt-1">Review operational departments, budgets, managers, and resource allocation metrics.</p>
        </div>
        
        {isHRorAdmin && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors shadow-md shadow-primary/15"
          >
            <Plus size={16} />
            <span>Create Department</span>
          </button>
        )}
      </div>

      {/* Grid of Department Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => {
          // Calculate active headcount dynamically from employees list
          const headcount = employees.filter(e => e.department === dept.name).length;
          
          return (
            <div key={dept.id} className="glass-card p-5 flex flex-col justify-between glass-card-hover border-t-4 border-primary">
              <div>
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-border-custom/50">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Building2 size={18} />
                    </div>
                    <h3 className="font-display font-bold text-lg text-text-main leading-tight">{dept.name}</h3>
                  </div>
                </div>

                <div className="space-y-3.5 text-sm text-text-muted mt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Division Lead:</span>
                    <span className="font-semibold text-text-main">{dept.manager || 'Vacant / Assigning'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Active Staff Count:</span>
                    <span className="font-bold text-primary flex items-center gap-1">
                      <Users size={12} />
                      <span>{headcount || dept.employeesCount || 0} Employees</span>
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Monthly Budget:</span>
                    <span className="font-bold text-success flex items-center gap-0.5">
                      <DollarSign size={12} />
                      <span>${(dept.budget || 0).toLocaleString()}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress bar visual for budget */}
              <div className="mt-6 pt-4 border-t border-border-custom/50">
                <div className="flex justify-between text-[10px] text-text-muted mb-1">
                  <span>Resource Allocation</span>
                  <span className="font-semibold text-primary">85% utilized</span>
                </div>
                <div className="h-1.5 w-full bg-border-custom rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '85%' }} />
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* CREATE DEPARTMENT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-xs" onClick={() => setIsModalOpen(false)} />
          
          <div className="relative w-full max-w-sm bg-sidebar-bg border border-border-custom p-6 rounded-2xl shadow-2xl glass-panel animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3.5 border-b border-border-custom mb-5">
              <h3 className="font-display font-bold text-lg flex items-center gap-1.5">
                <Building2 className="text-primary" size={18} />
                <span>Create Department</span>
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md hover:bg-primary-light dark:hover:bg-primary-dark/20 text-text-muted hover:text-primary"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmitDept)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Department Name</label>
                <input
                  type="text"
                  {...register('name', { required: 'Department name is required' })}
                  placeholder="e.g. Sales & Business Development"
                  className={`w-full p-2.5 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                    errors.name ? 'border-danger' : 'border-border-custom'
                  }`}
                />
                {errors.name && <p className="text-[10px] text-danger mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Division Manager Name</label>
                <input
                  type="text"
                  {...register('manager', { required: 'Manager name is required' })}
                  placeholder="e.g. Johnathan Vance"
                  className={`w-full p-2.5 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                    errors.manager ? 'border-danger' : 'border-border-custom'
                  }`}
                />
                {errors.manager && <p className="text-[10px] text-danger mt-1">{errors.manager.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Monthly Operations Budget ($)</label>
                <input
                  type="number"
                  {...register('budget', { required: true, min: 0 })}
                  className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                />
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
                  Submit Creation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default DepartmentList;
