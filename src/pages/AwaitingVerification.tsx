// src/pages/AwaitingVerification.tsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function AwaitingVerification() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 sm:p-6">
      <div className="max-w-lg w-full bg-white rounded-xl p-6 sm:p-8 shadow">
        <h2 className="text-xl sm:text-2xl font-semibold mb-2">Account pending verification</h2>
        <p className="text-slate-600 mb-4 text-sm sm:text-base">
          Thank you for registering. Your technician account is under review and will be verified within a minimum of 2 working days.
          You will receive an email or phone call once your account is approved.
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <Link to="/login" className="px-4 py-2 border border-slate-300 rounded-lg text-center text-sm sm:text-base hover:bg-slate-50 transition-colors">Go to Login</Link>
          <Link to="/" className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-center text-sm sm:text-base hover:from-blue-700 hover:to-purple-700 transition-all">Back to home</Link>
        </div>
      </div>
    </div>
  );
}
