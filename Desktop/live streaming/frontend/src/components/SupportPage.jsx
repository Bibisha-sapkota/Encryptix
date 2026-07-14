import React, { useState } from 'react';
import { ArrowLeft, MessageSquare, Mail, PhoneCall, HelpCircle, Search, User, Video, Gift, CreditCard, Shield, Settings } from 'lucide-react';

const SupportPage = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery) {
      alert(`Searching for: "${searchQuery}"`);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Top Navbar */}
      <div className="bg-red-600 w-full z-50 shadow">
        <div className="max-w-screen-xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow">
              <span className="text-red-600 font-black text-base leading-none">e</span>
            </div>
            <span className="text-white font-extrabold text-lg tracking-tight">
              e<span className="text-yellow-300">Rupai</span>
            </span>
          </a>
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 border border-white/30 hover:border-white text-white text-xs font-semibold px-4 py-2 rounded-full transition-all bg-white/10"
          >
            <ArrowLeft size={14} /> Home
          </button>
        </div>
      </div>

      {/* Hero Banner Section */}
      <div className="bg-red-600 w-full text-white py-16 px-6 relative overflow-hidden text-center">
        {/* Background image overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-15 pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80')`,
          }}
        />
        {/* Background decorative accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-2xl pointer-events-none -ml-20 -mb-20" />

        <div className="relative z-10 max-w-screen-md mx-auto flex flex-col items-center animate-fade-in-up">
          {/* Help circle badge */}
          <div className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center mb-4 bg-white/5 shadow-inner">
            <HelpCircle size={22} className="text-white" />
          </div>

          <h1 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">
            Help Center
          </h1>
          <p className="text-red-100 text-xs md:text-sm mb-6 font-medium">
            Answers to hundreds of common questions.
          </p>

          {/* Centered Search Pill */}
          <form onSubmit={handleSearch} className="w-full max-w-md relative flex items-center bg-black/10 hover:bg-black/15 focus-within:bg-black/20 border border-white/10 rounded-full p-1 shadow-sm transition-all">
            <Search size={16} className="text-white/60 ml-4 mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="flex-1 bg-transparent text-white placeholder-white/50 text-xs md:text-sm outline-none py-2"
            />
          </form>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-screen-xl mx-auto px-6 py-16 flex flex-col items-center">
        {/* 6-Column Help Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl text-left mb-20 animate-fade-in-up [animation-delay:150ms] opacity-0 [animation-fill-mode:forwards]">
          
          {/* Category 1: Account */}
          <div
            onClick={() => alert('Opening Account articles...')}
            className="group bg-white border border-gray-100 rounded-3xl p-6 shadow-md shadow-gray-50/50 hover:shadow-xl hover:shadow-gray-250/20 hover:border-red-200 hover:scale-[1.02] transition-all duration-300 cursor-pointer flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-red-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <User size={18} className="text-red-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm md:text-base leading-snug">Account</h4>
              <p className="text-gray-400 text-xs mt-0.5">12 articles</p>
            </div>
          </div>

          {/* Category 2: Live streaming */}
          <div
            onClick={() => alert('Opening Live streaming articles...')}
            className="group bg-white border border-gray-100 rounded-3xl p-6 shadow-md shadow-gray-50/50 hover:shadow-xl hover:shadow-gray-250/20 hover:border-red-200 hover:scale-[1.02] transition-all duration-300 cursor-pointer flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-red-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <Video size={18} className="text-red-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm md:text-base leading-snug">Live streaming</h4>
              <p className="text-gray-400 text-xs mt-0.5">24 articles</p>
            </div>
          </div>

          {/* Category 3: Gifting & tips */}
          <div
            onClick={() => alert('Opening Gifting & tips articles...')}
            className="group bg-white border border-gray-100 rounded-3xl p-6 shadow-md shadow-gray-50/50 hover:shadow-xl hover:shadow-gray-250/20 hover:border-red-200 hover:scale-[1.02] transition-all duration-300 cursor-pointer flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-red-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <Gift size={18} className="text-red-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm md:text-base leading-snug">Gifting & tips</h4>
              <p className="text-gray-400 text-xs mt-0.5">9 articles</p>
            </div>
          </div>

          {/* Category 4: Payments & payouts */}
          <div
            onClick={() => alert('Opening Payments & payouts articles...')}
            className="group bg-white border border-gray-100 rounded-3xl p-6 shadow-md shadow-gray-50/50 hover:shadow-xl hover:shadow-gray-250/20 hover:border-red-200 hover:scale-[1.02] transition-all duration-300 cursor-pointer flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-red-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <CreditCard size={18} className="text-red-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm md:text-base leading-snug">Payments & payouts</h4>
              <p className="text-gray-400 text-xs mt-0.5">15 articles</p>
            </div>
          </div>

          {/* Category 5: Safety & moderation */}
          <div
            onClick={() => alert('Opening Safety & moderation articles...')}
            className="group bg-white border border-gray-100 rounded-3xl p-6 shadow-md shadow-gray-50/50 hover:shadow-xl hover:shadow-gray-250/20 hover:border-red-200 hover:scale-[1.02] transition-all duration-300 cursor-pointer flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-red-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <Shield size={18} className="text-red-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm md:text-base leading-snug">Safety & moderation</h4>
              <p className="text-gray-400 text-xs mt-0.5">8 articles</p>
            </div>
          </div>

          {/* Category 6: Settings */}
          <div
            onClick={() => alert('Opening Settings articles...')}
            className="group bg-white border border-gray-100 rounded-3xl p-6 shadow-md shadow-gray-50/50 hover:shadow-xl hover:shadow-gray-250/20 hover:border-red-200 hover:scale-[1.02] transition-all duration-300 cursor-pointer flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-red-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <Settings size={18} className="text-red-600" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm md:text-base leading-snug">Settings</h4>
              <p className="text-gray-400 text-xs mt-0.5">6 articles</p>
            </div>
          </div>

        </div>

        {/* Still Need Help: 3-Column Support Grid */}
        <div className="w-full max-w-4xl text-left border-t border-gray-100 pt-16 animate-fade-in-up [animation-delay:300ms] opacity-0 [animation-fill-mode:forwards]">
          <h3 className="text-2xl font-black text-gray-900 mb-8 text-center">Still need help?</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: Live chat */}
            <div className="group bg-red-600 rounded-3xl p-8 shadow-xl shadow-red-100/50 flex flex-col justify-between hover:scale-[1.03] hover:shadow-2xl hover:shadow-red-600/20 transition-all duration-300 min-h-[220px]">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                  <MessageSquare size={24} className="text-white" />
                </div>
                <h3 className="text-white font-black text-xl mb-2">Live chat</h3>
                <p className="text-red-100 text-sm leading-relaxed mb-6">
                  Chat with our team in-app, 24/7.
                </p>
              </div>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); alert('Opening Live Chat...'); }}
                className="text-white font-semibold text-sm flex items-center gap-1.5"
              >
                <span className="group-hover:underline">Open chat</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>

            {/* Card 2: Email */}
            <div className="group bg-white border border-gray-100 rounded-3xl p-8 shadow-lg shadow-gray-50 flex flex-col justify-between hover:scale-[1.03] hover:shadow-2xl hover:shadow-gray-200/80 hover:border-red-200 transition-all duration-300 min-h-[220px]">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  <Mail size={24} className="text-red-600" />
                </div>
                <h3 className="text-gray-900 font-black text-xl mb-2">Email</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  support@erupai.com — replies in 24h.
                </p>
              </div>
              <a
                href="mailto:support@erupai.com"
                className="text-red-600 font-semibold text-sm flex items-center gap-1.5"
              >
                <span className="group-hover:underline">Email us</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>

            {/* Card 3: Priority */}
            <div className="group bg-white border border-gray-100 rounded-3xl p-8 shadow-lg shadow-gray-50 flex flex-col justify-between hover:scale-[1.03] hover:shadow-2xl hover:shadow-gray-200/80 hover:border-red-200 transition-all duration-300 min-h-[220px]">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  <PhoneCall size={24} className="text-red-600" />
                </div>
                <h3 className="text-gray-900 font-black text-xl mb-2">Priority</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  For agencies and partners on paid plans.
                </p>
              </div>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); alert('Requesting priority support access...'); }}
                className="text-red-600 font-semibold text-sm flex items-center gap-1.5"
              >
                <span className="group-hover:underline">Request access</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
