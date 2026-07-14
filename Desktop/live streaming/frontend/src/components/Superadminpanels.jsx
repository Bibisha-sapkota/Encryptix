import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe, CheckCircle, Ban, Users, Building2, Radio, TrendingUp,
  Coins, Diamond, Zap, Search, Filter, MoreHorizontal, Wifi,
  ShieldOff, ShieldCheck, MapPin, Clock, AlertTriangle, X, Plus,
  Shield, Lock, CircleDollarSign, Banknote, Key, Settings,
  Sparkles, Headphones, ShieldAlert, FileText,
} from 'lucide-react';

/* ══════════════════════════════════════════════════════════════
   SIDEBAR NAV STRUCTURE
   ══════════════════════════════════════════════════════════════ */

// Top-level Super Admin sidebar items
export const superAdminNavItems = [
  { key: 'dashboard',            label: 'Country Dashboard',              icon: Shield },
  { key: 'country-management',   label: 'Country Management',             icon: Globe },
  { key: 'ip-geo',                label: 'IP & Geo Security',              icon: Shield },
  { key: 'access-control',        label: 'Access Control',                 icon: Lock },
  { key: 'currency-management',   label: 'Currency Management',            icon: CircleDollarSign },
  { key: 'banking-wallet',        label: 'Banking & Wallet Integration',   icon: Banknote },
  { key: 'login-control',         label: 'Country Login Control',          icon: Key },
  { key: 'agency-management',     label: 'Agency Management',              icon: Settings },
];

// Sub-items shown only when "Agency Management" is selected
export const agencyManagementSubItems = [
  { key: 'diamond-agency',        label: 'Diamond Agency',                 icon: Diamond },
  { key: 'coin-agency',           label: 'Coin Agency',                    icon: CircleDollarSign },
  { key: 'lock-unlock-controls',  label: 'Lock / Unlock Controls',         icon: Lock },
  { key: 'advertisement',         label: 'Advertisement & Sponsorship',    icon: Sparkles },
  { key: 'entertainment-content', label: 'Country Entertainment Content',  icon: Headphones },
  { key: 'fm-red-alert',          label: 'FM & Red Alert Module',          icon: AlertTriangle },
  { key: 'fraud-center',          label: 'Fraud Center (Country-wise)',    icon: ShieldAlert },
  { key: 'reports',               label: 'Reports',                        icon: FileText },
];

const agencyManagementMeta = {
  'diamond-agency':        { title: 'Diamond Agency',                description: 'Manage diamond package pricing, bonuses, limits, and store visibility for this country.' },
  'coin-agency':           { title: 'Coin Agency',                   description: 'Manage coin packages, auto-generation rules, and revenue-to-coin conversion for this country.' },
  'lock-unlock-controls':  { title: 'Lock / Unlock Controls',        description: 'Lock or unlock agencies, hosts, or specific wallet actions for this country.' },
  'advertisement':         { title: 'Advertisement & Sponsorship',   description: 'Manage sponsored placements, banner ads, and paid promotions shown in this country.' },
  'entertainment-content': { title: 'Country Entertainment Content', description: 'Curate live-streaming categories, gaming content, and featured creators for this country.' },
  'fm-red-alert':          { title: 'FM & Red Alert Module',         description: 'Configure fraud-monitoring thresholds and red-alert escalation rules for this country.' },
  'fraud-center':          { title: 'Fraud Center (Country-wise)',   description: 'Review flagged transactions, blocked accounts, and fraud trends specific to this country.' },
  'reports':               { title: 'Reports',                       description: 'Generate and export revenue, host, and agency performance reports for this country.' },
};

/* ══════════════════════════════════════════════════════════════
   DATA
   ══════════════════════════════════════════════════════════════ */

