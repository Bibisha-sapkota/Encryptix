import React, { useState } from 'react';
import { ArrowLeft, Handshake, Building2, Megaphone, Code2, Send, CheckCircle } from 'lucide-react';

const PartnersPage = ({ onBack }) => {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setShowModal(false);
      setSubmitted(false);
      setEmail('');
      setCompany('');
      setMessage('');
      alert('Partnership request sent! We will get back to you within 24 hours.');
    }, 2000);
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

      {/* Hero */}
      <div className="relative overflow-hidden" style={{ minHeight: 380 }}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80')`,
          }}
        />
        {/* Dark overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/60" />
        
        {/* Hero Content */}
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 py-20 flex flex-col justify-center h-full min-h-[380px] text-left animate-fade-in-up">
          <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-wider mb-6 w-fit backdrop-blur-sm">
            <Handshake size={12} className="text-red-400" />
            <span>Partnership Program</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
            Let's build <span className="text-red-500">together.</span>
          </h1>
          <p className="text-gray-300 text-sm md:text-base max-w-xl leading-relaxed">
            Agencies, brands, and developers — the eRupai ecosystem grows through partnerships.
          </p>
        </div>
      </div>

      {/* Cards & CTA Area */}
      <div className="max-w-screen-xl mx-auto px-6 py-20 flex flex-col items-center">
        {/* 3-Column Partners Grid */}
        <div className="grid md:grid-cols-3 gap-6 w-full max-w-4xl text-left mb-16">
          {/* Card 1: Agencies */}
          <div className="group bg-white border border-gray-100 rounded-3xl p-8 shadow-lg shadow-gray-50 flex flex-col justify-between hover:scale-[1.03] hover:shadow-2xl hover:shadow-gray-200/80 hover:border-red-200 transition-all duration-300 min-h-[220px] animate-fade-in-up">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                <Building2 size={24} className="text-red-600" />
              </div>
              <h3 className="text-gray-900 font-black text-xl mb-2">Agencies</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Manage rosters of creators with dedicated dashboards and revenue tools.
              </p>
            </div>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setShowModal(true); }}
              className="text-red-600 font-semibold text-sm flex items-center gap-1.5"
            >
              <span className="group-hover:underline">Learn more</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Card 2: Brands */}
          <div className="group bg-red-600 rounded-3xl p-8 shadow-xl shadow-red-100/50 flex flex-col justify-between hover:scale-[1.03] hover:shadow-2xl hover:shadow-red-600/20 transition-all duration-300 min-h-[220px] animate-fade-in-up [animation-delay:150ms] opacity-0 [animation-fill-mode:forwards]">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                <Megaphone size={24} className="text-white" />
              </div>
              <h3 className="text-white font-black text-xl mb-2">Brands</h3>
              <p className="text-red-100 text-sm leading-relaxed mb-6">
                Reach engaged audiences through live sponsorships and virtual gifting drops.
              </p>
            </div>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setShowModal(true); }}
              className="text-white font-semibold text-sm flex items-center gap-1.5"
            >
              <span className="group-hover:underline">Get sponsored</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Card 3: Developers */}
          <div className="group bg-white border border-gray-100 rounded-3xl p-8 shadow-lg shadow-gray-50 flex flex-col justify-between hover:scale-[1.03] hover:shadow-2xl hover:shadow-gray-200/80 hover:border-red-200 transition-all duration-300 min-h-[220px] animate-fade-in-up [animation-delay:300ms] opacity-0 [animation-fill-mode:forwards]">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                <Code2 size={24} className="text-red-600" />
              </div>
              <h3 className="text-gray-900 font-black text-xl mb-2">Developers</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Ship on the eRupai SDK — streaming, gifting, and translation APIs.
              </p>
            </div>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setShowModal(true); }}
              className="text-red-600 font-semibold text-sm flex items-center gap-1.5"
            >
              <span className="group-hover:underline">View SDK docs</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>

        {/* Ready to Partner CTA Banner */}
        <div className="w-full max-w-4xl animate-fade-in-up [animation-delay:450ms] opacity-0 [animation-fill-mode:forwards]">
          <div className="rounded-3xl border-2 border-dashed border-red-200 p-10 text-center bg-red-50/40">
            <h3 className="text-2xl font-black text-gray-900 mb-2">Ready to partner?</h3>
            <p className="text-gray-500 text-sm mb-6">
              Drop us a note at <a href="mailto:partners@erupai.com" className="text-red-600 font-bold hover:underline">partners@erupai.com</a> and we'll set up an intro call.
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="bg-red-600 hover:bg-red-505 text-white font-bold text-sm px-8 py-3 rounded-full transition-all shadow-lg shadow-red-600/20 active:scale-95 hover:scale-105"
            >
              Request intro
            </button>
          </div>
        </div>
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 max-w-md w-full shadow-2xl animate-scale-up relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 text-xl font-bold"
            >
              ×
            </button>
            
            {submitted ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6 text-red-600">
                  <CheckCircle size={36} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Sent!</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Thank you for your interest in partnering with eRupai. Our team will review your application and follow up shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-2xl font-black text-gray-900 mb-1">Let's Partner</h3>
                  <p className="text-gray-500 text-xs">Fill out this quick form and we'll be in touch.</p>
                </div>
                
                <div className="space-y-1">
                  <label className="block text-gray-700 font-bold text-xs">Company Name</label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full bg-white border border-gray-150 rounded-xl px-4 py-2.5 text-sm text-gray-800 placeholder-gray-450 outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-gray-700 font-bold text-xs">Work Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full bg-white border border-gray-150 rounded-xl px-4 py-2.5 text-sm text-gray-800 placeholder-gray-450 outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-gray-700 font-bold text-xs">How would you like to partner?</label>
                  <textarea
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us a bit about your company and goals..."
                    rows="3"
                    className="w-full bg-white border border-gray-150 rounded-xl p-4 text-sm text-gray-800 placeholder-gray-450 outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-500 text-white font-bold text-sm py-3 rounded-xl transition-all shadow-lg shadow-red-600/20 active:scale-95"
                >
                  Send Partnership Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PartnersPage;
