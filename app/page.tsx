'use client';

import React, { useEffect } from 'react';

export default function YopiTrackerPage() {
  // Simple scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-5 md:px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
              Y
            </div>
            <div>
              <div className="font-bold text-xl md:text-2xl tracking-tight text-gray-900">YOPI TRACKER</div>
              <div className="text-xs text-gray-500 -mt-1 hidden sm:block">National Youth Policy Implementation Tracker</div>
            </div>
          </div>

          <div className="flex items-center gap-6 md:gap-8 text-sm font-medium text-gray-700">
            <a href="#overview" className="hover:text-red-600 transition-colors">Overview</a>
            <a href="#ecosystem" className="hover:text-red-600 transition-colors">Ecosystem</a>
            <a href="#pipeline" className="hover:text-red-600 transition-colors hidden md:block">Data Pipeline</a>
            <a href="#phases" className="hover:text-red-600 transition-colors">Phases</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="bg-gradient-to-br from-red-700 via-red-600 to-red-800 text-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 px-5 py-2.5 rounded-full mb-6 text-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              Real-time • AI-Powered • Transparent
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Tech Tools for NYP Implementation Tracking
            </h1>

            <p className="text-lg md:text-xl text-red-100 mb-10">
              A transformative digital governance innovation for real-time Youth Policy Monitoring, 
              Impact Tracking, and Evidence-based Decision Making.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="bg-white text-red-700 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-all w-full sm:w-auto">
                Explore the Ecosystem
              </button>
              <button className="border border-white/70 hover:bg-white/10 px-8 py-4 rounded-2xl font-medium transition-all w-full sm:w-auto">
                View Dashboard Demo
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Overview Section */}
      <section id="overview" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-start">
            <div className="bg-gradient-to-br from-red-50 to-white p-8 md:p-10 rounded-3xl border border-red-100 animate-on-scroll">
              <div className="mb-6">
                <div className="text-red-600 font-bold text-sm tracking-widest mb-2">CORE PLATFORM</div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">YOPI-TRACKER</h2>
              </div>
              <p className="text-lg text-gray-800 leading-relaxed">
                The National Youth Policy Implementation Tracker (YOPI-TRACKER) is a transformative digital 
                governance innovation for real-time Youth Policy Monitoring and Impact Tracking.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-gray-900 text-white p-8 md:p-10 rounded-3xl animate-on-scroll">
              <div className="mb-6">
                <div className="text-amber-400 font-bold text-sm tracking-widest mb-2">INTELLIGENCE HUB</div>
                <h2 className="text-3xl md:text-4xl font-bold">Y-DAAT</h2>
              </div>
              <p className="text-lg text-gray-200 leading-relaxed">
                Youth Data Aggregation & Analytics Tracker consolidates data from UREP and all platform 
                components into a centralised intelligence hub.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section id="ecosystem" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          <div className="text-center mb-16 animate-on-scroll">
            <div className="text-red-600 font-semibold mb-3">THE YOPI ECOSYSTEM</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Integrated Youth Development Platform</h2>
            <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
              A complete digital infrastructure connecting registration, learning, funding, and impact measurement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "UREP", desc: "Unified Registration Portal with AI-powered beneficiary evaluation" },
              { title: "NYEDA", desc: "National Youth Project Endorsement Digital Analyzer" },
              { title: "YOPI Reports", desc: "Real-time dashboards and Youth Policy Scorecards" },
              { title: "YOPI Grants", desc: "Decentralised funding mechanism across 774 Local Government Areas" },
              { title: "YOPI-LMS", desc: "Unified Learning Management System for skills and capacity building" },
              { title: "Youth Data Bank", desc: "Centralised national repository of verified youth data" },
              { title: "YOPI Wallet", desc: "Secure digital payment system for stipends and grants" },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-gray-200 hover:border-red-200 transition-all p-8 rounded-3xl animate-on-scroll">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{item.title}</h3>
                <p className="text-gray-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Pipeline */}
      <section id="pipeline" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="lg:w-5/12 text-center lg:text-left animate-on-scroll">
              <div className="inline-block bg-red-100 text-red-700 px-5 py-2 rounded-full text-sm font-medium mb-6">
                DATA PIPELINE ARCHITECTURE
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">From Mine to Output</h2>
            </div>

            <div className="lg:w-7/12 bg-gray-900 text-white p-8 md:p-12 rounded-3xl animate-on-scroll">
              <div className="text-center text-red-400 text-sm tracking-widest mb-8">MINING → PROCESSING → IMPACT</div>
              <div className="h-2 bg-gradient-to-r from-red-500 via-amber-500 to-green-500 rounded-full mb-12"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Phases - FIXED */}
      <section id="phases" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">Implementation Phases</h2>
            <p className="text-lg md:text-xl text-gray-700">Structured rollout from foundation to national scale</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { phase: "PHASE 1", title: "Pre Data Mining", desc: "National Youth & Student Research & Enterprise Challenge in collaboration with the Chartered Institute of Management and Leadership." },
              { phase: "PHASE 2", title: "Application Development", desc: "Training 30,000 youth with animation skills. Partnership with Del Yoke for use of Youth Centres." },
              { phase: "PHASE 3", title: "Scaling", desc: "Nationwide expansion of the National Youth & Student Research & Enterprise Challenge." },
              { phase: "PHASE 4", title: "Optimization", desc: "PUSH Africa partnership for community life-saving skills training using Youth Centres." },
            ].map((item, i) => (
              <div 
                key={i} 
                className="bg-white border border-gray-200 rounded-3xl p-8 hover:shadow-md transition-all animate-on-scroll"
              >
                {/* Black Circle */}
                <div className="bg-black text-white w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-xl font-bold">
                  {i + 1}
                </div>

                <div className="uppercase tracking-widest text-xs text-black font-bold mb-2">
                  {item.phase}
                </div>

                {/* Fixed h3 - Pure Black */}
                <h3 className="text-2xl font-bold mb-4 text-black">
                  {item.title}
                </h3>

                <p className="text-gray-700 text-[15px] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-9 h-9 bg-red-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">Y</div>
            <span className="text-white font-semibold text-2xl">YOPI TRACKER</span>
          </div>
          <p className="text-sm">Federal Ministry of Youth Development • Nigeria</p>
          <p className="mt-8 text-xs opacity-60">
            Alignment with Priority 6: Establish a Database Management System to Track Youth Programmes
          </p>
        </div>
      </footer>

      {/* Animation Styles */}
      <style jsx>{`
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s cubic-bezier(0.25, 0.1, 0.25, 1);
        }
        .animate-on-scroll.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
}