export const countryData = [
  { code: 'US', name: 'United States', currency: 'USD', language: 'English',    timezone: 'UTC-5',    region: 'Americas', tax: 8,  status: 'Active' },
  { code: 'NP', name: 'Nepal',          currency: 'NPR', language: 'Nepali',     timezone: 'UTC+5:45', region: 'APAC',     tax: 13, status: 'Active' },
  { code: 'IN', name: 'India',          currency: 'INR', language: 'Hindi',      timezone: 'UTC+5:30', region: 'APAC',     tax: 18, status: 'Active' },
  { code: 'ID', name: 'Indonesia',      currency: 'IDR', language: 'Bahasa',     timezone: 'UTC+7',    region: 'APAC',     tax: 11, status: 'Active' },
  { code: 'PH', name: 'Philippines',    currency: 'PHP', language: 'Filipino',   timezone: 'UTC+8',    region: 'APAC',     tax: 12, status: 'Active' },
  { code: 'AE', name: 'UAE',            currency: 'AED', language: 'Arabic',     timezone: 'UTC+4',    region: 'MENA',     tax: 5,  status: 'Active' },
  { code: 'SA', name: 'Saudi Arabia',   currency: 'SAR', language: 'Arabic',     timezone: 'UTC+3',    region: 'MENA',     tax: 15, status: 'Suspended' },
  { code: 'BR', name: 'Brazil',         currency: 'BRL', language: 'Portuguese', timezone: 'UTC-3',    region: 'LATAM',    tax: 17, status: 'Active' },
  { code: 'TR', name: 'Turkey',         currency: 'TRY', language: 'Turkish',    timezone: 'UTC+3',    region: 'EMEA',     tax: 20, status: 'Maintenance' },
  { code: 'EG', name: 'Egypt',          currency: 'EGP', language: 'Arabic',     timezone: 'UTC+2',    region: 'MENA',     tax: 14, status: 'Active' },
];

export const countryRanking = [
  { code: 'EG', name: 'Egypt',        revenue: 1885751 },
  { code: 'PH', name: 'Philippines',  revenue: 1747108 },
  { code: 'SA', name: 'Saudi Arabia', revenue: 1524700 },
  { code: 'AE', name: 'UAE',          revenue: 1349845 },
  { code: 'TR', name: 'Turkey',       revenue: 1297095 },
  { code: 'NP', name: 'Nepal',        revenue: 1251098 },
  { code: 'BR', name: 'Brazil',       revenue: 734298 },
  { code: 'ID', name: 'Indonesia',    revenue: 585123 },
];

export const fraudScoreByCountry = [
  { code: 'AE', name: 'UAE',          score: 99 },
  { code: 'IN', name: 'India',        score: 91 },
  { code: 'NP', name: 'Nepal',        score: 86 },
  { code: 'SA', name: 'Saudi Arabia', score: 86 },
  { code: 'EG', name: 'Egypt',        score: 85 },
  { code: 'PH', name: 'Philippines',  score: 82 },
  { code: 'TR', name: 'Turkey',       score: 52 },
  { code: 'ID', name: 'Indonesia',    score: 34 },
];

export const dashboardTopStats = [
  { label: 'Total Countries', value: '10',    icon: Globe,      color: '#3b82f6', bg: '#eff6ff' },
  { label: 'Active',          value: '8',     icon: CheckCircle,color: '#10b981', bg: '#ecfdf5' },
  { label: 'Suspended',       value: '1',     icon: Ban,        color: '#ef4444', bg: '#fef2f2' },
  { label: 'Country Heads',   value: '10',    icon: Users,      color: '#64748b', bg: '#f1f5f9' },
  { label: 'Agencies',        value: '382',   icon: Building2,  color: '#64748b', bg: '#f1f5f9' },
  { label: 'Hosts',           value: '25.1K', icon: Radio,      color: '#64748b', bg: '#f1f5f9' },
];

export const dashboardBottomStats = [
  { label: 'Users',           value: '2.2M',        icon: Users,      color: '#64748b', bg: '#f1f5f9' },
  { label: 'Revenue',         value: '$10,966,517', icon: TrendingUp, color: '#10b981', bg: '#ecfdf5' },
  { label: 'Coin Revenue',    value: '$3,411,185',  icon: Coins,      color: '#f59e0b', bg: '#fffbeb' },
  { label: 'Diamond Revenue', value: '$3,798,233',  icon: Diamond,    color: '#3b82f6', bg: '#eff6ff' },
  { label: 'Live Users',      value: '157.2K',      icon: Zap,        color: '#10b981', bg: '#ecfdf5' },
  { label: 'Online Hosts',    value: '2,206',       icon: Radio,      color: '#64748b', bg: '#f1f5f9' },
];

