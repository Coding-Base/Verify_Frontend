// src/pages/Register.tsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// basic phone validation (allow + and digits, 7-15 chars)
function isValidPhone(phone: string) {
  return /^\+?[0-9]{7,15}$/.test(phone);
}

export default function Register(): JSX.Element {
  const [isTechnician, setIsTechnician] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // shared
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // technician fields
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState(''); // NEW
  const [service, setService] = useState('');
  const [experienceYears, setExperienceYears] = useState<number | ''>('');
  const [exactLocation, setExactLocation] = useState('');
  const [nin, setNin] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [ninImage, setNinImage] = useState<File | null>(null);

  const saveTokens = (data: any) => {
    if (data.access) localStorage.setItem('access_token', data.access);
    if (data.refresh) localStorage.setItem('refresh_token', data.refresh);
  };

  const fetchMeAndRedirect = async () => {
    try {
      const me = await api.get('/auth/me/');
      const isTech = me.data?.is_technician;
      if (isTech) navigate('/dashboard/technician');
      else navigate('/dashboard/client');
    } catch (e) {
      // If fetching /auth/me fails despite tokens, fall back to dashboard root
      navigate('/dashboard/technician');
    }
  };

  // Handle NIN input change with validation
  const handleNINChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    setNin(value);
  };

  const parseError = (err: any) => {
    if (!err) return 'Unknown error';
    if (err.response && err.response.data) {
      const data = err.response.data;
      if (typeof data === 'string') return data;
      if (data.detail) return String(data.detail);
      if (typeof data === 'object') {
        const firstKey = Object.keys(data)[0];
        if (firstKey) {
          const v = (data as any)[firstKey];
          if (Array.isArray(v)) return `${firstKey}: ${v.join(' ')}`;
          return `${firstKey}: ${String(v)}`;
        }
      }
      return JSON.stringify(data);
    }
    return err.message ?? String(err);
  };

  const tryObtainToken = async (emailArg: string, passwordArg: string) => {
    try {
      const loginRes = await api.post('/auth/token/', { email: emailArg, password: passwordArg }, { skipAuth: true });
      if (loginRes.data) {
        saveTokens(loginRes.data);
        return true;
      }
    } catch (e) {
      // ignore - caller will handle fallback
    }
    return false;
  };

  const submitClient = async () => {
    setError(null);
    if (!isValidEmail(email)) { setError('Please enter a valid email.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }

    setLoading(true);
    try {
      const res = await api.post('/auth/register/client/', { email, password }, { skipAuth: true });
      // If backend returns tokens directly
      if (res.data && (res.data.access || res.data.refresh)) {
        saveTokens(res.data);
      }
      // attempt to login if tokens not present but registration succeeded
      if (!(res.data && (res.data.access || res.data.refresh))) {
        await tryObtainToken(email, password);
      }
      await fetchMeAndRedirect();
    } catch (err: any) {
      setError(parseError(err));
    } finally {
      setLoading(false);
    }
  };

  const submitTechnician = async () => {
    setError(null);
    if (!isValidEmail(email)) { setError('Please enter a valid email.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (!fullName.trim()) { setError('Full name is required for technicians.'); return; }
    if (nin.length !== 11) { setError('NIN must be exactly 11 digits long.'); return; }
    if (!phoneNumber.trim() || !isValidPhone(phoneNumber)) { setError('Please enter a valid phone number (e.g. +2348012345678).'); return; }

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('email', email);
      fd.append('password', password);
      fd.append('full_name', fullName);
      fd.append('phone_number', phoneNumber); // NEW
      if (service) fd.append('service', service);
      if (experienceYears !== '') fd.append('experience_years', String(experienceYears));
      if (exactLocation) fd.append('exact_location', exactLocation);
      if (nin) fd.append('nin', nin);
      if (dateOfBirth) fd.append('date_of_birth', dateOfBirth);
      if (profileImage) fd.append('profile_image', profileImage);
      if (ninImage) fd.append('nin_image', ninImage);

      const res = await api.post('/auth/register/technician/', fd, {
        headers: { /* let browser set multipart */ },
        skipAuth: true,
      });

      // CASE A: backend returned tokens in registration response -> normal flow
      if (res.data && (res.data.access || res.data.refresh)) {
        saveTokens(res.data);
        await fetchMeAndRedirect();
        return;
      }

      // CASE B: backend returned pending_verification but no tokens.
      // Try to obtain tokens by requesting /auth/token/ (some backends allow login even if flagged)
      const acquired = await tryObtainToken(email, password);
      if (acquired) {
        await fetchMeAndRedirect();
        return;
      }

      // CASE C: backend did not return tokens and token obtain failed.
      // We'll perform an optimistic fallback so the technician can access the dashboard locally:
      // - store a temp profile record in localStorage
      // - set a flag to indicate "pending_technician_session"
      // - navigate to the technician dashboard (UI will show "Unverified" and use temporary data)
      const tempProfile = {
        id: (res.data && (res.data.technician_profile_id || res.data.user_id)) || null,
        full_name: fullName,
        service: service,
        exact_location: exactLocation,
        experience_years: experienceYears,
        profile_image: null,
        is_verified: false,
      };
      try {
        localStorage.setItem('temp_tech_profile', JSON.stringify(tempProfile));
        localStorage.setItem('pending_technician_session', 'true');
      } catch (e) {
        // ignore storage errors
      }

      // Informative alert (you can replace with UI toast)
      alert(
        'Account created. We attempted to log you in automatically. Your account still requires verification — you have been allowed into your dashboard with a limited (unverified) view. You can complete verification from your profile.'
      );

      navigate('/dashboard/technician');
    } catch (err: any) {
      setError(parseError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isTechnician) submitTechnician();
    else submitClient();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Sidebar */}
      <aside className="hidden lg:flex lg:w-1/2 bg-slate-900 text-white flex-col justify-between p-12">
        <div>
          <div className="flex items-center space-x-3 mb-16">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold font-serif">Verify</h1>
              <p className="text-slate-400 text-sm">Trusted Craftsmen Platform</p>
            </div>
          </div>

          <div className="space-y-8 max-w-md">
            <div>
              <h2 className="text-3xl font-bold font-serif mb-4">Join Our Community</h2>
              <p className="text-slate-300 text-lg">
                Create your account and connect with trusted professionals or offer your services
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-slate-800/50 rounded-xl">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold">Build Your Network</h3>
                  <p className="text-slate-400 text-sm">Connect with clients or find trusted professionals</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-slate-800/50 rounded-xl">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold">Verified Identity</h3>
                  <p className="text-slate-400 text-sm">Secure platform with identity verification</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-slate-800/50 rounded-xl">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold">Grow Your Business</h3>
                  <p className="text-slate-400 text-sm">Showcase your skills and build your reputation</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-slate-400 text-sm">
          © 2024 Verify. Connecting trusted craftsmen with clients.
        </div>
      </aside>

      {/* Right Content - Registration Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
        <div className="max-w-2xl w-full space-y-4 sm:space-y-6 md:space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-4 sm:mb-6 md:mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold font-serif">Verify</h1>
                <p className="text-slate-600 text-xs sm:text-sm">Trusted Craftsmen Platform</p>
              </div>
            </div>
          </div>

          {/* Registration Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 md:p-8">
            <div className="text-center mb-4 sm:mb-6 md:mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-serif">Create Your Account</h2>
              <p className="text-slate-600 mt-1 sm:mt-2 text-xs sm:text-sm md:text-base">Choose your role and get started</p>
            </div>

            {/* Role Selection */}
            <div className="flex flex-col sm:flex-row bg-slate-100 rounded-xl p-2 mb-4 sm:mb-6 md:mb-8 gap-2 sm:gap-0">
              <button
                onClick={() => setIsTechnician(true)}
                type="button"
                className={`flex-1 py-2 sm:py-3 px-3 sm:px-6 rounded-lg font-semibold transition-all duration-300 text-xs sm:text-sm ${
                  isTechnician
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center justify-center space-x-1 sm:space-x-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="hidden sm:inline">Technician / Craftsman</span>
                  <span className="sm:hidden">Professional</span>
                </div>
              </button>
              <button
                onClick={() => setIsTechnician(false)}
                type="button"
                className={`flex-1 py-2 sm:py-3 px-3 sm:px-6 rounded-lg font-semibold transition-all duration-300 text-xs sm:text-sm ${
                  !isTechnician
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center justify-center space-x-1 sm:space-x-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="hidden sm:inline">Client / Customer</span>
                  <span className="sm:hidden">Client</span>
                </div>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1 sm:mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white text-sm"
                      required
                      placeholder="you@example.com"
                      aria-label="Email address"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1 sm:mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white text-sm"
                      required
                      placeholder="At least 6 characters"
                      aria-label="Password"
                    />
                  </div>
                </div>
              </div>

              {/* Technician Specific Fields */}
              {isTechnician && (
                <div className="space-y-6 border-t border-slate-200 pt-6">
                  <h3 className="text-lg font-semibold text-slate-900 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Professional Information
                  </h3>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name
                    </label>
                    <input
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                      required
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Primary Service
                      </label>
                      <input
                        value={service}
                        onChange={e => setService(e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                        placeholder="Electrician, Painter, Plumber..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Experience (years)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={experienceYears}
                        onChange={e => setExperienceYears(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Exact Location
                    </label>
                    <input
                      value={exactLocation}
                      onChange={e => setExactLocation(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                      placeholder="Lekki, Ikeja, Victoria Island..."
                    />
                  </div>

                  {/* PHONE NUMBER (NEW) */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      value={phoneNumber}
                      onChange={e => setPhoneNumber(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                      placeholder="+2348012345678"
                      required
                    />
                    {phoneNumber && !isValidPhone(phoneNumber) && (
                      <p className="text-xs text-red-600 mt-1">Please enter a valid phone number (digits, optional leading +, 7–15 digits).</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        NIN (National Identification Number)
                      </label>
                      <div className="relative">
                        <input
                          value={nin}
                          onChange={handleNINChange}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                          required
                          placeholder="11-digit NIN"
                          maxLength={11}
                          pattern="[0-9]{11}"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                          {nin.length === 11 && (
                            <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          )}
                        </div>
                      </div>
                      <div className="mt-1">
                        {nin.length > 0 && nin.length !== 11 && (
                          <p className="text-xs text-red-600">NIN must be exactly 11 digits</p>
                        )}
                        {nin.length === 11 && (
                          <p className="text-xs text-green-600 flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            NIN format is valid
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        value={dateOfBirth}
                        onChange={e => setDateOfBirth(e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Profile Image
                      </label>
                      <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:border-blue-500 transition-colors duration-200">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={e => setProfileImage(e.target.files?.[0] ?? null)}
                          className="hidden"
                          id="profileImage"
                        />
                        <label htmlFor="profileImage" className="cursor-pointer">
                          <svg className="w-8 h-8 text-slate-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="text-sm text-slate-600">
                            {profileImage ? profileImage.name : 'Upload profile photo'}
                          </span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        NIN Image (Optional)
                      </label>
                      <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:border-blue-500 transition-colors duration-200">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={e => setNinImage(e.target.files?.[0] ?? null)}
                          className="hidden"
                          id="ninImage"
                        />
                        <label htmlFor="ninImage" className="cursor-pointer">
                          <svg className="w-8 h-8 text-slate-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="text-sm text-slate-600">
                            {ninImage ? ninImage.name : 'Upload NIN document'}
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                  <div className="flex items-center">
                    <svg className="h-5 w-5 text-red-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-red-700 text-sm font-medium">{error}</span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || (isTechnician && (nin.length !== 11 || !isValidPhone(phoneNumber)))}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-sm hover:shadow-md"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                    Creating Account...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    Create {isTechnician ? 'Technician' : 'Client'} Account
                  </div>
                )}
              </button>

              <div className="text-center pt-4">
                <span className="text-slate-600 text-sm">Already have an account? </span>
                <Link
                  to="/login"
                  className="text-blue-600 hover:text-blue-700 font-semibold text-sm hover:underline transition-colors"
                >
                  Sign in here
                </Link>
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-xs text-slate-500 text-center">
                By creating an account, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
