// src/components/ReportUser.tsx
import React, { useState } from 'react';
import api from '../api';

export default function ReportUser({onClose}:{onClose:any}){
  const [targetId, setTargetId] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');
  const [reason, setReason] = useState('');

  const submit = async () => {
    try {
      await api.post('/reports/', { reporter_email: reporterEmail, target: targetId, reason });
      alert('Report submitted');
      onClose();
    } catch (e) {
      alert('Failed to submit');
    }
  };

  return (
    <div style={{padding:20}}>
      <h3>Report User</h3>
      <input placeholder="Target technician id" value={targetId} onChange={e=>setTargetId(e.target.value)} />
      <input placeholder="Your email" value={reporterEmail} onChange={e=>setReporterEmail(e.target.value)} />
      <textarea placeholder="Reason" value={reason} onChange={e=>setReason(e.target.value)} />
      <button onClick={submit}>Send report</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
}
