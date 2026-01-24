// src/pages/Landing.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';

export default function Landing() {
  const [isLoading, setIsLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
              
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-6">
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

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

            {/* Mobile Navigation Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden pb-4 space-y-2">
                <Link
                  to="/market"
                  className="block px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Browse Professionals
                </Link>
                <Link
                  to="/login"
                  className="block px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative bg-slate-900 text-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-900 to-purple-900/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold font-serif mb-4 md:mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent tracking-tight leading-tight">
                Find Trusted Craftsmen
              </h1>
              <p className="text-base sm:text-lg md:text-2xl text-slate-300 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed font-sans">
                Connect with verified technicians and professionals. Quality services, transparent ratings, and peace of mind.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
                <Link 
                  to="/market" 
                  className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 sm:px-8 py-3 md:py-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 font-semibold text-base md:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 font-sans"
                >
                  Explore Marketplace
                </Link>
                <Link 
                  to="/register" 
                  className="w-full sm:w-auto border border-slate-600 text-slate-300 px-6 sm:px-8 py-3 md:py-4 rounded-lg hover:bg-slate-800 transition-all duration-200 font-semibold text-base md:text-lg hover:border-slate-500 font-sans"
                >
                  Join as Professional
                </Link>
              </div>
            </div>
          </div>
          
          {/* Stats Section */}
          <div className="relative bg-white/10 backdrop-blur-md border-t border-slate-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 text-center">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-2 font-serif">500+</div>
                  <div className="text-sm sm:text-base text-slate-300 font-sans">Verified Professionals</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-2 font-serif">2,000+</div>
                  <div className="text-sm sm:text-base text-slate-300 font-sans">Completed Projects</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-2 font-serif">4.8★</div>
                  <div className="text-sm sm:text-base text-slate-300 font-sans">Average Rating</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-slate-900 mb-3 md:mb-4 tracking-tight">
                Why Choose Verify?
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-sans">
                We've built a platform that puts trust and quality at the forefront
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              <div className="bg-slate-50 rounded-2xl p-6 md:p-8 hover:shadow-lg transition-all duration-300 border border-slate-200">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-semibold font-serif text-slate-900 mb-3 md:mb-4 tracking-tight">Verified Professionals</h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed font-sans">
                  Every technician on our platform undergoes thorough background checks and identity verification to ensure your safety and peace of mind.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 md:p-8 hover:shadow-lg transition-all duration-300 border border-slate-200">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-semibold font-serif text-slate-900 mb-3 md:mb-4 tracking-tight">Transparent Ratings</h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed font-sans">
                  Read genuine reviews and ratings from previous clients to make informed decisions about which professional to hire.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 md:p-8 hover:shadow-lg transition-all duration-300 border border-slate-200">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-semibold font-serif text-slate-900 mb-3 md:mb-4 tracking-tight">Secure & Safe</h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed font-sans">
                  Your safety is our priority. Secure payments and protected personal information with industry-leading encryption.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What We Do Section */}
        <section className="py-12 md:py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-slate-900 mb-3 md:mb-4 tracking-tight">
                What Verify Does
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-sans">
                A comprehensive marketplace connecting clients with verified craftsmen and service providers
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              {/* Left Column */}
              <div className="space-y-6 md:space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-blue-100">
                      <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold font-serif text-slate-900 mb-2">Quick Discovery</h3>
                    <p className="text-slate-600 text-sm md:text-base">Find skilled professionals instantly with advanced search and filtering options by service type, location, and ratings.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-green-100">
                      <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold font-serif text-slate-900 mb-2">Professional Verification</h3>
                    <p className="text-slate-600 text-sm md:text-base">Identity and background verification ensures you're working with legitimate, trustworthy professionals every time.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-purple-100">
                      <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold font-serif text-slate-900 mb-2">Transparent Pricing</h3>
                    <p className="text-slate-600 text-sm md:text-base">View detailed project portfolios and pricing from professionals upfront with no hidden charges.</p>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6 md:space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-red-100">
                      <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.25 11.25l.041-.02a.75.75 0 111.063 1.063l-.041.02a.75.75 0 11-1.063-1.063zM7.5 15h3.75m3.75 0h3.75m-9-30h18a4.5 4.5 0 014.5 4.5v18a4.5 4.5 0 01-4.5 4.5h-18a4.5 4.5 0 01-4.5-4.5v-18a4.5 4.5 0 014.5-4.5z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold font-serif text-slate-900 mb-2">Community Reviews</h3>
                    <p className="text-slate-600 text-sm md:text-base">Build trust with verified client reviews and detailed ratings that showcase real work quality and reliability.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-indigo-100">
                      <svg className="h-6 w-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11-4-5 2z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold font-serif text-slate-900 mb-2">Project Showcase</h3>
                    <p className="text-slate-600 text-sm md:text-base">Professionals can showcase completed projects with photos and descriptions to demonstrate their expertise and quality.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-orange-100">
                      <svg className="h-6 w-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold font-serif text-slate-900 mb-2">Direct Communication</h3>
                    <p className="text-slate-600 text-sm md:text-base">Connect directly with professionals to discuss your project needs and get personalized quotes and recommendations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Success Stories Section */}
        <section className="py-12 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-slate-900 mb-3 md:mb-4 tracking-tight">
                Client Success Stories
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-sans">
                Hear from satisfied clients who found the right professional through Verify
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 md:p-8 border border-blue-200">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118L1.066 9.101c-.784-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.69L9.05 2.927z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-700 mb-4 text-sm md:text-base italic">"I found an excellent plumber through Verify. The verification process gave me confidence, and the work quality exceeded my expectations."</p>
                <p className="font-semibold text-slate-900 text-sm md:text-base">Sarah Johnson</p>
                <p className="text-slate-600 text-xs md:text-sm">Lagos, Nigeria</p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 md:p-8 border border-green-200">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118L1.066 9.101c-.784-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.69L9.05 2.927z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-700 mb-4 text-sm md:text-base italic">"As a professional, Verify has been a game-changer for my business. I get quality leads and clients trust my verification."</p>
                <p className="font-semibold text-slate-900 text-sm md:text-base">James Okoro</p>
                <p className="text-slate-600 text-xs md:text-sm">Electrician, Lagos</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 md:p-8 border border-purple-200">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118L1.066 9.101c-.784-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.69L9.05 2.927z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-700 mb-4 text-sm md:text-base italic">"The transparency on Verify is amazing. I could see ratings, past work, and pricing before choosing. Saved me time and money!"</p>
                <p className="font-semibold text-slate-900 text-sm md:text-base">Amina Hassan</p>
                <p className="text-slate-600 text-xs md:text-sm">Abuja, Nigeria</p>
              </div>
            </div>
          </div>
        </section>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold font-serif mb-4 md:mb-6 tracking-tight">
              Ready to Find Your Perfect Professional?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-6 md:mb-8 font-sans">
              Join thousands of satisfied clients and skilled professionals on Verify
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link 
                to="/register" 
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 sm:px-8 py-3 md:py-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 font-semibold text-base md:text-lg shadow-lg hover:shadow-xl font-sans"
              >
                Get Started Today
              </Link>
              <Link 
                to="/market" 
                className="w-full sm:w-auto border border-slate-600 text-slate-300 px-6 sm:px-8 py-3 md:py-4 rounded-lg hover:bg-slate-800 transition-all duration-200 font-semibold text-base md:text-lg font-sans"
              >
                Browse Professionals
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-400 py-8 md:py-12 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold font-serif text-white tracking-tight">Verify</h3>
                  <p className="text-xs md:text-sm font-sans">Trusted Craftsmen Platform</p>
                </div>
              </div>
              <div className="text-xs md:text-sm font-sans text-center sm:text-right">
                © 2024 Verify. Connecting trusted craftsmen with clients.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}