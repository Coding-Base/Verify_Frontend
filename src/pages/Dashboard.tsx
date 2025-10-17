// Dashboard routing wrapper
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import TechnicianDashboard from './TechnicianDashboard';
import ClientDashboard from './ClientDashboard';

export default function Dashboard(): JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="client" replace />} />
      <Route path="technician/*" element={<TechnicianDashboard />} />
      <Route path="client/*" element={<ClientDashboard />} />
    </Routes>
  );
}
