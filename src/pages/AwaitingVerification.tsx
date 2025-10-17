// src/pages/AwaitingVerification.tsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function AwaitingVerification() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="max-w-lg w-full bg-white rounded-xl p-8 shadow">
        <h2 className="text-2xl font-semibold mb-2">Account pending verification</h2>
        <p className="text-slate-600 mb-4">
          Thank you for registering. Your technician account is under review and will be verified within a minimum of 2 working days.
          You will receive an email or phone call once your account is approved.
        </p>
        <div className="flex gap-2">
          <Link to="/login" className="px-4 py-2 border rounded">Go to Login</Link>
          <Link to="/" className="px-4 py-2 bg-blue-600 text-white rounded">Back to home</Link>
        </div>
      </div>
    </div>
  );
}
