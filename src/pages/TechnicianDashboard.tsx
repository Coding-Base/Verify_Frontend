// src/pages/TechnicianDashboard.tsx
import React, { useEffect, useState } from 'react';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import api from '../api';

/**
 * Technician dashboard - professionally redesigned with elegant aesthetics
 *
 * NOTE: This version includes a robust image URL resolver (resolveMediaUrl)
 * so images returned from the backend (relative paths or absolute) display
 * correctly in the frontend. It also provides an inline SVG placeholder when
 * an image fails to load.
 */

// ----- endpoints (adjust to match backend) -----
const ENDPOINT_ME = '/auth/me/';
const ENDPOINT_TECH_PROFILE = '/technicians/me/';
const ENDPOINT_PRODUCTS_MINE = '/products/mine/';
const ENDPOINT_PRODUCTS = '/products/';
const ENDPOINT_REPORT = '/report/';
const ENDPOINT_RATINGS = '/technicians/me/ratings/';
const ENDPOINT_BOOKINGS = '/bookings/mine/';
// new endpoints
const ENDPOINT_VERIFY_NIN = '/technicians/verify-nin/';
const ENDPOINT_PROJECTS = '/projects/';
const ENDPOINT_PROJECTS_MINE = '/projects/mine/';
// ------------------------------------------------

// Small inline SVG placeholder for missing images
const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480"><rect width="100%" height="100%" fill="#f1f5f9"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-family="Arial" font-size="20">No image</text></svg>`
  );

/**
 * Helper: resolveMediaUrl
 *
 * - Accepts a backend-provided path or full URL.
 * - If value already starts with http/https or // returns as-is.
 * - If value is relative (e.g. "/media/..." or "media/..."), attempts to
 *   build a usable absolute URL using api.defaults.baseURL or window.location.origin.
 * - If axios baseURL contains a trailing "/api" segment, strip it so media endpoints
 *   served at /media/ work correctly.
 */