export const countryHeadsData = [
  { id: 'CH-01', name: 'Ravi Sharma',   country: 'United States', code: 'US', avatar: '🧑🏽', status: 'Active',    lastLogin: '2h ago', timezone: 'UTC-5',    lastIp: '203.85.83.42', agencies: 49 },
  { id: 'CH-02', name: 'Amit Kumar',    country: 'Nepal',         code: 'NP', avatar: '👩🏻', status: 'Active',    lastLogin: '2h ago', timezone: 'UTC+5:45', lastIp: '203.78.80.42', agencies: 45 },
  { id: 'CH-03', name: 'Sofia Alvarez', country: 'India',         code: 'IN', avatar: '👩🏼', status: 'Active',    lastLogin: '2h ago', timezone: 'UTC+5:30', lastIp: '203.73.78.42', agencies: 51 },
  { id: 'CH-04', name: 'Yuki Tanaka',   country: 'Indonesia',     code: 'ID', avatar: '👩🏻', status: 'Active',    lastLogin: '2h ago', timezone: 'UTC+7',    lastIp: '203.73.68.42', agencies: 35 },
  { id: 'CH-05', name: 'Aisha Rahman',  country: 'Philippines',   code: 'PH', avatar: '👩🏽', status: 'Active',    lastLogin: '2h ago', timezone: 'UTC+8',    lastIp: '203.80.72.42', agencies: 23 },
  { id: 'CH-06', name: 'Diego Silva',   country: 'UAE',           code: 'AE', avatar: '👩🏻', status: 'Active',    lastLogin: '2h ago', timezone: 'UTC+4',    lastIp: '203.65.69.42', agencies: 23 },
  { id: 'CH-07', name: 'Omar Farooq',   country: 'Saudi Arabia',  code: 'SA', avatar: '👩🏾', status: 'Suspended', lastLogin: '2h ago', timezone: 'UTC+3',    lastIp: '203.83.65.42', agencies: 45 },
  { id: 'CH-08', name: 'Priya Nair',    country: 'Brazil',        code: 'BR', avatar: '👨🏽', status: 'Active',    lastLogin: '2h ago', timezone: 'UTC-3',    lastIp: '203.66.82.42', agencies: 43 },
  { id: 'CH-09', name: 'Mateo Cruz',    country: 'Turkey',        code: 'TR', avatar: '👩🏻', status: 'Maintenance', lastLogin: '2h ago', timezone: 'UTC+3',  lastIp: '203.84.82.42', agencies: 49 },
];

export const ipGeoToggles = [
  { key: 'countryOnly',   label: 'Allow only country IPs', icon: Wifi,          desc: 'Restrict logins to IPs registered in the assigned country.' },
  { key: 'blockForeign',  label: 'Block foreign IPs',       icon: ShieldOff,     desc: 'Automatically reject access attempts from outside allowed regions.' },
  { key: 'vpnDetection',  label: 'VPN / Proxy detection',   icon: ShieldCheck,   desc: 'Flag and block traffic identified as VPN, proxy, or TOR exit nodes.' },
  { key: 'geoValidation', label: 'Geo-location validation', icon: MapPin,        desc: 'Cross-check device location against account country on every login.' },
  { key: 'tzVerification',label: 'Time zone verification',  icon: Clock,         desc: 'Verify device time zone matches the expected regional offset.' },
  { key: 'travelAlerts',  label: 'Impossible travel alerts',icon: AlertTriangle, desc: 'Warn when logins occur from distant locations in an implausible time window.' },
];

export const whitelistedIps = [
  { ip: '103.55.12.44', note: 'Added by Super Admin', tz: 'UTC+5:45' },
  { ip: '45.112.89.10', note: 'Added by Super Admin', tz: 'UTC+5:45' },
  { ip: '202.51.74.221', note: 'Added by Super Admin', tz: 'UTC+5:45' },
];

export const blacklistedIps = [
  { ip: '185.220.101.34', note: 'TOR exit · flagged 12 times' },
  { ip: '91.219.236.222', note: 'TOR exit · flagged 12 times' },
  { ip: '5.188.10.156',   note: 'TOR exit · flagged 12 times' },
];

/* ══════════════════════════════════════════════════════════════
   SHARED BITS
   ══════════════════════════════════════════════════════════════ */

const statusStyle = {
  Active: 'bg-emerald-100 text-emerald-700',
  Suspended: 'bg-red-100 text-red-700',
  Maintenance: 'bg-sky-100 text-sky-700',
};

const StatCard = ({ label, value, icon: Icon, color, bg }) => (
  <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: bg, color }}>
      <Icon size={18} />
    </div>
    <div className="text-2xl font-black text-slate-900">{value}</div>
    <div className="text-xs text-slate-500 mt-1">{label}</div>
  </div>
);

