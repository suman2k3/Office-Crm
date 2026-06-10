import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { updateEmployee } from '../../redux/slices/employeesSlice';
import { checkAuth } from '../../redux/slices/authSlice';
import { User, Phone, Mail, Award, Calendar, ShieldAlert, Sparkles, Edit2, CheckCircle2 } from 'lucide-react';

export const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [isEditing, setIsEditing] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      phone: user?.phone || '',
      avatar: user?.avatar || ''
    }
  });

  const onSubmitProfile = (data) => {
    dispatch(updateEmployee({ id: user.id, data }))
      .unwrap()
      .then(() => {
        setIsEditing(false);
        setSuccessMsg('Your profile has been updated successfully!');
        // Refresh session
        dispatch(checkAuth());
        setTimeout(() => setSuccessMsg(''), 3000);
      });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="border-b border-border-custom pb-4">
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Personal Profile Dossier</h1>
        <p className="text-sm text-text-muted mt-1">Review organizational metrics, verify privileges, and modify contact details.</p>
      </div>

      {successMsg && (
        <div className="flex items-center gap-2.5 p-3 rounded-lg bg-success/15 border border-success/20 text-success text-sm font-semibold">
          <CheckCircle2 size={16} />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        
        {/* Profile Details Sidebar */}
        <div className="glass-card p-5 sm:p-6 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary to-accent" />
          
          <img
            src={user?.avatar}
            alt="User avatar"
            className="h-24 w-24 rounded-full border-2 border-primary/20 object-cover mt-4 shadow-lg"
          />
          
          <h2 className="font-display font-extrabold text-xl mt-4 text-text-main">
            {user?.firstName} {user?.lastName}
          </h2>
          <p className="text-sm text-text-muted mt-0.5">{user?.designation}</p>

          <div className="mt-4 px-3 py-1 bg-primary-light dark:bg-primary-dark/20 text-primary border border-primary/10 rounded-full text-[10px] font-bold uppercase tracking-wider">
            {user?.role.replace('-', ' ')}
          </div>

          <div className="w-full mt-6 space-y-3.5 text-sm border-t border-border-custom/60 pt-5 text-left">
            <div className="flex items-center gap-2.5 text-text-muted">
              <Mail size={15} className="text-primary/75" />
              <span className="truncate">{user?.email}</span>
            </div>
            <div className="flex items-center gap-2.5 text-text-muted">
              <Phone size={15} className="text-primary/75" />
              <span>{user?.phone}</span>
            </div>
            <div className="flex items-center gap-2.5 text-text-muted">
              <Calendar size={15} className="text-primary/75" />
              <span>Joined on: {user?.joiningDate}</span>
            </div>
          </div>
        </div>

        {/* Profile dossier info sheets / Forms */}
        <div className="glass-card p-5 sm:p-6 md:col-span-2 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-border-custom pb-3.5 mb-5">
            <h3 className="font-display font-bold text-lg flex items-center gap-1.5">
              <Sparkles className="text-primary" size={16} />
              <span>Profile Information</span>
            </h3>
            
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border-custom hover:bg-primary-light/10 text-sm font-semibold rounded-lg text-text-muted hover:text-text-main transition-colors"
            >
              <Edit2 size={13} />
              <span>{isEditing ? 'Cancel Edit' : 'Edit Contact'}</span>
            </button>
          </div>

          {!isEditing ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm leading-normal">
              
              {/* Job segment */}
              <div className="space-y-4">
                <h4 className="font-bold text-primary tracking-wider uppercase text-[10px]">ORGANIZATIONAL METRICS</h4>
                <div className="space-y-2.5 text-text-muted">
                  <p><span className="font-semibold text-text-main">Division:</span> {user?.department}</p>
                  <p><span className="font-semibold text-text-main">Designation:</span> {user?.designation}</p>
                  <p><span className="font-semibold text-text-main">Supervisor Name:</span> Robert Chen (IT Lead)</p>
                </div>
              </div>

              {/* Finance / Rating segment */}
              <div className="space-y-4">
                <h4 className="font-bold text-primary tracking-wider uppercase text-[10px]">PERFORMANCE INDEX</h4>
                <div className="space-y-2.5 text-text-muted">
                  <p className="flex items-center gap-1.5">
                    <span className="font-semibold text-text-main">Evaluation Score:</span>
                    <span className="font-bold text-amber-500 inline-flex items-center gap-0.5">
                      <Award size={13} className="fill-amber-400 text-amber-400" />
                      {user?.performanceRate} / 5.0
                    </span>
                  </p>
                  <p><span className="font-semibold text-text-main">Base Salary Slip:</span> ${(user?.baseSalary || 0).toLocaleString()} / month</p>
                </div>
              </div>

            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmitProfile)} className="space-y-4 animate-in fade-in duration-200">
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-semibold mb-1 text-text-muted uppercase">First Name</label>
                  <input
                    type="text"
                    {...register('firstName', { required: true })}
                    className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold mb-1 text-text-muted uppercase">Last Name</label>
                  <input
                    type="text"
                    {...register('lastName', { required: true })}
                    className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold mb-1 text-text-muted uppercase">Personal Phone Number</label>
                <input
                  type="text"
                  {...register('phone', { required: true })}
                  className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold mb-1 text-text-muted uppercase">Avatar Image URL</label>
                <input
                  type="text"
                  {...register('avatar')}
                  className="w-full p-2.5 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
                />
              </div>

              <div className="pt-4 border-t border-border-custom flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover shadow-md"
                >
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {/* Security details box */}
          <div className="mt-8 border-t border-border-custom/50 pt-5 text-left bg-transparent">
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-warning/10 border border-warning/15 text-sm text-text-muted leading-normal">
              <ShieldAlert size={16} className="text-warning flex-shrink-0" />
              <p>
                Credentials and system permissions (such as department modifications or base compensation adjustments) require Super Admin verification. Contact HR for authorization overrides.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Profile;
