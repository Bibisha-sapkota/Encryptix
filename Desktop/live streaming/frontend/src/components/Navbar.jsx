import React, { useState } from 'react';
import { Search, ChevronDown, LogIn, Menu, X, Shield, Diamond, CircleDollarSign, Users, ChevronRight, Globe, LayoutDashboard, Settings, ShieldCheck, Check, Key, CreditCard, Banknote, Lock, Package, TrendingUp, FileText, Video } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [agencyOpen, setAgencyOpen] = useState(false);
  const [countryHeadOpen, setCountryHeadOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [agencyMgmtOpen, setAgencyMgmtOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Live Streaming', href: '#streaming' },
    {
      label: 'Agency',
      dropdown: true,
      id: 'agency',
      children: [
        { label: 'Super Admin', href: '#agency' },
        { label: 'Diamond Agency', href: '#agency-diamond' },
        { label: 'Coin Agency', href: '#agency-coin' },
        { label: 'Agent Panel', href: '#agency-agent' }
      ]
    },
    { label: 'Gaming', href: '#gaming' },
    { label: 'Photo/Video', href: '#photo' },
    { label: 'Social ad Sponsor', href: '#sponsor' },
    {
      label: 'Privacy Policy',
      href: '#privacy',
      dropdown: true,
      id: 'privacy',
      children: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
    },
    { label: 'About', href: '#about' },
  ];

  return (
    <nav className="bg-red-600 w-full sticky top-0 z-50 shadow-lg">
      <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 min-w-fit">
          <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow">
            <span className="text-red-600 font-black text-lg leading-none">e</span>
          </div>
          <span className="text-white font-extrabold text-xl tracking-tight">
            e<span className="text-yellow-300">Rupai</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-1 ml-6">
          {navLinks.map((link) =>
            link.dropdown ? (
              <li key={link.label} className="relative group">
                <button
                  className="flex items-center gap-2 text-white text-sm font-medium px-3 py-2 rounded hover:bg-red-700 transition-colors cursor-pointer"
                  onClick={() => {
                    if (link.id === 'agency') {
                      setAgencyOpen(!agencyOpen);
                      setPrivacyOpen(false);
                    } else {
                      setPrivacyOpen(!privacyOpen);
                      setAgencyOpen(false);
                    }
                  }}
                >
                  {link.id === 'agency' && <Shield size={14} className="text-white/80" />}
                  {link.label}
                  <ChevronDown size={14} className={`transition-transform ${(link.id === 'agency' ? agencyOpen : privacyOpen) ? 'rotate-180' : ''}`} />
                </button>
                {((link.id === 'agency' ? false : privacyOpen)) && (
                  <div className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-xl py-1 w-44 z-50">
                    {link.children.map((c) => (
                      <a
                        key={c.label || c}
                        href={c.href || '#'}
                        onClick={() => {
                          setAgencyOpen(false);
                          setPrivacyOpen(false);
                        }}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                      >
                        {c.label || c}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-white text-sm font-medium px-3 py-2 rounded hover:bg-red-700 transition-colors block"
                >
                  {link.label}
                </a>
              </li>
            )
          )}
        </ul>

        {/* Search + Login */}
        <div className="hidden lg:flex items-center gap-2 ml-4">
          <div className="flex items-center bg-white/10 border border-white/30 rounded-full px-3 py-1.5 gap-2 backdrop-blur-sm">
            <Search size={14} className="text-white/70" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search eRupai"
              className="bg-transparent text-white placeholder-white/60 text-sm outline-none w-36"
            />
          </div>
          <button className="text-white hover:bg-red-700 p-2 rounded-full transition-colors">
            <LogIn size={18} />
          </button>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white hover:bg-white/90 hover:text-red-600 transition-all"
            onClick={() => {
              setAgencyOpen(true);
              setPrivacyOpen(false);
            }}
            title="Open Agency sidebar"
          >
            <Menu size={18} />
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMobileOpen((m) => !m)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-red-700 px-4 pb-4">
          {navLinks.map((link) => 
            link.dropdown ? (
              <div key={link.label} className="border-b border-red-600 py-2">
                <span className="block text-white text-sm font-semibold opacity-60 uppercase text-[10px] tracking-wider mb-1">
                  {link.label}
                </span>
                <div className="pl-3 space-y-1">
                  {link.children.map((c) => (
                    <a
                      key={c.label || c}
                      href={c.href || '#'}
                      className="block text-white/90 text-sm font-medium py-1.5 hover:text-yellow-300 transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      — {c.label || c}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="block text-white text-sm font-medium py-2 border-b border-red-600 hover:text-yellow-300 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            )
          )}
          <div className="flex items-center bg-white/10 border border-white/30 rounded-full px-3 py-1.5 gap-2 mt-3">
            <Search size={14} className="text-white/70" />
            <input
              placeholder="Search eRupai"
              className="bg-transparent text-white placeholder-white/60 text-sm outline-none w-full"
            />
          </div>
        </div>
      )}

      {/* Agency Sidebar Drawer */}
      <AnimatePresence>
        {agencyOpen && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setAgencyOpen(false)}
            />
            
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-80 max-w-full bg-white h-full shadow-2xl flex flex-col"
            >
              <div className="p-4 border-b border-slate-100 flex items-center justify-end">
                <button 
                  onClick={() => setAgencyOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
                <a href="#agency" onClick={() => {
                  setAgencyOpen(false);
                  setAdminOpen(false);
                }} className="flex items-center gap-4 p-4 rounded-xl hover:bg-red-50 group transition-colors">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                    <Shield size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-800 group-hover:text-red-600">Super Admin</h3>
                    <p className="text-xs text-slate-500">Global oversight & controls</p>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-red-600" />
                </a>

                <button
                  onClick={() => {
                    setAdminOpen(!adminOpen);
                    setCountryHeadOpen(false);
                  }}
                  className="flex w-full items-center gap-4 p-4 rounded-xl hover:bg-slate-50 group transition-colors text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-slate-700 group-hover:text-white transition-colors">
                    <Users size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-800 group-hover:text-slate-700">Admin</h3>
                    <p className="text-xs text-slate-500">Manage workflows, reports, and approvals</p>
                  </div>
                  <ChevronRight size={16} className={`text-slate-300 transition-transform ${adminOpen ? 'rotate-90' : ''}`} />
                </button>

                {adminOpen && (
                  <div className="ml-8 mt-2 space-y-1">
                    <a href="#agency-admin-dashboard" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 transition-colors">
                      <LayoutDashboard size={16} className="text-slate-700" />
                      <span className="text-sm text-slate-800">Admin Dashboard</span>
                    </a>
                    <a href="#agency-admin-approvals" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 transition-colors">
                      <FileText size={16} className="text-slate-700" />
                      <span className="text-sm text-slate-800">Approvals</span>
                    </a>
                    <a href="#agency-admin-reports" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 transition-colors">
                      <TrendingUp size={16} className="text-slate-700" />
                      <span className="text-sm text-slate-800">Reports</span>
                    </a>
                    <a href="#agency-admin-live" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 transition-colors">
                      <Video size={16} className="text-slate-700" />
                      <span className="text-sm text-slate-800">Live Streaming</span>
                    </a>
                  </div>
                )}

<button
  onClick={() => {
    setAgencyMgmtOpen(!agencyMgmtOpen);
    setAdminOpen(false);
    setCountryHeadOpen(false);
  }}
  className="flex w-full items-center gap-4 p-4 rounded-xl hover:bg-slate-50 group transition-colors text-left"
>
  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
    <LayoutDashboard size={20} />
  </div>
  <div className="flex-1">
    <h3 className="text-sm font-bold text-slate-800 group-hover:text-indigo-600">Agency Management</h3>
    <p className="text-xs text-slate-500">Manage agency requests & settings</p>
  </div>
  <ChevronRight size={16} className={`text-slate-300 transition-transform ${agencyMgmtOpen ? 'rotate-90' : ''}`} />
</button>
{agencyMgmtOpen && (
  <div className="ml-8 mt-2 space-y-1">
    <a href="#pending-requests" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 transition-colors">
      <Check size={16} className="text-slate-700" />
      <span className="text-sm text-slate-800">Pending Agency Requests</span>
    </a>
    <a href="#active-agencies" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 transition-colors">
      <Check size={16} className="text-slate-700" />
      <span className="text-sm text-slate-800">Active Agencies</span>
    </a>
    <a href="#agency-settings" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 transition-colors">
      <Check size={16} className="text-slate-700" />
      <span className="text-sm text-slate-800">Agency General Settings</span>
    </a>
    <a href="#agent-account-opening" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 transition-colors">
      <Check size={16} className="text-slate-700" />
      <span className="text-sm text-slate-800">Agent Account Opening</span>
    </a>
  </div>
)}
                {/* Country Head with submenu */}
                <div className="relative">
                  <button
                    onClick={() => setCountryHeadOpen(!countryHeadOpen)}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-emerald-50 group transition-colors w-full text-left"
                  >
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <Globe size={20} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-bold text-slate-800 group-hover:text-emerald-600">Country Head</h3>
                      <p className="text-xs text-slate-500">Manage regional operations</p>
                    </div>
                    <ChevronRight size={16} className="text-slate-300 group-hover:text-emerald-600" />
                  </button>
                  {countryHeadOpen && (
                    <div className="ml-8 mt-2 space-y-1">
                      <a href="#agency-country-dashboard" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-emerald-100 transition-colors">
                        <LayoutDashboard size={16} className="text-emerald-600" />
                        <span className="text-sm text-slate-800">Country Dashboard</span>
                      </a>
                      <a href="#agency-country-management" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-emerald-100 transition-colors">
                        <Settings size={16} className="text-emerald-600" />
                        <span className="text-sm text-slate-800">Country Management</span>
                      </a>
                      <a href="#agency-ip-geo" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-emerald-100 transition-colors">
                        <ShieldCheck size={16} className="text-emerald-600" />
                        <span className="text-sm text-slate-800">IP &amp; Geo Security</span>
                      </a>
                      <a href="#agency-access-control" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-emerald-100 transition-colors">
                        <Key size={16} className="text-emerald-600" />
                        <span className="text-sm text-slate-800">Access Control</span>
                      </a>
                      <a href="#agency-currency" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-emerald-100 transition-colors">
                        <CreditCard size={16} className="text-emerald-600" />
                        <span className="text-sm text-slate-800">Currency Management</span>
                      </a>
                      <a href="#agency-banking" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-emerald-100 transition-colors">
                        <Banknote size={16} className="text-emerald-600" />
                        <span className="text-sm text-slate-800">Banking &amp; Wallet Integration</span>
                      </a>
                      <a href="#agency-login-control" onClick={() => setAgencyOpen(false)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-emerald-100 transition-colors">
                        <Lock size={16} className="text-emerald-600" />
                        <span className="text-sm text-slate-800">Country Login Control</span>
                      </a>
                    </div>
                  )}
                </div>

                <a href="#agency-diamond" onClick={() => setAgencyOpen(false)} className="flex items-center gap-4 p-4 rounded-xl hover:bg-blue-50 group transition-colors">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Diamond size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-800 group-hover:text-blue-600">Diamond Agency</h3>
                    <p className="text-xs text-slate-500">Manage diamond packages</p>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-600" />
                </a>

                <a href="#agency-coin" onClick={() => setAgencyOpen(false)} className="flex items-center gap-4 p-4 rounded-xl hover:bg-yellow-50 group transition-colors">
                  <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white transition-colors">
                    <CircleDollarSign size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-800 group-hover:text-yellow-600">Coin Agency</h3>
                    <p className="text-xs text-slate-500">Manage coin generation</p>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-yellow-600" />
                </a>

                <a href="#agency-agent" onClick={() => setAgencyOpen(false)} className="flex items-center gap-4 p-4 rounded-xl hover:bg-purple-50 group transition-colors">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <Users size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-800 group-hover:text-purple-600">Agent Panel</h3>
                    <p className="text-xs text-slate-500">Manage hosts & performance</p>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-purple-600" />
                </a>
              </div>
              
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <div className="bg-red-600 rounded-xl p-4 text-white">
                  <h4 className="text-sm font-bold mb-1">Need help?</h4>
                  <p className="text-xs text-white/80 mb-3">Check our documentation for agency guidelines.</p>
                  <a href="#guide" onClick={() => setAgencyOpen(false)} className="inline-block bg-white text-red-600 text-xs font-bold px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">
                    Read Guide
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