function resolveMediaUrl(path?: string | null) {
  if (!path) return PLACEHOLDER;
  const trimmed = String(path).trim();
  if (trimmed === '') return PLACEHOLDER;
  // Already absolute
  if (/^https?:\/\//i.test(trimmed) || /^\/\//.test(trimmed)) return trimmed;

  // Try to use api baseURL if available
  let base: string | undefined;
  try {
    // Axios instances sometimes expose defaults.baseURL or baseURL
    // @ts-ignore
    base = api?.defaults?.baseURL ?? api?.baseURL;
  } catch (e) {
    base = undefined;
  }

  let origin = window.location.origin;

  if (base) {
    // remove trailing slash
    let normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
    // If base ends with '/api' or '/api/', remove that segment so `/media/...` becomes reachable
    normalizedBase = normalizedBase.replace(/\/api\/?$/i, '');
    // If normalizedBase is an absolute URL use it; otherwise fallback to origin
    if (/^https?:\/\//i.test(normalizedBase) || /^\/\//.test(normalizedBase)) {
      origin = normalizedBase;
    } else if (normalizedBase.startsWith('/')) {
      origin = `${window.location.origin}${normalizedBase}`;
    } else {
      origin = `${window.location.origin}/${normalizedBase}`;
    }
  }

  // Ensure path begins with a single slash
  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;

  // Build final url
  try {
    // avoid double slashes
    const final = `${origin.replace(/\/$/, '')}${normalizedPath}`;
    return final;
  } catch {
    return PLACEHOLDER;
  }
}

// -------------------- types --------------------
type TechProfile = {
  id: number;
  public_id?: string | null;
  full_name?: string;
  service?: string;
  exact_location?: string;
  experience_years?: number;
  profile_image?: string | null;
  average_rating?: number | null;
  is_verified?: boolean;
  nin?: string | null;
};

type Product = {
  id: number;
  title?: string;
  description?: string;
  price?: number | null;
  image?: string | null;
};

type Rating = {
  id: number;
  reviewer_name?: string;
  rating: number;
  comment?: string;
  created_at?: string;
};

type Booking = {
  id: number;
  client_name?: string;
  status?: string;
  scheduled_for?: string;
};

type ProjectImage = {
  id: number;
  image: string;
  caption?: string;
};

type Project = {
  id: number;
  title?: string;
  description?: string;
  exact_location?: string;
  client_name?: string;
  client_contact?: string;
  images?: ProjectImage[];
  public_id?: string;
  created_at?: string;
};

// -------------------- Sidebar & Nav --------------------
function Sidebar({
  onLogout,
  onCopyProfileLink,
  techProfile,
}: {
  onLogout: () => void;
  onCopyProfileLink: () => void;
  techProfile?: TechProfile | null;
}) {
  return (
    <aside className="w-80 bg-slate-900 text-white min-h-screen flex flex-col fixed lg:relative top-0 left-0 z-50 lg:z-auto">
      {/* Header */}
      <div className="p-4 sm:p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold font-serif">Verify</h1>
            <p className="text-xs sm:text-sm text-slate-400">Professional Portal</p>
          </div>
        </div>
      </div>

      {/* Profile Summary */}
      <div className="p-4 sm:p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3 sm:space-x-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-700 rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
            {techProfile?.profile_image ? (
              <img
                src={resolveMediaUrl(techProfile.profile_image)}
                alt="Profile"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // fallback to placeholder
                  (e.currentTarget as HTMLImageElement).src = PLACEHOLDER;
                }}
              />
            ) : (
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1 flex-wrap">
              <h2 className="text-xs sm:text-sm font-semibold truncate">{techProfile?.full_name ?? '—'}</h2>
              {/* Verified badge (new) */}
              {techProfile?.is_verified ? (
                <span className="text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded-full text-xs font-medium">✓</span>
              ) : (
                <span className="text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded-full text-xs font-medium">!</span>
              )}
            </div>
            <p className="text-slate-400 text-xs truncate">{techProfile?.service ?? 'Service Professional'}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 sm:p-4 space-y-1 sm:space-y-2 overflow-y-auto">
        <NavItem to="" icon="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6">
          Dashboard
        </NavItem>
        <NavItem to="products" icon="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4">
          Products
        </NavItem>

        {/* Projects nav item (new) */}
        <NavItem to="projects" icon="M3 7h18v13a1 1 0 01-1 1H4a1 1 0 01-1-1V7z">
          Projects
        </NavItem>

        <NavItem to="profile" icon="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z">
          Profile
        </NavItem>
        <NavItem to="me/ratings" icon="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z">
          Ratings
        </NavItem>
        <NavItem to="orders" icon="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z">
          Orders
        </NavItem>
        <NavItem to="market" icon="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4">
          Market
        </NavItem>
      </nav>

      {/* Actions */}
      <div className="p-2 sm:p-4 border-t border-slate-700 space-y-2 sm:space-y-3">
        <button
          onClick={onCopyProfileLink}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 sm:py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium text-sm sm:text-base"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span className="hidden sm:inline">Copy Profile Link</span>
          <span className="sm:hidden">Copy Link</span>
        </button>

        <Link to="/report" className="flex items-center justify-center gap-2 text-slate-300 py-2 rounded-lg hover:bg-slate-800 transition-colors text-xs sm:text-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <span className="hidden sm:inline">Report Issue</span>
          <span className="sm:hidden">Report</span>
        </Link>

        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 border border-slate-600 text-slate-300 py-2 sm:py-3 rounded-lg hover:bg-slate-800 transition-all duration-200 font-medium text-sm sm:text-base"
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
      className="flex items-center gap-2 sm:gap-3 px-2 sm:px-4 py-2 sm:py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200 group text-xs sm:text-sm"
    >
      <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
      </svg>
      <span className="font-medium truncate">{children}</span>
    </Link>
  );
}

// ------------------- Home Overview -------------------
function TechHome({
  stats,
}: {
  stats: { products?: number; ratings?: number; avgRating?: number; bookings?: number };
}) {
  const StatCard = ({ title, value, icon, color }: { title: string; value: string | number; icon: string; color: string }) => (
    <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-200 p-3 sm:p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs sm:text-sm text-slate-600 font-medium mb-0.5 sm:mb-1">{title}</p>
          <p className="text-lg sm:text-2xl font-bold text-slate-900 font-serif">{value}</p>
        </div>
        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg ${color} flex items-center justify-center flex-shrink-0`}>
          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
          </svg>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-4 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif mb-1 sm:mb-2">Dashboard Overview</h1>
        <p className="text-xs sm:text-sm text-slate-600">Welcome back! Here's your business at a glance.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-8">
        <StatCard
          title="Total Products"
          value={stats.products ?? 0}
          icon="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          color="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <StatCard
          title="Ratings"
          value={stats.ratings ?? 0}
          icon="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          color="bg-gradient-to-br from-amber-500 to-amber-600"
        />
        <StatCard
          title="Avg Rating"
          value={stats.avgRating ?? '—'}
          icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          color="bg-gradient-to-br from-emerald-500 to-emerald-600"
        />
        <StatCard
          title="Orders"
          value={stats.bookings ?? 0}
          icon="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          color="bg-gradient-to-br from-purple-500 to-purple-600"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-slate-900 font-serif mb-3 sm:mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-2 sm:gap-4">
          <Link to="products" className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2 sm:py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium text-xs sm:text-sm">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Add Product</span>
          </Link>
          <Link to="profile" className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2 sm:py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium text-xs sm:text-sm">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Profile</span>
          </Link>
          <Link to="ratings" className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2 sm:py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium text-xs sm:text-sm">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span>Reviews</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ------------------- Products Page + Add Product Modal ------------------- */
function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  async function fetchProducts(p = 1) {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`${ENDPOINT_PRODUCTS_MINE}?page=${p}`);
      setProducts(res.data.results ?? res.data);
      setHasNext(Boolean(res.data.next));
    } catch (err) {
      try {
        const res = await api.get(`${ENDPOINT_PRODUCTS}?page=${p}&mine=true`);
        setProducts(res.data.results ?? res.data);
        setHasNext(Boolean(res.data.next));
      } catch (err2: any) {
        setError('Could not fetch your products.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 font-serif mb-2">Your Products</h2>
          <p className="text-slate-600">Manage your service offerings and products</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>Add Product</span>
        </button>
      </div>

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

      {!loading && !error && (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.length === 0 && (
              <div className="col-span-full bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
                <svg className="w-12 h-12 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No products yet</h3>
                <p className="text-slate-600 mb-4">Get started by adding your first product or service</p>
                <button
                  onClick={() => setShowAdd(true)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Your First Product
                </button>
              </div>
            )}

            {products.map((p) => (
              <div key={p.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
                {p.image ? (
                  <img
                    src={resolveMediaUrl(p.image)}
                    alt={p.title}
                    className="h-48 w-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = PLACEHOLDER;
                    }}
                  />
                ) : (
                  <div className="h-48 w-full bg-slate-100 flex items-center justify-center text-slate-400">No image</div>
                )}
                <div className="p-6">
                  <h3 className="font-semibold text-slate-900 mb-2 text-lg">{p.title}</h3>
                  <p className="text-slate-600 text-sm mb-4 line-clamp-2">{p.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-slate-900">{p.price ? `₦${p.price.toLocaleString()}` : 'Price on request'}</span>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {(products.length > 0) && (
            <div className="mt-8 flex justify-center space-x-4">
              <button
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
                className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span>Previous</span>
              </button>
              <button
                disabled={!hasNext}
                onClick={() => setPage(page + 1)}
                className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <span>Next</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </>
      )}

      {showAdd && <AddProductModal onClose={() => { setShowAdd(false); fetchProducts(1); }} />}
    </div>
  );
}

function AddProductModal({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!title.trim()) { setError('Title is required'); return; }

    const fd = new FormData();
    fd.append('title', title);
    fd.append('description', desc);
    if (price !== '') fd.append('price', String(price));
    if (image) fd.append('image', image);

    setLoading(true);
    try {
      await api.post(ENDPOINT_PRODUCTS, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onClose();
    } catch (err: any) {
      setError(err?.response?.data ? JSON.stringify(err.response.data) : 'Product creation failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl m-4">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-xl font-semibold text-slate-900 font-serif">Add New Product</h3>
          <p className="text-slate-600 text-sm mt-1">Create a new product or service listing</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Product Title *</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Enter product title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
            <textarea
              value={desc}
              onChange={e => setDesc(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Describe your product or service"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Price (₦)</label>
              <input
                type="number"
                value={price}
                onChange={e => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Product Image</label>
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:border-slate-400 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={e => setImage(e.target.files?.[0] ?? null)}
                  className="hidden"
                  id="productImage"
                />
                <label htmlFor="productImage" className="cursor-pointer">
                  <svg className="w-8 h-8 text-slate-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm text-slate-600">
                    {image ? image.name : 'Click to upload image'}
                  </span>
                </label>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 text-red-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm">{error}</span>
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 transition-all duration-200 font-medium"
            >
              {loading ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Save Product</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ------------------- Profile page (view + edit) + Verify NIN modal ------------------- */
function ProfilePage() {
  const [profile, setProfile] = useState<TechProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // form fields
  const [fullName, setFullName] = useState('');
  const [service, setService] = useState('');
  const [experienceYears, setExperienceYears] = useState<number | ''>('');
  const [exactLocation, setExactLocation] = useState('');
  const [profileImage, setProfileImage] = useState<File | null>(null);

  // verification modal state
  const [showVerify, setShowVerify] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(ENDPOINT_TECH_PROFILE);
      setProfile(res.data);
      setFullName(res.data.full_name ?? '');
      setService(res.data.service ?? '');
      setExperienceYears(res.data.experience_years ?? '');
      setExactLocation(res.data.exact_location ?? '');
    } catch (err) {
      setError('Could not load profile.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const fd = new FormData();
    fd.append('full_name', fullName);
    fd.append('service', service);
    if (experienceYears !== '') fd.append('experience_years', String(experienceYears));
    fd.append('exact_location', exactLocation);
    if (profileImage) fd.append('profile_image', profileImage);

    try {
      const res = await api.put(ENDPOINT_TECH_PROFILE, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setProfile(res.data);
      setEditing(false);
    } catch (err: any) {
      setError(err?.response?.data ? JSON.stringify(err.response.data) : 'Save failed');
    }
  }

  async function handleVerified(updatedData: any) {
    // API may return { detail, tech_profile } or updated profile directly
    const updated = updatedData?.tech_profile ?? updatedData;
    if (updated) {
      setProfile(prev => ({ ...(prev ?? {}), ...updated }));
    }
  }

  if (loading) return (
    <div className="p-8 flex items-center justify-center">
      <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full"></div>
    </div>
  );

  if (error) return (
    <div className="p-8">
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">
        {error}
      </div>
    </div>
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 font-serif mb-2">Professional Profile</h2>
        <p className="text-slate-600">Manage your public profile and professional information</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-lg">
                {profile?.profile_image ? (
                  <img
                    src={resolveMediaUrl(profile.profile_image)}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = PLACEHOLDER;
                    }}
                  />
                ) : (
                  <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
              </div>
              <div>
                <div className="flex items-center space-x-3">
                  <h3 className="text-2xl font-bold font-serif mb-2">{profile?.full_name}</h3>
                  {profile?.is_verified ? (
                    <span className="text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full text-sm font-medium">✓ Verified</span>
                  ) : (
                    <span className="text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full text-sm font-medium">Unverified</span>
                  )}
                </div>
                <p className="text-slate-300 text-lg">{profile?.service}</p>
                <p className="text-slate-400">{profile?.exact_location}</p>
              </div>
            </div>

            {!editing && (
              <div className="flex flex-col items-end space-y-2">
                {!profile?.is_verified && (
                  <button
                    onClick={() => setShowVerify(true)}
                    className="px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 transition-colors font-medium"
                  >
                    Verify NIN
                  </button>
                )}
                <button
                  onClick={() => setEditing(true)}
                  className="flex items-center space-x-2 px-6 py-3 bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-colors font-medium shadow-sm"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <span>Edit Profile</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Profile Content */}
        <div className="p-8">
          {!editing ? (
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-4">Professional Details</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-600">Experience</label>
                    <p className="text-slate-900 font-medium">{profile?.experience_years ?? 0} years</p>
                  </div>
                  <div>
                    <label className="text-sm text-slate-600">Average Rating</label>
                    <div className="flex items-center space-x-2">
                      <div className="text-amber-500">
                        {"★".repeat(Math.max(0, Math.round(profile?.average_rating || 0)))}
                        {"☆".repeat(5 - Math.max(0, Math.round(profile?.average_rating || 0)))}
                      </div>
                      <span className="text-slate-700">({profile?.average_rating ?? 'No ratings'})</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-4">Business Information</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-600">Service Category</label>
                    <p className="text-slate-900 font-medium">{profile?.service ?? 'Not specified'}</p>
                  </div>
                  <div>
                    <label className="text-sm text-slate-600">Service Area</label>
                    <p className="text-slate-900 font-medium">{profile?.exact_location ?? 'Not specified'}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                  <input
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Primary Service *</label>
                  <input
                    value={service}
                    onChange={e => setService(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Experience (years)</label>
                  <input
                    type="number"
                    value={experienceYears}
                    onChange={e => setExperienceYears(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Service Location</label>
                  <input
                    value={exactLocation}
                    onChange={e => setExactLocation(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Profile Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={e => setProfileImage(e.target.files?.[0] ?? null)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-red-700">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm">{error}</span>
                  </div>
                </div>
              )}

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* VerifyNinModal */}
      {showVerify && (
        <VerifyNinModal
          onClose={() => setShowVerify(false)}
          onVerified={(d: any) => { handleVerified(d); setShowVerify(false); }}
        />
      )}
    </div>
  );
}

function VerifyNinModal({ onClose, onVerified }: { onClose: () => void; onVerified: (data: any) => void; }) {
  const [nin, setNin] = useState('');
  const [ninImage, setNinImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!nin.trim()) { setError('Enter your NIN'); return; }
    const fd = new FormData();
    fd.append('nin', nin);
    if (ninImage) fd.append('nin_image', ninImage);

    setLoading(true);
    setError(null);
    try {
      const res = await api.post(ENDPOINT_VERIFY_NIN, fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onVerified(res.data);
    } catch (err: any) {
      setError(err?.response?.data?.detail ? String(err.response.data.detail) : 'Verification failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-md rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-3">Verify Your NIN</h3>
        <form onSubmit={submit} className="space-y-3">
          <input value={nin} onChange={(e) => setNin(e.target.value)} placeholder="NIN number" className="w-full p-3 border rounded" />
          <div>
            <label className="block text-sm text-slate-600 mb-1">NIN image (optional)</label>
            <input type="file" accept="image/*" onChange={e => setNinImage(e.target.files?.[0] ?? null)} />
          </div>

          {error && <div className="text-red-600">{error}</div>}

          <div className="flex justify-end space-x-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded" disabled={loading}>
              {loading ? 'Verifying…' : 'Verify'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ------------------- Ratings page ------------------- */
function RatingsPage() {
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRatings();
  }, []);

  async function fetchRatings() {
    setLoading(true);
    try {
      const res = await api.get(ENDPOINT_RATINGS);
      setRatings(res.data.results ?? res.data);
    } catch (err) {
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
        <h2 className="text-2xl font-bold text-slate-900 font-serif mb-2">Customer Reviews</h2>
        <p className="text-slate-600">See what your clients are saying about your services</p>
      </div>

      {ratings.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
          <svg className="w-12 h-12 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No reviews yet</h3>
          <p className="text-slate-600">Customer reviews will appear here once clients rate your services</p>
        </div>
      ) : (
        <div className="space-y-6">
          {ratings.map(r => (
            <div key={r.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full flex items-center justify-center text-white font-medium text-sm">
                    {(r.reviewer_name ?? 'A')[0].toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{r.reviewer_name ?? 'Anonymous Client'}</h4>
                    <p className="text-slate-500 text-sm">{new Date(r.created_at ?? '').toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</p>
                  </div>
                </div>
                <div className="text-amber-500 text-lg font-medium">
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
      )}
    </div>
  );
}

/* ------------------- Orders / Bookings (skeleton) ------------------- */
function OrdersPage() {
  const [orders, setOrders] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(ENDPOINT_BOOKINGS);
      setOrders(res.data.results ?? res.data);
    } catch (err: any) {
      setError('Could not load bookings (endpoint may not exist).');
      setOrders([]);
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
        <h2 className="text-2xl font-bold text-slate-900 font-serif mb-2">Orders & Bookings</h2>
        <p className="text-slate-600">Manage your service appointments and orders</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700 mb-6">
          {error}
        </div>
      )}

      {orders.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
          <svg className="w-12 h-12 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No orders yet</h3>
          <p className="text-slate-600">Your upcoming appointments and service orders will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(o => (
            <div key={o.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{o.client_name ?? 'Client'}</h4>
                    <p className="text-slate-600 text-sm">
                      {o.scheduled_for ? new Date(o.scheduled_for).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      }) : 'No date scheduled'}
                    </p>
                  </div>
                </div>
                <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                  o.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                  o.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                  o.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                  'bg-slate-100 text-slate-800'
                }`}>
                  {o.status ?? 'Pending'}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------- Market preview (shows how technician products appear publicly) ------------------- */
function MarketPreview() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPreview();
  }, []);

  async function fetchPreview() {
    setLoading(true);
    try {
      const res = await api.get(ENDPOINT_PRODUCTS_MINE.replace('/mine/', '/')); // try public products list
      setProducts(res.data.results ?? res.data);
    } catch (err) {
      setProducts([]);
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
        <h2 className="text-2xl font-bold text-slate-900 font-serif mb-2">Market Preview</h2>
        <p className="text-slate-600">This is how your products appear to potential customers</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.length === 0 ? (
          <div className="col-span-full bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
            <svg className="w-12 h-12 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No products in market</h3>
            <p className="text-slate-600">Add products to see how they'll appear to customers</p>
          </div>
        ) : (
          products.map(p => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300">
              {p.image ? (
                <img
                  src={resolveMediaUrl(p.image)}
                  alt={p.title}
                  className="h-48 w-full object-cover"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = PLACEHOLDER; }}
                />
              ) : (
                <div className="h-48 w-full bg-slate-100 flex items-center justify-center text-slate-400">No image</div>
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
          ))
        )}
      </div>
    </div>
  );
}

