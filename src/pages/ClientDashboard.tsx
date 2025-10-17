// src/pages/ClientDashboard.tsx
import React, { useEffect, useState } from 'react';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import api from '../api';

/**
 * Client dashboard - professionally redesigned with elegant aesthetics
 */

const ENDPOINT_ME = '/auth/me/';
const ENDPOINT_TECHNICIANS = '/technicians/';
const ENDPOINT_TECH_DETAIL = (id: number | string) => `/technicians/${id}/`;
const ENDPOINT_PRODUCTS = '/products/';
const ENDPOINT_REPORTS = '/reports/';
const ENDPOINT_RATINGS = '/ratings/';
const ENDPOINT_BOOKINGS = '/bookings/';

type UserMe = {
  id: number;
  email?: string;
  is_technician?: boolean;
};

type Technician = {
  id: number;
  full_name?: string;
  service?: string;
  exact_location?: string;
  profile_image?: string | null;
  average_rating?: number | null;
  experience_years?: number;
};

type Product = {
  id: number;
  title?: string;
  description?: string;
  price?: number | null;
  image?: string | null;
  owner?: any;
};

type Rating = {
  id: number;
  rating: number;
  comment?: string;
  created_at?: string;
  reviewer_name?: string;
};

function Sidebar({ onLogout, user }: { onLogout: () => void; user?: UserMe | null }) {
  return (
    <aside className="w-80 bg-slate-900 text-white min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold font-serif">Verify</h1>
            <p className="text-slate-400 text-sm">Client Portal</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white font-medium text-sm">
            {(user?.email?.[0] || 'C').toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold truncate">{user?.email || 'Client'}</h2>
            <p className="text-slate-400 text-sm truncate">Welcome back!</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <NavItem to="" icon="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6">
          Dashboard
        </NavItem>
        <NavItem to="market" icon="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4">
          Marketplace
        </NavItem>
        <NavItem to="reports" icon="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z">
          Report User
        </NavItem>
        <NavItem to="history" icon="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z">
          Activity History
        </NavItem>
      </nav>

      {/* Actions */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center space-x-2 border border-slate-600 text-slate-300 py-3 rounded-lg hover:bg-slate-800 transition-all duration-200 font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

function NavItem({ to, icon, children }: { to: string; icon: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200 group"
    >
      <svg className="w-5 h-5 group-hover:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
      </svg>
      <span className="font-medium">{children}</span>
    </Link>
  );
}

/* ---------------------------
   Home
   --------------------------- */
function ClientHome() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 font-serif mb-2">Welcome to Your Dashboard</h1>
        <p className="text-slate-600 text-lg">Find trusted technicians, browse services, and manage your bookings all in one place.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Find Trusted Technicians</h3>
              <p className="text-slate-600 text-sm">Search by service, name, or location with verified reviews</p>
            </div>
          </div>
          <Link 
            to="market" 
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            <span>Browse Professionals</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Report & Review</h3>
              <p className="text-slate-600 text-sm">Share your experience and help maintain quality standards</p>
            </div>
          </div>
          <Link 
            to="reports" 
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            <span>Submit Feedback</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-xl font-semibold text-slate-900 font-serif mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link 
            to="market" 
            className="flex items-center space-x-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>Search Technicians</span>
          </Link>
          <Link 
            to="market" 
            className="flex items-center space-x-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span>Browse Products</span>
          </Link>
          <Link 
            to="history" 
            className="flex items-center space-x-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>View History</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------
   Market (Technicians & Products)
   --------------------------- */
function MarketPage({ onOpenProfile }: { onOpenProfile: (id: number) => void }) {
  const [tab, setTab] = useState<'technicians' | 'products'>('technicians');

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 font-serif mb-2">Marketplace</h2>
        <p className="text-slate-600">Discover trusted technicians and browse available services</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <div className="flex space-x-4">
          <button 
            onClick={() => setTab('technicians')} 
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              tab === 'technicians' 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm' 
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            </svg>
            <span>Technicians</span>
          </button>
          <button 
            onClick={() => setTab('products')} 
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              tab === 'products' 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm' 
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <span>Products</span>
          </button>
        </div>
      </div>

      {tab === 'technicians' ? <TechnicianList onOpenProfile={onOpenProfile} /> : <ProductList />}
    </div>
  );
}

function TechnicianList({ onOpenProfile }: { onOpenProfile: (id: number) => void }) {
  const [list, setList] = useState<Technician[]>([]);
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [next, setNext] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { fetch(page, q); }, [page]);

  async function fetch(p = 1, search = '') {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(ENDPOINT_TECHNICIANS, { params: { page: p, search } });
      const data = res.data;
      setList(data.results ?? data);
      setNext(Boolean(data.next));
    } catch (err: any) {
      setError('Could not load technicians.');
      setList([]);
      setNext(false);
    } finally {
      setLoading(false);
    }
  }

  function onSearch(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setPage(1);
    fetch(1, q);
  }

  return (
    <div>
      <form onSubmit={onSearch} className="mb-6">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input 
              value={q} 
              onChange={e => setQ(e.target.value)} 
              placeholder="Search by name, service or location..." 
              className="w-full px-4 py-3 pl-12 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
            <svg className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button type="submit" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-sm">
            Search
          </button>
        </div>
      </form>

      {loading && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
          <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-600">Loading technicians...</p>
        </div>
      )}
      
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">
          <div className="flex items-center space-x-2 mb-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">Error</span>
          </div>
          {error}
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.length === 0 && !loading && !error && (
          <div className="col-span-full bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
            <svg className="w-12 h-12 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            </svg>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No technicians found</h3>
            <p className="text-slate-600 mb-4">Try adjusting your search criteria</p>
          </div>
        )}
        
        {list.map(t => (
          <div key={t.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all duration-300">
            <div className="p-6">
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
                  {t.profile_image ? (
                    <img src={t.profile_image} alt={t.full_name} className="w-full h-full object-cover" />
                  ) : (
                    <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-900 text-lg mb-1 truncate">{t.full_name}</h3>
                  <p className="text-slate-600 text-sm mb-2">{t.service}</p>
                  <div className="flex items-center space-x-4 text-sm text-slate-500">
                    <span className="flex items-center space-x-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      <span className="truncate">{t.exact_location}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="text-amber-500 text-lg">
                    {"★".repeat(Math.round(t.average_rating ?? 0))}
                    <span className="text-slate-300">{"☆".repeat(5 - Math.round(t.average_rating ?? 0))}</span>
                  </div>
                  <span className="text-slate-600 text-sm">({t.average_rating?.toFixed(1) || 'No ratings'})</span>
                </div>
                {t.experience_years && (
                  <div className="text-sm text-slate-500">{t.experience_years} years exp.</div>
                )}
              </div>

              <div className="flex space-x-3">
                <button 
                  onClick={() => onOpenProfile(t.id)} 
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium text-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>View Profile</span>
                </button>
                <a 
                  href={`/profile/${t.id}`} 
                  className="flex items-center justify-center px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {(list.length > 0) && (
        <div className="mt-8 flex justify-center space-x-4">
          <button 
            disabled={page <= 1} 
            onClick={() => setPage(p => Math.max(1, p - 1))} 
            className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Previous</span>
          </button>
          <button 
            disabled={!next} 
            onClick={() => setPage(p => p + 1)} 
            className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <span>Next</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

function ProductList() {
  const [list, setList] = useState<Product[]>([]);
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [next, setNext] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { fetch(page, q); }, [page]);

  async function fetch(p = 1, search = '') {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(ENDPOINT_PRODUCTS, { params: { page: p, search } });
      const data = res.data;
      setList(data.results ?? data);
      setNext(Boolean(data.next));
    } catch (err: any) {
      setError('Could not load products.');
      setList([]);
      setNext(false);
    } finally {
      setLoading(false);
    }
  }

  function onSearch(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setPage(1);
    fetch(1, q);
  }

  return (
    <div>
      <form onSubmit={onSearch} className="mb-6">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input 
              value={q} 
              onChange={e => setQ(e.target.value)} 
              placeholder="Search products by name or description..." 
              className="w-full px-4 py-3 pl-12 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
            <svg className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button type="submit" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-sm">
            Search
          </button>
        </div>
      </form>

      {loading && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
          <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-600">Loading products...</p>
        </div>
      )}
      
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">
          <div className="flex items-center space-x-2 mb-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">Error</span>
          </div>
          {error}
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.length === 0 && !loading && !error && (
          <div className="col-span-full bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
            <svg className="w-12 h-12 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No products found</h3>
            <p className="text-slate-600">Try adjusting your search criteria</p>
          </div>
        )}
        
        {list.map(p => (
          <div key={p.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all duration-300">
            {p.image && (
              <img src={p.image} alt={p.title} className="h-48 w-full object-cover" />
            )}
            <div className="p-6">
              <h3 className="font-semibold text-slate-900 text-lg mb-2">{p.title}</h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-2">{p.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-slate-900">{p.price ? `₦${p.price.toLocaleString()}` : 'Contact for pricing'}</span>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {(list.length > 0) && (
        <div className="mt-8 flex justify-center space-x-4">
          <button 
            disabled={page <= 1} 
            onClick={() => setPage(p => Math.max(1, p - 1))} 
            className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Previous</span>
          </button>
          <button 
            disabled={!next} 
            onClick={() => setPage(p => p + 1)} 
            className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <span>Next</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------------------
   Technician Profile modal
   --------------------------- */
function ProfileModal({ id, onClose, onReport }: { id: number | null; onClose: () => void; onReport: (id: number) => void }) {
  const [profile, setProfile] = useState<Technician | null>(null);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [loading, setLoading] = useState(false);
  const [ratingValue, setRatingValue] = useState<number>(5);
  const [ratingComment, setRatingComment] = useState('');
  const [submittingRating, setSubmittingRating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id != null) load();
  }, [id]);

  async function load() {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const [pRes, rRes] = await Promise.allSettled([
        api.get(ENDPOINT_TECH_DETAIL(id)),
        api.get(ENDPOINT_RATINGS, { params: { technician: id } })
      ]);
      if (pRes.status === 'fulfilled') setProfile(pRes.value.data);
      if (rRes.status === 'fulfilled') setRatings(rRes.value.data.results ?? rRes.value.data ?? []);
    } catch (err) {
      setError('Could not load profile.');
    } finally {
      setLoading(false);
    }
  }

  async function submitRating() {
    if (!id) return;
    setSubmittingRating(true);
    try {
      await api.post(ENDPOINT_RATINGS, { technician: id, rating: ratingValue, comment: ratingComment });
      const r = await api.get(ENDPOINT_RATINGS, { params: { technician: id } });
      setRatings(r.data.results ?? r.data ?? []);
      setRatingComment('');
      setRatingValue(5);
      alert('Thanks — your rating was submitted.');
    } catch (err: any) {
      alert('Rating failed: ' + (err?.response?.data ? JSON.stringify(err.response.data) : 'Unknown error'));
    } finally {
      setSubmittingRating(false);
    }
  }

  if (!id) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-xl m-4 max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold text-slate-900 font-serif">Technician Profile</h3>
            <div className="flex space-x-3">
              <button 
                onClick={() => { onReport(id); }} 
                className="flex items-center space-x-2 px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <span>Report</span>
              </button>
              <button 
                onClick={onClose} 
                className="flex items-center space-x-2 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Close</span>
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          {loading && (
            <div className="p-8 flex items-center justify-center">
              <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full"></div>
            </div>
          )}
          
          {error && (
            <div className="p-6">
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">
                {error}
              </div>
            </div>
          )}

          {profile && (
            <div className="p-6">
              <div className="grid md:grid-cols-4 gap-6">
                {/* Profile Sidebar */}
                <div className="md:col-span-1">
                  <div className="bg-slate-50 rounded-xl p-6">
                    <div className="w-32 h-32 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full flex items-center justify-center overflow-hidden mx-auto mb-4">
                      {profile.profile_image ? (
                        <img src={profile.profile_image} alt={profile.full_name} className="w-full h-full object-cover" />
                      ) : (
                        <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      )}
                    </div>
                    
                    <div className="text-center mb-6">
                      <h4 className="text-lg font-semibold text-slate-900 mb-1">{profile.full_name}</h4>
                      <p className="text-slate-600 text-sm">{profile.service}</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-slate-500 block mb-1">Location</label>
                        <p className="text-slate-900 font-medium">{profile.exact_location}</p>
                      </div>
                      
                      {profile.experience_years && (
                        <div>
                          <label className="text-sm text-slate-500 block mb-1">Experience</label>
                          <p className="text-slate-900 font-medium">{profile.experience_years} years</p>
                        </div>
                      )}
                      
                      <div>
                        <label className="text-sm text-slate-500 block mb-1">Average Rating</label>
                        <div className="flex items-center space-x-2">
                          <div className="text-amber-500 text-lg">
                            {"★".repeat(Math.round(profile.average_rating || 0))}
                            <span className="text-slate-300">{"☆".repeat(5 - Math.round(profile.average_rating || 0))}</span>
                          </div>
                          <span className="text-slate-700 font-medium">({profile.average_rating?.toFixed(1) || 'No ratings'})</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="md:col-span-3">
                  {/* Ratings Section */}
                  <div className="mb-8">
                    <h5 className="text-lg font-semibold text-slate-900 mb-4">Customer Reviews</h5>
                    <div className="space-y-4">
                      {ratings.length === 0 && (
                        <div className="bg-slate-50 rounded-xl p-6 text-center">
                          <svg className="w-12 h-12 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                          </svg>
                          <p className="text-slate-600">No reviews yet</p>
                        </div>
                      )}
                      
                      {ratings.map(r => (
                        <div key={r.id} className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-sm transition-shadow">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full flex items-center justify-center text-white text-sm font-medium">
                                {(r.reviewer_name?.[0] || 'A').toUpperCase()}
                              </div>
                              <div>
                                <h6 className="font-medium text-slate-900">{r.reviewer_name ?? 'Anonymous'}</h6>
                                <p className="text-slate-500 text-sm">
                                  {new Date(r.created_at ?? '').toLocaleDateString('en-US', { 
                                    year: 'numeric', 
                                    month: 'long', 
                                    day: 'numeric' 
                                  })}
                                </p>
                              </div>
                            </div>
                            <div className="text-amber-500 text-lg">
                              {"★".repeat(Math.max(0, Math.round(r.rating)))}
                              <span className="text-slate-300">{"☆".repeat(5 - Math.max(0, Math.round(r.rating)))}</span>
                            </div>
                          </div>
                          {r.comment && (
                            <p className="text-slate-700 leading-relaxed">{r.comment}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Leave Rating Section */}
                  <div className="bg-slate-50 rounded-xl p-6">
                    <h5 className="text-lg font-semibold text-slate-900 mb-4">Leave Your Rating</h5>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <label className="text-sm font-medium text-slate-700">Rating:</label>
                        <select 
                          value={ratingValue} 
                          onChange={e => setRatingValue(Number(e.target.value))} 
                          className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        >
                          {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} star{n>1?'s':''}</option>)}
                        </select>
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium text-slate-700 block mb-2">Your Comment</label>
                        <textarea 
                          value={ratingComment} 
                          onChange={e => setRatingComment(e.target.value)} 
                          placeholder="Share your experience with this technician..."
                          rows={3}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        />
                      </div>
                      
                      <div className="flex justify-end">
                        <button 
                          disabled={submittingRating} 
                          onClick={submitRating}
                          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 transition-all duration-200 font-medium"
                        >
                          {submittingRating ? (
                            <>
                              <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                              <span>Submitting...</span>
                            </>
                          ) : (
                            <>
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span>Submit Rating</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------
   Reports page (search/select + submit)
   --------------------------- */
function ReportPage({ preselectId }: { preselectId?: number | null }) {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<Technician[]>([]);
  const [selected, setSelected] = useState<number | null>(preselectId ?? null);
  const [reason, setReason] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function doSearch(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const res = await api.get(ENDPOINT_TECHNICIANS, { params: { search, page: 1 } });
      setResults(res.data.results ?? res.data);
    } catch (err) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  async function submitReport(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) { setMsg('Please select a user to report'); return; }
    if (!reporterEmail || !/\S+@\S+\.\S+/.test(reporterEmail)) { setMsg('Please provide a valid email'); return; }
    if (!reason.trim()) { setMsg('Please add a reason'); return; }

    setSending(true); setMsg(null);
    try {
      await api.post(ENDPOINT_REPORTS, {
        target: selected,
        reporter_email: reporterEmail,
        reason,
      });
      setMsg('Report submitted. Management will review this report.');
      setReason('');
      setSelected(null);
    } catch (err: any) {
      setMsg('Failed to submit report: ' + (err?.response?.data ? JSON.stringify(err.response.data) : 'unknown'));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 font-serif mb-2">Report a User</h2>
        <p className="text-slate-600">Help us maintain quality standards by reporting concerning behavior</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Search Section */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Find User</h3>
            
            <form onSubmit={doSearch} className="mb-6">
              <div className="relative">
                <input 
                  value={search} 
                  onChange={e => setSearch(e.target.value)} 
                  placeholder="Search by name or service..." 
                  className="w-full px-4 py-3 pl-12 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
                <svg className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <button type="submit" className="w-full mt-3 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium">
                Search Users
              </button>
            </form>

            {loading && (
              <div className="text-center py-4">
                <div className="animate-spin w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
              </div>
            )}

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {!loading && results.length === 0 && (
                <div className="text-center py-4 text-slate-500">
                  <svg className="w-8 h-8 mx-auto mb-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  </svg>
                  <p className="text-sm">No users found</p>
                </div>
              )}
              
              {results.map(t => (
                <div 
                  key={t.id} 
                  className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                    selected === t.id 
                      ? 'border-blue-500 bg-blue-50 shadow-sm' 
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                  onClick={() => setSelected(t.id)}
                >
                  <div className="font-medium text-slate-900">{t.full_name}</div>
                  <div className="text-sm text-slate-500">{t.service}</div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-slate-500">{t.exact_location}</span>
                    {selected === t.id && (
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Report Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Submit Report</h3>
            
            <form onSubmit={submitReport} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Your Email *</label>
                <input 
                  value={reporterEmail} 
                  onChange={e => setReporterEmail(e.target.value)} 
                  placeholder="you@example.com" 
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Selected User</label>
                <div className="px-4 py-3 border border-slate-300 rounded-lg bg-slate-50">
                  {selected ? `User ID: ${selected}` : 'No user selected - please search and select a user above'}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Reason for Report *</label>
                <textarea 
                  value={reason} 
                  onChange={e => setReason(e.target.value)} 
                  rows={6}
                  placeholder="Please provide detailed information about your concerns..."
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>

              {msg && (
                <div className={`p-4 rounded-lg ${
                  msg.includes('submitted') ? 'bg-emerald-50 border border-emerald-200 text-emerald-700' : 'bg-amber-50 border border-amber-200 text-amber-700'
                }`}>
                  {msg}
                </div>
              )}

              <div className="flex justify-end space-x-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => { setSelected(null); setReason(''); setMsg(null); }} 
                  className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                >
                  Clear Form
                </button>
                <button 
                  type="submit" 
                  disabled={sending}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 transition-all duration-200 font-medium"
                >
                  {sending ? (
                    <>
                      <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Submit Report</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------
   History page (client ratings/bookings)
   --------------------------- */
function HistoryPage({ me }: { me?: UserMe | null }) {
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { if (me) load(); }, [me]);

  async function load() {
    setLoading(true); setError(null);
    try {
      const attempts = [
        api.get(ENDPOINT_RATINGS, { params: { reviewer_email: me?.email } }),
        api.get(ENDPOINT_RATINGS, { params: { user: me?.id } }),
        api.get(ENDPOINT_RATINGS, { params: { client: me?.id } }),
      ];
      const res = await Promise.any(attempts.map(p => p.catch(() => Promise.reject(null))));
      const data = res.data;
      setRatings(data.results ?? data ?? []);
    } catch (err) {
      setError('Could not load history (ratings endpoint may not support client filtering).');
      setRatings([]);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return (
    <div className="p-8 flex items-center justify-center">
      <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full"></div>
    </div>
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 font-serif mb-2">Your Activity History</h2>
        <p className="text-slate-600">Review your past ratings and interactions with technicians</p>
      </div>

      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-amber-700 mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <span className="font-medium">Notice</span>
          </div>
          {error}
        </div>
      )}

      {ratings.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
          <svg className="w-12 h-12 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No activity yet</h3>
          <p className="text-slate-600 mb-4">Your ratings and interactions will appear here once you start using the platform</p>
          <Link 
            to="/dashboard/client/market" 
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>Browse Technicians</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {ratings.map(r => (
            <div key={r.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full flex items-center justify-center text-white font-medium">
                    {(r.reviewer_name?.[0] || 'Y').toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{r.reviewer_name ?? 'You'}</h4>
                    <p className="text-slate-500 text-sm">
                      {new Date(r.created_at ?? '').toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
                <div className="text-amber-500 text-xl">
                  {"★".repeat(Math.max(0, Math.round(r.rating)))}
                  <span className="text-slate-300">{"☆".repeat(5 - Math.max(0, Math.round(r.rating)))}</span>
                </div>
              </div>
              {r.comment && (
                <p className="text-slate-700 leading-relaxed border-t border-slate-100 pt-4">{r.comment}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------
   Main ClientDashboard component
   --------------------------- */
export default function ClientDashboard() {
  const [me, setMe] = useState<UserMe | null>(null);
  const [loadingMe, setLoadingMe] = useState(true);
  const [profileOpenId, setProfileOpenId] = useState<number | null>(null);
  const [reportTarget, setReportTarget] = useState<number | null>(null);
  const navigate = useNavigate();

  useEffect(() => { loadMe(); }, []);

  async function loadMe() {
    setLoadingMe(true);
    try {
      const res = await api.get(ENDPOINT_ME);
      setMe(res.data);
    } catch (err) {
      setMe(null);
    } finally {
      setLoadingMe(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/login');
  }

  function openProfile(id: number) {
    setProfileOpenId(id);
  }

  function openReportFor(id: number) {
    setReportTarget(id);
    navigate('/dashboard/client/reports');
  }

  if (loadingMe) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-600 font-serif">Loading your client dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar onLogout={handleLogout} user={me} />

      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<ClientHome />} />
          <Route path="market" element={<MarketPage onOpenProfile={openProfile} />} />
          <Route path="reports" element={<ReportPage preselectId={reportTarget} />} />
          <Route path="history" element={<HistoryPage me={me} />} />
          <Route path="*" element={
            <div className="p-8 flex items-center justify-center min-h-96">
              <div className="text-center">
                <svg className="w-16 h-16 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <h3 className="text-xl font-semibold text-slate-900 font-serif mb-2">Select a Section</h3>
                <p className="text-slate-600">Choose a section from the sidebar to get started</p>
              </div>
            </div>
          } />
        </Routes>
      </main>

      {profileOpenId && <ProfileModal id={profileOpenId} onClose={() => setProfileOpenId(null)} onReport={openReportFor} />}
    </div>
  );
}