import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { loginUser } from '../../redux/slices/authSlice';
import myPhoto from '../../assets/logo.png';
import {
  ShieldCheck,
  Mail,
  Lock,
  AlertCircle,
  Sparkles,
  Eye,
  EyeOff,
  Users,
  CalendarDays,
  DollarSign,
  TrendingUp,
  LayoutDashboard,
  ChevronRight
} from 'lucide-react';

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { loading, error } = useSelector((state) => state.auth);
  
  const from = location.state?.from?.pathname || '/';
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data) => {
    dispatch(loginUser(data))
      .unwrap()
      .then(() => {
        navigate(from, { replace: true });
      })
      .catch(() => {});
  };

  // Preset credentials for testing
  const presets = [
    { email: 'admin@enterprise.com', role: 'Super Admin', color: 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/15' },
    { email: 'hr@enterprise.com', role: 'HR Admin', color: 'bg-accent/10 text-accent border-accent/20 hover:bg-accent/15' },
    { email: 'manager@enterprise.com', role: 'IT Manager', color: 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/15' },
    { email: 'employee@enterprise.com', role: 'Employee', color: 'bg-success/10 text-success border-success/20 hover:bg-success/15' },
  ];

  const handleApplyPreset = (email) => {
    setValue('email', email, { shouldValidate: true, shouldDirty: true });
    setValue('password', 'password123', { shouldValidate: true, shouldDirty: true });
  };

  return (
    <div className="flex min-h-screen w-screen bg-bg-app overflow-hidden">
      
      {/* ================= LEFT SIDE PANEL (SaaS Showcase) ================= */}
      <div className="hidden lg:flex lg:w-[55%] xl:w-[60%] bg-secondary text-white relative flex-col justify-between p-12 overflow-hidden border-r border-border-custom/10">
        
        {/* Decorative Glowing Ambients */}
        <div className="absolute top-[-20%] left-[-20%] h-[600px] w-[600px] rounded-full bg-primary/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-accent/20 blur-3xl pointer-events-none" />
        
        {/* Showcase Header Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <img
              src={myPhoto}
              alt="The Clicker India Logo"
              className="h-9 w-auto object-contain"
            />
          <span className="font-display font-extrabold text-2xl tracking-wide text-white">
            The Clicker India
          </span>
        </div>

        {/* Feature highlight center block */}
        <div className="relative z-10 my-auto max-w-xl space-y-8">
          <div className="space-y-4">
            
            <h1 className="font-display text-5xl xl:text-5xl font-extrabold leading-tight tracking-tight">
              Manage Your Enterprise Workforce in One Unified Interface.
            </h1>
            <p className="text-base text-text-muted leading-relaxed max-w-lg">
              Streamline clock-in ledgers, monthly compensation slips, time-off approvals, and security audits utilizing modern, glassmorphic analytics.
            </p>
          </div>

          {/* Bullet cards showcasing values */}
          <div className="grid grid-cols-2 gap-4">
            
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary mt-0.5">
                <Users size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display uppercase tracking-wide">Staff Directory</h4>
                <p className="text-[10px] text-text-muted mt-1 leading-normal">Interactive grid cards with performance rates.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent/10 text-accent mt-0.5">
                <CalendarDays size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display uppercase tracking-wide">Leave & Shifts</h4>
                <p className="text-[10px] text-text-muted mt-1 leading-normal">Punch adjustments & time-off workflows.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-start gap-3">
              <div className="p-2 rounded-lg bg-success/10 text-success mt-0.5">
                <DollarSign size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display uppercase tracking-wide">Automated Payroll</h4>
                <p className="text-[10px] text-text-muted mt-1 leading-normal">Bulk salary disbursal & printable payslips.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-start gap-3">
              <div className="p-2 rounded-lg bg-warning/10 text-warning mt-0.5">
                <TrendingUp size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold font-display uppercase tracking-wide">Deep Analytics</h4>
                <p className="text-[10px] text-text-muted mt-1 leading-normal">Monthly expenditures & workload Recharts.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Showcase Footer */}
        <div className="relative z-10 text-[11px] text-text-muted flex items-center justify-between border-t border-white/5 pt-6">
          <p>© 2026 The Clicker India Technologies. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>

      {/* ================= RIGHT SIDE PANEL (Access Gateway) ================= */}
      <div className="w-full lg:w-[45%] xl:w-[40%] flex flex-col justify-between p-6 sm:p-12 relative overflow-y-auto bg-bg-app">
        
        {/* Glow circles for light/dark background */}
        <div className="absolute top-[-10%] right-[-10%] h-[400px] w-[400px] rounded-full bg-primary/5 dark:bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[400px] w-[400px] rounded-full bg-accent/5 dark:bg-accent/10 blur-3xl pointer-events-none" />

        {/* Mobile Header (Hidden on Desktop) */}
        <div className="flex lg:hidden items-center gap-2 mb-8 relative z-10">
          <img
              src={myPhoto}
              alt="The Clicker India Logo"
              className="h-16 w-auto object-contain mb-3"
            />
          <span className="font-display font-extrabold text-xl text-primary">The Clicker India</span>
        </div>

        {/* Space Spacer to help center the card vertically */}
        <div className="hidden lg:block h-4" />

        {/* Spacious centered Card */}        <div className="w-full max-w-lg mx-auto glass-card p-8 sm:p-10 border border-border-custom relative z-10 shadow-2xl self-center my-auto">
          
          {/* Logo Brand Header */}
          <div className="flex flex-col items-center text-center mb-8">
            <img
              src={myPhoto}
              alt="The Clicker India Logo"
              className="h-20 w-auto object-contain mb-4"
            />
            <h2 className="font-display font-extrabold text-3xl tracking-tight text-text-main">Welcome to The Clicker India</h2>
            <p className="text-sm text-text-muted mt-2 font-medium">Enterprise Employee Access Gateway</p>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2.5 p-3 rounded-lg bg-danger/10 border border-danger/20 text-rose-500 text-sm font-semibold">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {/* Form wrapper */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4.5">
            <div>
              <label className="block text-base font-bold mb-2 uppercase tracking-wider text-text-muted">
                Corporate Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                <input
                  type="email"
                  {...register('email', {
                    required: 'Email address is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  placeholder="name@enterprise.com"
                  className={`w-full pl-11 pr-4 py-3 rounded-lg border text-base bg-transparent outline-none transition-all ${
                    errors.email
                      ? 'border-danger focus:ring-1 focus:ring-danger'
                      : 'border-border-custom focus:border-primary focus:ring-1 focus:ring-primary'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="text-xs text-danger font-semibold mt-1.5">{errors.email.message}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-base font-bold uppercase tracking-wider text-text-muted">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-base font-bold text-primary hover:text-primary-hover transition-colors"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                  })}
                  placeholder="••••••••"
                  className={`w-full pl-11 pr-12 py-3 rounded-lg border text-base bg-transparent outline-none transition-all ${
                    errors.password
                      ? 'border-danger focus:ring-1 focus:ring-danger'
                      : 'border-border-custom focus:border-primary focus:ring-1 focus:ring-primary'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-danger font-semibold mt-1.5">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary text-white text-base font-bold rounded-lg hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  <span>Securing connection...</span>
                </>
              ) : (
                <>
                  <ShieldCheck size={20} />
                  <span>Verify Credentials</span>
                </>
              )}
            </button>
          </form>

          {/* Preset Credentials Quick-Select */}

        </div>

        {/* Mobile / Screen Footer */}
        <div className="relative z-10 text-[10px] text-text-muted text-center pt-8 lg:hidden">
          <p>© 2026 The Clicker India Technologies. All rights reserved.</p>
        </div>

        {/* Space Spacer to help center the card vertically */}
        <div className="hidden lg:block h-4" />

      </div>

    </div>
  );
};

export default Login;