/* ------------------- Projects Page + Add Project Modal (new) ------------------- */
function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(ENDPOINT_PROJECTS_MINE);
      const data = res.data.results ?? res.data;
      setProjects(data);
    } catch (err) {
      setError('Could not fetch your projects.');
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyProjectLink(publicId?: string) {
    if (!publicId) {
      alert('No public link available for this project');
      return;
    }
    const url = `${window.location.origin}/project/${publicId}`;
    try {
      await navigator.clipboard.writeText(url);
      alert('Project link copied to clipboard');
    } catch {
      prompt('Copy this link', url);
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 font-serif mb-2">Projects</h2>
          <p className="text-slate-600">Your past works and portfolio — shareable with clients</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Project</span>
        </button>
      </div>

      {loading && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
          <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-600">Loading projects...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700 mb-6">
          {error}
        </div>
      )}

      {!loading && projects.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
          <svg className="w-12 h-12 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18v13a1 1 0 01-1 1H4a1 1 0 01-1-1V7z" />
          </svg>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No projects yet</h3>
          <p className="text-slate-600 mb-4">Add projects to showcase your previous works</p>
          <button onClick={() => setShowAdd(true)} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Add Your First Project
          </button>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(p => (
          <div key={p.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
            {p.images && p.images.length > 0 ? (
              <img
                src={resolveMediaUrl(p.images[0].image)}
                alt={p.title}
                className="h-48 w-full object-cover"
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = PLACEHOLDER; }}
              />
            ) : (
              <div className="h-48 w-full bg-slate-100 flex items-center justify-center text-slate-400">No image</div>
            )}
            <div className="p-6">
              <h3 className="font-semibold text-slate-900 mb-2 text-lg">{p.title}</h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-2">{p.description}</p>
              <div className="flex items-center justify-between">
                <div className="text-xs text-slate-500">{p.exact_location}</div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => handleCopyProjectLink(p.public_id)} className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                    Copy link
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showAdd && <AddProjectModal onClose={() => { setShowAdd(false); fetchProjects(); }} />}
    </div>
  );
}