/* ══════════════════════════════════════════════════════════════
   1. DASHBOARD OVERVIEW  (stats + rankings)
   ══════════════════════════════════════════════════════════════ */

export const SuperAdminOverviewPanel = () => {
  const maxRevenue = Math.max(...countryRanking.map((c) => c.revenue));

  const scoreColor = (score) =>
    score >= 80 ? '#ef4444' : score >= 50 ? '#f59e0b' : '#10b981';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {dashboardTopStats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {dashboardBottomStats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Country Ranking */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900">Country Ranking</h3>
          <p className="text-sm text-slate-500 mt-0.5 mb-5">By total revenue</p>
          <div className="space-y-4">
            {countryRanking.map((c, i) => (
              <div key={c.code} className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 w-6">#{i + 1}</span>
                <span className="text-xs font-bold text-slate-500 w-6">{c.code}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-slate-800">{c.name}</span>
                    <span className="text-sm font-bold text-slate-900">${c.revenue.toLocaleString()}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-500"
                      style={{ width: `${(c.revenue / maxRevenue) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fraud Score by Country */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900">Fraud Score by Country</h3>
          <p className="text-sm text-slate-500 mt-0.5 mb-5">Higher = higher risk</p>
          <div className="space-y-4">
            {fraudScoreByCountry.map((c) => (
              <div key={c.code} className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-500 w-6">{c.code}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-slate-800">{c.name}</span>
                    <span className="text-sm font-bold" style={{ color: scoreColor(c.score) }}>{c.score}/100</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${c.score}%`, backgroundColor: scoreColor(c.score) }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════
   2. COUNTRY MANAGEMENT  (table)
   ══════════════════════════════════════════════════════════════ */

export const CountryManagementPanel = () => {
  const [search, setSearch] = useState('');
  const [countries, setCountries] = useState(countryData);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newCountry, setNewCountry] = useState({ code: '', name: '', currency: '', language: '', timezone: '', region: '', tax: '', status: 'Active' });

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase())
  );

  const cycleStatus = (code) => {
    const order = ['Active', 'Suspended', 'Maintenance'];
    setCountries((prev) => prev.map((c) => {
      if (c.code !== code) return c;
      const next = order[(order.indexOf(c.status) + 1) % order.length];
      return { ...c, status: next };
    }));
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Country Management</h3>
          <p className="text-sm text-slate-500 mt-0.5">Add, edit, activate, lock and configure every country</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country..."
              className="pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm w-56 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50">
            <Filter size={14} /> Filter
          </button>
          <button
            type="button"
            onClick={() => setAddModalOpen(true)}
            className="flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-600 transition"
          >
            <Plus size={14} /> Add Country
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {['Country', 'Code', 'Currency', 'Language', 'Time Zone', 'Region', 'Tax', 'Status', 'Actions'].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.code} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">
                  <span className="flex items-center gap-2 font-semibold text-slate-800">
                    <span className="text-xs font-bold text-slate-400">{c.code}</span> {c.name}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500">{c.code}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-600">{c.currency}</span>
                </td>
                <td className="px-4 py-3 text-sky-600 font-medium">{c.language}</td>
                <td className="px-4 py-3 text-slate-600">{c.timezone}</td>
                <td className="px-4 py-3 text-slate-600">{c.region}</td>
                <td className="px-4 py-3 text-slate-600">{c.tax}%</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => cycleStatus(c.code)}
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${statusStyle[c.status]}`}
                  >
                    {c.status}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500">
                    <MoreHorizontal size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {addModalOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60"
          >
            <div className="w-full max-w-xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Add New Country</h3>
                  <p className="text-sm text-slate-500 mt-1">Fill in the country details to add it to the management panel.</p>
                </div>
                <button onClick={() => setAddModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <X size={20} />
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCountry.code.trim() || !newCountry.name.trim()) return;
                  setCountries((prev) => [
                    { ...newCountry, tax: Number(newCountry.tax) || 0 },
                    ...prev,
                  ]);
                  setNewCountry({ code: '', name: '', currency: '', language: '', timezone: '', region: '', tax: '', status: 'Active' });
                  setAddModalOpen(false);
                }}
                className="space-y-4 p-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-700">
                    <span>Country Name</span>
                    <input
                      value={newCountry.name}
                      onChange={(e) => setNewCountry((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                      placeholder="India"
                      required
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    <span>Country Code</span>
                    <input
                      value={newCountry.code}
                      onChange={(e) => setNewCountry((prev) => ({ ...prev, code: e.target.value.toUpperCase() }))}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                      placeholder="IN"
                      required
                    />
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="space-y-2 text-sm text-slate-700">
                    <span>Currency</span>
                    <input
                      value={newCountry.currency}
                      onChange={(e) => setNewCountry((prev) => ({ ...prev, currency: e.target.value }))}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                      placeholder="USD"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    <span>Language</span>
                    <input
                      value={newCountry.language}
                      onChange={(e) => setNewCountry((prev) => ({ ...prev, language: e.target.value }))}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                      placeholder="English"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    <span>Timezone</span>
                    <input
                      value={newCountry.timezone}
                      onChange={(e) => setNewCountry((prev) => ({ ...prev, timezone: e.target.value }))}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                      placeholder="UTC+5:30"
                    />
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="space-y-2 text-sm text-slate-700">
                    <span>Region</span>
                    <input
                      value={newCountry.region}
                      onChange={(e) => setNewCountry((prev) => ({ ...prev, region: e.target.value }))}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                      placeholder="APAC"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    <span>Tax %</span>
                    <input
                      type="number"
                      value={newCountry.tax}
                      onChange={(e) => setNewCountry((prev) => ({ ...prev, tax: e.target.value }))}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                      placeholder="10"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    <span>Status</span>
                    <select
                      value={newCountry.status}
                      onChange={(e) => setNewCountry((prev) => ({ ...prev, status: e.target.value }))}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    >
                      <option value="Active">Active</option>
                      <option value="Suspended">Suspended</option>
                      <option value="Maintenance">Maintenance</option>
                    </select>
                  </label>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setAddModalOpen(false)}
                    className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-600">
                    Add Country
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════
   3. COUNTRY HEAD MANAGEMENT  (cards grid)
   ══════════════════════════════════════════════════════════════ */

export const CountryHeadsPanel = () => {
  const [heads, setHeads] = useState(countryHeadsData);
  const [notification, setNotification] = useState(null);

  const notify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  const setStatus = (id, status) => {
    setHeads((prev) => prev.map((h) => (h.id === id ? { ...h, status } : h)));
    notify(`Country head status updated to ${status}.`);
  };

  const remove = (id) => {
    setHeads((prev) => prev.filter((h) => h.id !== id));
    notify('Country head removed.');
  };

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-lg bg-sky-600 text-white font-semibold text-sm"
          >
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <h3 className="text-lg font-bold text-slate-900">Country Head Management</h3>
        <p className="text-sm text-slate-500 mt-0.5">Assign, replace, suspend, or remove country heads.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {heads.map((h) => (
          <div key={h.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-xl">{h.avatar}</div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{h.name}</p>
                  <p className="text-xs text-slate-500">{h.code} Country Head · {h.country}</p>
                </div>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusStyle[h.status]}`}>{h.status}</span>
            </div>

            <div className="space-y-1.5 text-xs mb-4">
              <div className="flex justify-between"><span className="text-slate-400">Last login</span><span className="font-semibold text-slate-700">{h.lastLogin} · {h.timezone}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Last IP</span><span className="font-semibold text-slate-700 font-mono">{h.lastIp}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Agencies managed</span><span className="font-semibold text-slate-700">{h.agencies}</span></div>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              <button onClick={() => notify(`Assign flow opened for ${h.name}.`)} className="px-2 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-slate-600 hover:bg-slate-50">Assign</button>
              <button onClick={() => notify(`Replace flow opened for ${h.name}.`)} className="px-2 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-slate-600 hover:bg-slate-50">Replace</button>
              <button onClick={() => setStatus(h.id, h.status === 'Suspended' ? 'Active' : 'Suspended')} className="px-2 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-slate-600 hover:bg-slate-50">
                {h.status === 'Suspended' ? 'Reinstate' : 'Suspend'}
              </button>
              <button onClick={() => remove(h.id)} className="px-2 py-1.5 rounded-lg border border-red-100 text-[11px] font-semibold text-red-500 hover:bg-red-50">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════
   3b. AGENCY MANAGEMENT  (sub-sidebar + content)
   ══════════════════════════════════════════════════════════════ */

export const AgencyManagementPanel = () => {
  const [subPanel, setSubPanel] = useState('diamond-agency');
  const active = agencyManagementMeta[subPanel];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-6">
      {/* Sub-sidebar */}
      <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm h-fit">
        <p className="text-xs uppercase tracking-[0.22em] text-slate-400 px-2 mb-3">Agency Management</p>
        <div className="space-y-1.5">
          {agencyManagementSubItems.map((item) => {
            const Icon = item.icon;
            const isActive = subPanel === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setSubPanel(item.key)}
                className={`w-full flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                  isActive ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className={`flex h-8 w-8 items-center justify-center rounded-xl flex-shrink-0 ${
                  isActive ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  <Icon size={15} />
                </span>
                <span className="leading-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Agency Management</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-1">{active.title}</h3>
        <p className="text-sm text-slate-500 mt-2 max-w-2xl">{active.description}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-5 border border-slate-100">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Status</p>
            <p className="text-lg font-bold text-slate-900 mt-2">Operational</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5 border border-slate-100">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Last Updated</p>
            <p className="text-lg font-bold text-slate-900 mt-2">Today</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5 border border-slate-100">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Next Action</p>
            <p className="text-lg font-bold text-slate-900 mt-2">Review Settings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════
   4. IP & GEO SECURITY
   ══════════════════════════════════════════════════════════════ */

export const IPGeoSecurityPanel = () => {
  const [toggles, setToggles] = useState({
    countryOnly: true, blockForeign: true, vpnDetection: true,
    geoValidation: true, tzVerification: true, travelAlerts: true,
  });
  const [whitelist, setWhitelist] = useState(whitelistedIps);
  const [blacklist] = useState(blacklistedIps);
  const [newIp, setNewIp] = useState('');

  const toggle = (key) => setToggles((prev) => ({ ...prev, [key]: !prev[key] }));

  const addToWhitelist = () => {
    if (!newIp.trim()) return;
    setWhitelist((prev) => [...prev, { ip: newIp.trim(), note: 'Added by Super Admin', tz: 'UTC+5:45' }]);
    setNewIp('');
  };

  const removeFromWhitelist = (ip) => setWhitelist((prev) => prev.filter((w) => w.ip !== ip));

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-900">IP & Geo Security</h3>
        <p className="text-sm text-slate-500 mt-0.5">Protect app access via IP and geolocation controls.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ipGeoToggles.map((t) => {
          const Icon = t.icon;
          return (
            <div key={t.key} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
                  <Icon size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{t.label}</p>
                </div>
              </div>
              <button
                onClick={() => toggle(t.key)}
                className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${toggles[t.key] ? 'bg-sky-500' : 'bg-slate-200'}`}
              >
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${toggles[t.key] ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Whitelist */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
          <h4 className="text-base font-bold text-slate-900">Whitelisted IPs</h4>
          <p className="text-xs text-slate-500 mt-0.5 mb-4">Special addresses that bypass geo checks</p>
          <div className="space-y-2 mb-4">
            {whitelist.map((w) => (
              <div key={w.ip} className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3">
                <div>
                  <p className="font-mono text-sm font-semibold text-slate-800">{w.ip}</p>
                  <p className="text-xs text-slate-400">{w.note} · {w.tz}</p>
                </div>
                <button onClick={() => removeFromWhitelist(w.ip)} className="text-xs font-bold text-red-500 hover:underline">Remove</button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={newIp}
              onChange={(e) => setNewIp(e.target.value)}
              placeholder="Add IP address..."
              className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
            <button onClick={addToWhitelist} className="px-4 py-2.5 rounded-xl bg-sky-500 text-white text-sm font-semibold hover:bg-sky-600 flex items-center gap-1.5">
              <Plus size={14} /> Whitelist
            </button>
          </div>
        </div>

        {/* Blacklist */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
          <h4 className="text-base font-bold text-slate-900">Blacklisted IPs</h4>
          <p className="text-xs text-slate-500 mt-0.5 mb-4">Suspicious IPs blocked platform-wide</p>
          <div className="space-y-2">
            {blacklist.map((b) => (
              <div key={b.ip} className="flex items-center justify-between rounded-xl border border-red-100 bg-red-50/60 px-4 py-3">
                <div>
                  <p className="font-mono text-sm font-semibold text-red-600">{b.ip}</p>
                  <p className="text-xs text-slate-400">{b.note}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-600 text-[10px] font-bold">Blocked</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};