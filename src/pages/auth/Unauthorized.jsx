import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export const Unauthorized = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg-app px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-danger/10 border border-danger/20 text-danger mb-4 animate-bounce">
        <ShieldAlert size={32} />
      </div>
      <h1 className="font-display font-bold text-3xl mb-2">Access Denied</h1>
      <p className="text-base text-text-muted max-w-sm mb-6 leading-relaxed">
        Your current role does not possess the credentials required to view this administrative terminal.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors shadow-md shadow-primary/15"
      >
        <ArrowLeft size={16} />
        <span>Return to Dashboard</span>
      </Link>
    </div>
  );
};

export default Unauthorized;