function AddProjectModal({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [exactLocation, setExactLocation] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const list = e.target.files ? Array.from(e.target.files) : [];
    setImages(list);
  }

async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  setError(null);
  if (!title.trim()) { setError('Title is required'); return; }

  const fd = new FormData();
  fd.append('title', title);
  fd.append('description', desc);
  if (price !== '') fd.append('price', String(price));
  if (image) fd.append('image', image);

  setLoading(true);
  try {
    // Let axios set Content-Type and boundary
    await api.post(ENDPOINT_PRODUCTS, fd);
    onClose();
  } catch (err: any) {
    setError(err?.response?.data ? JSON.stringify(err.response.data) : 'Product creation failed');
  } finally {
    setLoading(false);
  }
}



  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl m-4">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-xl font-semibold text-slate-900 font-serif">Add New Project</h3>
          <p className="text-slate-600 text-sm mt-1">Create a new project to showcase your work</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Project Title *</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Enter project title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Describe the project and your work"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Project Location</label>
              <input
                value={exactLocation}
                onChange={e => setExactLocation(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Where was this project completed?"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Client Name</label>
              <input
                value={clientName}
                onChange={e => setClientName(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Client name (optional)"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Client Contact</label>
            <input
              value={clientContact}
              onChange={e => setClientContact(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Client contact info (optional)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Project Images</label>
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-slate-400 transition-colors">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={onFiles}
                className="hidden"
                id="projectImages"
              />
              <label htmlFor="projectImages" className="cursor-pointer block">
                <svg className="w-8 h-8 text-slate-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm text-slate-600">
                  {images.length > 0 
                    ? `${images.length} file(s) selected` 
                    : 'Click to upload project images (multiple allowed)'}
                </span>
              </label>
            </div>
            {images.length > 0 && (
              <div className="mt-2 text-xs text-slate-500">
                Selected files: {images.map(f => f.name).join(', ')}
              </div>
            )}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 text-red-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm">{error}</span>
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 transition-all duration-200 font-medium"
            >
              {loading ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                  <span>Creating Project...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Create Project</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
/* ------------------- Main TechnicianDashboard component ------------------- */
export default function TechnicianDashboard() {
  const [techProfile, setTechProfile] = useState<TechProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [stats, setStats] = useState<{ products?: number; ratings?: number; avgRating?: number; bookings?: number }>({});
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadMe();
  }, []);

  async function loadMe() {
    setLoadingProfile(true);
    try {
      const res = await api.get(ENDPOINT_ME);
      const tech = res.data?.tech_profile ?? null;
      setTechProfile(tech);

      const [pRes, rRes, bRes] = await Promise.allSettled([
        api.get(ENDPOINT_PRODUCTS_MINE),
        api.get(ENDPOINT_RATINGS),
        api.get(ENDPOINT_BOOKINGS),
      ]);

      const prodCount = pRes.status === 'fulfilled' ? (pRes.value.data.count ?? (pRes.value.data.results?.length ?? 0)) : undefined;
      const ratingsCount = rRes.status === 'fulfilled' ? (rRes.value.data.count ?? (rRes.value.data.results?.length ?? 0)) : undefined;
      const avgRating = rRes.status === 'fulfilled' ? (rRes.value.data.avg_rating ?? undefined) : undefined;
      const bookingsCount = bRes.status === 'fulfilled' ? (bRes.value.data.count ?? (bRes.value.data.results?.length ?? 0)) : undefined;

      setStats({ products: prodCount, ratings: ratingsCount, avgRating, bookings: bookingsCount });

    } catch (err) {
      // ignore; show minimal UI
    } finally {
      setLoadingProfile(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/login');
  }

  async function handleCopyProfileLink() {
    if (!techProfile) {
      alert('Profile not ready yet');
      return;
    }
    // prefer public_id if available
    const identifier = techProfile.public_id ?? techProfile.id;
    const url = `${window.location.origin}/profile/${identifier}`;
    try {
      await navigator.clipboard.writeText(url);
      alert('Profile link copied to clipboard');
    } catch {
      prompt('Copy this link', url);
    }
  }

  if (loadingProfile) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-600 font-serif">Loading your professional dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Mobile menu toggle */}
      {showMobileMenu && <Sidebar onLogout={handleLogout} onCopyProfileLink={handleCopyProfileLink} techProfile={techProfile} />}
      
      {/* Mobile overlay and hamburger */}
      <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-slate-200 flex items-center justify-between px-4 py-3">
        <h1 className="text-lg font-bold font-serif text-slate-900">Verify</h1>
        <button
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className="p-2 rounded-lg hover:bg-slate-100"
        >
          {showMobileMenu ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:block lg:w-80">
        <Sidebar onLogout={handleLogout} onCopyProfileLink={handleCopyProfileLink} techProfile={techProfile} />
      </div>

      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<TechHome stats={stats} />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="ratings" element={<RatingsPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="market" element={<MarketPreview />} />
          <Route path="*" element={
            <div className="p-4 sm:p-8 flex items-center justify-center min-h-96">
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
    </div>
  );
}
