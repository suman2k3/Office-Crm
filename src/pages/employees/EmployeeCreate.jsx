import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { createEmployee, updateEmployee, fetchEmployees } from '../../redux/slices/employeesSlice';
import { ArrowLeft, User, Shield, DollarSign, ChevronRight, ChevronLeft, Save } from 'lucide-react';

export const EmployeeCreate = ({ isEdit = false }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  
  const { list: employees, departments } = useSelector((state) => state.employees);
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    trigger,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      avatar: '',
      role: 'employee',
      department: 'Information Technology',
      designation: '',
      joiningDate: new Date().toISOString().split('T')[0],
      baseSalary: 4500,
      allowances: 500,
      deductions: 400
    }
  });

  // Prepopulate form if in edit mode
  useEffect(() => {
    if (isEdit && id) {
      if (employees.length === 0) {
        dispatch(fetchEmployees());
      } else {
        const emp = employees.find(e => e.id === id);
        if (emp) {
          reset(emp);
        } else {
          navigate('/admin/employees');
        }
      }
    }
  }, [isEdit, id, employees, reset, dispatch, navigate]);

  const handleNextStep = async () => {
    let fieldsToValidate = [];
    if (step === 1) {
      fieldsToValidate = ['firstName', 'lastName', 'email', 'phone'];
    } else if (step === 2) {
      fieldsToValidate = ['designation', 'joiningDate'];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const onSubmit = (data) => {
    setLoading(true);
    // Cast numeric types
    const formattedData = {
      ...data,
      baseSalary: Number(data.baseSalary),
      allowances: Number(data.allowances),
      deductions: Number(data.deductions)
    };

    if (isEdit) {
      dispatch(updateEmployee({ id, data: formattedData }))
        .unwrap()
        .then(() => {
          setLoading(false);
          navigate('/admin/employees');
        })
        .catch(() => setLoading(false));
    } else {
      dispatch(createEmployee(formattedData))
        .unwrap()
        .then(() => {
          setLoading(false);
          navigate('/admin/employees');
        })
        .catch(() => setLoading(false));
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border-custom pb-4">
        <button
          onClick={() => navigate('/admin/employees')}
          className="p-1.5 rounded-lg border border-border-custom text-text-muted hover:text-text-main hover:bg-primary-light/10 transition-colors"
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">
            {isEdit ? 'Modify Employee Profile' : 'Register Corporate Employee'}
          </h1>
          <p className="text-sm text-text-muted mt-0.5">
            {isEdit ? `Editing details for employee ID ${id}` : 'Create a new staff account with customized privileges.'}
          </p>
        </div>
      </div>

      {/* Stepper progress layout */}
      <div className="grid grid-cols-3 gap-2 border-b border-border-custom/50 pb-5">
        
        {/* Step 1 badge */}
        <div className={`flex flex-col items-center pb-2 border-b-2 text-center text-sm transition-colors ${
          step >= 1 ? 'border-primary text-primary font-bold' : 'border-transparent text-text-muted'
        }`}>
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mb-1">
            <User size={13} />
          </div>
          <span>Personal Info</span>
        </div>

        {/* Step 2 badge */}
        <div className={`flex flex-col items-center pb-2 border-b-2 text-center text-sm transition-colors ${
          step >= 2 ? 'border-primary text-primary font-bold' : 'border-transparent text-text-muted'
        }`}>
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mb-1">
            <Shield size={13} />
          </div>
          <span>Job Details</span>
        </div>

        {/* Step 3 badge */}
        <div className={`flex flex-col items-center pb-2 border-b-2 text-center text-sm transition-colors ${
          step >= 3 ? 'border-primary text-primary font-bold' : 'border-transparent text-text-muted'
        }`}>
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mb-1">
            <DollarSign size={13} />
          </div>
          <span>Compensation</span>
        </div>

      </div>

      {/* Main Multi-Step Form */}
      <div className="glass-card p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          
          {/* STEP 1: PERSONAL DETAILS */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-200">
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-sm font-semibold mb-1 text-text-muted">First Name</label>
                  <input
                    type="text"
                    {...register('firstName', { required: 'First name is required' })}
                    placeholder="e.g. Emily"
                    className={`w-full p-2.5 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                      errors.firstName ? 'border-danger' : 'border-border-custom'
                    }`}
                  />
                  {errors.firstName && <p className="text-[10px] text-danger mt-1">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-text-muted">Last Name</label>
                  <input
                    type="text"
                    {...register('lastName', { required: 'Last name is required' })}
                    placeholder="e.g. Taylor"
                    className={`w-full p-2.5 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                      errors.lastName ? 'border-danger' : 'border-border-custom'
                    }`}
                  />
                  {errors.lastName && <p className="text-[10px] text-danger mt-1">{errors.lastName.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Corporate Email</label>
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email format'
                    }
                  })}
                  placeholder="emily@enterprise.com"
                  className={`w-full p-2.5 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                    errors.email ? 'border-danger' : 'border-border-custom'
                  }`}
                />
                {errors.email && <p className="text-[10px] text-danger mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Contact Phone</label>
                <input
                  type="text"
                  {...register('phone', { required: 'Phone number is required' })}
                  placeholder="+1 (555) 012-3456"
                  className={`w-full p-2.5 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                    errors.phone ? 'border-danger' : 'border-border-custom'
                  }`}
                />
                {errors.phone && <p className="text-[10px] text-danger mt-1">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Avatar Image URL (Optional)</label>
                <input
                  type="text"
                  {...register('avatar')}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                />
              </div>
            </div>
          )}

          {/* STEP 2: PROFESSIONAL DETAILS */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-200">
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-sm font-semibold mb-1 text-text-muted">Department</label>
                  <select
                    {...register('department')}
                    className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                  >
                    <option value="Information Technology">Information Technology</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Finance & Accounts">Finance & Accounts</option>
                    <option value="Operations">Operations</option>
                    <option value="Sales & Marketing">Sales & Marketing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-text-muted">Corporate Privilege</label>
                  <select
                    {...register('role')}
                    className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary capitalize"
                  >
                    <option value="employee">Employee</option>
                    <option value="manager">Manager</option>
                    <option value="admin">HR Admin</option>
                    <option value="super-admin">Super Admin</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Designation Title</label>
                <input
                  type="text"
                  {...register('designation', { required: 'Designation is required' })}
                  placeholder="e.g. Senior Frontend Developer"
                  className={`w-full p-2.5 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                    errors.designation ? 'border-danger' : 'border-border-custom'
                  }`}
                />
                {errors.designation && <p className="text-[10px] text-danger mt-1">{errors.designation.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Joining Date</label>
                <input
                  type="date"
                  {...register('joiningDate', { required: 'Joining date is required' })}
                  className={`w-full p-2.5 rounded-lg border text-sm bg-transparent outline-none focus:border-primary ${
                    errors.joiningDate ? 'border-danger' : 'border-border-custom'
                  }`}
                />
                {errors.joiningDate && <p className="text-[10px] text-danger mt-1">{errors.joiningDate.message}</p>}
              </div>
            </div>
          )}

          {/* STEP 3: FINANCIAL DETAILS */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-200">
              <div>
                <label className="block text-sm font-semibold mb-1 text-text-muted">Base Monthly Salary ($)</label>
                <input
                  type="number"
                  {...register('baseSalary', { required: true, min: 0 })}
                  className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-sm font-semibold mb-1 text-text-muted">Monthly Allowances ($)</label>
                  <input
                    type="number"
                    {...register('allowances', { required: true, min: 0 })}
                    className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-text-muted">Monthly Deductions ($)</label>
                  <input
                    type="number"
                    {...register('deductions', { required: true, min: 0 })}
                    className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Stepper Buttons */}
          <div className="flex justify-between items-center border-t border-border-custom/50 pt-5 mt-5">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="inline-flex items-center gap-1 px-4 py-2 border border-border-custom rounded-lg text-sm font-semibold hover:bg-primary-light/10 text-text-muted transition-colors"
              >
                <ChevronLeft size={16} />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-1 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover shadow-md transition-colors"
              >
                <span>Continue</span>
                <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-5 py-2 bg-success text-white text-sm font-semibold rounded-lg hover:bg-green-600 shadow-md transition-colors disabled:opacity-50"
              >
                <Save size={16} />
                <span>{isEdit ? 'Save Changes' : 'Create Profile'}</span>
              </button>
            )}
          </div>

        </form>
      </div>

    </div>
  );
};

export default EmployeeCreate;
