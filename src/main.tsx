// src/main.tsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Market from './pages/Market';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Rate from './pages/Rate';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';
import Report from './components/ReportUser';
import ProjectPublicPage from './pages/ProjectPublicPage';
import AwaitingVerification from './pages/AwaitingVerification';
import './index.css';



function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Landing/>} />
        <Route path='/market' element={<Market/>} />
        <Route path="/awaiting-verification" element={<AwaitingVerification />} />
        <Route path='/profile/:id' element={<Profile/>} />
        <Route path='/technician/me/profile/:id' element={<Profile/>} />
        <Route path='/report' element={<Report/>} />
        <Route path='/rate/:publicId' element={<Rate/>} />
        <Route path='/project/:publicId' element={<ProjectPublicPage/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/dashboard/*' element={<Dashboard/>} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
