// src/pages/Landing.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';

export default function Landing() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && <Loader onLoadingComplete={handleLoadingComplete} />}
      
      <div className="min-h-screen bg-slate-50 font-sans">
        {/* Navigation */}
        <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-xl font-bold font-serif text-slate-900 tracking-tight">Verify</h1>
                  <p className="text-slate-600 text-xs font-sans">Trusted Craftsmen Platform</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <Link to="/market" className="text-slate-700 hover:text-slate-900 font-medium transition-colors font-sans">
                  Browse Professionals
                </Link>
                <Link to="/login" className="text-slate-700 hover:text-slate-900 font-medium transition-colors font-sans">
                  Sign In
                </Link>
                <Link 
                  to="/register" 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-sm hover:shadow-md font-sans"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative bg-slate-900 text-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-900 to-purple-900/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center">
              <h1 className="text-5xl md:text-7xl font-bold font-serif mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent tracking-tight leading-tight">
                Find Trusted Craftsmen
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed font-sans">
                Connect with verified technicians and professionals. Quality services, transparent ratings, and peace of mind.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link 
                  to="/market" 
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 font-sans"
                >
                  Explore Marketplace
                </Link>
                <Link 
                  to="/register" 
                  className="border border-slate-600 text-slate-300 px-8 py-4 rounded-lg hover:bg-slate-800 transition-all duration-200 font-semibold text-lg hover:border-slate-500 font-sans"
                >
                  Join as Professional
                </Link>
              </div>
            </div>
          </div>
          
          {/* Stats Section */}
          <div className="relative bg-white/10 backdrop-blur-md border-t border-slate-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-white mb-2 font-serif">500+</div>
                  <div className="text-slate-300 font-sans">Verified Professionals</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-2 font-serif">2,000+</div>
                  <div className="text-slate-300 font-sans">Completed Projects</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-2 font-serif">4.8★</div>
                  <div className="text-slate-300 font-sans">Average Rating</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-slate-900 mb-4 tracking-tight">
                Why Choose Verify?
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto font-sans">
                We've built a platform that puts trust and quality at the forefront
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 border border-slate-200">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold font-serif text-slate-900 mb-4 tracking-tight">Verified Professionals</h3>
                <p className="text-slate-600 leading-relaxed font-sans">
                  Every technician on our platform undergoes thorough background checks and identity verification.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 border border-slate-200">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold font-serif text-slate-900 mb-4 tracking-tight">Transparent Ratings</h3>
                <p className="text-slate-600 leading-relaxed font-sans">
                  Read genuine reviews and ratings from previous clients to make informed decisions.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 border border-slate-200">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold font-serif text-slate-900 mb-4 tracking-tight">Secure & Safe</h3>
                <p className="text-slate-600 leading-relaxed font-sans">
                  Your safety is our priority. Secure payments and protected personal information.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-6 tracking-tight">
              Ready to Find Your Perfect Professional?
            </h2>
            <p className="text-xl text-slate-300 mb-8 font-sans">
              Join thousands of satisfied clients and skilled professionals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/register" 
                className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl font-sans"
              >
                Get Started Today
              </Link>
              <Link 
                to="/market" 
                className="border border-slate-600 text-slate-300 px-8 py-4 rounded-lg hover:bg-slate-800 transition-all duration-200 font-semibold text-lg font-sans"
              >
                Browse Professionals
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold font-serif text-white tracking-tight">Verify</h3>
                  <p className="text-sm font-sans">Trusted Craftsmen Platform</p>
                </div>
              </div>
              <div className="text-sm font-sans">
                © 2024 Verify. Connecting trusted craftsmen with clients.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}