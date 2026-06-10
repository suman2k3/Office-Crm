import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle, ArrowLeft } from 'lucide-react';

export const ForgotPassword = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-app px-4 relative">
      <div className="absolute top-[-20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />

      <div className="w-full max-w-md glass-card p-6 sm:p-8 border border-border-custom relative z-10">
        
        {!submitted ? (
          <>
            <div className="flex flex-col items-center text-center mb-6">
              <h2 className="font-display font-bold text-3xl">Reset Portal Password</h2>
              <p className="text-sm text-text-muted mt-1.5">
                Provide your corporate email address to receive password retrieval instructions.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5 uppercase tracking-wider text-text-muted">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    placeholder="name@enterprise.com"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-base bg-transparent outline-none transition-all ${
                      errors.email
                        ? 'border-danger focus:ring-1 focus:ring-danger'
                        : 'border-border-custom focus:border-primary focus:ring-1 focus:ring-primary'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-[11px] text-danger font-medium mt-1">{errors.email.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-primary text-white text-base font-semibold rounded-lg hover:bg-primary-hover transition-colors shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    <span>Checking directory...</span>
                  </>
                ) : (
                  <span>Send Recovery Email</span>
                )}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-4 flex flex-col items-center">
            <CheckCircle className="text-success mb-4 animate-bounce" size={48} />
            <h2 className="font-display font-bold text-2xl mb-2">Instructions Sent!</h2>
            <p className="text-sm text-text-muted mb-6 leading-relaxed">
              If the account exists in our active employee directory, a password reset link will arrive shortly.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-border-custom text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Sign In</span>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ForgotPassword;
