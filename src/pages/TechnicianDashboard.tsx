// src/pages/TechnicianDashboard.tsx
import React, { useEffect, useState } from 'react';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import api from '../api';

/**
 * Technician dashboard - professionally redesigned with elegant aesthetics
 */

// ----- endpoints (adjust to match backend) -----
const ENDPOINT_ME = '/auth/me/';
const ENDPOINT_TECH_PROFILE = '/technicians/me/';
const ENDPOINT_PRODUCTS_MINE = '/products/mine/';
const ENDPOINT_PRODUCTS = '/products/';
const ENDPOINT_REPORT = '/report/';
const ENDPOINT_RATINGS = '/technicians/me/ratings/';
const ENDPOINT_BOOKINGS = '/bookings/mine/';
// ------------------------------------------------

type TechProfile = {
  id: number;
  public_id?: string | null;
  full_name?: string;
  service?: string;
  exact_location?: string;
  experience_years?: number;
  profile_image?: string | null;
  average_rating?: number | null;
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
    <aside className="w-80 bg-slate-900 text-white min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold font-serif">Verify</h1>
            <p className="text-slate-400 text-sm">Professional Portal</p>
          </div>
        </div>
      </div>

      {/* Profile Summary */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center overflow-hidden">
            {techProfile?.profile_image ? (
              <img src={techProfile.profile_image} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold truncate">{techProfile?.full_name ?? '—'}</h2>
            <p className="text-slate-400 text-sm truncate">{techProfile?.service ?? 'Service Professional'}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <NavItem to="" icon="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6">
          Dashboard
        </NavItem>
        <NavItem to="products" icon="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4">
          Products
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
          Market Preview
        </NavItem>
      </nav>

      {/* Actions */}
      <div className="p-4 border-t border-slate-700 space-y-3">
        <button
          onClick={onCopyProfileLink}
          className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span>Copy Profile Link</span>
        </button>

        <Link to="/report" className="flex items-center justify-center space-x-2 text-slate-300 py-2 rounded-lg hover:bg-slate-800 transition-colors text-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <span>Report Issue</span>
        </Link>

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
      <svg className="w-5 h-5 group-hover:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
      </svg>
      <span className="font-medium">{children}</span>
    </Link>
  );
}

/* -------------------
   Home Overview
   ------------------- */
function TechHome({
  stats,
}: {
  stats: { products?: number; ratings?: number; avgRating?: number; bookings?: number };
}) {
  const StatCard = ({ title, value, icon, color }: { title: string; value: string | number; icon: string; color: string }) => (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-600 text-sm font-medium mb-1">{title}</p>
          <p className="text-2xl font-bold text-slate-900 font-serif">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center`}>
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
          </svg>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 font-serif mb-2">Dashboard Overview</h1>
        <p className="text-slate-600">Welcome back! Here's your business at a glance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Products" 
          value={stats.products ?? 0} 
          icon="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" 
          color="bg-gradient-to-br from-blue-500 to-blue-600" 
        />
        <StatCard 
          title="Customer Ratings" 
          value={stats.ratings ?? 0} 
          icon="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" 
          color="bg-gradient-to-br from-amber-500 to-amber-600" 
        />
        <StatCard 
          title="Average Rating" 
          value={stats.avgRating ?? '—'} 
          icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
          color="bg-gradient-to-br from-emerald-500 to-emerald-600" 
        />
        <StatCard 
          title="Active Orders" 
          value={stats.bookings ?? 0} 
          icon="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" 
          color="bg-gradient-to-br from-purple-500 to-purple-600" 
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-xl font-semibold text-slate-900 font-serif mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link to="products" className="flex items-center space-x-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Add New Product</span>
          </Link>
          <Link to="profile" className="flex items-center space-x-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Update Profile</span>
          </Link>
          <Link to="ratings" className="flex items-center space-x-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span>View Reviews</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* -------------------
   Products Page + Add Product Modal
   ------------------- */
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
                {p.image && (
                  <img src={p.image} alt={p.title} className="h-48 w-full object-cover" />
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

/* -------------------
   Profile page (view + edit)
   ------------------- */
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
                  <img src={profile.profile_image} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
              </div>
              <div>
                <h3 className="text-2xl font-bold font-serif mb-2">{profile?.full_name}</h3>
                <p className="text-slate-300 text-lg">{profile?.service}</p>
                <p className="text-slate-400">{profile?.exact_location}</p>
              </div>
            </div>
            
            {!editing && (
              <button 
                onClick={() => setEditing(true)} 
                className="flex items-center space-x-2 px-6 py-3 bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-colors font-medium shadow-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <span>Edit Profile</span>
              </button>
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
    </div>
  );
}

/* -------------------
   Ratings page
   ------------------- */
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

/* -------------------
   Orders / Bookings (skeleton)
   ------------------- */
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

/* -------------------
   Market preview (shows how technician products appear publicly)
   ------------------- */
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
          ))
        )}
      </div>
    </div>
  );
}

/* -------------------
   Main TechnicianDashboard component
   ------------------- */
export default function TechnicianDashboard() {
  const [techProfile, setTechProfile] = useState<TechProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [stats, setStats] = useState<{ products?: number; ratings?: number; avgRating?: number; bookings?: number }>({});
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
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar onLogout={handleLogout} onCopyProfileLink={handleCopyProfileLink} techProfile={techProfile} />

      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<TechHome stats={stats} />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="ratings" element={<RatingsPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="market" element={<MarketPreview />} />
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
    </div>
  );
}