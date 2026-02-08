"use client";
import React, { useState } from 'react';

const FunngroTeenPage = () => {
  const [hours, setHours] = useState(10);
  const rate = 500; // Average hourly rate in INR

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-green-500/30">
      {/* 1. NAVIGATION / HEADER */}
      <nav className="p-6 flex justify-between items-center border-b border-slate-800">
        <div className="text-2xl font-black text-green-400 tracking-tighter">FUNNGRO</div>
        <button className="bg-green-500 text-black px-6 py-2 rounded-full font-bold hover:bg-green-400 transition-all">
          Download App
        </button>
      </nav>

      {/* 2. HERO SECTION (SEO Optimized H1) */}
      <header className="py-20 px-6 text-center bg-gradient-to-b from-slate-800 to-slate-900">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
          Earn Money as a <span className="text-green-400">Smart Teen</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Join thousands of teenagers working on real projects for real companies. 
          Start your career before you graduate.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-white text-black px-8 py-3 rounded-lg font-bold">Start Earning</button>
          <button className="border border-slate-600 px-8 py-3 rounded-lg font-bold">Hire Talent</button>
        </div>
      </header>

      {/* 3. SMART FEATURE: EARNING CALCULATOR */}
      <section className="max-w-4xl mx-auto -mt-16 p-8 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-green-400">Potential Income Tracker</h2>
          <p className="text-slate-400">See how much you can earn based on your weekly commitment.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-slate-300 font-medium">Weekly Hours</label>
                <span className="text-green-400 font-bold">{hours} Hours</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="40" 
                value={hours} 
                onChange={(e) => setHours(Number(e.target.value))} 
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-400" 
              />
            </div>
            <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Skill Level</p>
              <p className="text-white font-semibold">Intermediate (₹500/hr average)</p>
            </div>
          </div>

          <div className="text-center py-10 bg-green-500/10 rounded-2xl border border-green-500/20">
            <p className="text-slate-400 uppercase text-xs font-black tracking-widest mb-2">Estimated Monthly Income</p>
            <p className="text-6xl font-black text-green-400">₹{(hours * rate * 4).toLocaleString()}</p>
            <p className="text-slate-500 text-sm mt-4">Based on market standards for teen projects</p>
          </div>
        </div>
      </section>

      {/* 4. SEO CONTENT SECTION */}
      <section className="max-w-6xl mx-auto py-24 px-6 grid md:grid-cols-3 gap-8 text-center">
        <div className="group p-8 hover:bg-slate-800 transition-colors rounded-2xl">
          <div className="text-4xl mb-4">🚀</div>
          <h3 className="text-xl font-bold mb-3">Real Experience</h3>
          <p className="text-slate-400">No more theoretical learning. Work on actual business problems and build a portfolio.</p>
        </div>
        <div className="group p-8 hover:bg-slate-800 transition-colors rounded-2xl">
          <div className="text-4xl mb-4">📜</div>
          <h3 className="text-xl font-bold mb-3">Verified Certificates</h3>
          <p className="text-slate-400">Every project you complete earns you a certificate recognized by industry leaders.</p>
        </div>
        <div className="group p-8 hover:bg-slate-800 transition-colors rounded-2xl">
          <div className="text-4xl mb-4">💰</div>
          <h3 className="text-xl font-bold mb-3">Safe Payments</h3>
          <p className="text-slate-400">Direct-to-bank payments specifically designed to be compliant for teenagers.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>© 2026 Funngro Revamp Project. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
};

export default FunngroTeenPage;