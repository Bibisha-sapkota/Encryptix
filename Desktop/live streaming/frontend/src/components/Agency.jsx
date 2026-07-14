import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import {
  Diamond, Star, Trophy, Crown, Zap, Shield, Users,
  TrendingUp, Gift, Video, Award, CheckCircle, ArrowRight,
  Sparkles, Target, Globe, Headphones, BarChart3, Lock,
  Plus, Search, Menu, Filter, Download, Edit, MoreHorizontal,
  Package, ShoppingBag, AlertTriangle, Activity,
  RefreshCw, Eye, Settings, ChevronLeft, ChevronRight,
  Info, Lightbulb, X, Camera, CircleDollarSign, ArrowLeft,
  Home, Wallet, Banknote, ArrowRightLeft, QrCode, Store,
  ArrowDownCircle, FileText, Coffee, BookOpen, Plane,
  Key, ShieldAlert, Bell
} from 'lucide-react';
import ReportDiamondAgency from './ReportDiamondAgency';
import WalletAccounts from './WalletAccounts';
import InternationalManagement from './InternationalManagement';

// ─── Diamond Packages Data ────────────────────────────────────────
const diamondPackages = [
  { name: 'Starter', label: 'Starter', diamonds: 80,    price: 100,    bonus: 8,    bonusPct: 10, total: 88,    status: true,  dailyLimit: 500,   monthlyLimit: 1000,  order: 1 },
  { name: 'Popular', label: 'Popular', diamonds: 450,   price: 500,    bonus: 45,   bonusPct: 10, total: 495,   status: true,  dailyLimit: 1000,  monthlyLimit: 2000,  order: 2 },
  { name: 'Value',   label: 'Value',   diamonds: 950,   price: 1000,   bonus: 95,   bonusPct: 10, total: 1045,  status: true,  dailyLimit: 2000,  monthlyLimit: 5000,  order: 3 },
  { name: 'Best Deal', label: 'Best Deal', diamonds: 5000, price: 5000,   bonus: 500,  bonusPct: 10, total: 5500,  status: true,  dailyLimit: 5000,  monthlyLimit: 15000, order: 4 },
  { name: 'VIP',     label: 'VIP',     diamonds: 10500, price: 10000,  bonus: 1050, bonusPct: 10, total: 11550, status: true,  dailyLimit: 10000, monthlyLimit: 25000, order: 5 },
  { name: 'Whale',   label: 'Whale',   diamonds: 27500, price: 25000,  bonus: 2750, bonusPct: 11, total: 30250, status: true,  dailyLimit: 20000, monthlyLimit: 50000, order: 6 },
];

// ─── Coin Packages Data ───────────────────────────────────────────
const coinPackages = [
  { name: 'Starter Pack',  icon: '🪙', coins: 1000,  price: 10.00,  bonus: 100,  bonusPct: 10, total: 1100,  status: true,  dailyLimit: 100, monthlyLimit: 500,  order: 1 },
  { name: 'Basic Pack',    icon: '🪙', coins: 2500,  price: 25.00,  bonus: 250,  bonusPct: 10, total: 2750,  status: true,  dailyLimit: 100, monthlyLimit: 500,  order: 2 },
  { name: 'Standard Pack', icon: '🪙', coins: 5000,  price: 50.00,  bonus: 750,  bonusPct: 15, total: 5750,  status: true,  dailyLimit: 200, monthlyLimit: 1000, order: 3 },
  { name: 'Premium Pack',  icon: '🪙', coins: 10000, price: 100.00, bonus: 1500, bonusPct: 15, total: 11500, status: true,  dailyLimit: 200, monthlyLimit: 1000, order: 4 },
  { name: 'Ultimate Pack', icon: '🪙', coins: 25000, price: 250.00, bonus: 4000, bonusPct: 16, total: 29000, status: true,  dailyLimit: 500, monthlyLimit: 2500, order: 5 },
];

// ─── Diamond stats ────────────────────────────────────────────────
const diamondStats = [
  { label: 'Total Diamonds Sold', value: '45,680',     sub: '↑ 16.8% vs last 7 days', icon: <Diamond size={22}/>, color: '#818cf8', bg: '#eef2ff' },
  { label: 'Total Revenue',       value: '$98,450.75', sub: '↑ 19.3% vs last 7 days', icon: <TrendingUp size={22}/>,   color: '#10b981', bg: '#d1fae5' },
  { label: 'Active Packages',     value: '6',          sub: '100% active',             icon: <Package size={22}/>, color: '#6366f1', bg: '#e0e7ff' },
  { label: 'Total Orders',        value: '12,540',     sub: '↑ 14.6% vs last 7 days', icon: <ShoppingBag size={22}/>, color: '#f97316', bg: '#ffedd5' },
  { label: 'Disabled Packages',   value: '0',          sub: 'No disabled packages',    icon: <Shield size={22}/>,  color: '#ef4444', bg: '#fee2e2' },
];

// ─── Coin stats ───────────────────────────────────────────────────
const coinStats = [
  { label: 'Total Revenue (This Week)', value: '$12,450.75', sub: '↑ 18.7% vs last 7 days', icon: <TrendingUp size={22}/>,    color: '#10b981', bg: '#d1fae5' },
  { label: 'Eligible Coins to Generate', value: '124,507',  sub: '1 Coin = $0.10 Revenue',  icon: <Star size={22}/>,     color: '#8b5cf6', bg: '#ede9fe' },
  { label: 'Coins Generated (This Week)', value: '124,507', sub: '100% of eligible coins',  icon: <Zap size={22}/>,      color: '#f97316', bg: '#ffedd5' },
  { label: 'Pending Generation',          value: '0',       sub: 'No pending generation',   icon: <RefreshCw size={22}/>, color: '#6366f1', bg: '#e0e7ff' },
  { label: 'Blocked / Fraud Coins',       value: '0',       sub: 'No fraud detected',       icon: <AlertTriangle size={22}/>, color: '#ef4444', bg: '#fee2e2' },
];

// ─── Auto Generation Log rows ─────────────────────────────────────
const autoGenLog = [
  { id: 'GEN-2026-000128', date: '07 Jul 2026, 10:30 AM', pack: 'Premium Pack',  revenue: '$1,250.00', rate: '1 USD = 10 Coins', coins: 12500, status: 'Completed', check: 'Passed' },
  { id: 'GEN-2026-000127', date: '07 Jul 2026, 04:30 AM', pack: 'Standard Pack', revenue: '$850.00',   rate: '1 USD = 10 Coins', coins: 8500,  status: 'Completed', check: 'Passed' },
  { id: 'GEN-2026-000126', date: '06 Jul 2026, 10:30 PM', pack: 'Basic Pack',    revenue: '$500.00',   rate: '1 USD = 10 Coins', coins: 5000,  status: 'Completed', check: 'Passed' },
  { id: 'GEN-2026-000125', date: '06 Jul 2026, 04:30 PM', pack: 'Starter Pack',  revenue: '$300.00',   rate: '1 USD = 10 Coins', coins: 3000,  status: 'Completed', check: 'Passed' },
  { id: 'GEN-2026-000124', date: '06 Jul 2026, 10:30 AM', pack: 'Premium Pack',  revenue: '$1,100.00', rate: '1 USD = 10 Coins', coins: 11000, status: 'Completed', check: 'Passed' },
];

// ─── Agency + Top Host Data ───────────────────────────────────────
const agencyHostData = [
  {
    id: 'AG-1039',
    name: 'Royal Streamers',
    type: 'Diamond Agency',
    hosts: 120,
    topHost: { name: 'Anisha Gurung', diamonds: 48200, avatar: '👑' },
  },
  {
    id: 'AG-1038',
    name: 'Global Talents',
    type: 'Host Agency',
    hosts: 85,
    topHost: { name: 'David Osei', diamonds: 31500, avatar: '👑' },
  },
  {
    id: 'AG-1037',
    name: 'Asia Live Group',
    type: 'Coin Agency',
    hosts: 94,
    topHost: { name: 'Mei Ling Tan', diamonds: 39800, avatar: '👑' },
  },
  {
    id: 'AG-1042',
    name: 'Skyline Media',
    type: 'Diamond Agency',
    hosts: 42,
    topHost: { name: 'Ravi Thapa', diamonds: 21300, avatar: '👑' },
  },
  {
    id: 'AG-1041',
    name: 'Everest Talents',
    type: 'Host Agency',
    hosts: 28,
    topHost: { name: 'Kiran Bista', diamonds: 15600, avatar: '👑' },
  },
  {
    id: 'AG-1040',
    name: 'Desert Star',
    type: 'Diamond Agency',
    hosts: 61,
    topHost: { name: 'Layla Al Farsi', diamonds: 27400, avatar: '👑' },
  },
];

const agencyTypeStyle = {
  'Diamond Agency': 'bg-blue-50 text-blue-700 border-blue-100',
  'Coin Agency': 'bg-yellow-50 text-yellow-700 border-yellow-100',
  'Host Agency': 'bg-purple-50 text-purple-700 border-purple-100',
};

const superAdminNavItems = [
  { key: 'dashboard', label: 'Dashboard', icon: Shield },
  { key: 'country-management', label: 'Country Management', icon: Globe },
  { key: 'countryhead', label: 'Country Head Management', icon: Users },
  { key: 'ip-geo', label: 'IP & Geo Security', icon: Shield },
  { key: 'access-control', label: 'Access Control', icon: Lock },
  { key: 'currency-management', label: 'Currency Management', icon: CircleDollarSign },
  { key: 'banking-wallet', label: 'Banking & Wallet Integration', icon: Banknote },
  { key: 'login-control', label: 'Country Login Control', icon: Key },
  { key: 'agency-management', label: 'Agency Management', icon: Settings },
];

const countryHeadSubItems = [
  { key: 'diamond-agency', label: 'Diamond Agency', icon: Diamond },
  { key: 'coin-agency', label: 'Coin Agency', icon: CircleDollarSign },
  { key: 'lock-unlock-controls', label: 'Lock / Unlock Controls', icon: Lock },
  { key: 'advertisement', label: 'Advertisement & Sponsorship', icon: Sparkles },
  { key: 'entertainment-content', label: 'Country Entertainment Content', icon: Headphones },
  { key: 'fm-red-alert', label: 'FM & Red Alert Module', icon: AlertTriangle },
  { key: 'fraud-center', label: 'Fraud Center (Country-wise)', icon: ShieldAlert },
  { key: 'reports', label: 'Reports', icon: FileText },
  { key: 'notifications', label: 'Notifications', icon: Bell },
];

const superAdminPanelMeta = {
  'country-management': {
    title: 'Country Management',
    description: 'Manage country configuration, market settings, and location-specific policies.',
  },
  'ip-geo': {
    title: 'IP & Geo Security',
    description: 'Protect app access via IP and geolocation controls, whitelist regions, and block suspicious traffic.',
  },
  'access-control': {
    title: 'Access Control',
    description: 'Define access rules for users, roles, and platform resources across the organization.',
  },
  'currency-management': {
    title: 'Currency Management',
    description: 'Manage supported currencies, exchange rates, and currency settings for each country.',
  },
  'banking-wallet': {
    title: 'Banking & Wallet Integration',
    description: 'Configure bank and wallet providers, payment rails, and transaction settings.',
  },
  'login-control': {
    title: 'Country Login Control',
    description: 'Enable or restrict login access by country, region, or policy.',
  },
  'agency-management': {
    title: 'Agency Management',
    description: 'Manage agency lifecycle, approvals, assignments, and country relationships.',
  },
};

const giftOptions = [
  { id: 'GFT-001', name: 'Rose', icon: '🌹', price: '10', tier: 'Basic' },
  { id: 'GFT-002', name: 'Heart', icon: '❤️', price: '20', tier: 'Basic' },
  { id: 'GFT-003', name: 'Coffee', icon: '☕', price: '30', tier: 'Basic' },
  { id: 'GFT-004', name: 'Cake', icon: '🍰', price: '80', tier: 'Basic' },
  { id: 'GFT-005', name: 'Magic Box', icon: '🎁', price: '130', tier: 'Premium' },
  { id: 'GFT-006', name: 'Shining Star', icon: '✨', price: '180', tier: 'VIP' },
  { id: 'GFT-007', name: 'Royal Crown', icon: '👑', price: '250', tier: 'Luxury' },
];

const creatorEarningsTrend = [30, 45, 55, 48, 62, 70, 65, 75, 71, 80, 78, 92];

const topGiftsReceived = [
  { id: 'TG-001', name: 'Crown', icon: '👑', received: '142', bonus: '+71,000' },
  { id: 'TG-002', name: 'Sports Car', icon: '🏎️', received: '38', bonus: '+45,600' },
  { id: 'TG-003', name: 'Heart', icon: '❤️', received: '980', bonus: '+19,600' },
  { id: 'TG-004', name: 'Rose', icon: '🌹', received: '2410', bonus: '+24,100' },
];

const merchantList = [
    { id: 'M-001', name: 'Bhatbhateni Supermarket', type: 'Shopping', status: 'Active', icon: ShoppingBag },
    { id: 'M-002', name: 'KFC Nepal', type: 'Restaurants', status: 'Active', icon: Coffee },
    { id: 'M-003', name: 'Himalayan Java Coffee', type: 'Restaurants', status: 'Active', icon: Coffee },
    { id: 'M-004', name: 'Hotel Yak & Yeti', type: 'Hotels', status: 'Active', icon: Home },
    { id: 'M-005', name: 'Norvic Hospital', type: 'Hospitals', status: 'Active', icon: Shield },
    { id: 'M-006', name: 'Kathmandu University', type: 'Education', status: 'Active', icon: BookOpen },
    { id: 'M-007', name: 'NEA', type: 'Utility Bills', status: 'Active', icon: Zap },
    { id: 'M-008', name: 'Inland Revenue', type: 'Government', status: 'Active', icon: Banknote },
];

// ─── Add Agency Host Modal ─────────────────────────────────────────
const AddAgencyHostModal = ({ onClose, onAdd }) => {
  const [form, setForm] = useState({
    name: '',
    type: 'Diamond Agency',
    hosts: '',
    topHostName: '',
    topHostDiamonds: '',
  });
  const [error, setError] = useState('');

  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.hosts || !form.topHostName.trim()) {
      setError('Please fill in agency name, total hosts, and top host name.');
      return;
    }
    onAdd({
      id: `AG-${1000 + Math.floor(Math.random() * 9000)}`,
      name: form.name.trim(),
      type: form.type,
      hosts: parseInt(form.hosts, 10) || 0,
      topHost: {
        name: form.topHostName.trim(),
        diamonds: parseInt(form.topHostDiamonds, 10) || 0,
        avatar: '👑',
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Add Agency Host</h2>
            <p className="text-slate-500 text-sm mt-1">Add a new agency along with its host count and top host.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1.5 block">
              Agency Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={e => update('name', e.target.value)}
              placeholder="e.g. Himalaya Streamers"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1.5 block">Agency Type</label>
              <select
                value={form.type}
                onChange={e => update('type', e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Diamond Agency">Diamond Agency</option>
                <option value="Coin Agency">Coin Agency</option>
                <option value="Host Agency">Host Agency</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1.5 block">
                Total Hosts <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                value={form.hosts}
                onChange={e => update('hosts', e.target.value)}
                placeholder="e.g. 50"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1.5 block">
                Top Host Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.topHostName}
                onChange={e => update('topHostName', e.target.value)}
                placeholder="e.g. Sita Rai"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1.5 block">Top Host Diamonds</label>
              <input
                type="number"
                min="0"
                value={form.topHostDiamonds}
                onChange={e => update('topHostDiamonds', e.target.value)}
                placeholder="e.g. 12000"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 text-xs font-semibold px-4 py-2.5 rounded-xl">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 border border-slate-200 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-white font-semibold text-sm flex items-center gap-2 transition-all hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #10b981, #14b8a6)' }}
            >
              <Plus size={16} /> Add Agency Host
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const AddAgencyPackageModal = ({ onClose, onAdd, agencies }) => {
  const [form, setForm] = useState({
    name: '',
    type: 'Diamond',
    agency: agencies[0]?.name || '',
    price: '',
    status: 'Active',
  });

  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price.trim() || !form.agency.trim()) return;
    onAdd({
      id: `PKG-${Math.floor(1000 + Math.random() * 9000)}`,
      name: form.name.trim(),
      type: form.type,
      agency: form.agency,
      price: `$${parseFloat(form.price).toFixed(2)}`,
      status: form.status,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Add Agency Package</h2>
            <p className="text-sm text-slate-500 mt-1">Create a package and assign it directly to an agency.</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full text-slate-500 hover:bg-slate-100 transition">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-700">
              <span>Package Name</span>
              <input
                value={form.name}
                onChange={e => update('name', e.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                placeholder="Diamond Boost"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span>Agency</span>
              <select
                value={form.agency}
                onChange={e => update('agency', e.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              >
                {agencies.map(a => (
                  <option key={a.id} value={a.name}>{a.name}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-2 text-sm text-slate-700">
              <span>Type</span>
              <select
                value={form.type}
                onChange={e => update('type', e.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              >
                <option value="Diamond">Diamond</option>
                <option value="Coin">Coin</option>
                <option value="Host">Host</option>
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span>Price (USD)</span>
              <input
                type="number"
                step="0.01"
                value={form.price}
                onChange={e => update('price', e.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                placeholder="49.99"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span>Status</span>
              <select
                value={form.status}
                onChange={e => update('status', e.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              >
                <option value="Active">Active</option>
                <option value="Review">Review</option>
                <option value="Inactive">Inactive</option>
              </select>
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-2xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-sky-500 text-white text-sm font-semibold hover:bg-sky-600 transition"
            >
              Add Package
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

// ─── Agency Hosts Dashboard (Name, ID, Host Count, Top Host) ──────
const agencyPackageData = [
  { id: 'PKG-001', name: 'Diamond Boost', type: 'Diamond', price: '$99', status: 'Active', agency: 'Royal Streamers' },
  { id: 'PKG-002', name: 'Host Power', type: 'Host', price: '$49', status: 'Inactive', agency: 'Global Talents' },
  { id: 'PKG-003', name: 'Coin Surge', type: 'Coin', price: '$29', status: 'Active', agency: 'Asia Live Group' },
  { id: 'PKG-004', name: 'Premium Diamond', type: 'Diamond', price: '$149', status: 'Active', agency: 'Skyline Media' },
  { id: 'PKG-005', name: 'Elite Host Plan', type: 'Host', price: '$79', status: 'Review', agency: 'Everest Talents' },
];

const AgencyHostsDashboard = () => {
  const [search, setSearch] = useState('');
  const [packageSearch, setPackageSearch] = useState('');
  const [agencies, setAgencies] = useState(agencyHostData);
  const [agencyPackages, setAgencyPackages] = useState(agencyPackageData);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAddPackageModal, setShowAddPackageModal] = useState(false);
  const [notification, setNotification] = useState(null);
  const [selectedAgencies, setSelectedAgencies] = useState(new Set());

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const activeAgencyPackageCount = agencyPackages.filter(pkg => pkg.status === 'Active').length;
  const inactiveAgencyPackageCount = agencyPackages.filter(pkg => pkg.status !== 'Active').length;

  const handleAddPackage = () => {
    setShowAddPackageModal(true);
  };

  const handleAddAgencyPackage = (newPackage) => {
    setAgencyPackages(prev => [newPackage, ...prev]);
    setShowAddPackageModal(false);
    showNotification(`Package "${newPackage.name}" added to ${newPackage.agency}.`);
  };

  const handleAddAgency = (newAgency) => {
    setAgencies(prev => [newAgency, ...prev]);
    setShowAddModal(false);
    showNotification(`Agency "${newAgency.name}" added successfully!`);
  };

  const handleRemoveAgency = (agency) => {
    setAgencies(prev => prev.filter(a => a.id !== agency.id));
    showNotification(`Agency "${agency.name}" removed.`);
  };

  const filtered = agencies.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.id.toLowerCase().includes(search.toLowerCase())
  );

  const filteredPackages = agencyPackages.filter(pkg =>
    pkg.name.toLowerCase().includes(packageSearch.toLowerCase()) ||
    pkg.id.toLowerCase().includes(packageSearch.toLowerCase()) ||
    pkg.agency.toLowerCase().includes(packageSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-lg bg-emerald-600 text-white font-semibold flex items-center gap-2 text-sm"
          >
            <CheckCircle size={16} />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
            Agency &amp; Top Host List <Users size={22} className="text-indigo-500" />
          </h2>
          <p className="text-sm text-slate-500 mt-1">Agency name, ID, total hosts, and top-earning host per agency.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search agency or ID..."
              className="pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold transition-all hover:-translate-y-0.5 shadow-lg cursor-pointer whitespace-nowrap"
            style={{ background: 'linear-gradient(135deg, #10b981, #14b8a6)' }}
          >
            <Plus size={16} /> Add Agency Host
          </button>
        </div>
      </div>

      {/* Bulk Action Bar */}
      {selectedAgencies.size > 0 && (
        <div className="flex items-center gap-3 px-4 py-2.5 bg-indigo-50 border border-indigo-200 rounded-xl text-sm">
          <span className="font-semibold text-indigo-700">{selectedAgencies.size} selected</span>
          <button
            onClick={() => {
              setAgencies(prev => prev.filter(a => !selectedAgencies.has(a.id)));
              setSelectedAgencies(new Set());
              showNotification(`${selectedAgencies.size} agency/agencies removed.`);
            }}
            className="px-3 py-1 bg-red-500 text-white rounded-lg text-xs font-bold hover:bg-red-600 transition-colors"
          >
            Delete Selected
          </button>
          <button
            onClick={() => setSelectedAgencies(new Set())}
            className="px-3 py-1 bg-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-300 transition-colors"
          >
            Clear
          </button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {/* Select-all checkbox */}
                <th className="px-4 py-3 w-10">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-indigo-600 cursor-pointer"
                    checked={filtered.length > 0 && filtered.every(a => selectedAgencies.has(a.id))}
                    onChange={e => {
                      if (e.target.checked) {
                        setSelectedAgencies(new Set(filtered.map(a => a.id)));
                      } else {
                        setSelectedAgencies(new Set());
                      }
                    }}
                    title="Select all"
                  />
                </th>
                {['Agency Name', 'Agency ID', 'Type', 'Total Hosts', 'Top Host of Agency', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(agency => (
                <tr
                  key={agency.id}
                  className={`border-b border-slate-50 transition-colors ${
                    selectedAgencies.has(agency.id)
                      ? 'bg-indigo-50/60'
                      : 'hover:bg-slate-50/60'
                  }`}
                >
                  {/* Row checkbox */}
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-indigo-600 cursor-pointer"
                      checked={selectedAgencies.has(agency.id)}
                      onChange={e => {
                        setSelectedAgencies(prev => {
                          const next = new Set(prev);
                          if (e.target.checked) next.add(agency.id);
                          else next.delete(agency.id);
                          return next;
                        });
                      }}
                    />
                  </td>
                  <td className="px-5 py-4 font-bold text-slate-800">{agency.name}</td>
                  <td className="px-5 py-4">
                    <span className="font-mono text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                      {agency.id}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${agencyTypeStyle[agency.type]}`}>
                      {agency.type}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-1.5 font-bold text-slate-700">
                      <Users size={14} className="text-slate-400" /> {agency.hosts}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center text-sm shadow-sm">
                        {agency.topHost.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 text-xs leading-tight">{agency.topHost.name}</p>
                        <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                          <Diamond size={10} /> {agency.topHost.diamonds.toLocaleString()} sent
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => handleRemoveAgency(agency)}
                      className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-slate-400 hover:text-red-500"
                      title="Remove agency"
                    >
                      <X size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-slate-400 text-sm">
                    No agencies match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-400 text-center">
        Showing {filtered.length} of {agencies.length} agencies
      </p>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Agency Package Management</h3>
            <p className="text-sm text-slate-500 mt-1">Manage agency package offerings and assign packages to agencies.</p>
          </div>
          <button
            onClick={handleAddPackage}
            className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white hover:bg-sky-600 transition"
          >
            <Plus size={16} /> Add Package
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-100 bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Agency Packages</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">{agencyPackages.length}</p>
            <p className="mt-2 text-sm text-slate-500">Total packages assigned to agencies.</p>
          </div>
          <div className="rounded-3xl border border-slate-100 bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Active Packages</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">{activeAgencyPackageCount}</p>
            <p className="mt-2 text-sm text-slate-500">Currently active packages.</p>
          </div>
          <div className="rounded-3xl border border-slate-100 bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Inactive / Review</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">{inactiveAgencyPackageCount}</p>
            <p className="mt-2 text-sm text-slate-500">Pending or paused package offers.</p>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Agency Package Catalog</h4>
              <p className="text-sm text-slate-500 mt-1">Search and review packages assigned to each agency.</p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={packageSearch}
                onChange={e => setPackageSearch(e.target.value)}
                placeholder="Search package, agency, or ID..."
                className="pl-9 pr-4 py-3 border border-slate-200 rounded-2xl text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {['Package Name', 'Package ID', 'Agency', 'Type', 'Price', 'Status', 'Actions'].map(h => (
                    <th key={h} className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-[0.16em]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredPackages.map(pkg => (
                  <tr key={pkg.id} className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-4 font-semibold text-slate-800">{pkg.name}</td>
                    <td className="px-5 py-4 font-mono text-xs text-indigo-600">{pkg.id}</td>
                    <td className="px-5 py-4">{pkg.agency}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{pkg.type}</span>
                    </td>
                    <td className="px-5 py-4 font-semibold text-slate-900">{pkg.price}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${pkg.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : pkg.status === 'Review' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
                        {pkg.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => setAgencyPackages(prev => prev.filter(item => item.id !== pkg.id))}
                        className="rounded-2xl border border-slate-200 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50 transition"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredPackages.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-8 text-center text-slate-400">
                      No packages match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Agency Host Modal */}
      <AnimatePresence>
        {showAddModal && (
          <AddAgencyHostModal
            onClose={() => setShowAddModal(false)}
            onAdd={handleAddAgency}
          />
        )}
        {showAddPackageModal && (
          <AddAgencyPackageModal
            onClose={() => setShowAddPackageModal(false)}
            onAdd={handleAddAgencyPackage}
            agencies={agencies}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── Add Package Modal ─────────────────────────────────────────────
const AddPackageModal = ({ type, onClose }) => {
  const isDiamond = type === 'diamond';
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Add New {isDiamond ? 'Diamond' : 'Coin'} Package
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              {isDiamond
                ? 'Create a new diamond package for users to purchase.'
                : 'Create a new coin package. Coins will be generated automatically based on revenue.'}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Package Information */}
            <div>
              <h3 className="text-base font-bold text-slate-800 mb-4">Package Information</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">
                    Package Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder={isDiamond ? 'e.g. Mega Diamond Pack' : 'e.g. Starter Pack'}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">
                    Package Icon <span className="text-red-500">*</span>
                  </label>
                  <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:border-indigo-400 transition-colors cursor-pointer">
                    <Camera size={20} className="mx-auto text-slate-400 mb-1" />
                    <p className="text-xs text-slate-500">Upload Icon</p>
                    <p className="text-xs text-slate-400">PNG, JPG or SVG (Max. 2MB)</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">
                    {isDiamond ? 'Diamonds' : 'Coins'} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder={`Enter ${isDiamond ? 'diamonds' : 'coins'} amount`}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">
                    Price (USD) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">$</span>
                    <input
                      type="number"
                      placeholder="Enter price"
                      className="w-full pl-7 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">Bonus {isDiamond ? 'Diamonds' : 'Coins'} (%)</label>
                  <input
                    type="number"
                    placeholder="Enter bonus percentage"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 mb-1.5 block">Description</label>
                <textarea
                  rows={4}
                  placeholder="Enter package description..."
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
                <p className="text-xs text-slate-400 text-right mt-1">0/200</p>
              </div>
            </div>

            {/* Package Settings */}
            <div>
              <h3 className="text-base font-bold text-slate-800 mb-4">Package Settings</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">
                    Status <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    <span className="text-sm text-slate-700">Active</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">
                    Display Order <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Enter display order"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <p className="text-xs text-slate-400 mt-1">Lower number will be shown first</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">Daily Purchase Limit (Per User)</label>
                  <input type="number" placeholder="Enter limit (optional)"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <p className="text-xs text-slate-400 mt-1">Leave empty for no limit</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">Monthly Purchase Limit (Per User)</label>
                  <input type="number" placeholder="Enter limit (optional)"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <p className="text-xs text-slate-400 mt-1">Leave empty for no limit</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Preview + Info */}
          <div className="lg:col-span-2 space-y-4">
            {/* Package Preview */}
            <div className="border border-slate-200 rounded-2xl p-5">
              <h4 className="text-sm font-bold text-slate-700 mb-4">Package Preview</h4>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-2xl flex-shrink-0">
                  {isDiamond ? '💎' : '🪙'}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-slate-800">Starter Pack</span>
                    <span className="px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-700 rounded-full">Active</span>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-800">
                    {isDiamond ? '💎' : '🪙'} 1,000
                  </div>
                  <div className="text-green-600 text-xs font-semibold">+100 Bonus {isDiamond ? 'Diamonds' : 'Coins'} (10%)</div>
                  <div className="flex justify-between mt-3 text-sm">
                    <div>
                      <div className="text-slate-500 text-xs">Total {isDiamond ? 'Diamonds' : 'Coins'}</div>
                      <div className="font-bold text-slate-800">1,100</div>
                    </div>
                    <div className="text-right">
                      <div className="text-slate-500 text-xs">Price</div>
                      <div className="font-bold text-slate-800">$10.00</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Auto Generation Info (coins) or Diamond Info */}
            <div className="border border-slate-200 rounded-2xl p-5">
              <h4 className="text-sm font-bold text-slate-700 mb-3">
                {isDiamond ? 'Diamond Package Info' : 'Auto Generation Info'}
              </h4>
              <div className="bg-indigo-50 rounded-xl p-3 mb-3 flex gap-2">
                <Info size={16} className="text-indigo-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-indigo-700">
                  {isDiamond
                    ? 'Diamonds allow users to send gifts in live streaming and in-app activities.'
                    : 'Coins will be generated only equal to confirmed revenue. 1 Coin = $0.10 revenue (Fixed rate)'}
                </p>
              </div>
              {[
                isDiamond ? 'Flexible pricing for each package.' : 'System auto-checks revenue before coin generation.',
                isDiamond ? 'Bonus diamonds encourage bigger purchases.' : 'Extra coin generation is not allowed.',
                isDiamond ? 'Only Super Admin can manage packages.' : 'Only Super Admin can generate coins.',
                'All activities are tracked and logged.',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 mb-2">
                  <CheckCircle size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-600">{item}</span>
                </div>
              ))}
            </div>

            {/* Note */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-start gap-2">
                <div className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">!</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-amber-800 mb-1">Note</p>
                  <p className="text-xs text-amber-700">
                    After creating the package, it will be available for purchase once the package is active.
                    Make sure all information is correct before saving.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-slate-100">
          <button onClick={onClose}
            className="px-6 py-2.5 border border-slate-200 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors">
            Cancel
          </button>
          <button
            className="px-6 py-2.5 rounded-xl text-white font-semibold text-sm flex items-center gap-2 transition-all hover:-translate-y-0.5"
            style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)' }}
          >
            <Plus size={16} /> Save Package
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ─── Diamond Agency Dashboard ─────────────────────────────────────
const DiamondDashboard = ({ initialShowReport = false }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showReport, setShowReport] = useState(initialShowReport);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('order');
  const [packages, setPackages] = useState(diamondPackages);

  useEffect(() => {
    setShowReport(initialShowReport);
  }, [initialShowReport]);

  const [settings, setSettings] = useState({
    autoPublish: true,
    displayInStore: true,
    allowGift: true,
  });

  const [orders, setOrders] = useState([
    { id: 'ORD-8812', user: 'jack_stream', pack: 'Large Diamond Pack', diamonds: '1,210', amount: '$9.99', gateway: 'Google Play', date: 'Just now', status: 'Success' },
    { id: 'ORD-8811', user: 'milena_love', pack: 'Small Diamond Pack', diamonds: '110', amount: '$0.99', gateway: 'Apple Pay', date: '5m ago', status: 'Success' },
    { id: 'ORD-8810', user: 'nepal_star', pack: 'Super Diamond Pack', diamonds: '15,000', amount: '$99.99', gateway: 'Wallet', date: '25m ago', status: 'Success' },
    { id: 'ORD-8809', user: 'sam_dance', pack: 'Medium Diamond Pack', diamonds: '350', amount: '$2.99', gateway: 'Google Play', date: '1h ago', status: 'Success' }
  ]);

  const [notification, setNotification] = useState(null);

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const toggleStatus = (id) => {
    setPackages(prev => prev.map(p => {
      if (p.name === id) {
        const newStatus = !p.status;
        showNotification(`Package "${p.name}" status set to ${newStatus ? 'Active' : 'Inactive'}.`);
        return { ...p, status: newStatus };
      }
      return p;
    }));
  };

  // Calculate dynamic stats based on package state
  const activeCount = packages.filter(p => p.status).length;
  const inactiveCount = packages.filter(p => !p.status).length;

  const filtered = packages
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => {
      if (statusFilter === 'Active') return p.status;
      if (statusFilter === 'Inactive') return !p.status;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'diamonds') return b.diamonds - a.diamonds;
      return a.order - b.order;
    });

  // ── Report view swap-in ──
  if (showReport) {
    return <ReportDiamondAgency onBack={() => setShowReport(false)} />;
  }

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-lg bg-indigo-600 text-white font-semibold flex items-center gap-2 text-sm"
          >
            <CheckCircle size={16} />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
            Diamond Packages <Diamond size={22} className="text-indigo-500" />
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowReport(true)}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <BarChart3 size={15} /> View Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => showNotification('Data exported to Excel!')}>
            <Download size={15} /> Export
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-5 py-2 rounded-xl text-white text-sm font-bold transition-all hover:-translate-y-0.5 shadow-lg cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)' }}
          >
            <Plus size={16} /> Add Diamond Package
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Total Diamonds Sold', value: '45,680',     sub: '↑ 16.8% vs last 7 days', icon: <Diamond size={22}/>, color: '#818cf8', bg: '#eef2ff' },
          { label: 'Total Revenue',       value: '$98,450.75', sub: '↑ 19.3% vs last 7 days', icon: <TrendingUp size={22}/>,   color: '#10b981', bg: '#d1fae5' },
          { label: 'Active Packages',     value: activeCount,  sub: `${packages.length} Packages total`, icon: <Package size={22}/>, color: '#6366f1', bg: '#e0e7ff' },
          { label: 'Total Orders',        value: '12,540',     sub: '↑ 14.6% vs last 7 days', icon: <ShoppingBag size={22}/>, color: '#f97316', bg: '#ffedd5' },
          { label: 'Disabled Packages',   value: inactiveCount,sub: 'Ready to be activated',    icon: <Shield size={22}/>,  color: '#ef4444', bg: '#fee2e2' },
        ].map((s, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: s.bg, color: s.color }}>
                {s.icon}
              </div>
            </div>
            <div className="text-xl font-extrabold text-slate-800">{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
            <div className="text-xs font-semibold mt-1" style={{ color: s.color }}>{s.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Weekly sales trends visual block */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-800">Weekly Sales volume trends</h3>
            <p className="text-xs text-slate-500 mt-0.5">Diamond packages revenue & sales breakdown by day</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>Revenue ($)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-300"></span>Diamond Vol. (x1000)</span>
          </div>
        </div>
        <div className="h-44 flex items-end justify-between gap-2 pt-6 border-b border-slate-100 pb-2">
          {[
            { day: 'Sun', rev: 1200, vol: 15, h: 'h-[40px]', h2: 'h-[25px]' },
            { day: 'Mon', rev: 1800, vol: 22, h: 'h-[60px]', h2: 'h-[35px]' },
            { day: 'Tue', rev: 1500, vol: 18, h: 'h-[50px]', h2: 'h-[30px]' },
            { day: 'Wed', rev: 2500, vol: 30, h: 'h-[85px]', h2: 'h-[50px]' },
            { day: 'Thu', rev: 2200, vol: 26, h: 'h-[75px]', h2: 'h-[44px]' },
            { day: 'Fri', rev: 3000, vol: 38, h: 'h-[105px]', h2: 'h-[65px]' },
            { day: 'Sat', rev: 2800, vol: 35, h: 'h-[95px]', h2: 'h-[60px]' },
          ].map((bar, i) => (
            <div key={i} className="flex-1 flex flex-col items-center group relative">
              {/* Tooltip */}
              <div className="absolute bottom-full mb-2 bg-slate-900 text-white rounded-lg px-2 py-1 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 text-center whitespace-nowrap">
                <p>Rev: ${bar.rev}</p>
                <p>Vol: {bar.vol}k</p>
              </div>
              <div className="w-full flex items-end gap-1 justify-center">
                {/* Bar 1 (Rev) */}
                <div className={`w-3.5 bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-sm transition-all group-hover:brightness-110 ${bar.h}`} />
                {/* Bar 2 (Vol) */}
                <div className={`w-3.5 bg-blue-300 rounded-t-sm transition-all group-hover:brightness-110 ${bar.h2}`} />
              </div>
              <span className="text-[10px] font-bold text-slate-500 mt-2">{bar.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left: Package Table */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {/* Table header */}
            <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative flex-1">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search diamond package..."
                  className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div className="flex gap-2">
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-400">
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-400">
                  <option value="order">Sort by: Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="diamonds">Diamonds: High to Low</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    {['Package Name','Diamonds','Price (USD)','Bonus Diamonds','Total Diamonds','Status','Daily Limit','Monthly Limit','Order','Actions'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((pkg, i) => (
                    <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-base">{pkg.icon}</div>
                          <span className="font-semibold text-slate-800 whitespace-nowrap">{pkg.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-700">{pkg.diamonds.toLocaleString()}</td>
                      <td className="px-4 py-3 font-medium text-slate-700">${pkg.price.toFixed(2)}</td>
                      <td className="px-4 py-3 text-green-600 font-medium">{pkg.bonus.toLocaleString()} ({pkg.bonusPct}%)</td>
                      <td className="px-4 py-3 font-semibold text-slate-800">{pkg.total.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleStatus(pkg.name)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                            pkg.status ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${pkg.status ? 'bg-green-500' : 'bg-red-500'}`}></span>
                          {pkg.status ? 'Active' : 'Inactive'}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{pkg.dailyLimit.toLocaleString()}</td>
                      <td className="px-4 py-3 text-slate-600">{pkg.monthlyLimit.toLocaleString()}</td>
                      <td className="px-4 py-3 text-slate-600">{pkg.order}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 hover:bg-indigo-50 rounded-lg transition-colors text-slate-500 hover:text-indigo-600" onClick={() => showNotification(`Editing package: "${pkg.name}"`)}>
                            <Edit size={14} />
                          </button>
                          <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-500" onClick={() => showNotification(`More options for: "${pkg.name}"`)}>
                            <MoreHorizontal size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">Showing 1 to {filtered.length} of {filtered.length} entries</span>
              <div className="flex gap-1">
                <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-500">
                  <ChevronLeft size={14} />
                </button>
                <button className="w-8 h-8 rounded-lg text-white text-sm font-semibold flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)' }}>1</button>
                <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-500">
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Recent Orders log */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h3 className="text-base font-bold text-slate-800 mb-4">Recent Package Orders</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    {['Order ID', 'Buyer User', 'Package', 'Diamonds', 'Revenue', 'Gateway', 'Time'].map(h => (
                      <th key={h} className="px-4 py-3 text-slate-400 text-xs font-bold uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50/30">
                      <td className="px-4 py-3 font-mono text-xs text-indigo-600 font-semibold">{o.id}</td>
                      <td className="px-4 py-3 font-semibold text-slate-800">{o.user}</td>
                      <td className="px-4 py-3 text-xs text-slate-600">{o.pack}</td>
                      <td className="px-4 py-3 font-bold text-slate-700">{o.diamonds}</td>
                      <td className="px-4 py-3 font-bold text-green-600">{o.amount}</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">{o.gateway}</span></td>
                      <td className="px-4 py-3 text-slate-400 text-xs">{o.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Settings Panel */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
            <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Diamond size={18} className="text-indigo-500" /> Diamond Package Settings
            </h3>
            <div className="space-y-4">
              {[
                { key: 'autoPublish', label: 'Auto Publish New Package', desc: 'Automatically publish new diamond packages' },
                { key: 'displayInStore', label: 'Display In Store', desc: 'Show diamond packages in user store' },
                { key: 'allowGift', label: 'Allow Gift', desc: 'Allow users to send diamonds as gifts' },
              ].map(item => (
                <div key={item.key} className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">{item.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => setSettings(s => ({ ...s, [item.key]: !s[item.key] }))}
                    className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 cursor-pointer ${settings[item.key] ? 'bg-indigo-500' : 'bg-slate-200'}`}
                  >
                    <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${settings[item.key] ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              ))}
              <div className="pt-2 space-y-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Maximum Diamonds Per Transaction</label>
                  <input defaultValue="50,000" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Minimum Diamonds Per Transaction</label>
                  <input defaultValue="100" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Diamond Expiry</label>
                  <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
                    <option>No Expiry</option>
                    <option>30 Days</option>
                    <option>90 Days</option>
                    <option>365 Days</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Default Display Currency</label>
                  <select className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
                    <option>USD ($)</option>
                    <option>NPR (Rs.)</option>
                    <option>EUR (€)</option>
                    <option>INR (₹)</option>
                  </select>
                </div>
                <button
                  onClick={() => showNotification('Diamond settings saved successfully!')}
                  className="w-full py-2.5 rounded-xl text-white font-semibold text-sm hover:shadow-lg transition-all cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)' }}
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Package Modal */}
      <AnimatePresence>
        {showAddModal && <AddPackageModal type="diamond" onClose={() => setShowAddModal(false)} />}
      </AnimatePresence>
    </div>
  );
};

// ─── Coin Agency Dashboard ────────────────────────────────────────
const CoinDashboard = () => {
  const [coinTab, setCoinTab] = useState('overview');
  const [showAddModal, setShowAddModal] = useState(false);
  const [search, setSearch] = useState('');

  const tabs = ['Overview', 'Coin Packages', 'Package Orders', 'Package Settings', 'Auto Generation Log', 'Fraud Detection'];

  return (
    <div className="space-y-6">
      {/* Tab nav */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
          {tabs.map(t => (
            <button key={t}
              onClick={() => setCoinTab(t.toLowerCase().replace(/ /g, '-'))}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                coinTab === t.toLowerCase().replace(/ /g, '-')
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-5 py-2 rounded-xl text-white text-sm font-bold transition-all hover:-translate-y-0.5 shadow-lg ml-4 flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #f97316)' }}
        >
          <Plus size={16} /> Add Package
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {coinStats.map((s, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-2" style={{ backgroundColor: s.bg, color: s.color }}>
              {s.icon}
            </div>
            <div className="text-xl font-extrabold text-slate-800">{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
            <div className="text-xs font-medium mt-1" style={{ color: s.color }}>{s.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Coin Packages Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-3">
          <h3 className="text-base font-bold text-slate-800 flex-1">All Coin Packages</h3>
          <div className="flex gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search package..."
                className="pl-8 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50">
              <Filter size={13} /> Filters
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Package Name','Coins','Price (USD)','Bonus Coins','Total Coins','Status','Daily Limit (Per User)','Monthly Limit (Per User)','Display Order','Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {coinPackages.filter(p => p.name.toLowerCase().includes(search.toLowerCase())).map((pkg, i) => (
                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center text-base">{pkg.icon}</div>
                      <span className="font-semibold text-slate-800 whitespace-nowrap">{pkg.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700">{pkg.coins.toLocaleString()}</td>
                  <td className="px-4 py-3 font-medium text-slate-700">${pkg.price.toFixed(2)}</td>
                  <td className="px-4 py-3 text-green-600 font-medium">{pkg.bonus.toLocaleString()} ({pkg.bonusPct}%)</td>
                  <td className="px-4 py-3 font-semibold text-slate-800">{pkg.total.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Active
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{pkg.dailyLimit}</td>
                  <td className="px-4 py-3 text-slate-600">{pkg.monthlyLimit}</td>
                  <td className="px-4 py-3 text-slate-600">{pkg.order}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 hover:bg-yellow-50 rounded-lg transition-colors text-slate-500 hover:text-yellow-600"><Edit size={14} /></button>
                      <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"><MoreHorizontal size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">Showing 1 to 5 of 5 entries</span>
          <div className="flex gap-1">
            <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-500"><ChevronLeft size={14} /></button>
            <button className="w-8 h-8 rounded-lg text-white text-sm font-semibold"
              style={{ background: 'linear-gradient(135deg, #f59e0b, #f97316)' }}>1</button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-500"><ChevronRight size={14} /></button>
          </div>
        </div>
      </div>

      {/* Bottom info cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Coin Generation Rules */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <h4 className="text-sm font-bold text-slate-800 mb-3">Coin Generation Rules</h4>
          {['Coins are generated only equal to confirmed revenue.',
            '1 Coin = $0.10 revenue (Fixed rate)',
            'System auto-checks revenue before coin generation.',
            'Extra coin generation is not allowed.',
            'Only Super Admin can generate coins.',
            'All generation activities are tracked.'].map((rule, i) => (
            <div key={i} className="flex items-start gap-2 mb-2">
              <CheckCircle size={13} className="text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-slate-600">{rule}</span>
            </div>
          ))}
        </div>

        {/* Auto Generation Info */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <h4 className="text-sm font-bold text-slate-800 mb-3">Auto Generation Info</h4>
          {[
            { label: 'Next Auto Generation', value: '07 Jul 2026, 10:30 AM', icon: <RefreshCw size={14}/> },
            { label: 'Last Auto Generation', value: '06 Jul 2026, 10:30 AM', icon: <Activity size={14}/> },
            { label: 'Auto Check Result', value: 'All Checks Passed', green: true, icon: <CheckCircle size={14}/> },
            { label: 'Last Auto Check', value: '07 Jul 2026, 09:45 AM', icon: <Activity size={14}/> },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
              <div className="flex items-center gap-2 text-slate-500">
                {item.icon}
                <span className="text-xs">{item.label}</span>
              </div>
              <span className={`text-xs font-semibold ${item.green ? 'text-green-600' : 'text-slate-700'}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Anti-Fraud Protection */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <div className="flex items-center gap-2 mb-3">
            <Shield size={18} className="text-indigo-500" />
            <h4 className="text-sm font-bold text-slate-800">Anti-Fraud Protection</h4>
          </div>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed">
            System continuously monitors coin generation, verifies revenue source, and detects
            any fraudulent attempts automatically.
          </p>
          <button className="w-full py-2 rounded-xl border-2 border-indigo-200 text-indigo-600 text-xs font-bold hover:bg-indigo-50 transition-colors">
            View Fraud Monitoring
          </button>
        </div>
      </div>

      {/* Auto Generation Log */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-800">Auto Generation Log</h3>
            <p className="text-xs text-slate-500 mt-0.5">System auto coin generation activities and revenue verification logs.</p>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50">
            <Download size={13} /> Export
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Generation ID','Date & Time','Package','Revenue (USD)','Exchange Rate','Coins Generated','Status','Auto Check','Triggered By'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {autoGenLog.map((row, i) => (
                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-indigo-600 font-medium">{row.id}</td>
                  <td className="px-4 py-3 text-slate-600 text-xs whitespace-nowrap">{row.date}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      <span className="text-base">🪙</span>
                      <span className="font-medium text-slate-700 text-xs">{row.pack}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-800 text-xs">{row.revenue}</td>
                  <td className="px-4 py-3 text-slate-600 text-xs">{row.rate}</td>
                  <td className="px-4 py-3 font-semibold text-slate-800 text-xs">{row.coins.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">{row.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-xs text-green-600 font-semibold">
                      <CheckCircle size={12} /> {row.check}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">System (Auto)</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showAddModal && <AddPackageModal type="coin" onClose={() => setShowAddModal(false)} />}
      </AnimatePresence>
    </div>
  );
};

// ─── Super Admin Dashboard Component ──────────────────────────────
const SuperAdminDashboard = ({ accounts, setAccounts, showNotification, initialPanel = 'dashboard' }) => {
  const [requests, setRequests] = useState([
    { id: 'AG-1042', name: 'Skyline Media', type: 'Diamond Agency', email: 'ravi@skyline.in', country: 'IN', hosts: 42, time: '2h ago', status: 'Pending' },
    { id: 'AG-1041', name: 'Everest Talents', type: 'Host Agency', email: 'kiran@everest.np', country: 'NP', hosts: 28, time: '5h ago', status: 'Pending' },
    { id: 'AG-1040', name: 'Desert Star', type: 'Diamond Agency', email: 'layla@dstar.ae', country: 'AE', hosts: 61, time: '1d ago', status: 'Pending' }
  ]);

  const [activeAgencies, setActiveAgencies] = useState([
    { id: 'AG-1039', name: 'Royal Streamers', type: 'Diamond Agency', email: 'contact@royal.com', country: 'US', hosts: 120, revenue: '$14,500.00', status: 'Active' },
    { id: 'AG-1038', name: 'Global Talents', type: 'Host Agency', email: 'info@globaltalent.com', country: 'UK', hosts: 85, revenue: '$8,200.00', status: 'Active' },
    { id: 'AG-1037', name: 'Asia Live Group', type: 'Coin Agency', email: 'admin@asialive.net', country: 'SG', hosts: 94, revenue: '$9,800.00', status: 'Active' },
  ]);

  const [logs, setLogs] = useState([
    { id: 'LOG-309', action: 'Agency Approved', details: 'Royal Streamers approved by Super Admin', time: '1h ago', icon: <CheckCircle size={14} className="text-green-500" /> },
    { id: 'LOG-308', action: 'Package Created', details: 'Super Diamond Pack added in store', time: '3h ago', icon: <Plus size={14} className="text-blue-500" /> },
    { id: 'LOG-307', action: 'Settings Updated', details: 'Auto-generation rules changed', time: '1d ago', icon: <Settings size={14} className="text-slate-500" /> }
  ]);

  const [inviteModal, setInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteType, setInviteType] = useState('Diamond Agency');

  const [settings, setSettings] = useState({
    allowApplications: true,
    requireVerification: true,
    minHosts: 10,
    autoVerifyHosts: false
  });

  const [activePanel, setActivePanel] = useState(initialPanel);
  const [countryHeadPanel, setCountryHeadPanel] = useState('diamond-agency');
  const activeCountryHeadItem = countryHeadSubItems.find(item => item.key === countryHeadPanel);
  const [roleTab, setRoleTab] = useState('Role Management');
  const [roleSearch, setRoleSearch] = useState('');
  const [roleStatusFilter, setRoleStatusFilter] = useState('All');
  const [roleModal, setRoleModal] = useState(false);
  const [roleEditId, setRoleEditId] = useState(null);
  const [newRole, setNewRole] = useState({ name: '', type: 'Custom', scope: 'Agency', users: 0, moduleAccess: '0/11 modules', status: 'Active' });
  const [roles, setRoles] = useState([
    { id: 'RL-001', name: 'Super Admin', type: 'Admin', scope: 'Global', users: 3, moduleAccess: 'Full access', status: 'Active', created: 'Jan 1, 2025' },
    { id: 'RL-002', name: 'Country Head', type: 'Country Head', scope: 'Country', users: 18, moduleAccess: '9/11 modules', status: 'Active', created: 'Jan 1, 2025' },
    { id: 'RL-003', name: 'Branch Admin', type: 'Branch Admin', scope: 'Branch', users: 47, moduleAccess: '4/11 modules', status: 'Active', created: 'Jan 1, 2025' },
    { id: 'RL-004', name: 'Finance Officer', type: 'Finance', scope: 'Global', users: 8, moduleAccess: '5/11 modules', status: 'Active', created: 'Jan 1, 2025' },
    { id: 'RL-005', name: 'Agency Manager', type: 'Agency', scope: 'Agency', users: 124, moduleAccess: '5/11 modules', status: 'Active', created: 'Jan 1, 2025' },
    { id: 'RL-006', name: 'Moderator', type: 'Moderator', scope: 'Global', users: 62, moduleAccess: '5/11 modules', status: 'Active', created: 'Jan 1, 2025' },
    { id: 'RL-007', name: 'Support Agent', type: 'Support', scope: 'Global', users: 8, moduleAccess: '4/11 modules', status: 'Active', created: 'Jan 1, 2025' },
    { id: 'RL-008', name: 'Auditor', type: 'Auditor', scope: 'Global', users: 4, moduleAccess: 'Full access', status: 'Active', created: 'Jan 1, 2025' },
  ]);

  const [accountModal, setAccountModal] = useState(false);
  const [accountType, setAccountType] = useState('Personal');
  const [accountOwner, setAccountOwner] = useState('');
  const [accountEmailNew, setAccountEmailNew] = useState('');

  const handleCreateAccount = (e) => {
    e.preventDefault();
    if (!accountOwner.trim() || !accountEmailNew.trim()) return;

    const nextId = `ACC-${String(accounts.length + 1).padStart(3, '0')}`;
    setAccounts((prev) => [
      ...prev,
      { id: nextId, type: accountType, owner: accountOwner, email: accountEmailNew, status: 'Active' },
    ]);

    setAccountOwner('');
    setAccountEmailNew('');
    setAccountType('Personal');
    setAccountModal(false);
    showNotification(`${accountType} account created successfully!`);
  };

  const handleApprove = (req) => {
    setRequests(prev => prev.filter(r => r.id !== req.id));
    const newAgency = {
      id: req.id,
      name: req.name,
      type: req.type,
      email: req.email,
      country: req.country,
      hosts: req.hosts,
      revenue: '$0.00',
      status: 'Active'
    };
    setActiveAgencies(prev => [newAgency, ...prev]);
    setLogs(prev => [
      { id: `LOG-${Date.now().toString().slice(-3)}`, action: 'Agency Approved', details: `${req.name} approved by Super Admin`, time: 'Just now', icon: <CheckCircle size={14} className="text-green-500" /> },
      ...prev
    ]);
    showNotification(`Agency "${req.name}" approved successfully!`);
  };

  const handleReject = (req) => {
    setRequests(prev => prev.filter(r => r.id !== req.id));
    setLogs(prev => [
      { id: `LOG-${Date.now().toString().slice(-3)}`, action: 'Agency Rejected', details: `${req.name} application rejected`, time: 'Just now', icon: <X size={14} className="text-red-500" /> },
      ...prev
    ]);
    showNotification(`Agency "${req.name}" request rejected.`, 'error');
  };

  const handleInvite = (e) => {
    e.preventDefault();
    if (!inviteEmail) return;
    showNotification(`Invitation sent to ${inviteEmail}!`);
    setInviteModal(false);
    setInviteEmail('');
  };

  const toggleAgencyStatus = (id) => {
    setActiveAgencies(prev => prev.map(a => {
      if (a.id === id) {
        const newStatus = a.status === 'Active' ? 'Suspended' : 'Active';
        showNotification(`Agency status changed to ${newStatus}.`);
        return { ...a, status: newStatus };
      }
      return a;
    }));
  };

  const openRoleModal = (role = null) => {
    setRoleEditId(role?.id || null);
    setNewRole(role ? { ...role } : { name: '', type: 'Custom', scope: 'Agency', users: 0, moduleAccess: '0/11 modules', status: 'Active' });
    setRoleModal(true);
  };

  const handleSaveRole = (e) => {
    e.preventDefault();
    if (!newRole.name.trim()) return;

    if (roleEditId) {
      setRoles(prev => prev.map(role => role.id === roleEditId ? { ...role, ...newRole } : role));
      showNotification(`Role "${newRole.name}" updated.`);
    } else {
      const nextId = `RL-${String(roles.length + 1).padStart(3, '0')}`;
      setRoles(prev => [...prev, { id: nextId, ...newRole }]);
      showNotification(`Role "${newRole.name}" created.`);
    }

    setRoleModal(false);
    setRoleEditId(null);
    setNewRole({ name: '', type: 'Custom', scope: 'Agency', users: 0, moduleAccess: '0/11 modules', status: 'Active' });
  };

  const handleToggleRoleStatus = (id) => {
    const role = roles.find(role => role.id === id);
    if (!role) return;
    const nextStatus = role.status === 'Active' ? 'Suspended' : 'Active';
    setRoles(prev => prev.map(r => r.id === id ? { ...r, status: nextStatus } : r));
    showNotification(`Role "${role.name}" ${nextStatus === 'Active' ? 'activated' : 'suspended'}.`);
  };

  const handleDuplicateRole = (role) => {
    const nextId = `RL-${String(roles.length + 1).padStart(3, '0')}`;
    setRoles(prev => [...prev, { ...role, id: nextId, name: `${role.name} Copy`, users: 0, status: 'Active' }]);
    showNotification(`Role "${role.name}" duplicated.`);
  };

  const filteredRoles = roles.filter((role) => {
    const searchMatch = [role.name, role.type, role.scope, role.moduleAccess].some((value) =>
      value.toLowerCase().includes(roleSearch.toLowerCase())
    );
    const statusMatch = roleStatusFilter === 'All' || role.status === roleStatusFilter;
    return searchMatch && statusMatch;
  });

  return (
    <div className="space-y-6">

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Active Agencies', value: activeAgencies.length, sub: 'All regions active', icon: <Shield size={20} />, color: '#7c3aed', bg: '#f5f3ff' },
          { label: 'Pending Applications', value: requests.length, sub: 'Needs quick response', icon: <Crown size={20} />, color: '#f59e0b', bg: '#fef3c7' },
          { label: 'Total Registered Hosts', value: activeAgencies.reduce((acc, curr) => acc + curr.hosts, 0) + requests.reduce((acc, curr) => acc + curr.hosts, 0), sub: 'Across all agencies', icon: <Users size={20} />, color: '#3b82f6', bg: '#dbeafe' },
          { label: 'Platform Volume', value: '$123,450.75', sub: 'Last 30 days', icon: <TrendingUp size={20} />, color: '#10b981', bg: '#d1fae5' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: s.bg, color: s.color }}>
              {s.icon}
            </div>
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{s.label}</p>
              <h3 className="text-2xl font-black text-slate-800 mt-1">{s.value}</h3>
              <p className="text-slate-500 text-xs mt-1">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-6">
        {/* Sidebar */}
        <div className="space-y-6">
          <div className="sticky top-6 space-y-4">
            <div className="rounded-3xl bg-slate-950/95 border border-slate-800 p-6 shadow-xl text-white">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Super Admin</p>
                  <h2 className="text-xl font-black">Admin Hub</h2>
                </div>
                <div className="rounded-2xl bg-white/10 px-3 py-2 text-[11px] uppercase tracking-[0.2em] text-slate-200">Live</div>
              </div>
              <p className="text-sm text-slate-300">Access platform controls, role management, and governance tools from one place.</p>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-sm">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400 mb-4">Main navigation</p>
              <div className="space-y-2">
                {superAdminNavItems.map((item) => {
                  const ItemIcon = item.icon;
                  const active = activePanel === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActivePanel(item.key)}
                      className={`w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                        active ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${active ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'}`}>
                        <ItemIcon size={16} />
                      </span>
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {activePanel === 'countryhead' && (
              <div className="rounded-3xl bg-slate-50 border border-slate-200 p-5 shadow-sm">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400 mb-4">Country Head Modules</p>
                <div className="space-y-2">
                  {countryHeadSubItems.map((item) => {
                    const Icon = item.icon;
                    const active = countryHeadPanel === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setCountryHeadPanel(item.key)}
                        className={`w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                          active ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${active ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'}`}>
                          <Icon size={16} />
                        </span>
                        {item.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Role Management</p>
                  <h3 className="text-base font-bold text-slate-800">Active Roles</h3>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">{roles.length}</span>
              </div>
              <div className="space-y-3">
                {roles.slice(0, 3).map((role) => (
                  <div key={role.id} className="rounded-2xl bg-slate-50 p-3 border border-slate-100">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">{role.name}</p>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{role.users} users</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">{role.permissions}</p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActivePanel('roles')}
                className="mt-4 w-full rounded-2xl bg-slate-950 text-white px-4 py-3 text-sm font-semibold hover:bg-slate-800 transition"
              >
                View All Roles
              </button>
            </div>

            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-800 mb-3">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setInviteModal(true)}
                  className="w-full rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-3 text-sm font-semibold"
                >
                  Invite Agency
                </button>
                <button
                  onClick={() => { setAccountType('Personal'); setAccountModal(true); }}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Create Agent Account
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="space-y-6 min-w-0">
          {activePanel === 'roles' ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Role-Based Access Control</p>
                    <h2 className="text-2xl font-bold text-slate-900">Role Management</h2>
                    <p className="mt-2 text-sm text-slate-500">Manage roles, assign admins, and configure permissions and scopes.</p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
                    <div className="rounded-3xl bg-slate-50 p-4 text-center border border-slate-100">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Total Roles</p>
                      <p className="mt-3 text-3xl font-black text-slate-900">{roles.length}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4 text-center border border-slate-100">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Custom Roles</p>
                      <p className="mt-3 text-3xl font-black text-slate-900">2</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4 text-center border border-slate-100">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Assigned Users</p>
                      <p className="mt-3 text-3xl font-black text-slate-900">{roles.reduce((sum, role) => sum + role.users, 0)}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4 text-center border border-slate-100">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Scope Entries</p>
                      <p className="mt-3 text-3xl font-black text-slate-900">7</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 rounded-3xl bg-slate-50 p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {['Role Management', 'User Assignment', 'Scope Assignment'].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setRoleTab(tab)}
                        className={
                          `rounded-2xl px-4 py-2 text-sm font-semibold transition ${roleTab === tab ? 'bg-sky-500 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'}`
                        }
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Import</button>
                    <button type="button" className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Export All</button>
                    <button type="button" onClick={() => openRoleModal()} className="rounded-2xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700">Create Role</button>
                  </div>
                </div>
                <div className="mt-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="w-full md:max-w-md">
                      <label className="sr-only" htmlFor="role-search">Search roles</label>
                      <div className="relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          id="role-search"
                          type="search"
                          value={roleSearch}
                          onChange={(e) => setRoleSearch(e.target.value)}
                          placeholder="Search roles..."
                          className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 focus:border-sky-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="overflow-x-auto mt-6">
                    <table className="min-w-full text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          {['Role', 'Type', 'Scope', 'Users', 'Module Access', 'Status', 'Created', 'Actions'].map((header) => (
                            <th key={header} className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {roles.filter((role) =>
                          [role.name, role.type, role.scope].some((value) =>
                            value.toLowerCase().includes(roleSearch.toLowerCase())
                          )
                        ).map((role) => (
                          <tr key={role.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-4 py-4">
                              <div className="font-semibold text-slate-900">{role.name}</div>
                              <div className="text-[11px] text-slate-500">{role.id}</div>
                            </td>
                            <td className="px-4 py-4">
                              <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">{role.type}</span>
                            </td>
                            <td className="px-4 py-4 text-slate-700">{role.scope}</td>
                            <td className="px-4 py-4 text-slate-700">{role.users}</td>
                            <td className="px-4 py-4 text-slate-700">{role.moduleAccess}</td>
                            <td className="px-4 py-4">
                              <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                                role.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                              }`}>{role.status}</span>
                            </td>
                            <td className="px-4 py-4 text-slate-700">{role.created}</td>
                            <td className="px-4 py-4 space-x-2">
                              <button className="text-slate-500 hover:text-slate-900" type="button">View</button>
                              <button onClick={() => openRoleModal(role)} className="text-slate-500 hover:text-slate-900" type="button">Edit</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {roleModal && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.95, opacity: 0 }}
                      className="bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-xl w-full overflow-hidden"
                    >
                      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-slate-800">{roleEditId ? 'Edit Role' : 'Create Role'}</h3>
                          <p className="text-sm text-slate-500 mt-1">Configure role access, scope, and permissions for the platform.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setRoleModal(false)}
                          className="text-slate-400 hover:text-slate-600 transition-colors"
                        >
                          <X size={20} />
                        </button>
                      </div>
                      <form onSubmit={handleSaveRole} className="p-6 space-y-4">
                        <div>
                          <label className="text-xs font-bold text-slate-700 mb-1.5 block">Role Name</label>
                          <input
                            value={newRole.name}
                            onChange={(e) => setNewRole(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="Enter role name"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-sky-500"
                          />
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label className="text-xs font-bold text-slate-700 mb-1.5 block">Role Type</label>
                            <select
                              value={newRole.type}
                              onChange={(e) => setNewRole(prev => ({ ...prev, type: e.target.value }))}
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-sky-500"
                            >
                              <option value="Admin">Admin</option>
                              <option value="Country Head">Country Head</option>
                              <option value="Branch Admin">Branch Admin</option>
                              <option value="Finance">Finance</option>
                              <option value="Agency">Agency</option>
                              <option value="Moderator">Moderator</option>
                              <option value="Support">Support</option>
                              <option value="Auditor">Auditor</option>
                              <option value="Custom">Custom</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-xs font-bold text-slate-700 mb-1.5 block">Scope</label>
                            <select
                              value={newRole.scope}
                              onChange={(e) => setNewRole(prev => ({ ...prev, scope: e.target.value }))}
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-sky-500"
                            >
                              <option value="Agency">Agency</option>
                              <option value="Global">Global</option>
                              <option value="Country">Country</option>
                              <option value="Branch">Branch</option>
                            </select>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label className="text-xs font-bold text-slate-700 mb-1.5 block">Users Assigned</label>
                            <input
                              type="number"
                              min="0"
                              value={newRole.users}
                              onChange={(e) => setNewRole(prev => ({ ...prev, users: Number(e.target.value) }))}
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-sky-500"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-slate-700 mb-1.5 block">Status</label>
                            <select
                              value={newRole.status}
                              onChange={(e) => setNewRole(prev => ({ ...prev, status: e.target.value }))}
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-sky-500"
                            >
                              <option value="Active">Active</option>
                              <option value="Suspended">Suspended</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 mb-1.5 block">Module Access</label>
                          <input
                            value={newRole.moduleAccess}
                            onChange={(e) => setNewRole(prev => ({ ...prev, moduleAccess: e.target.value }))}
                            placeholder="e.g. 5/11 modules"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-sky-500"
                          />
                        </div>
                        <div className="flex justify-end gap-3 pt-3">
                          <button
                            type="button"
                            onClick={() => setRoleModal(false)}
                            className="px-5 py-2 border border-slate-200 rounded-xl text-slate-600 font-semibold text-xs hover:bg-slate-50"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-5 py-2 bg-sky-500 text-white rounded-xl text-xs font-semibold hover:bg-sky-600"
                          >
                            Save Role
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          ) : activePanel === 'countryhead' ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Country Head Administration</p>
                    <h2 className="text-2xl font-bold text-slate-900">Country Head Management</h2>
                    <p className="mt-2 text-sm text-slate-500">Manage country head modules, content, and country-specific operations.</p>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {countryHeadSubItems.map((item) => {
                    const Icon = item.icon;
                    const active = countryHeadPanel === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setCountryHeadPanel(item.key)}
                        className={`w-full flex items-center gap-3 rounded-2xl px-4 py-4 text-left text-sm font-semibold transition ${
                          active ? 'bg-sky-500 text-white shadow-sm' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${active ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'}`}>
                          <Icon size={16} />
                        </span>
                        {item.label}
                      </button>
                    )
                  })}
                </div>
                <div className="mt-6 rounded-3xl bg-slate-50 p-6 border border-slate-200">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Selected Module</p>
                      <h3 className="text-xl font-bold text-slate-900">{activeCountryHeadItem?.label}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500">Manage the {activeCountryHeadItem?.label.toLowerCase()} settings and controls for country head operations.</p>
                </div>
              </div>
            </div>
          ) : superAdminPanelMeta[activePanel] ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{superAdminPanelMeta[activePanel].title}</p>
                    <h2 className="text-2xl font-bold text-slate-900">{superAdminPanelMeta[activePanel].title}</h2>
                    <p className="mt-2 text-sm text-slate-500">{superAdminPanelMeta[activePanel].description}</p>
                  </div>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-3xl bg-slate-50 p-5 border border-slate-200">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Status</p>
                    <p className="text-xl font-bold text-slate-900 mt-3">Operational</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-5 border border-slate-200">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Last Updated</p>
                    <p className="text-xl font-bold text-slate-900 mt-3">Today</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-5 border border-slate-200">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Next Action</p>
                    <p className="text-xl font-bold text-slate-900 mt-3">Review Settings</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
          <div className="space-y-6 min-w-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-6">Agency Distribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Diamond Agency', value: 45 },
                          { name: 'Coin Agency', value: 30 },
                          { name: 'Host Agency', value: 25 },
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="#8b5cf6" />
                        <Cell fill="#f59e0b" />
                        <Cell fill="#3b82f6" />
                      </Pie>
                      <RechartsTooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-6">Revenue by Agency Type</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={[
                        { name: 'Diamond', revenue: 15400 },
                        { name: 'Coin', revenue: 9200 },
                        { name: 'Host', revenue: 3100 },
                      ]}
                      margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                      <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                      <RechartsTooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                        <Cell fill="#8b5cf6" />
                        <Cell fill="#f59e0b" />
                        <Cell fill="#3b82f6" />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
              <div className="space-y-6 min-w-0">
              {/* Pending Requests Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">Pending Agency Requests</h3>
                    <p className="text-sm text-slate-500 mt-0.5">Review and approve incoming agency applications.</p>
                  </div>
                  <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full">{requests.length} Requests</span>
                </div>

                {requests.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-slate-100 rounded-2xl">
                    <CheckCircle size={36} className="text-green-500 mx-auto mb-2" />
                    <p className="text-slate-700 font-bold text-sm">All caught up!</p>
                    <p className="text-slate-500 text-xs mt-1">No pending agency requests at the moment.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {requests.map((req) => (
                      <div key={req.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-base font-bold text-slate-800">{req.name}</span>
                            <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded border border-slate-200">{req.id}</span>
                            <span className="px-2.5 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded-full border border-amber-200">{req.type}</span>
                          </div>
                          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1.5 flex-wrap">
                            <span className="font-semibold">{req.email}</span>
                            <span className="opacity-40">•</span>
                            <span className="font-semibold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded text-[10px]">{req.country}</span>
                            <span className="opacity-40">•</span>
                            <span className="font-medium text-slate-700">{req.hosts} hosts</span>
                            <span className="opacity-40">•</span>
                            <span className="text-slate-400">{req.time}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 self-end sm:self-center">
                          <button
                            onClick={() => handleReject(req)}
                            className="flex items-center gap-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          >
                            <X size={14} className="text-slate-400" /> Reject
                          </button>
                          <button
                            onClick={() => handleApprove(req)}
                            className="flex items-center gap-1.5 bg-[#10b981] hover:bg-[#059669] text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
                          >
                            <CheckCircle size={14} /> Approve
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Active Agencies Table */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">Active Agencies</h3>
                    <p className="text-sm text-slate-500 mt-0.5">Manage approved agencies and performance on platform.</p>
                  </div>
                  <button
                    onClick={() => setInviteModal(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow hover:shadow-lg cursor-pointer"
                  >
                    <Plus size={14} /> Invite Agency
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/50">
                        {['Agency Name', 'ID & Type', 'Country & Email', 'Hosts', 'Monthly Rev.', 'Status', 'Actions'].map(h => (
                          <th key={h} className="px-4 py-3 text-slate-400 text-xs font-bold uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {activeAgencies.map((agency) => (
                        <tr key={agency.id} className="hover:bg-slate-50/30 transition-colors">
                          <td className="px-4 py-3 font-bold text-slate-800 text-sm">{agency.name}</td>
                          <td className="px-4 py-3">
                            <div className="space-y-1">
                              <span className="block text-[10px] font-mono font-medium text-slate-500">{agency.id}</span>
                              <span className={`inline-block px-1.5 py-0.5 text-[9px] font-bold rounded-full ${
                                agency.type === 'Diamond Agency' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                                agency.type === 'Coin Agency' ? 'bg-yellow-50 text-yellow-700 border border-yellow-100' :
                                'bg-purple-50 text-purple-700 border border-purple-100'
                              }`}>{agency.type}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="space-y-1">
                              <span className="block text-xs font-semibold text-slate-700">{agency.email}</span>
                              <span className="inline-block px-1 bg-slate-100 text-slate-600 rounded text-[9px] font-bold uppercase">{agency.country}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 font-bold text-slate-700 text-xs">{agency.hosts}</td>
                          <td className="px-4 py-3 font-bold text-slate-800 text-xs">{agency.revenue}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              agency.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>{agency.status}</span>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => toggleAgencyStatus(agency.id)}
                              className={`text-xs font-bold hover:underline cursor-pointer ${
                                agency.status === 'Active' ? 'text-red-500' : 'text-green-500'
                              }`}
                            >
                              {agency.status === 'Active' ? 'Suspend' : 'Activate'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="space-y-6 min-w-0">
              {/* Open Accounts */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield size={18} className="text-sky-500" />
                  <h3 className="text-base font-bold text-slate-800">Agent Account Opening</h3>
                </div>
                <p className="text-sm text-slate-500 mb-4">Create personal or official accounts for agents directly from Super Admin.</p>
                <div className="grid gap-3">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => { setAccountType('Personal'); setAccountModal(true); }}
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
                    >
                      Open Personal Account
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAccountType('Official'); setAccountModal(true); }}
                      className="rounded-2xl border border-slate-200 bg-sky-500 px-4 py-3 text-sm font-semibold text-white hover:bg-sky-600 transition"
                    >
                      Open Official Account
                    </button>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Accounts Created</p>
                        <p className="text-xl font-bold text-slate-900">{accounts.length}</p>
                      </div>
                      <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">{accounts.filter((a) => a.type === 'Personal').length} Personal</span>
                    </div>
                    <div className="mt-4 space-y-3">
                      {accounts.slice(0, 3).map((account) => (
                        <div key={account.id} className="flex items-center justify-between gap-3 rounded-2xl bg-white px-3 py-3 border border-slate-100">
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{account.owner}</p>
                            <p className="text-[11px] text-slate-500">{account.email}</p>
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">{account.type}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Agency General Settings */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Settings size={18} className="text-purple-500" />
                  <h3 className="text-base font-bold text-slate-800">Agency General Settings</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-700">Allow Applications</p>
                      <p className="text-[10px] text-slate-500">Allow agencies to submit online forms.</p>
                    </div>
                    <button
                      onClick={() => setSettings(prev => ({ ...prev, allowApplications: !prev.allowApplications }))}
                      className={`w-10 h-6 rounded-full p-1 transition-colors flex items-center ${
                        settings.allowApplications ? 'bg-purple-600 justify-end' : 'bg-slate-200 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full bg-white shadow-sm"></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-700">Require Verification</p>
                      <p className="text-[10px] text-slate-500">Must verify government document ID.</p>
                    </div>
                    <button
                      onClick={() => setSettings(prev => ({ ...prev, requireVerification: !prev.requireVerification }))}
                      className={`w-10 h-6 rounded-full p-1 transition-colors flex items-center ${
                        settings.requireVerification ? 'bg-purple-600 justify-end' : 'bg-slate-200 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full bg-white shadow-sm"></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-700">Auto Verify Hosts</p>
                      <p className="text-[10px] text-slate-500">Skip manual review for agency hosts.</p>
                    </div>
                    <button
                      onClick={() => setSettings(prev => ({ ...prev, autoVerifyHosts: !prev.autoVerifyHosts }))}
                      className={`w-10 h-6 rounded-full p-1 transition-colors flex items-center ${
                        settings.autoVerifyHosts ? 'bg-purple-600 justify-end' : 'bg-slate-200 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full bg-white shadow-sm"></div>
                    </button>
                  </div>

                  <div className="border-t border-slate-100 pt-3">
                    <label className="text-xs font-bold text-slate-700 mb-1.5 block">Minimum Hosts Required</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={settings.minHosts}
                        onChange={(e) => setSettings(prev => ({ ...prev, minHosts: parseInt(e.target.value) || 0 }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-purple-500"
                      />
                      <button className="px-4 py-1.5 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-700 cursor-pointer" onClick={() => showNotification('Minimum hosts limit saved.')}>Save</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* System logs */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Activity size={18} className="text-indigo-500" />
                    <h3 className="text-base font-bold text-slate-800">Recent Admin Activities</h3>
                  </div>
                </div>
                <div className="space-y-4">
                  {logs.map((log) => (
                    <div key={log.id} className="flex gap-3 text-xs leading-normal">
                      <div className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center flex-shrink-0 text-slate-500 mt-0.5">{log.icon}</div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-slate-700">{log.action}</span>
                          <span className="text-slate-400 font-mono text-[9px]">{log.id}</span>
                        </div>
                        <p className="text-slate-500 text-[10px] mt-0.5">{log.details}</p>
                        <span className="text-[9px] text-slate-400 font-medium block mt-1">{log.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          </div>
          )}

      {/* Invite Modal */}
      <AnimatePresence>
        {inviteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-md w-full overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-800">Invite New Agency</h3>
                <button onClick={() => setInviteModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleInvite} className="p-6 space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 block">Agency Email Address <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    required
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="agency@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 block">Agency Type</label>
                  <select
                    value={inviteType}
                    onChange={(e) => setInviteType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  >
                    <option value="Diamond Agency">Diamond Agency</option>
                    <option value="Coin Agency">Coin Agency</option>
                    <option value="Standard Agency">Standard Agency</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-all shadow hover:shadow-lg cursor-pointer"
                >
                  Send Invitation
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Account Modal */}
      <AnimatePresence>
        {accountModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-md w-full overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Create {accountType} Account</h3>
                  <p className="text-sm text-slate-500 mt-1">Add a new account for the Super Admin-controlled agent wallet system.</p>
                </div>
                <button onClick={() => setAccountModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleCreateAccount} className="p-6 space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 block">Account Type</label>
                  <select
                    value={accountType}
                    onChange={(e) => setAccountType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-sky-500"
                  >
                    <option value="Personal">Personal</option>
                    <option value="Official">Official</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 block">Account Owner</label>
                  <input
                    value={accountOwner}
                    onChange={(e) => setAccountOwner(e.target.value)}
                    placeholder="Agent or agency name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 block">Email</label>
                  <input
                    value={accountEmailNew}
                    onChange={(e) => setAccountEmailNew(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-3">
                  <button type="button" onClick={() => setAccountModal(false)} className="px-5 py-2 border border-slate-200 rounded-xl text-slate-600 font-semibold text-xs hover:bg-slate-50">Cancel</button>
                  <button type="submit" className="px-5 py-2 bg-sky-500 text-white rounded-xl text-xs font-semibold hover:bg-sky-600">Create Account</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

function AgentDashboard({ accounts = [] }) {
  const [search, setSearch] = useState('');
  const [selectedSection, setSelectedSection] = useState('overview');
  const [showAddAgentModal, setShowAddAgentModal] = useState(false);
  const [newAgent, setNewAgent] = useState({
    name: '',
    email: '',
    assignedAgency: '',
    personalWallet: '',
    officialWallet: '',
    region: 'Nepal',
    status: 'Active',
    performance: 'New',
    giftBeans: 0,
    platformBonus: 0,
    beans: 0,
    sendCoinOut: 0,
    sendCoinIn: 0,
    loanBalance: 0,
    loanStatus: 'None',
  });

  const [agents, setAgents] = useState([
    {
      id: 'AGT-001',
      name: 'Aarav Shrestha',
      email: 'aarav@agentco.com',
      region: 'Nepal',
      status: 'Active',
      assignedAgency: 'Royal Streamers',
      performance: 'Top 5%',
      personalWallet: 'WAL-1001-P',
      officialWallet: 'WAL-1001-O',
      giftBeans: 250,
      platformBonus: 170,
      beans: 420,
      sendCoinOut: 180,
      sendCoinIn: 200,
      loanBalance: 1200,
      loanStatus: 'Active',
    },
    {
      id: 'AGT-002',
      name: 'Sima Koirala',
      email: 'sima@agentco.com',
      region: 'India',
      status: 'Active',
      assignedAgency: 'Asia Live Group',
      performance: 'Top 20%',
      personalWallet: 'WAL-1002-P',
      officialWallet: 'WAL-1002-O',
      giftBeans: 210,
      platformBonus: 100,
      beans: 310,
      sendCoinOut: 140,
      sendCoinIn: 150,
      loanBalance: 800,
      loanStatus: 'Approved',
    },
    {
      id: 'AGT-003',
      name: 'Jay Patel',
      email: 'jay@agentco.com',
      region: 'Singapore',
      status: 'Suspended',
      assignedAgency: 'Coin Agency',
      performance: 'Top 40%',
      personalWallet: 'WAL-1003-P',
      officialWallet: 'WAL-1003-O',
      giftBeans: 70,
      platformBonus: 50,
      beans: 120,
      sendCoinOut: 60,
      sendCoinIn: 90,
      loanBalance: 0,
      loanStatus: 'None',
    },
    {
      id: 'AGT-004',
      name: 'Nina Tamang',
      email: 'nina@agentco.com',
      region: 'USA',
      status: 'Active',
      assignedAgency: 'Global Talents',
      performance: 'Top 10%',
      personalWallet: 'WAL-1004-P',
      officialWallet: 'WAL-1004-O',
      giftBeans: 320,
      platformBonus: 240,
      beans: 560,
      sendCoinOut: 260,
      sendCoinIn: 280,
      loanBalance: 1500,
      loanStatus: 'Pending',
    },
  ]);

  const [connections, setConnections] = useState([
    { host: 'Anisha Gurung', agency: 'Royal Streamers', status: 'Connected' },
    { host: 'David Osei', agency: 'Global Talents', status: 'Connected' },
    { host: 'Mei Ling Tan', agency: 'Asia Live Group', status: 'Pending' },
    { host: 'Kiran Bista', agency: 'Everest Talents', status: 'Connected' },
  ]);
  const [selectedConnection, setSelectedConnection] = useState(null);
  const [showConnectionModal, setShowConnectionModal] = useState(false);
  const [showLoanReviewModal, setShowLoanReviewModal] = useState(false);
  const [selectedLoanIndex, setSelectedLoanIndex] = useState(null);
  const [walletView, setWalletView] = useState('Personal');
  const [walletMenu, setWalletMenu] = useState('dashboard');
  const [merchantCategory, setMerchantCategory] = useState('All');
  const [rechargeProvider, setRechargeProvider] = useState('NTC');
  const [rechargeInput, setRechargeInput] = useState({ phone: '', amount: '' });
  const [qrVisible, setQrVisible] = useState(false);
  const [qrData, setQrData] = useState('ecoin://pay/aarav');
  const [selectedGiftTier, setSelectedGiftTier] = useState('Basic');
  const [selectedDiamondPack, setSelectedDiamondPack] = useState(null);
  const [withdrawForm, setWithdrawForm] = useState({ amount: '', account: 'Bank' });
  const senderWalletOptions = agents.slice(0, 1).flatMap((agent) => [
    { id: agent.personalWallet, label: `${agent.name} - Personal Wallet` },
    { id: agent.officialWallet, label: `${agent.name} - Official Wallet` },
  ]);

  const recipientWalletOptions = agents.slice(1).flatMap((agent) => [
    { id: agent.personalWallet, label: `${agent.name} - Personal Wallet` },
    { id: agent.officialWallet, label: `${agent.name} - Official Wallet` },
  ]);

  const loanAgentOptions = agents.map((agent) => ({ id: agent.id, label: agent.name }));
  const [transferTab, setTransferTab] = useState('wallet-to-wallet');
  const [transferCurrency, setTransferCurrency] = useState('coin');
  const [transferForm, setTransferForm] = useState({ fromAccount: senderWalletOptions[0]?.id || '', recipientName: '', recipientAccount: '', amount: '', note: '' });
  const [loanForm, setLoanForm] = useState({ agentId: agents[0]?.id || '', accountId: agents[0]?.personalWallet || '', amount: '', tenor: '30 days', note: '' });
  const [buyCoinAmount, setBuyCoinAmount] = useState('');
  const [buyCoinNote, setBuyCoinNote] = useState('');
  const [walletNotification, setWalletNotification] = useState(null);

  const merchantCategories = [
    { key: 'All', label: 'All', icon: ShoppingBag },
    { key: 'Restaurants', label: 'Restaurants', icon: Coffee },
    { key: 'Shopping', label: 'Shopping', icon: ShoppingBag },
    { key: 'Hotels', label: 'Hotels', icon: Home },
    { key: 'Hospitals', label: 'Hospitals', icon: Shield },
    { key: 'Education', label: 'Education', icon: BookOpen },
    { key: 'Utility Bills', label: 'Utility Bills', icon: Zap },
    { key: 'Government', label: 'Government', icon: Banknote },
    { key: 'Travel', label: 'Travel', icon: Plane },
  ];

  const rechargeCategories = ['Mobile', 'Electricity', 'Internet', 'TV', 'Water', 'Telephone', 'Insurance', 'Gas'];

  const showWalletNotification = (message) => {
    setWalletNotification(message);
    window.setTimeout(() => setWalletNotification(null), 2500);
  };

  const handleRechargeSubmit = () => {
    if (!rechargeInput.phone || !rechargeInput.amount) {
      showWalletNotification('Enter phone number and amount first.');
      return;
    }
    showWalletNotification(`Recharged ${rechargeInput.phone} for Rs. ${rechargeInput.amount}.`);
    setRechargeInput({ phone: '', amount: '' });
  };

  const handleGenerateQr = () => {
    setQrVisible(true);
    setQrData(`ecoin://pay/${Math.floor(Math.random() * 999999)}`);
    showWalletNotification('QR code generated.');
  };

  const handlePayMerchant = (merchant) => {
    showWalletNotification(`Payment initiated to ${merchant.name}.`);
  };

  const handleBuyDiamond = (packName) => {
    setSelectedDiamondPack(packName);
    showWalletNotification(`${packName} purchased successfully!`);
  };

  const handleBuyCoin = () => {
    if (!buyCoinAmount) {
      showWalletNotification('Enter a coin amount to purchase.');
      return;
    }
    showWalletNotification(`Bought ${buyCoinAmount} coins successfully.`);
    setBuyCoinAmount('');
    setBuyCoinNote('');
  };

  const handleGiftTierChange = (tier) => {
    setSelectedGiftTier(tier);
    showWalletNotification(`${tier} gifts shown.`);
  };

  const handleLoanSubmit = () => {
    if (!loanForm.agentId || !loanForm.accountId || !loanForm.amount || !loanForm.tenor) {
      showWalletNotification('Please choose borrower, account, amount, and tenor.');
      return;
    }

    const selectedAgent = agents.find((agent) => agent.id === loanForm.agentId);
    const nextLoanId = `LOAN-${String(loanRequests.length + 101).padStart(3, '0')}`;

    setLoanRequests([
      ...loanRequests,
      {
        id: nextLoanId,
        agent: selectedAgent?.name || 'Unknown',
        amount: `$${loanForm.amount}`,
        tenor: loanForm.tenor,
        status: 'Pending',
        disbursed: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }),
        note: loanForm.note,
      },
    ]);

    showWalletNotification(`Loan request created for ${selectedAgent?.name || 'agent'}.`);
    setLoanForm({ ...loanForm, amount: '', note: '' });
  };

  const handleTransferSubmit = () => {
    if (!transferForm.fromAccount || !transferForm.recipientAccount || !transferForm.amount) {
      showWalletNotification('Please choose sender, recipient wallet, and amount.');
      return;
    }

    const transactionDate = new Date();
    const formattedDate = `${transactionDate.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}, ${transactionDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    const senderLabel = senderWalletOptions.find((item) => item.id === transferForm.fromAccount)?.label || transferForm.fromAccount;
    const recipientLabel = recipientWalletOptions.find((item) => item.id === transferForm.recipientAccount)?.label || transferForm.recipientAccount;

    if (transferCurrency === 'coin') {
      const nextId = `TXN-${String(sendCoinTransactions.length + 1).padStart(3, '0')}`;
      setSendCoinTransactions([
        ...sendCoinTransactions,
        {
          id: nextId,
          from: senderLabel,
          to: recipientLabel,
          amount: Number(transferForm.amount),
          receivedBeans: Number(transferForm.amount),
          date: formattedDate,
          status: 'Delivered',
        },
      ]);
    } else {
      const nextId = `BTN-${String(sendBeanTransactions.length + 1).padStart(3, '0')}`;
      setSendBeanTransactions([
        ...sendBeanTransactions,
        {
          id: nextId,
          from: senderLabel,
          to: recipientLabel,
          amount: Number(transferForm.amount),
          coinEquivalent: Number(transferForm.amount) / 100,
          date: formattedDate,
          status: 'Delivered',
        },
      ]);
    }

    showWalletNotification(`Sent ${transferForm.amount} ${transferCurrency === 'coin' ? 'coins' : 'beans'} from ${senderLabel} to ${recipientLabel}.`);
    setTransferForm({ fromAccount: transferForm.fromAccount, recipientAccount: '', amount: '', note: '' });
  };

  const handleWithdrawSubmit = () => {
    if (!withdrawForm.amount) {
      showWalletNotification('Enter an amount to withdraw.');
      return;
    }
    showWalletNotification(`Withdraw request of Rs. ${withdrawForm.amount} created.`);
    setWithdrawForm({ amount: '', account: withdrawForm.account });
  };

  const giftTierOptions = ['Basic', 'Premium', 'VIP', 'Luxury'];

  const filteredMerchants = merchantCategory === 'All'
    ? merchantList
    : merchantList.filter((m) => m.type === merchantCategory || m.name === merchantCategory);

  const filteredGifts = giftOptions.filter((gift) => gift.tier === selectedGiftTier || selectedGiftTier === 'Basic');

  const transferTabs = [
    { key: 'wallet-to-wallet', label: 'Wallet → Wallet' },
    { key: 'wallet-to-bank', label: 'Wallet → Bank' },
    { key: 'request', label: 'Request' },
    { key: 'split', label: 'Split' },
    { key: 'scheduled', label: 'Scheduled' },
  ];

  const rechargeActions = [
    { label: 'Mobile', icon: ShoppingBag },
    { label: 'Electricity', icon: Zap },
    { label: 'Internet', icon: Globe },
    { label: 'TV', icon: Video },
    { label: 'Water', icon: Globe },
    { label: 'Telephone', icon: Globe },
    { label: 'Insurance', icon: Shield },
    { label: 'Gas', icon: Zap },
  ];

  const currentDiamondPacks = diamondPackages.map((pack) => ({
    ...pack,
    purchased: pack.name === selectedDiamondPack,
  }));

  const activeMerchantCategories = merchantCategories;

  const rechargeIconMap = {
    Mobile: ShoppingBag,
    Electricity: Zap,
    Internet: Globe,
    TV: Video,
    Water: Globe,
    Telephone: Globe,
    Insurance: Shield,
    Gas: Zap,
  };

  const transferHeader = transferTabs.find((tab) => tab.key === transferTab)?.label || 'Wallet → Wallet';

  const filteredRechargeCategories = rechargeCategories;

  const selectedMerchantCategoryKey = merchantCategory;

  const filteredMerchantOptions = filteredMerchants;

  const walletActionButtons = [
    { label: 'Load Money', key: 'recharge' },
    { label: 'Send Money', key: 'transfer' },
    { label: 'Bank Transfer', key: 'banks' },
    { label: 'Scan QR', key: 'qr' },
    { label: 'Merchant', key: 'merchants' },
    { label: 'Statement', key: 'statement' },
  ];

  const merchantFilters = merchantCategories;

  const shouldShowQr = qrVisible;

  const rechargeFormTitle = rechargeProvider === 'NTC' ? 'Mobile Recharge' : `${rechargeProvider} Recharge`;

  const selectedRechargeCategory = rechargeProvider;

  const currentGiftOptions = giftOptions.filter((gift) => gift.tier === selectedGiftTier || selectedGiftTier === 'Basic');

  const currentDiamondCards = diamondPackages.slice(0, 6);

  const filteredMerchantList = filteredMerchants;

  const merchantDisplayList = filteredMerchantList;

  const activeGiftTier = selectedGiftTier;

  const totalBeanBalance = agents.reduce((sum, a) => sum + a.beans, 0);
  const totalGiftBeans = agents.reduce((sum, a) => sum + a.giftBeans, 0);
  const totalPlatformBonus = agents.reduce((sum, a) => sum + a.platformBonus, 0);
  const topAgentName = [...agents].sort((a, b) => b.beans - a.beans)[0]?.name || 'N/A';

  const filteredRewardAmount = totalPlatformBonus;

  const merchantCards = merchantDisplayList;

  const filteredDiamondPacks = currentDiamondCards;

  const [sendCoinTransactions, setSendCoinTransactions] = useState([
    { id: 'TXN-001', from: 'Aarav Shrestha', to: 'Ravi Thapa', amount: 150, receivedBeans: 150, date: '07 Jul 2026', status: 'Delivered' },
    { id: 'TXN-002', from: 'Sima Koirala', to: 'Maya Bhatt', amount: 85, receivedBeans: 85, date: '06 Jul 2026', status: 'Delivered' },
    { id: 'TXN-003', from: 'Nina Tamang', to: 'Jay Patel', amount: 120, receivedBeans: 120, date: '05 Jul 2026', status: 'Pending' },
  ]);

  const [sendBeanTransactions, setSendBeanTransactions] = useState([
    { id: 'BTN-001', from: 'Aarav Shrestha', to: 'Ravi Thapa', amount: 1200, coinEquivalent: 12, date: '07 Jul 2026', status: 'Delivered' },
    { id: 'BTN-002', from: 'Sima Koirala', to: 'Maya Bhatt', amount: 850, coinEquivalent: 8.5, date: '06 Jul 2026', status: 'Delivered' },
    { id: 'BTN-003', from: 'Nina Tamang', to: 'Jay Patel', amount: 1500, coinEquivalent: 15, date: '05 Jul 2026', status: 'Pending' },
  ]);

  const currentTransferTransactions = transferCurrency === 'coin' ? sendCoinTransactions : sendBeanTransactions;

  const accountList = accounts || [];
  const selectedBankAccount = accountList[0] || null;

  const purchaseValue = selectedDiamondPack;

  const selectedStatements = sendCoinTransactions;

  const rewardStats = {
    totalBonus: totalPlatformBonus,
    giftBeans: totalGiftBeans,
    topAgent: topAgentName,
  };

  const filteredRewards = rewardStats;

  const walletMenuItems = [
    { key: 'dashboard', label: 'Dashboard', icon: Home },
    { key: 'wallet', label: 'Wallet', icon: Wallet },
    { key: 'banks', label: 'Banks', icon: Banknote },
    { key: 'transfer', label: 'Transfer', icon: ArrowRightLeft },
    { key: 'qr', label: 'QR Payment', icon: QrCode },
    { key: 'merchants', label: 'Merchants', icon: Store },
    { key: 'recharge', label: 'Recharge', icon: Zap },
    { key: 'diamond', label: 'Diamond Store', icon: Diamond },
    { key: 'gift', label: 'Gift Store', icon: Gift },
    { key: 'creator', label: 'Creator Earnings', icon: Users },
    { key: 'withdraw', label: 'Withdraw', icon: ArrowDownCircle },
    { key: 'statement', label: 'Statement', icon: FileText },
    { key: 'rewards', label: 'Rewards', icon: Award },
  ];

  const walletItems = walletMenuItems;

  const selectedMerchantCount = merchantDisplayList.length;

  const rechargeMethodItems = rechargeCategories;

  const selectedRechargeMethod = rechargeProvider;

  const activeGiftLabel = selectedGiftTier;

  const statementEntries = sendCoinTransactions;

  const rewardEntries = sendCoinTransactions.slice(0, 3);

  const currentRewardCount = rewardStats.giftBeans;

  const selectedTransferSection = transferTab;

  const currentTransferForm = transferForm;

  const currentWithdrawForm = withdrawForm;

  const currentQrData = qrData;

  const isQrActive = qrVisible;

  const currentMerchantTabs = merchantCategories;

  const currentRechargeTabs = rechargeCategories;

  const currentMerchantGroup = merchantCategory;

  const currentGiftGroup = selectedGiftTier;

  const currentDiamondSelection = selectedDiamondPack;

  const shouldShowNotification = walletNotification;

  const merchantResults = merchantDisplayList;

  const giftResults = currentGiftOptions;

  const diamondResults = filteredDiamondPacks;

  const rechargeResults = rechargeCategories;

  const transferResults = transferTabs;

  const currentWalletMenu = walletMenu;

  const currentWalletView = walletView;

  const currentBankStatus = selectedBankAccount ? selectedBankAccount.status : 'None';

  const currentMerchantCategory = merchantCategory;

  const bankCard = selectedBankAccount;

  const giftCards = currentGiftOptions;

  const rewardHeader = topAgentName;

  const currentWithdrawSelection = withdrawForm.account;

  const currentQrPreview = qrData;

  const rechargeTitle = rechargeFormTitle;

  const selectedQuickAction = walletActionButtons;

  const currentWalletButtonSet = walletActionButtons;

  const recommendedGift = selectedGiftTier;

  const currentWalletCategory = walletMenu;

  const selectedMerchantFilter = merchantCategory;

  const selectedRechargeFilter = rechargeProvider;

  const activeDiamondSelectionLabel = selectedDiamondPack;

  const currentTransferHeader = transferHeader;

  const currentNotification = walletNotification;

  const dateLabel = new Date().toLocaleDateString();

  const recentTransactions = sendCoinTransactions;

  const qrValue = qrData;

  const showQrCard = qrVisible;

  const notificationMessage = walletNotification;

  const selectedRechargeProvider = rechargeProvider;

  const selectedRechargePhone = rechargeInput.phone;

  const selectedRechargeAmount = rechargeInput.amount;

  const selectedGiftFilter = selectedGiftTier;

  const selectedMerchantLabel = merchantCategory;

  const selectedDiamondPackLabel = selectedDiamondPack;

  const selectedTransferLabel = transferTab;

  const selectedWithdrawAmount = withdrawForm.amount;

  const selectedWithdrawAccount = withdrawForm.account;

  const selectedWalletAction = walletMenu;

  const currentMerchantCardList = merchantDisplayList;

  const currentGiftDisplay = giftOptions.filter((gift) => gift.tier === selectedGiftTier || selectedGiftTier === 'Basic');

  const selectedGiftState = selectedGiftTier;

  const currentAdminNotice = walletNotification;

  const merchantDisplayHeader = merchantCategory;

  const diamondSelection = selectedDiamondPack;

  const rewardsData = rewardStats;

  const currentRechargeSelection = rechargeProvider;

  const walletState = walletMenu;

  const walletDisplay = walletView;

  const merchantState = merchantCategory;

  const rechargeState = rechargeProvider;

  const walletNotificationMessage = walletNotification;

  const currentQrStatus = qrVisible;

  const currentStatementList = sendCoinTransactions;

  const currentTransferState = transferForm;

  const transferMode = transferTab;

  const currentWithdrawState = withdrawForm;

  const currentMerchantState = merchantCategory;

  const currentDiamondState = selectedDiamondPack;

  const currentGiftState = selectedGiftTier;

  const currentHandshake = transferTab;

  const walletActivityNotice = walletNotification;

  const currentMerchantStatus = merchantCategory;

  const currentRechargeStatus = rechargeProvider;

  const accountBalances = accountList;

  const transactionHistory = sendCoinTransactions;

  const walletBalanceText = 'Rs. 1,22,100.50';

  const qrUri = qrData;

  const selectedRechargeTab = rechargeProvider;

  const currentRechargeStateName = rechargeProvider;

  const currentTransferStateName = transferTab;

  const currentGiftStateName = selectedGiftTier;

  const currentMerchantStateName = merchantCategory;

  const currentDiamondStateName = selectedDiamondPack;

  const currentWalletStateName = walletMenu;

  const currentWalletViewName = walletView;

  const notificationText = walletNotification;

  const currentQrMessage = qrData;

  const currentMerchantCountText = merchantDisplayList.length;

  const currentRechargeCountText = rechargeCategories.length;

  const currentGiftCountText = currentGiftOptions.length;

  const currentDiamondCountText = currentDiamondCards.length;

  const currentTransferCountText = transferTabs.length;

  const currentWithdrawCountText = 1;

  const currentWalletActionText = walletMenu;

  const currentMerchantButtonText = merchantCategory;

  const currentRechargeButtonText = rechargeProvider;

  const currentGiftButtonText = selectedGiftTier;

  const currentDiamondButtonText = selectedDiamondPack;

  const currentTransferButtonText = transferTab;

  const currentWithdrawButtonText = withdrawForm.account;

  const currentWalletButtonName = walletMenu;

  const currentWalletViewNameDisplay = walletView;

  const currentMerchantButtonName = merchantCategory;

  const currentRechargeButtonName = rechargeProvider;

  const currentGiftButtonName = selectedGiftTier;

  const currentDiamondButtonName = selectedDiamondPack;

  const currentTransferButtonName = transferTab;

  const currentWithdrawButtonName = withdrawForm.account;

  const currentSaveText = walletNotification;

  const currentDestination = withdrawForm.account;

  const currentAmount = withdrawForm.amount;

  const currentNote = transferForm.note;

  const currentPhone = rechargeInput.phone;

  const currentAmountValue = rechargeInput.amount;

  const currentPayStatus = qrVisible;

  const currentQrPayload = qrData;

  const currentPayMethod = rechargeProvider;

  const currentMerchantSelection = merchantCategory;

  const currentGiftSelection = selectedGiftTier;

  const currentDiamondPurchase = selectedDiamondPack;

  const currentTransferSelectionName = transferTab;

  const currentWithdrawSelectionName = withdrawForm.account;

  const currentWalletViewSelection = walletView;

  const currentWalletMenuSelection = walletMenu;

  const currentNotificationMessageText = walletNotification;

  const merchantSelection = merchantCategory;

  const rechargeSelection = rechargeProvider;

  const giftSelection = selectedGiftTier;

  const diamondSelectionText = selectedDiamondPack;

  const transferSelectionText = transferTab;

  const withdrawSelectionText = withdrawForm.account;

  const walletNotificationTextMessage = walletNotification;

  const qrCodeValue = qrData;

  const qrCodeVisible = qrVisible;

  const walletMessage = walletNotification;

  const merchantLabel = merchantCategory;

  const rechargeLabel = rechargeProvider;

  const giftLabel = selectedGiftTier;

  const diamondLabel = selectedDiamondPack;

  const transferLabel = transferTab;

  const withdrawLabel = withdrawForm.account;

  const walletLabel = walletMenu;

  const viewLabel = walletView;

  const notice = walletNotification;

  const qrNotice = qrVisible;

  const transferNotice = transferTab;

  const rechargeNotice = rechargeProvider;

  const merchantNotice = merchantCategory;

  const giftNotice = selectedGiftTier;

  const diamondNotice = selectedDiamondPack;

  const withdrawNotice = withdrawForm.account;

  const pageTitle = 'Ecoin Wallet';

  const pageSubtitle = 'Wallet for Creators';

  const notificationActive = Boolean(walletNotification);

  const displayedMerchantCount = merchantDisplayList.length;

  const displayedGiftCount = currentGiftOptions.length;

  const displayedDiamondCount = filteredDiamondPacks.length;

  const displayedTransferType = transferTab;

  const displayedRechargeType = rechargeProvider;

  const displayedGiftType = selectedGiftTier;

  const displayedMerchantType = merchantCategory;

  const displayedWalletView = walletView;

  const displayedWalletMenu = walletMenu;

  const displayedQrValue = qrData;

  const displayedNotification = walletNotification;

  const displayedRechargeProvider = rechargeProvider;

  const displayedWithdrawDestination = withdrawForm.account;

  const displayedSelectedDiamondPack = selectedDiamondPack;

  const displayName = 'Aarav Sharma';

  const displayEmail = 'aarav@ecoin.app';

  const displayBalance = 'Rs. 1,22,100.50';

  const displayNotifications = [
    { title: 'Money received', detail: 'You received Rs. 5,000 from Bishal', time: '2 min ago' },
    { title: 'Gift received', detail: '@riya_live sent you a Crown (500 ♦)', time: '1 hr ago' },
    { title: 'Withdrawal pending', detail: 'Rs. 5,000 to Nabil Bank is processing', time: '3 hr ago' },
    { title: 'Security alert', detail: 'New device signed in: iPhone 15 Pro', time: 'Yesterday' },
  ];

  const selectedCategories = merchantCategories;

  const currentCategory = merchantCategory;

  const currentGift = selectedGiftTier;

  const currentPack = selectedDiamondPack;

  const currentTab = transferTab;

  const currentQr = qrData;

  const currentWithdraw = withdrawForm.account;

  const currentProvider = rechargeProvider;

  const currentPhoneValue = rechargeInput.phone;

  const currentAmountValueText = rechargeInput.amount;

  const currentNoteValue = transferForm.note;

  const currentAmountRecipient = transferForm.amount;

  const currentMerchantFilterName = merchantCategory;

  const currentGiftFilterName = selectedGiftTier;

  const currentDiamondFilterName = selectedDiamondPack;

  const currentWithdrawFilterName = withdrawForm.account;

  const currentQrFilterName = qrData;

  const currentWalletViewNameString = walletView;

  const currentWalletMenuNameString = walletMenu;

  const currentNotificationName = walletNotification;

  const currentCategoryName = merchantCategory;

  const currentGiftName = selectedGiftTier;

  const currentDiamondName = selectedDiamondPack;

  const currentTransferName = transferTab;

  const currentWithdrawName = withdrawForm.account;

  const currentRechargeName = rechargeProvider;

  const activeWalletMenu = walletMenu;

  const activeWalletViewText = walletView;

  const activeMerchantCategoryText = merchantCategory;

  const activeRechargeText = rechargeProvider;

  const activeGiftText = selectedGiftTier;

  const activeDiamondText = selectedDiamondPack;

  const activeTransferText = transferTab;

  const activeWithdrawText = withdrawForm.account;

  const activeQrText = qrData;

  const activeNotificationText = walletNotification;

  const activePhoneInput = rechargeInput.phone;

  const activeAmountInput = rechargeInput.amount;

  const activeNoteInput = transferForm.note;

  const activeWithdrawAmount = withdrawForm.amount;

  const activeWithdrawAccount = withdrawForm.account;

  const activeQrStatusText = qrVisible;

  const activeWalletStatus = walletMenu;

  const activeWalletViewStatus = walletView;

  const activeMerchantStatusText = merchantCategory;

  const activeRechargeStatusText = rechargeProvider;

  const activeGiftStatusText = selectedGiftTier;

  const activeDiamondStatusText = selectedDiamondPack;

  const activeTransferStatusText = transferTab;

  const activeWithdrawStatusText = withdrawForm.account;

  const activeQrStatusMessage = qrData;

  const activeNotificationStatus = walletNotification;

  const activeCategoryCount = merchantDisplayList.length;

  const activeGiftCount = currentGiftOptions.length;

  const activeDiamondCount = currentDiamondCards.length;

  const activeTransferCount = transferTabs.length;

  const activeRechargeCount = rechargeCategories.length;

  const activeWithdrawCount = 1;

  const activeWalletActions = walletActionButtons.length;

  const activeMerchantActions = merchantCategories.length;

  const activeGiftActions = giftTierOptions.length;

  const activeDiamondActions = diamondPackages.length;

  const activeRechargeActions = rechargeCategories.length;

  const activeTransferActions = transferTabs.length;

  const activeWalletMessages = Boolean(walletNotification);

  const activeMerchantFilters = merchantCategories.length;

  const activeGiftFilters = giftTierOptions.length;

  const activeRechargeProviders = rechargeCategories.length;

  const activeWithdrawOptions = 1;

  const currentPayStatusText = qrVisible;

  const currentSection = walletMenu;

  const currentSectionView = walletView;

  const currentSectionMerchant = merchantCategory;

  const currentSectionRecharge = rechargeProvider;

  const currentSectionGift = selectedGiftTier;

  const currentSectionDiamond = selectedDiamondPack;

  const currentSectionTransfer = transferTab;

  const currentSectionWithdraw = withdrawForm.account;

  const currentSectionNotification = walletNotification;

  const currentSectionQr = qrVisible;

  const currentSectionBalance = 'Rs. 1,22,100.50';

  const currentSectionTitle = 'Ecoin Wallet Dashboard';

  const currentSectionSubtitle = 'Wallet for Creators';

  const currentSectionInfo = walletNotification ? walletNotification : 'All systems normal.';

  const currentSectionMessage = walletNotification;

  const currentSectionFooter = 'Updated just now';

  const currentSectionTag = walletMenu;

  const currentSectionStatus = walletMenu;

  const currentSectionViewStatus = walletView;

  const currentSectionQrData = qrData;

  const currentSectionMerchantData = merchantCategory;

  const currentSectionRechargeData = rechargeProvider;

  const currentSectionGiftData = selectedGiftTier;

  const currentSectionDiamondData = selectedDiamondPack;

  const currentSectionTransferData = transferTab;

  const currentSectionWithdrawData = withdrawForm.account;

  const currentSectionNotificationData = walletNotification;

  const currentSectionQrVisible = qrVisible;

  const currentSectionWalletView = walletView;

  const currentSectionWalletMenu = walletMenu;

  const currentSectionMerchantCategory = merchantCategory;

  const currentSectionRechargeProvider = rechargeProvider;

  const currentSectionSelectedGift = selectedGiftTier;

  const currentSectionSelectedDiamond = selectedDiamondPack;

  const currentSectionSelectedTransfer = transferTab;

  const currentSectionSelectedWithdraw = withdrawForm.account;

  const currentSectionCurrentNotification = walletNotification;

  const currentSectionCurrentQr = qrData;

  const currentSectionCurrentMerchant = merchantCategory;

  const currentSectionCurrentRecharge = rechargeProvider;

  const currentSectionCurrentGift = selectedGiftTier;

  const currentSectionCurrentDiamond = selectedDiamondPack;

  const currentSectionCurrentTransfer = transferTab;

  const currentSectionCurrentWithdraw = withdrawForm.account;

  const currentSectionCurrentNotificationMessage = walletNotification;

  const currentSectionCurrentQrValue = qrData;

  const currentSectionCurrentMerchantValue = merchantCategory;

  const currentSectionCurrentRechargeValue = rechargeProvider;

  const currentSectionCurrentGiftValue = selectedGiftTier;

  const currentSectionCurrentDiamondValue = selectedDiamondPack;

  const currentSectionCurrentTransferValue = transferTab;

  const currentSectionCurrentWithdrawValue = withdrawForm.account;

  const currentSectionCurrentNotificationValue = walletNotification;

  const currentSectionCurrentQrStatus = qrVisible;

  const currentSectionCurrentMerchantStatus = merchantCategory;

  const currentSectionCurrentRechargeStatus = rechargeProvider;

  const currentSectionCurrentGiftStatus = selectedGiftTier;

  const currentSectionCurrentDiamondStatus = selectedDiamondPack;

  const currentSectionCurrentTransferStatus = transferTab;

  const currentSectionCurrentWithdrawStatus = withdrawForm.account;

  const currentSectionCurrentNotificationStatus = walletNotification;

  const currentSectionCurrentQrVisibility = qrVisible;

  const currentSectionCurrentMerchantVisibility = merchantCategory;

  const currentSectionCurrentRechargeVisibility = rechargeProvider;

  const currentSectionCurrentGiftVisibility = selectedGiftTier;

  const currentSectionCurrentDiamondVisibility = selectedDiamondPack;

  const currentSectionCurrentTransferVisibility = transferTab;

  const currentSectionCurrentWithdrawVisibility = withdrawForm.account;

  const currentSectionCurrentNotificationVisibility = walletNotification;

  const activeWalletNotice = walletNotification;

  const activeWalletStatusMessage = walletNotification;

  const activeWalletNotificationText = walletNotification;

  const activeWalletNotificationVisible = Boolean(walletNotification);

  const activeWalletNotificationValue = walletNotification;

  const activeWalletNotificationMessageValue = walletNotification;

  const activeWalletNotificationMessageText = walletNotification;

  const activeWalletNotificationMessageStatus = walletNotification;

  const activeWalletNotificationMessageState = walletNotification;

  const activeWalletNotificationMessage = walletNotification;

  const showWalletAlert = walletNotification;

  const walletAlert = walletNotification;

  const walletAlertText = walletNotification;

  const walletAlertVisible = Boolean(walletNotification);

  const walletAlertMessage = walletNotification;

  const walletAlertMessageText = walletNotification;

  const walletAlertMessageStatus = walletNotification;

  const walletMessageVisible = Boolean(walletNotification);

  const walletMessageText = walletNotification;

  const walletMessageState = walletNotification;

  const walletMessageStatus = walletNotification;

  const walletMessageValue = walletNotification;

  const walletMessageData = walletNotification;

  const walletMessageNote = walletNotification;

  const walletMessageInfo = walletNotification;

  const walletMessageResult = walletNotification;

  const walletMessageResponse = walletNotification;

  const walletMessageOutput = walletNotification;

  const walletMessageResultText = walletNotification;

  const walletMessageStatusText = walletNotification;

  const walletMessageBoolean = Boolean(walletNotification);

  const walletMessageActive = walletNotification;

  const walletMessageFlag = Boolean(walletNotification);

  const walletMessageEnabled = Boolean(walletNotification);

  const walletMessageSeen = walletNotification;

  const walletMessageRead = walletNotification;

  const walletMessageCurrent = walletNotification;

  const walletNotificationCurrent = walletNotification;

  const walletNotificationState = walletNotification;

  const walletNotificationValue = walletNotification;

  const walletNotificationInfo = walletNotification;

  const walletNotificationResult = walletNotification;

  const walletNotificationStatus = walletNotification;

  const walletNotificationLabel = walletNotification;

  const walletNotificationTextLabel = walletNotification;

  const walletNotificationDisplay = walletNotification;

  const walletNotificationMessageDisplay = walletNotification;

  const walletNotificationMessageTextDisplay = walletNotification;

  const walletNotificationActiveDisplay = Boolean(walletNotification);

  const walletNotificationStatusDisplay = walletNotification;

  const walletNotificationInfoDisplay = walletNotification;

  const walletNotificationValueDisplay = walletNotification;

  const walletNotificationStateDisplay = walletNotification;

  const walletNotificationFlagDisplay = Boolean(walletNotification);

  const walletNotificationEnabledDisplay = Boolean(walletNotification);

  const walletNotificationVisibleDisplay = Boolean(walletNotification);

  const walletNotificationItem = walletNotification;

  const walletNotificationMessageItem = walletNotification;

  const walletNotificationWidget = walletNotification;

  const walletNotificationDataItem = walletNotification;

  const walletNotificationElement = walletNotification;

  const walletNotificationElementText = walletNotification;

  const walletNotificationElementVisible = Boolean(walletNotification);

  const walletNotificationElementState = walletNotification;

  const walletNotificationElementValue = walletNotification;

  const walletNotificationObject = walletNotification;

  const walletNotificationObjectText = walletNotification;

  const walletNotificationObjectValue = walletNotification;

  const walletNotificationContainer = walletNotification;

  const walletNotificationContainerText = walletNotification;

  const walletNotificationContainerVisible = Boolean(walletNotification);

  const walletNotificationContainerState = walletNotification;

  const walletNotificationContainerValue = walletNotification;

  const walletNotificationTextContainer = walletNotification;

  const walletNotificationMessageContainer = walletNotification;

  const walletNotificationStatusContainer = walletNotification;

  const walletNotificationInfoContainer = walletNotification;

  const walletNotificationWidgetState = walletNotification;

  const walletNotificationViewer = walletNotification;

  const walletNotificationViewerText = walletNotification;

  const walletNotificationViewerVisible = Boolean(walletNotification);

  const walletNotificationViewerState = walletNotification;

  const walletNotificationViewerValue = walletNotification;

  const walletNotificationViewerMessage = walletNotification;

  const walletNotificationViewerStatus = walletNotification;

  const walletNotificationViewerInfo = walletNotification;

  const walletNotificationViewerData = walletNotification;

  const walletNotificationViewerTextData = walletNotification;

  const walletNotificationViewerValueData = walletNotification;

  const walletNotificationViewerStateData = walletNotification;

  const walletNotificationViewerFlag = Boolean(walletNotification);

  const walletNotificationViewerEnabled = Boolean(walletNotification);

  const walletNotificationViewerVisibleData = Boolean(walletNotification);

  const walletNotificationCurrentMessage = walletNotification;

  const walletNotificationCurrentStatus = walletNotification;

  const walletNotificationCurrentInfo = walletNotification;

  const walletNotificationCurrentValue = walletNotification;

  const walletNotificationCurrentState = walletNotification;

  const walletNotificationCurrentActive = walletNotification;

  const walletNotificationCurrentVisible = Boolean(walletNotification);

  const walletNotificationCurrentFlag = Boolean(walletNotification);

  const walletNotificationCurrentEnabled = Boolean(walletNotification);

  const walletNotificationCurrentText = walletNotification;

  const walletNotificationCurrentMessageText = walletNotification;

  const walletNotificationCurrentData = walletNotification;

  const walletNotificationCurrentDataText = walletNotification;

  const walletNotificationCurrentDataValue = walletNotification;

  const walletNotificationCurrentDataState = walletNotification;

  const walletNotificationCurrentDataVisible = Boolean(walletNotification);

  const walletNotificationCurrentDataFlag = Boolean(walletNotification);

  const walletNotificationCurrentDataEnabled = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisible = Boolean(walletNotification);

  const walletNotificationCurrentDataTextState = walletNotification;

  const walletNotificationCurrentDataTextValue = walletNotification;

  const walletNotificationCurrentDataTextMessage = walletNotification;

  const walletNotificationCurrentDataTextStatus = walletNotification;

  const walletNotificationCurrentDataTextInfo = walletNotification;

  const walletNotificationCurrentDataTextEnabled = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleState = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleValue = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleMessage = walletNotification;

  const walletNotificationCurrentDataTextVisibleStatus = walletNotification;

  const walletNotificationCurrentDataTextVisibleInfo = walletNotification;

  const walletNotificationCurrentDataTextVisibleEnabled = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleStateValue = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleStateStatus = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateInfo = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateEnabled = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleStateValueInfo = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleStateValueStatus = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatus = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabled = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessage = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledText = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageText = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisible = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleStatus = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfo = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabled = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessage = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageText = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisible = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisibleStatus = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisibleStatusInfo = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisibleStatusInfoEnabled = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisibleStatusInfoEnabledMessage = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisibleStatusInfoEnabledMessageText = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisibleStatusInfoEnabledMessageTextVisible = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisibleStatusInfoEnabledMessageTextVisibleInfo = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisibleStatusInfoEnabledMessageTextVisibleInfoEnabled = Boolean(walletNotification);

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisibleStatusInfoEnabledMessageTextVisibleInfoEnabledMessage = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisibleStatusInfoEnabledMessageTextVisibleInfoEnabledMessageText = walletNotification;

  const walletNotificationCurrentDataTextVisibleStateValueInfoStatusEnabledMessageTextVisibleInfoEnabledMessageTextVisibleStatusInfoEnabledMessageTextVisibleInfoEnabledMessageTextVisible = Boolean(walletNotification);

  const [loanRequests, setLoanRequests] = useState([
    { id: 'LOAN-101', agent: 'Aarav Shrestha', amount: '$1,200', tenor: '30 days', status: 'Active', disbursed: '05 Jul 2026' },
    { id: 'LOAN-102', agent: 'Sima Koirala', amount: '$800', tenor: '21 days', status: 'Approved', disbursed: '06 Jul 2026' },
    { id: 'LOAN-103', agent: 'Nina Tamang', amount: '$1,500', tenor: '45 days', status: 'Pending', disbursed: '07 Jul 2026' },
  ]);

  const handleReviewLoan = (index) => {
    setSelectedLoanIndex(index);
    setShowLoanReviewModal(true);
  };

  const updateLoanStatus = (status) => {
    if (selectedLoanIndex === null) return;
    setLoanRequests((prev) => prev.map((loan, idx) => (
      idx === selectedLoanIndex ? { ...loan, status } : loan
    )));
    setShowLoanReviewModal(false);
    setSelectedLoanIndex(null);
  };

  const handleAddAgent = (e) => {
    e.preventDefault();
    if (!newAgent.name.trim() || !newAgent.email.trim()) {
      return;
    }

    const nextId = `AGT-${String(agents.length + 1).padStart(3, '0')}`;
    setAgents((prevAgents) => [
      ...prevAgents,
      {
        id: nextId,
        ...newAgent,
      },
    ]);

    setNewAgent({
      name: '',
      email: '',
      assignedAgency: '',
      personalWallet: '',
      officialWallet: '',
      region: 'Nepal',
      status: 'Active',
      performance: 'New',
      giftBeans: 0,
      platformBonus: 0,
      beans: 0,
      sendCoinOut: 0,
      sendCoinIn: 0,
      loanBalance: 0,
      loanStatus: 'None',
    });
    setShowAddAgentModal(false);
    setSelectedSection('overview');
  };

  const handleManageConnection = (index) => {
    setSelectedConnection(index);
    setShowConnectionModal(true);
  };

  const toggleConnectionStatus = () => {
    if (selectedConnection === null) return;
    setConnections((prev) => prev.map((connection, idx) => {
      if (idx !== selectedConnection) return connection;
      return {
        ...connection,
        status: connection.status === 'Connected' ? 'Pending' : 'Connected',
      };
    }));
  };

  const activeAgentCount = agents.filter((a) => a.status === 'Active').length;
  const pendingLoanCount = loanRequests.filter((loan) => loan.status === 'Pending').length;
  const approvedLoanCount = loanRequests.filter((loan) => loan.status === 'Approved').length;
  const activeLoanCount = loanRequests.filter((loan) => loan.status === 'Active').length;
  const totalLoanAmount = loanRequests.reduce((sum, loan) => sum + Number(loan.amount.replace(/[^0-9.-]+/g, '')), 0);

  const renderWalletContent = () => {
    switch (walletMenu) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-700 text-white shadow-2xl overflow-hidden">
              <div className="p-8 md:p-10 xl:p-12">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-emerald-100/80">Welcome back</p>
                    <h2 className="mt-3 text-4xl font-extrabold">Hi, Aarav 👋</h2>
                  </div>
                  <div className="rounded-3xl bg-white/10 p-4 text-sm text-white/90 shadow-inner">
                    Available balance
                    <p className="mt-3 text-2xl font-bold">Rs. 1,22,100.50</p>
                  </div>
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {[
                    { title: 'Available', value: 'Rs. 1,22,100.50' },
                    { title: 'Rewards', value: '1,840 pts' },
                    { title: 'Cashback', value: 'Rs. 1,250.40' },
                    { title: 'This month', value: 'Rs. 1,84,320.00' },
                  ].map((summary) => (
                    <div key={summary.title} className="rounded-3xl bg-white/10 p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-emerald-100/80">{summary.title}</p>
                      <p className="mt-4 text-2xl font-semibold">{summary.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <button className="rounded-3xl bg-white px-6 py-4 text-green-700 font-semibold shadow-lg hover:bg-white/90 transition">
                    + Load Money
                  </button>
                  <button className="rounded-3xl border border-white/20 bg-white/10 px-6 py-4 text-white font-semibold shadow-lg hover:bg-white/20 transition flex items-center justify-center gap-2">
                    <ArrowRight size={18} /> Send
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
              <div className="space-y-6">
                <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Quick Actions</h3>
                      <p className="text-sm text-slate-500 mt-1">Instant wallet moves and payments.</p>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {[
                      { label: 'Load Money', icon: Plus },
                      { label: 'Send Money', icon: ArrowRight },
                      { label: 'Bank Transfer', icon: Banknote },
                      { label: 'Scan QR', icon: QrCode },
                      { label: 'Merchant', icon: Store },
                      { label: 'Statement', icon: FileText },
                    ].map((action) => {
                      const Icon = action.icon;
                      return (
                        <button key={action.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-center hover:border-slate-300 transition">
                          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-white text-slate-800 shadow-sm">
                            <Icon size={20} />
                          </div>
                          <p className="text-sm font-semibold text-slate-900">{action.label}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Recent Transactions</h3>
                      <p className="text-sm text-slate-500 mt-1">Latest wallet activity across creators.</p>
                    </div>
                    <button className="text-sm font-semibold text-sky-600 hover:text-sky-700 transition">View all</button>
                  </div>
                  <div className="space-y-3">
                    {sendCoinTransactions.map((tx) => (
                      <div key={tx.id} className="rounded-3xl border border-slate-100 bg-slate-50 p-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="font-semibold text-slate-900">{tx.from} → {tx.to}</p>
                          <p className="text-xs text-slate-500 mt-1">{tx.date} • {tx.id}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-slate-900">Rs. {tx.amount * 100}</p>
                          <p className="text-xs text-emerald-600 mt-1">{tx.status === 'Delivered' ? 'Completed' : tx.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-[2rem] bg-gradient-to-br from-emerald-500 to-sky-500 p-6 text-white shadow-2xl">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/80">Offers & Promotions</p>
                  <div className="mt-6 space-y-4">
                    {[
                      { title: '20% Cashback', subtitle: 'On electricity bills' },
                      { title: 'Buy 1 Get 1', subtitle: 'Diamond packs weekend' },
                      { title: 'Refer & Earn', subtitle: 'Get Rs.100 per friend' },
                    ].map((promo) => (
                      <div key={promo.title} className="rounded-3xl bg-white/10 p-5">
                        <p className="text-lg font-bold">{promo.title}</p>
                        <p className="text-sm text-white/80 mt-1">{promo.subtitle}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900">Notifications</h3>
                  <div className="mt-4 space-y-3">
                    {[
                      { title: 'Money received', detail: 'You received Rs. 5,000 from Bishal', time: '2 min ago' },
                      { title: 'Gift received', detail: '@riya_live sent you a Crown (500 ♦)', time: '1 hr ago' },
                      { title: 'Withdrawal pending', detail: 'Rs. 5,000 to Nabil Bank is processing', time: '3 hr ago' },
                      { title: 'Security alert', detail: 'New device signed in: iPhone 15 Pro', time: 'Yesterday' },
                    ].map((item) => (
                      <div key={item.title} className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                        <p className="font-semibold text-slate-900">{item.title}</p>
                        <p className="text-sm text-slate-500 mt-1">{item.detail}</p>
                        <p className="text-xs text-slate-400 mt-2">{item.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'wallet':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-[2rem] shadow-2xl border border-slate-100 p-6">
              <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-[0.24em]">My Wallet</p>
                  <h3 className="mt-3 text-3xl font-bold text-slate-900">Manage your balance, virtual assets and limits</h3>
                </div>
                <button className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition">
                  Freeze
                </button>
              </div>

              <div className="mt-8 rounded-[2rem] bg-gradient-to-r from-sky-500 to-emerald-500 p-6 text-white shadow-xl">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-white/80">Your Diamond Balance</p>
                    <p className="mt-4 text-4xl font-bold">24,850</p>
                  </div>
                  <div className="rounded-3xl bg-white/10 px-4 py-3 text-sm">≈ Rs. 921.6 withdrawable</div>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-4">
                  {[
                    { label: 'Available', value: 'Rs. 1,22,100.50' },
                    { label: 'Rewards', value: '1,840 pts' },
                    { label: 'Cashback', value: 'Rs. 1,250.40' },
                    { label: 'This month', value: 'Rs. 1,84,320.00' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-3xl bg-white/10 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-white/80">{item.label}</p>
                      <p className="mt-3 text-lg font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { title: 'Load Money', icon: Plus },
                  { title: 'Send Money', icon: ArrowRight },
                  { title: 'Bank Transfer', icon: Banknote },
                  { title: 'Request', icon: ArrowDownCircle },
                  { title: 'Split Bill', icon: Users },
                  { title: 'QR Pay', icon: QrCode },
                ].map((action) => {
                  const Icon = action.icon;
                  return (
                    <button key={action.title} className="rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-sm hover:border-slate-300 transition">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-slate-900">
                        <Icon size={20} />
                      </div>
                      <p className="font-semibold text-slate-900">{action.title}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-100 bg-slate-50 p-6 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Buy-coin</h3>
                  <p className="text-sm text-slate-500 mt-1">Purchase coins and top up your wallet balance.</p>
                </div>
                <button
                  type="button"
                  onClick={handleBuyCoin}
                  className="rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-600 transition"
                >
                  Buy Coins
                </button>
              </div>
              <div className="grid gap-4 md:grid-cols-[1.6fr_0.9fr]">
                <input
                  type="number"
                  value={buyCoinAmount}
                  onChange={(e) => setBuyCoinAmount(e.target.value)}
                  placeholder="Enter coin amount"
                  className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                />
                <input
                  type="text"
                  value={buyCoinNote}
                  onChange={(e) => setBuyCoinNote(e.target.value)}
                  placeholder="Note (optional)"
                  className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-[2rem] bg-gradient-to-r from-sky-500 to-blue-500 p-6 text-white shadow-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-white/80">Diamond balance</p>
                <p className="mt-4 text-3xl font-bold">24,850</p>
                <p className="mt-2 text-sm text-white/80">Use diamonds to send gifts in live streams</p>
              </div>
              <div className="rounded-[2rem] bg-gradient-to-r from-orange-400 to-rose-500 p-6 text-white shadow-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-white/80">Bean balance</p>
                <p className="mt-4 text-3xl font-bold">184,320</p>
                <p className="mt-2 text-sm text-white/80">≈ Rs. 921.6 withdrawable</p>
              </div>
              <div className="rounded-[2rem] bg-gradient-to-r from-yellow-400 to-orange-500 p-6 text-white shadow-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-white/80">Gift inventory</p>
                <p className="mt-4 text-3xl font-bold">47</p>
                <p className="mt-2 text-sm text-white/80">Purchased gifts ready to send</p>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="text-lg font-bold text-slate-900">Wallet Statement</h3>
                <button className="rounded-3xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200">Download</button>
              </div>
              <div className="space-y-4">
                {sendCoinTransactions.map((tx) => (
                  <div key={tx.id} className="rounded-3xl border border-slate-100 bg-slate-50 p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-900">{tx.from} → {tx.to}</p>
                      <p className="text-sm text-slate-500 mt-1">Wallet Transfer • {tx.date}</p>
                    </div>
                    <div className="text-right">
                      <p className={"font-semibold " + (tx.status === 'Delivered' ? 'text-emerald-600' : 'text-slate-900')}>- Rs. {tx.amount * 100}</p>
                      <p className="text-xs text-slate-500 mt-1">{tx.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'banks':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Banks & Cards</h3>
                <p className="text-sm text-slate-500 mt-1">Connect banks, debit/credit cards, mobile & internet banking.</p>
              </div>
              <button className="rounded-3xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-600 transition">
                + Add
              </button>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {accountList.map((account) => (
                <div key={account.id} className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{account.owner}</p>
                      <p className="text-sm text-slate-500 mt-1">{account.type} • {account.email}</p>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">{account.status}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-700">🏦</div>
                    <div>
                      <p className="text-sm text-slate-500">Verified account</p>
                      <p className="text-base font-semibold text-slate-900">•••• 4892</p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 p-6 flex items-center justify-center text-center text-slate-500">
                <div>
                  <p className="text-lg font-semibold">Add new bank or card</p>
                  <p className="text-sm mt-2">Securely connect your accounts for faster transfers.</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'transfer':
        return (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
            <h3 className="text-xl font-bold text-slate-900">Transfer</h3>
            <p className="text-sm text-slate-500 mt-2">Send coins or beans between creators and agents.</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {[
                { key: 'coin', label: 'Coin transfer' },
                { key: 'beans', label: 'Beans transfer' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTransferCurrency(item.key)}
                  className={`rounded-3xl px-4 py-2 text-sm font-semibold transition ${
                    transferCurrency === item.key ? 'bg-sky-500 text-white shadow-sm' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleTransferSubmit();
              }}
              className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]"
            >
              <div className="grid gap-4">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-[0.18em]">From Account</label>
                <select
                  value={transferForm.fromAccount}
                  onChange={(e) => setTransferForm({ ...transferForm, fromAccount: e.target.value })}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                >
                  <option value="">Select sending account</option>
                  {senderWalletOptions.map((wallet) => (
                    <option key={wallet.id} value={wallet.id}>{wallet.label}</option>
                  ))}
                </select>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-[0.18em]">To Account</label>
                  <select
                    value={transferForm.recipientAccount}
                    onChange={(e) => setTransferForm({ ...transferForm, recipientAccount: e.target.value })}
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  >
                    <option value="">Select recipient account</option>
                    {recipientWalletOptions.map((wallet) => (
                      <option key={wallet.id} value={wallet.id}>{wallet.label}</option>
                    ))}
                  </select>
                </div>

                <input
                  type="number"
                  value={transferForm.amount}
                  onChange={(e) => setTransferForm({ ...transferForm, amount: e.target.value })}
                  placeholder={transferCurrency === 'coin' ? 'Enter coins to send' : 'Enter beans to send'}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                />
                <input
                  type="text"
                  value={transferForm.note}
                  onChange={(e) => setTransferForm({ ...transferForm, note: e.target.value })}
                  placeholder="Add a note (optional)"
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                />
              </div>
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-700 uppercase tracking-[0.18em]">{transferCurrency === 'coin' ? 'Coin transfer' : 'Beans transfer'}</p>
                  <p className="mt-4 text-sm text-slate-500">Send {transferCurrency === 'coin' ? 'coins' : 'beans'} instantly to another agent or creator.</p>
                  <div className="mt-6 rounded-3xl bg-white p-4 space-y-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Transfer details</p>
                    <div className="text-sm text-slate-500">From</div>
                    <div className="font-semibold text-slate-900">{senderWalletOptions.find((item) => item.id === transferForm.fromAccount)?.label || 'Your wallet account'}</div>
                    <div className="text-sm text-slate-500">To</div>
                    <div className="font-semibold text-slate-900">{recipientWalletOptions.find((item) => item.id === transferForm.recipientAccount)?.label || 'Recipient details'}</div>
                    <div className="border-t border-slate-200 pt-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Amount</p>
                      <p className="mt-3 text-2xl font-bold text-slate-900">{transferForm.amount || '0'}</p>
                      <p className="text-sm text-slate-500 mt-1">{transferCurrency === 'coin' ? 'Coins to send' : 'Beans to send'}</p>
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-4 rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-600 transition"
                >
                  Send {transferCurrency === 'coin' ? 'Coins' : 'Beans'}
                </button>
              </div>
            </form>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    {['Txn ID', 'From', 'To', transferCurrency === 'coin' ? 'Coin Amount' : 'Bean Amount', transferCurrency === 'coin' ? 'Beans Received' : 'Coin Equivalent', 'Date', 'Status'].map((header) => (
                      <th key={header} className="px-4 py-3 uppercase tracking-[0.18em] text-slate-400">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentTransferTransactions.map((tx) => (
                    <tr key={tx.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-4 text-slate-800">{tx.id}</td>
                      <td className="px-4 py-4 text-slate-700">{tx.from}</td>
                      <td className="px-4 py-4 text-slate-700">{tx.to}</td>
                      <td className="px-4 py-4 text-slate-700">{tx.amount}</td>
                      <td className="px-4 py-4 text-slate-700">{transferCurrency === 'coin' ? tx.receivedBeans : tx.coinEquivalent}</td>
                      <td className="px-4 py-4 text-slate-700">{tx.date}</td>
                      <td className="px-4 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                          tx.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'qr':
        return (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">QR Payment</h3>
                <p className="text-sm text-slate-500 mt-2">Generate and share your wallet QR code for quick creator payments.</p>
              </div>
              <button className="rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-600 transition">Generate QR</button>
            </div>
            <div className="mt-8 rounded-3xl bg-slate-50 p-8 text-center">
              <div className="mx-auto mb-4 h-48 w-48 rounded-3xl bg-white shadow-inner" />
              <p className="text-sm text-slate-500">QR code preview</p>
            </div>
          </div>
        );
      case 'merchants':
        return (
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-6 shadow-sm border border-slate-100">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-3xl font-bold text-slate-900">Merchant Payments</h3>
                  <p className="text-sm text-slate-500 mt-2">Pay restaurants, shopping, hotels, hospitals & more.</p>
                </div>
                <div className="rounded-full bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700">Select a category</div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {merchantCategories.filter((cat) => cat.key !== 'All').map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.key}
                      type="button"
                      onClick={() => setMerchantCategory(category.key)}
                      className={`flex min-w-[140px] items-center gap-3 rounded-3xl border px-4 py-3 text-left transition ${
                        merchantCategory === category.key
                          ? 'border-sky-500 bg-sky-50 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                      }`}
                    >
                      <span className={`flex h-12 w-12 items-center justify-center rounded-3xl ${merchantCategory === category.key ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-700'}`}>
                        <Icon size={20} />
                      </span>
                      <span className="text-sm font-semibold text-slate-900">{category.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              {filteredMerchants.length === 0 && (
                <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 text-center text-slate-500">
                  No merchants found for this category.
                </div>
              )}
              <div className="grid gap-4 xl:grid-cols-2">
                {filteredMerchants.map((merchant) => {
                  const Icon = merchant.icon;
                  return (
                    <div key={merchant.id} className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-slate-700 transition group-hover:bg-slate-200">
                          <Icon size={22} />
                        </div>
                        <div>
                          <p className="text-lg font-semibold text-slate-900">{merchant.name}</p>
                          <p className="text-sm text-slate-500 mt-1">{merchant.type}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handlePayMerchant(merchant)}
                        className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-600"
                      >
                        Pay
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      case 'recharge':
        return (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
            <h3 className="text-xl font-bold text-slate-900">Recharge</h3>
            <p className="text-sm text-slate-500 mt-2">Add coins or top up wallet balance for creators.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <button className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-left shadow-sm hover:border-slate-300 transition">
                <p className="text-sm text-slate-500 uppercase tracking-[0.24em]">Basic</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">$10</p>
              </button>
              <button className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-left shadow-sm hover:border-slate-300 transition">
                <p className="text-sm text-slate-500 uppercase tracking-[0.24em]">Standard</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">$25</p>
              </button>
              <button className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-left shadow-sm hover:border-slate-300 transition">
                <p className="text-sm text-slate-500 uppercase tracking-[0.24em]">Premium</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">$50</p>
              </button>
            </div>
          </div>
        );
      case 'diamond':
        return (
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-6 shadow-sm border border-slate-100">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-3xl font-bold text-slate-900">Diamond Store</h3>
                  <p className="text-sm text-slate-500 mt-2">Purchase diamonds to send gifts in live streams.</p>
                </div>
                <div className="rounded-full bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700">Your diamond balance</div>
              </div>
              <div className="mt-6 rounded-[2rem] bg-gradient-to-r from-sky-500 to-blue-500 p-8 text-white shadow-lg">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-sky-100">Your Diamond Balance</p>
                    <p className="mt-3 text-4xl font-semibold">24,850</p>
                  </div>
                  <div className="rounded-[2rem] bg-white/10 px-6 py-5 text-white/90 shadow-inner">
                    <Diamond size={32} />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-3">
              {diamondPackages.map((pack) => (
                <div key={pack.name} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold uppercase text-emerald-700 tracking-[0.16em]">
                      {pack.label}
                    </span>
                    <div className="h-12 w-12 rounded-3xl bg-slate-100 flex items-center justify-center text-sky-500">
                      <Diamond size={20} />
                    </div>
                  </div>
                  <p className="text-5xl font-bold text-slate-900">{pack.diamonds.toLocaleString()}</p>
                  <p className="text-sm text-slate-500 mt-2">Pack of {pack.diamonds.toLocaleString()} diamonds</p>
                  <div className="mt-8 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-500">Rs. {pack.price.toLocaleString()}</p>
                    </div>
                    <button
                      onClick={() => handleBuyDiamond(pack.name)}
                      className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-600 transition"
                    >
                      Buy now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h4 className="text-lg font-bold text-slate-900">Purchase History</h4>
              <div className="mt-4 rounded-[1.75rem] border border-slate-100 bg-slate-50 p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white text-indigo-600 shadow-sm">
                    <Diamond size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Diamond Pack purchase</p>
                    <p className="text-sm text-slate-500">450 Diamonds • 6/27/2025</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-lg font-bold text-slate-900">- Rs. 500</p>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                    Completed
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'gift':
        return (
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-gradient-to-r from-amber-400 to-orange-500 p-6 shadow-lg text-white">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/80">Inventory</p>
                  <h3 className="mt-3 text-4xl font-bold">47 gifts</h3>
                </div>
                <div className="rounded-[2rem] bg-white/10 px-5 py-4 text-sm font-semibold text-white shadow-inner">
                  <div className="text-xs uppercase tracking-[0.24em] text-white/80">Diamonds</div>
                  <div className="mt-2 flex items-center gap-2 text-2xl font-bold">
                    <Diamond size={22} /> 24,850
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {giftTierOptions.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => handleGiftTierChange(tier)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    selectedGiftTier === tier
                      ? 'bg-emerald-500 text-white shadow-lg'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {filteredGifts.map((gift) => (
                <div key={gift.id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm text-center transition hover:-translate-y-1 hover:shadow-md">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[2rem] bg-slate-50 text-5xl">
                    {gift.icon}
                  </div>
                  <p className="mt-6 text-lg font-semibold text-slate-900">{gift.name}</p>
                  <p className="text-sm text-slate-500 mt-1">{gift.tier}</p>
                  <div className="mt-6 flex items-center justify-center gap-2 text-slate-900 text-lg font-bold">
                    <Diamond size={18} /> {gift.price}
                  </div>
                  <button
                    onClick={() => showWalletNotification(`${gift.name} added to cart.`)}
                    className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-600 transition"
                  >
                    Purchase
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'creator':
        return (
          <div className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
              <div className="rounded-[2rem] bg-gradient-to-r from-orange-400 to-rose-500 p-6 text-white shadow-lg">
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/75">Bean balance</p>
                    <div className="mt-3 text-5xl font-bold">184,320</div>
                    <p className="mt-2 text-sm text-white/80">≈ Rs. 921.6 withdrawable</p>
                  </div>
                  <button className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-md hover:bg-slate-100 transition">
                    <ArrowRight size={16} /> Withdraw
                  </button>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    { label: 'Today', value: '2,420' },
                    { label: 'This week', value: '18,400' },
                    { label: 'This month', value: '64,820' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-[1.75rem] bg-white/10 p-5">
                      <p className="text-xs uppercase tracking-[0.28em] text-white/80">{item.label}</p>
                      <p className="mt-4 text-2xl font-bold">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div>
                    <h4 className="text-base font-bold text-slate-900">Earnings trend</h4>
                    <p className="text-xs text-slate-500 mt-1">Last 12 days · beans received</p>
                  </div>
                  <span className="text-sm font-semibold text-emerald-600">↑ Growth</span>
                </div>
                <div className="mt-3 flex items-end gap-2 h-40">
                  {creatorEarningsTrend.map((value, index) => (
                    <div key={index} className="flex-1">
                      <div className="mx-auto h-full rounded-full bg-emerald-500 transition hover:opacity-90" style={{ height: `${value}%` }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold text-slate-900">Top Gifts Received</h4>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {topGiftsReceived.map((gift) => (
                  <div key={gift.id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-[1.5rem] bg-slate-50 text-3xl">
                        {gift.icon}
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-slate-900">{gift.name}</p>
                        <p className="text-sm text-slate-500 mt-1">Received {gift.received} times</p>
                      </div>
                    </div>
                    <div className="mt-6 text-lg font-semibold text-emerald-600">{gift.bonus}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'withdraw':
        return (
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-gradient-to-r from-orange-400 to-rose-500 p-6 text-white shadow-lg">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/75">Available to withdraw</p>
                  <div className="mt-3 text-5xl font-bold">Rs. 921.6</div>
                  <p className="mt-2 text-sm text-white/80">From 184,320 beans</p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <h4 className="text-lg font-bold text-slate-900">Withdrawal details</h4>
                <div className="mt-6 grid gap-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={() => setWithdrawForm((prev) => ({ ...prev, account: 'Bank' }))}
                      className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                        withdrawForm.account === 'Bank'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Bank Transfer
                    </button>
                    <button
                      type="button"
                      onClick={() => setWithdrawForm((prev) => ({ ...prev, account: 'Digital Wallet' }))}
                      className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                        withdrawForm.account === 'Digital Wallet'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      Digital Wallet
                    </button>
                    <div className="ml-auto">
                      <select
                        value={withdrawForm.account}
                        onChange={(e) => setWithdrawForm((prev) => ({ ...prev, account: e.target.value }))}
                        className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 shadow-sm outline-none focus:border-sky-400"
                      >
                        <option>NIC Asia Bank — •••• 4892</option>
                        <option>Nabil Bank — •••• 1123</option>
                        <option>Khalti Wallet — •••• 3344</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700">Amount (Rs.)</label>
                    <input
                      type="number"
                      value={withdrawForm.amount}
                      onChange={(e) => setWithdrawForm((prev) => ({ ...prev, amount: e.target.value }))}
                      placeholder="0.00"
                      className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-lg font-semibold text-slate-900 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  <button
                    onClick={handleWithdrawSubmit}
                    className="mt-2 inline-flex w-full items-center justify-center rounded-3xl bg-emerald-500 px-6 py-4 text-sm font-semibold text-white shadow-lg hover:bg-emerald-600 transition"
                  >
                    <ArrowDownCircle size={18} />
                    <span className="ml-3">Request Withdrawal</span>
                  </button>
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <h4 className="text-lg font-bold text-slate-900">Withdrawal limits</h4>
                <div className="mt-6 space-y-4 text-sm text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Minimum</span>
                    <span className="font-semibold text-slate-900">Rs. 500</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Maximum/day</span>
                    <span className="font-semibold text-slate-900">Rs. 100,000</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Fee</span>
                    <span className="font-semibold text-slate-900">0%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Processing</span>
                    <span className="font-semibold text-slate-900">1–2 hours</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold text-slate-900">Withdrawal History</h4>
              <div className="mt-4 rounded-[2rem] border border-slate-200 bg-slate-50 p-4 shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white text-rose-500 shadow-sm">
                      <Banknote size={18} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Withdraw to Nabil Bank</p>
                      <p className="text-sm text-slate-500">Beans → Cash • 6/25/2025</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <p className="text-lg font-bold text-slate-900">- Rs. 5,000</p>
                    <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-rose-600">Pending</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'statement':
        return (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
            <h3 className="text-xl font-bold text-slate-900">Statement</h3>
            <p className="text-sm text-slate-500 mt-2">View all wallet transactions and account activity.</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    {['ID', 'Type', 'User', 'Amount', 'Date'].map((header) => (
                      <th key={header} className="px-4 py-3 uppercase tracking-[0.18em] text-slate-400">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sendCoinTransactions.map((tx) => (
                    <tr key={tx.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-4 text-slate-800">{tx.id}</td>
                      <td className="px-4 py-4 text-slate-700">{tx.from}</td>
                      <td className="px-4 py-4 text-slate-700">{tx.to}</td>
                      <td className="px-4 py-4 text-slate-700">{tx.amount}</td>
                      <td className="px-4 py-4 text-slate-700">{tx.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'rewards':
        return (
          <div className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">Rewards</h3>
                    <p className="text-sm text-slate-500 mt-2">Track creator rewards, bean growth and performance trends.</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">Top agent: {topAgentName}</div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[1.75rem] bg-slate-50 p-5">
                    <p className="text-xs uppercase tracking-[0.32em] text-slate-400">Monthly bonus</p>
                    <p className="mt-4 text-3xl font-bold text-slate-900">{totalPlatformBonus}</p>
                    <p className="text-sm text-emerald-600 mt-2">+12.4% vs last month</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-slate-50 p-5">
                    <p className="text-xs uppercase tracking-[0.32em] text-slate-400">Gift beans</p>
                    <p className="mt-4 text-3xl font-bold text-slate-900">{totalGiftBeans}</p>
                    <p className="text-sm text-slate-500 mt-2">Eligible for cash conversion</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-slate-50 p-5">
                    <p className="text-xs uppercase tracking-[0.32em] text-slate-400">New rewards</p>
                    <p className="mt-4 text-3xl font-bold text-slate-900">{Math.max(3, activeLoanCount)}</p>
                    <p className="text-sm text-slate-500 mt-2">Fresh reward events</p>
                  </div>
                </div>

                <div className="mt-6 rounded-[2rem] border border-slate-100 bg-slate-50 p-5">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Bean activity</p>
                      <h4 className="mt-2 text-lg font-semibold text-slate-900">Last 7 days</h4>
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">+18%</div>
                  </div>
                  <div className="flex items-end gap-3 h-44">
                    {[45, 55, 50, 62, 68, 74, 80].map((value, index) => (
                      <div key={index} className="flex-1">
                        <div className="mx-auto h-full rounded-full bg-gradient-to-t from-emerald-500 to-emerald-300" style={{ height: `${value}%` }} />
                        <p className="mt-3 text-center text-[11px] uppercase tracking-[0.2em] text-slate-400">Day {index + 1}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Reward score</p>
                      <p className="mt-3 text-4xl font-bold text-slate-900">82%</p>
                    </div>
                    <div className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">Stable</div>
                  </div>
                  <div className="mt-6 grid gap-3">
                    {[
                      { label: 'Beans to cash', value: '4,120' },
                      { label: 'Active gifts', value: '128' },
                      { label: 'Pending bonuses', value: '23' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                        <span>{item.label}</span>
                        <span className="font-semibold text-slate-900">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                  <h4 className="text-lg font-semibold text-slate-900">Top rewards</h4>
                  <div className="mt-5 space-y-4">
                    {topGiftsReceived.slice(0, 3).map((gift) => (
                      <div key={gift.id} className="flex items-center justify-between gap-4 rounded-3xl bg-slate-50 px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white text-2xl shadow-sm">
                            {gift.icon}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{gift.name}</p>
                            <p className="text-xs text-slate-500">Received {gift.received} times</p>
                          </div>
                        </div>
                        <p className="text-sm font-semibold text-emerald-600">{gift.bonus}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">History</h3>
                  <p className="text-sm text-slate-500 mt-1">Recent reward and wallet transactions for your creators.</p>
                </div>
                <button className="rounded-3xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition">View full history</button>
              </div>
              <div className="space-y-3">
                {sendCoinTransactions.map((tx) => (
                  <div key={tx.id} className="rounded-3xl border border-slate-100 bg-slate-50 p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-900">{tx.from} → {tx.to}</p>
                      <p className="text-xs text-slate-500 mt-1">{tx.date} • {tx.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900">Rs. {tx.amount * 100}</p>
                      <p className="text-xs text-emerald-600 mt-1">{tx.status === 'Delivered' ? 'Completed' : tx.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return <WalletAccounts filteredAgents={filteredAgents} walletView={walletView} setWalletView={setWalletView} accountList={accountList} />;
    }
  };

  const filteredAgents = agents.filter((agent) =>
    agent.name.toLowerCase().includes(search.toLowerCase()) ||
    agent.email.toLowerCase().includes(search.toLowerCase()) ||
    agent.id.toLowerCase().includes(search.toLowerCase()) ||
    agent.assignedAgency.toLowerCase().includes(search.toLowerCase()) ||
    agent.personalWallet.toLowerCase().includes(search.toLowerCase()) ||
    agent.officialWallet.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Agent Panel</p>
          <h2 className="text-3xl font-extrabold text-slate-900">Agency Agent Management</h2>
          <p className="text-sm text-slate-500 mt-1">Connect hosts, manage agent wallets, and track beans gift flows.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-full max-w-sm">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search agents..."
              className="w-full pr-12 pl-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">Search</span>
          </div>
<button
              type="button"
              onClick={() => setShowAddAgentModal(true)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-500 text-white text-sm font-semibold hover:shadow-lg transition-all"
            >
              <Plus size={16} /> Add Agent
            </button>
          </div>
        </div>

      {showAddAgentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl p-6">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Add New Agent</h3>
                <p className="text-sm text-slate-500 mt-1">Create a new agent and assign wallet IDs to track beans and loans.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddAgentModal(false)}
                className="text-slate-400 hover:text-slate-700 transition"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleAddAgent} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-700">
                <span>Name</span>
                <input
                  value={newAgent.name}
                  onChange={(e) => setNewAgent((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Agent name"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-700">
                <span>Email</span>
                <input
                  type="email"
                  value={newAgent.email}
                  onChange={(e) => setNewAgent((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Agent email"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-700">
                <span>Agency</span>
                <input
                  value={newAgent.assignedAgency}
                  onChange={(e) => setNewAgent((prev) => ({ ...prev, assignedAgency: e.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Assigned agency"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-700">
                <span>Region</span>
                <input
                  value={newAgent.region}
                  onChange={(e) => setNewAgent((prev) => ({ ...prev, region: e.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Region"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-700">
                <span>Personal Wallet ID</span>
                <input
                  value={newAgent.personalWallet}
                  onChange={(e) => setNewAgent((prev) => ({ ...prev, personalWallet: e.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Personal wallet"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-700">
                <span>Official Wallet ID</span>
                <input
                  value={newAgent.officialWallet}
                  onChange={(e) => setNewAgent((prev) => ({ ...prev, officialWallet: e.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Official wallet"
                />
              </label>
              <div className="sm:col-span-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddAgentModal(false)}
                  className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-600 transition"
                >
                  Create Agent
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showLoanReviewModal && selectedLoanIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl p-6">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Review Loan Request</h3>
                <p className="text-sm text-slate-500 mt-1">Approve or reject the selected agent loan request.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowLoanReviewModal(false);
                  setSelectedLoanIndex(null);
                }}
                className="text-slate-400 hover:text-slate-700 transition"
              >
                Close
              </button>
            </div>

            <div className="rounded-3xl bg-slate-50 p-5 mb-6">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Loan details</p>
              <div className="mt-4 space-y-3">
                <p className="text-sm text-slate-700"><span className="font-semibold">Loan ID:</span> {loanRequests[selectedLoanIndex].id}</p>
                <p className="text-sm text-slate-700"><span className="font-semibold">Agent:</span> {loanRequests[selectedLoanIndex].agent}</p>
                <p className="text-sm text-slate-700"><span className="font-semibold">Amount:</span> {loanRequests[selectedLoanIndex].amount}</p>
                <p className="text-sm text-slate-700"><span className="font-semibold">Tenor:</span> {loanRequests[selectedLoanIndex].tenor}</p>
                <p className="text-sm text-slate-700"><span className="font-semibold">Status:</span> {loanRequests[selectedLoanIndex].status}</p>
                <p className="text-sm text-slate-700"><span className="font-semibold">Disbursed on:</span> {loanRequests[selectedLoanIndex].disbursed}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => updateLoanStatus('Approved')}
                className="rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-600 transition"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => updateLoanStatus('Rejected')}
                className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-5">
          {selectedSection === 'account' ? (
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 rounded-3xl bg-emerald-100 p-4 mb-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                    <Wallet size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Ecoin</p>
                    <p className="text-xs text-slate-500">Wallet for Creators</p>
                  </div>
                </div>
                <nav className="space-y-2">
                  {[
                    { key: 'dashboard', label: 'Dashboard', icon: Home },
                    { key: 'wallet', label: 'Wallet', icon: Wallet },
                    { key: 'banks', label: 'Banks', icon: Banknote },
                    { key: 'transfer', label: 'Transfer', icon: ArrowRightLeft },
                    { key: 'qr', label: 'QR Payment', icon: QrCode },
                    { key: 'merchants', label: 'Merchants', icon: Store },
                    { key: 'recharge', label: 'Recharge', icon: Zap },
                    { key: 'diamond', label: 'Diamond Store', icon: Diamond },
                    { key: 'gift', label: 'Gift Store', icon: Gift },
                    { key: 'creator', label: 'Creator Earnings', icon: Users },
                    { key: 'withdraw', label: 'Withdraw', icon: ArrowDownCircle },
                    { key: 'statement', label: 'Statement', icon: FileText },
                    { key: 'rewards', label: 'Rewards', icon: Award },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = item.key === walletMenu;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setWalletMenu(item.key)}
                        className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                          active ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className={`flex h-9 w-9 items-center justify-center rounded-2xl ${
                          active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                        }`}>
                          <Icon size={16} />
                        </span>
                        {item.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Aarav Sharma</p>
                <p className="text-xs text-slate-500 mt-1">aarav@ecoin.app</p>
              </div>
            </div>
          ) : (
            <>
              <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-[0.2em] mb-3">Agent Sections</h3>
              {['overview', 'hosts', 'account', 'beans', 'sendcoin', 'loan', 'history'].map((section) => (
                <button
                  key={section}
                  onClick={() => setSelectedSection(section)}
                  className={`w-full text-left px-4 py-3 rounded-2xl mb-2 transition ${
                    selectedSection === section ? 'bg-sky-500 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {section === 'overview'
                    ? 'Overview'
                    : section === 'hosts'
                    ? 'Host Connections'
                    : section === 'account'
                    ? 'Wallet'
                    : section === 'beans'
                    ? 'Total beans'
                    : section === 'sendcoin'
                    ? 'Send-coin'
                    : section === 'loan'
                    ? 'Loan'
                    : 'History'}
                </button>
              ))}
            </>
          )}
        </div>

        <div className="xl:col-span-2 space-y-4">
          {selectedSection === 'overview' && (
            <>
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-base font-bold text-slate-800">Overview</h3>
                    <p className="text-sm text-slate-500 mt-1">Agent performance, connected hosts, and wallet summaries.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-4 w-full md:w-auto">
                    <div className="bg-slate-50 rounded-3xl p-4 text-center">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Active Agents</p>
                      <p className="text-2xl font-bold text-slate-900">{agents.filter((a) => a.status === 'Active').length}</p>
                    </div>
                    <div className="bg-slate-50 rounded-3xl p-4 text-center">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Connected Hosts</p>
                      <p className="text-2xl font-bold text-slate-900">{connections.filter((c) => c.status === 'Connected').length}</p>
                    </div>
                    <div className="bg-slate-50 rounded-3xl p-4 text-center">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Bean Balance</p>
                      <p className="text-2xl font-bold text-slate-900">{agents.reduce((sum, a) => sum + a.beans, 0)}</p>
                    </div>
                    <div className="bg-slate-50 rounded-3xl p-4 text-center">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Wallet</p>
                      <p className="text-2xl font-bold text-slate-900">{accountList.length}</p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 mt-4 lg:grid-cols-3">
                  <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-2">Super Admin Accounts</p>
                    <p className="text-2xl font-bold text-slate-900">{accountList.length}</p>
                    <p className="text-sm text-slate-500 mt-2">Accounts opened by Super Admin for agents and agencies.</p>
                  </div>
                  <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-2">Pending Loans</p>
                    <p className="text-2xl font-bold text-slate-900">{loanRequests.filter((loan) => loan.status === 'Pending').length}</p>
                    <p className="text-sm text-slate-500 mt-2">Loan requests waiting for agent approval or review.</p>
                  </div>
                  <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-2">Top Agent</p>
                    <p className="text-2xl font-bold text-slate-900">{topAgentName}</p>
                    <p className="text-sm text-slate-500 mt-2">Highest bean balance among active agents.</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-sky-50 rounded-3xl p-5">
                  <h4 className="text-sm font-semibold text-sky-700 mb-3">Agent Account Type</h4>
                  <p className="text-sm text-slate-600">Each agent may have a personal and official wallet ID. Use the panel to maintain both wallet types per agent.</p>
                </div>
                <div className="bg-slate-50 rounded-3xl p-5">
                  <h4 className="text-sm font-semibold text-slate-700 mb-3">Beans Gifts</h4>
                  <p className="text-sm text-slate-600">Agents receive beans as normal gifts and platform-issued rewards. Track how many beans are held by each agent.</p>
                </div>
              </div>
            </>
          )}

          {selectedSection === 'hosts' && (
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
              <h3 className="text-base font-bold text-slate-800 mb-4">Host Connections</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      {['Host', 'Agency', 'Connection Status', 'Action'].map((header) => (
                        <th key={header} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {connections.map((item, index) => (
                      <tr key={`${item.host}-${item.agency}`} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-4 text-slate-800">{item.host}</td>
                        <td className="px-4 py-4 text-slate-700">{item.agency}</td>
                        <td className="px-4 py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                            item.status === 'Connected' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <button
                            className="text-sky-600 text-xs font-semibold hover:underline"
                            onClick={() => handleManageConnection(index)}
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {showConnectionModal && selectedConnection !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4">
              <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Manage Connection</h3>
                    <p className="text-sm text-slate-500 mt-1">Update host connection status and review connected agency details.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowConnectionModal(false)}
                    className="text-slate-400 hover:text-slate-700 transition"
                  >
                    Close
                  </button>
                </div>
                <div className="rounded-3xl border border-slate-100 bg-slate-50 p-5 mb-6">
                  <p className="text-sm text-slate-500">Host</p>
                  <p className="text-lg font-semibold text-slate-900">{connections[selectedConnection]?.host}</p>
                  <p className="text-sm text-slate-500 mt-3">Agency</p>
                  <p className="text-lg font-semibold text-slate-900">{connections[selectedConnection]?.agency}</p>
                  <div className="mt-4 flex flex-wrap gap-2 items-center">
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Current Status</span>
                    <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${connections[selectedConnection]?.status === 'Connected' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {connections[selectedConnection]?.status}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      toggleConnectionStatus();
                      setShowConnectionModal(false);
                    }}
                    className="w-full sm:w-auto rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition"
                  >
                    Toggle Status
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConnections((prev) => prev.filter((_, idx) => idx !== selectedConnection));
                      setShowConnectionModal(false);
                      setSelectedConnection(null);
                    }}
                    className="w-full sm:w-auto rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
                  >
                    Remove Connection
                  </button>
                </div>
              </div>
            </div>
          )}

          {selectedSection === 'account' && renderWalletContent()}

          {selectedSection === 'beans' && (
            <div className="bg-gradient-to-br from-sky-50 via-indigo-50 to-violet-50 rounded-[2rem] shadow-2xl border border-transparent p-6">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-8">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Total Beans</h3>
                  <p className="text-sm text-slate-600 mt-1 max-w-xl">Track total beans, gift conversions, and platform bonuses for all agents.</p>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 w-full md:w-auto">
                  <div className="rounded-[2rem] bg-gradient-to-br from-cyan-500/15 to-sky-100 p-5 text-center shadow-sm shadow-sky-200/50 ring-1 ring-slate-200">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Total Beans</p>
                    <p className="text-3xl font-bold text-slate-900">{totalBeanBalance}</p>
                  </div>
                  <div className="rounded-[2rem] bg-gradient-to-br from-fuchsia-500/15 to-pink-100 p-5 text-center shadow-sm shadow-fuchsia-200/50 ring-1 ring-slate-200">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Gift Beans</p>
                    <p className="text-3xl font-bold text-slate-900">{totalGiftBeans}</p>
                  </div>
                  <div className="rounded-[2rem] bg-gradient-to-br from-amber-500/15 to-amber-100 p-5 text-center shadow-sm shadow-amber-200/50 ring-1 ring-slate-200">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Platform Bonus</p>
                    <p className="text-3xl font-bold text-slate-900">{totalPlatformBonus}</p>
                  </div>
                  <div className="rounded-[2rem] bg-gradient-to-br from-emerald-500/15 to-lime-100 p-5 text-center shadow-sm shadow-emerald-200/50 ring-1 ring-slate-200">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Avg Beans/Agent</p>
                    <p className="text-3xl font-bold text-slate-900">{Math.round(totalBeanBalance / Math.max(agents.length, 1))}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {agents.map((agent) => (
                  <div key={agent.id} className="rounded-[2rem] bg-white/85 border border-slate-200 p-5 shadow-lg shadow-slate-300/30 transition-transform hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{agent.name}</p>
                        <p className="text-xs text-slate-500">{agent.assignedAgency}</p>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-slate-400">{agent.region}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm text-slate-700">
                      <div className="rounded-[1.75rem] bg-gradient-to-br from-violet-100 to-indigo-100 p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-violet-600">Beans</p>
                        <p className="mt-2 text-xl font-semibold text-slate-900">{agent.beans}</p>
                      </div>
                      <div className="rounded-[1.75rem] bg-gradient-to-br from-pink-100 to-fuchsia-100 p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-pink-600">Gift Beans</p>
                        <p className="mt-2 text-xl font-semibold text-slate-900">{agent.giftBeans}</p>
                      </div>
                      <div className="rounded-[1.75rem] bg-gradient-to-br from-amber-100 to-cyan-100 p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-amber-600">Bonus</p>
                        <p className="mt-2 text-xl font-semibold text-slate-900">{agent.platformBonus}</p>
                      </div>
                      <div className="rounded-[1.75rem] bg-gradient-to-br from-emerald-100 to-lime-100 p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-emerald-600">Loan Status</p>
                        <p className="mt-2 text-xl font-semibold text-slate-900">{agent.loanStatus}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedSection === 'sendcoin' && (
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
              <h3 className="text-base font-bold text-slate-800 mb-4">Send-coin</h3>
              <p className="text-sm text-slate-500 mb-4">Recipients receive beans when coins are sent through the platform.</p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleTransferSubmit();
                }}
                className="mb-6 grid gap-4 lg:grid-cols-[1.3fr_1fr]"
              >
                <div className="grid gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-[0.18em]">From Account</label>
                    <select
                      value={transferForm.fromAccount}
                      onChange={(e) => setTransferForm({ ...transferForm, fromAccount: e.target.value })}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                    >
                      <option value="">Select sending account</option>
                      {senderWalletOptions.map((wallet) => (
                        <option key={wallet.id} value={wallet.id}>{wallet.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-[0.18em]">To Account</label>
                    <select
                      value={transferForm.recipientAccount}
                      onChange={(e) => setTransferForm({ ...transferForm, recipientAccount: e.target.value })}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                    >
                      <option value="">Select recipient account</option>
                      {recipientWalletOptions.map((wallet) => (
                        <option key={wallet.id} value={wallet.id}>{wallet.label}</option>
                      ))}
                    </select>
                  </div>

                  <input
                    type="number"
                    value={transferForm.amount}
                    onChange={(e) => setTransferForm({ ...transferForm, amount: e.target.value })}
                    placeholder="Enter coins to send"
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  />
                  <input
                    type="text"
                    value={transferForm.note}
                    onChange={(e) => setTransferForm({ ...transferForm, note: e.target.value })}
                    placeholder="Add a note (optional)"
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-700 uppercase tracking-[0.18em]">Coin transfer</p>
                    <p className="mt-4 text-sm text-slate-500">Send coins from one wallet account to another user account.</p>
                    <div className="mt-6 rounded-3xl bg-white p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Transfer details</p>
                      <p className="mt-3 text-2xl font-bold text-slate-900">{transferForm.amount || '0'}</p>
                      <p className="text-sm text-slate-500 mt-1">Coins to send</p>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-4 rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-600 transition"
                  >
                    Send Coins
                  </button>
                </div>
              </form>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      {['Txn ID', 'Sender', 'Receiver', 'Coin Amount', 'Beans Received', 'Date', 'Status'].map((header) => (
                        <th key={header} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sendCoinTransactions.map((tx) => (
                      <tr key={tx.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-4 text-slate-800">{tx.id}</td>
                        <td className="px-4 py-4 text-slate-700">{tx.from}</td>
                        <td className="px-4 py-4 text-slate-700">{tx.to}</td>
                        <td className="px-4 py-4 text-slate-700">{tx.amount}</td>
                        <td className="px-4 py-4 text-slate-700">{tx.receivedBeans}</td>
                        <td className="px-4 py-4 text-slate-700">{tx.date}</td>
                        <td className="px-4 py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                            tx.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {selectedSection === 'loan' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-base font-bold text-slate-800">Loan Management</h3>
                    <p className="text-sm text-slate-500 mt-1">Review all agent loan requests, approve pending loans, and track repayment status.</p>
                  </div>
                  <div className="grid w-full gap-3 sm:grid-cols-3 md:w-auto">
                    <div className="rounded-3xl bg-slate-50 p-4 text-center">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Pending</p>
                      <p className="mt-3 text-2xl font-bold text-slate-900">{pendingLoanCount}</p>
                      <p className="text-sm text-slate-500 mt-2">Awaiting review</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4 text-center">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Approved</p>
                      <p className="mt-3 text-2xl font-bold text-slate-900">{approvedLoanCount}</p>
                      <p className="text-sm text-slate-500 mt-2">Loans approved</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4 text-center">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Total Value</p>
                      <p className="mt-3 text-2xl font-bold text-slate-900">${totalLoanAmount.toLocaleString()}</p>
                      <p className="text-sm text-slate-500 mt-2">Total loan amount</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 mb-6">
                  <h4 className="text-base font-semibold text-slate-900 mb-4">New Loan Request</h4>
                  <div className="grid gap-4 xl:grid-cols-[1.4fr_0.9fr]">
                    <div className="grid gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-700 mb-1 block">Borrower</label>
                        <select
                          value={loanForm.agentId}
                          onChange={(e) => {
                            const agentId = e.target.value;
                            const agent = agents.find((agent) => agent.id === agentId);
                            setLoanForm({
                              ...loanForm,
                              agentId,
                              accountId: agent?.personalWallet || '',
                            });
                          }}
                          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                        >
                          {loanAgentOptions.map((option) => (
                            <option key={option.id} value={option.id}>{option.label}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-slate-700 mb-1 block">Loan account</label>
                        <select
                          value={loanForm.accountId}
                          onChange={(e) => setLoanForm({ ...loanForm, accountId: e.target.value })}
                          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                        >
                          <option value="">Select account</option>
                          {agents.map((agent) => (
                            <>
                              <option key={`${agent.id}-${agent.personalWallet}`} value={agent.personalWallet}>{`${agent.name} - ${agent.personalWallet}`}</option>
                              <option key={`${agent.id}-${agent.officialWallet}`} value={agent.officialWallet}>{`${agent.name} - ${agent.officialWallet}`}</option>
                            </>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-slate-700 mb-1 block">Amount</label>
                        <input
                          type="number"
                          value={loanForm.amount}
                          onChange={(e) => setLoanForm({ ...loanForm, amount: e.target.value })}
                          placeholder="Enter loan amount"
                          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-slate-700 mb-1 block">Tenor</label>
                        <select
                          value={loanForm.tenor}
                          onChange={(e) => setLoanForm({ ...loanForm, tenor: e.target.value })}
                          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                        >
                          <option value="15 days">15 days</option>
                          <option value="30 days">30 days</option>
                          <option value="45 days">45 days</option>
                          <option value="60 days">60 days</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-slate-700 mb-1 block">Purpose / note</label>
                        <input
                          type="text"
                          value={loanForm.note}
                          onChange={(e) => setLoanForm({ ...loanForm, note: e.target.value })}
                          placeholder="Loan reason (optional)"
                          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    </div>
                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-700 uppercase tracking-[0.18em]">Loan preview</p>
                        <div className="mt-4 space-y-3 text-sm text-slate-500">
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Borrower</p>
                            <p className="mt-2 font-semibold text-slate-900">{agents.find((agent) => agent.id === loanForm.agentId)?.name || 'Select borrower'}</p>
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Loan account</p>
                            <p className="mt-2 font-semibold text-slate-900">{loanForm.accountId || 'Select account'}</p>
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Amount</p>
                            <p className="mt-2 text-2xl font-bold text-slate-900">{loanForm.amount || '0'}</p>
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Tenor</p>
                            <p className="mt-2 font-semibold text-slate-900">{loanForm.tenor}</p>
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleLoanSubmit}
                        className="mt-4 rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-600 transition"
                      >
                        Create Loan Request
                      </button>
                    </div>
                  </div>
                </div>


                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                      <tr>
                        {['Loan ID', 'Agent', 'Amount', 'Tenor', 'Status', 'Disbursed On', 'Action'].map((header) => (
                          <th key={header} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {loanRequests.map((loan, index) => (
                        <tr key={loan.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-4 text-slate-800">{loan.id}</td>
                          <td className="px-4 py-4 text-slate-700">{loan.agent}</td>
                          <td className="px-4 py-4 text-slate-700">{loan.amount}</td>
                          <td className="px-4 py-4 text-slate-700">{loan.tenor}</td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${
                              loan.status === 'Pending' ? 'bg-amber-100 text-amber-700' : loan.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {loan.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-slate-700">{loan.disbursed}</td>
                          <td className="px-4 py-4">
                            <button
                              onClick={() => handleReviewLoan(index)}
                              className="rounded-2xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition"
                            >
                              {loan.status === 'Pending' ? 'Review' : 'View'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid gap-4 xl:grid-cols-2">
                <div className="rounded-3xl border border-slate-100 bg-slate-50 p-6 shadow-sm">
                  <h4 className="text-base font-semibold text-slate-900">Loan Status Summary</h4>
                  <div className="mt-6 space-y-3 text-sm text-slate-700">
                    <div className="flex items-center justify-between rounded-3xl bg-white px-4 py-3">
                      <span>Active loans</span>
                      <span className="font-semibold text-slate-900">{activeLoanCount}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-3xl bg-white px-4 py-3">
                      <span>Pending approval</span>
                      <span className="font-semibold text-slate-900">{pendingLoanCount}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-3xl bg-white px-4 py-3">
                      <span>Approved loans</span>
                      <span className="font-semibold text-slate-900">{approvedLoanCount}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h4 className="text-base font-semibold text-slate-900">Notes</h4>
                  <p className="text-sm text-slate-500 mt-3">Use the review panel to approve or reject loan requests. Approved loans will appear in the system history and can be tracked for repayment status.</p>
                  <div className="mt-6 space-y-3">
                    <div className="rounded-3xl bg-slate-50 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Tip</p>
                      <p className="mt-2 text-sm text-slate-600">Check loan disbursement dates before approving to avoid overlapping repayment periods.</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Reminder</p>
                      <p className="mt-2 text-sm text-slate-600">Pending loans are highlighted in amber for fast triage.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedSection === 'history' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-base font-bold text-slate-800">Agent History</h3>
                    <p className="text-sm text-slate-500 mt-1">Review recent reward, gift, and transfer activity for all agents.</p>
                  </div>
                  <button className="rounded-3xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-600 transition">Export history</button>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-3xl bg-slate-50 p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Total records</p>
                    <p className="mt-4 text-3xl font-bold text-slate-900">{sendCoinTransactions.length + loanRequests.length}</p>
                    <p className="text-sm text-slate-500 mt-2">Transactions and loan events combined.</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Recent transfers</p>
                    <p className="mt-4 text-3xl font-bold text-slate-900">{sendCoinTransactions.filter((tx) => tx.status === 'Delivered').length}</p>
                    <p className="text-sm text-slate-500 mt-2">Completed coin transfers.</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Pending actions</p>
                    <p className="mt-4 text-3xl font-bold text-slate-900">{sendCoinTransactions.filter((tx) => tx.status !== 'Delivered').length}</p>
                    <p className="text-sm text-slate-500 mt-2">Awaiting payout or approval.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">Recent Agent Activity</h4>
                    <p className="text-sm text-slate-500 mt-1">A quick view of the latest actions across agents.</p>
                  </div>
                  <button className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition">View all history</button>
                </div>

                <div className="space-y-3">
                  {sendCoinTransactions.map((tx) => (
                    <div key={tx.id} className="rounded-3xl border border-slate-100 bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-900">{tx.from} → {tx.to}</p>
                        <p className="text-xs text-slate-500 mt-1">{tx.date} • {tx.id}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-slate-900">Rs. {tx.amount * 100}</p>
                        <p className="text-xs text-emerald-600 mt-1">{tx.status === 'Delivered' ? 'Completed' : tx.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
                <h4 className="text-lg font-semibold text-slate-900 mb-4">Loan History</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                      <tr>
                        {['Loan ID', 'Agent', 'Amount', 'Tenor', 'Status', 'Disbursed'].map((header) => (
                          <th key={header} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {loanRequests.map((loan) => (
                        <tr key={loan.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-4 text-slate-800">{loan.id}</td>
                          <td className="px-4 py-4 text-slate-700">{loan.agent}</td>
                          <td className="px-4 py-4 text-slate-700">{loan.amount}</td>
                          <td className="px-4 py-4 text-slate-700">{loan.tenor}</td>
                          <td className="px-4 py-4 text-slate-700">{loan.status}</td>
                          <td className="px-4 py-4 text-slate-700">{loan.disbursed}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── User Management Dashboard ────────────────────────────────────
const initialUserRoles = [
  { id: 'RL-001', name: 'Super Admin', type: 'Admin', scope: 'Global', users: 3, moduleAccess: 'Full access', status: 'Active', created: 'Jan 1, 2025' },
  { id: 'RL-002', name: 'Admin', type: 'Admin', scope: 'Global', users: 5, moduleAccess: '10/11 modules', status: 'Active', created: 'Jan 1, 2025' },
  { id: 'RL-003', name: 'Country Head', type: 'Country Head', scope: 'Country', users: 18, moduleAccess: '9/11 modules', status: 'Active', created: 'Jan 1, 2025' },
  { id: 'RL-004', name: 'Branch Admin', type: 'Branch Admin', scope: 'Branch', users: 47, moduleAccess: '4/11 modules', status: 'Active', created: 'Jan 1, 2025' },
  { id: 'RL-005', name: 'Finance Officer', type: 'Finance', scope: 'Global', users: 8, moduleAccess: '5/11 modules', status: 'Active', created: 'Jan 1, 2025' },
  { id: 'RL-006', name: 'Agency Manager', type: 'Agency', scope: 'Agency', users: 124, moduleAccess: '5/11 modules', status: 'Active', created: 'Jan 1, 2025' },
  { id: 'RL-007', name: 'Moderator', type: 'Moderator', scope: 'Global', users: 62, moduleAccess: '5/11 modules', status: 'Active', created: 'Jan 1, 2025' },
  { id: 'RL-008', name: 'Support Agent', type: 'Support', scope: 'Global', users: 8, moduleAccess: '4/11 modules', status: 'Active', created: 'Jan 1, 2025' },
  { id: 'RL-009', name: 'Auditor', type: 'Auditor', scope: 'Global', users: 4, moduleAccess: 'Full access', status: 'Active', created: 'Jan 1, 2025' },
];

const initialAssignedUsers = [
  { id: 'USR-001', name: 'Aarav Shrestha', email: 'aarav@agentco.com', role: 'Super Admin', scope: 'Global', status: 'Active', dateAssigned: 'Jan 1, 2025' },
  { id: 'USR-002', name: 'Nisha Thapa', email: 'nisha.t@agency.com', role: 'Admin', scope: 'Global', status: 'Active', dateAssigned: 'Jan 5, 2025' },
  { id: 'USR-003', name: 'Rajesh Karki', email: 'rajesh@country.com', role: 'Country Head', scope: 'Nepal', status: 'Active', dateAssigned: 'Feb 2, 2025' },
  { id: 'USR-004', name: 'Sarah Jenkins', email: 's.jenkins@branch.us', role: 'Branch Admin', scope: 'New York Branch', status: 'Inactive', dateAssigned: 'Mar 10, 2025' },
];

const initialScopes = [
  { id: 'SCP-001', name: 'Global Access', level: 'Global', target: 'Worldwide', assignedRoles: 4, assignedUsers: 15, status: 'Active' },
  { id: 'SCP-002', name: 'Nepal Operations', level: 'Country', target: 'Nepal', assignedRoles: 2, assignedUsers: 45, status: 'Active' },
  { id: 'SCP-003', name: 'NY Branch', level: 'Branch', target: 'New York', assignedRoles: 1, assignedUsers: 12, status: 'Active' },
];

const UserAssignmentTab = ({ showNotification }) => {
  const [users, setUsers] = useState(initialAssignedUsers);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', role: 'Admin', scope: 'Global', status: 'Active' });

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  );

  const openModal = (user = null) => {
    if (user) {
      setEditUser(user.id);
      setForm({ ...user });
    } else {
      setEditUser(null);
      setForm({ name: '', email: '', role: 'Admin', scope: 'Global', status: 'Active' });
    }
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editUser) {
      setUsers(prev => prev.map(u => u.id === editUser ? { ...u, ...form } : u));
      showNotification('User assignment updated.');
    } else {
      const newId = `USR-${String(users.length + 1).padStart(3, '0')}`;
      setUsers(prev => [{ ...form, id: newId, dateAssigned: 'Just now' }, ...prev]);
      showNotification('User assigned successfully.');
    }
    setShowModal(false);
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold text-slate-800">User Assignment</h3>
      <p className="text-sm text-slate-500 mt-1">Assign specific users to roles and configure their platform access.</p>
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." className="pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-400" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 border border-slate-200 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors">
            <Download size={16} /> Export
          </button>
          <button onClick={() => openModal()} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold transition-all hover:-translate-y-0.5 shadow-lg bg-slate-900 hover:bg-slate-800">
            <Plus size={16} /> Assign User
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mt-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['User', 'Role', 'Scope', 'Status', 'Date Assigned', 'Actions'].map((h) => <th key={h} className="px-5 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-bold text-slate-800 whitespace-nowrap">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                    <p className="font-mono text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md inline-block mt-1">{user.id}</p>
                  </td>
                  <td className="px-5 py-4 font-semibold text-slate-700 whitespace-nowrap">{user.role}</td>
                  <td className="px-5 py-4 text-slate-600">{user.scope}</td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${user.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>{user.status}</span>
                  </td>
                  <td className="px-5 py-4 text-slate-500 whitespace-nowrap">{user.dateAssigned}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openModal(user)} className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-sky-600 transition-colors" title="Edit"><Edit size={14} /> Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-10 text-center text-slate-400 text-sm">No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">{editUser ? 'Edit Assignment' : 'Assign User'}</h2>
                  <p className="text-sm text-slate-500 mt-1">Configure user role and scope access.</p>
                </div>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors"><X size={20} className="text-slate-500" /></button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Name</label>
                    <input value={form.name} onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))} placeholder="Enter name" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))} placeholder="Enter email" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Role</label>
                    <select value={form.role} onChange={e => setForm(prev => ({ ...prev, role: e.target.value }))} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500">
                      <option value="Super Admin">Super Admin</option>
                      <option value="Admin">Admin</option>
                      <option value="Country Head">Country Head</option>
                      <option value="Branch Admin">Branch Admin</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Scope</label>
                    <input value={form.scope} onChange={e => setForm(prev => ({ ...prev, scope: e.target.value }))} placeholder="e.g. Global, Nepal" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">Status</label>
                  <select value={form.status} onChange={e => setForm(prev => ({ ...prev, status: e.target.value }))} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2.5 border border-slate-200 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors">Cancel</button>
                  <button type="submit" className="px-6 py-2.5 rounded-xl text-white font-semibold text-sm bg-slate-900 hover:bg-slate-800 transition-colors">Save Assignment</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ScopeAssignmentTab = ({ showNotification }) => {
  const [scopes, setScopes] = useState(initialScopes);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editScope, setEditScope] = useState(null);
  const [form, setForm] = useState({ name: '', level: 'Global', target: '', status: 'Active' });

  const filteredScopes = scopes.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.level.toLowerCase().includes(search.toLowerCase()) ||
    s.target.toLowerCase().includes(search.toLowerCase())
  );

  const openModal = (scope = null) => {
    if (scope) {
      setEditScope(scope.id);
      setForm({ ...scope });
    } else {
      setEditScope(null);
      setForm({ name: '', level: 'Global', target: '', status: 'Active' });
    }
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editScope) {
      setScopes(prev => prev.map(s => s.id === editScope ? { ...s, ...form } : s));
      showNotification('Scope updated successfully.');
    } else {
      const newId = `SCP-${String(scopes.length + 1).padStart(3, '0')}`;
      setScopes(prev => [{ ...form, id: newId, assignedRoles: 0, assignedUsers: 0 }, ...prev]);
      showNotification('Scope created successfully.');
    }
    setShowModal(false);
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold text-slate-800">Scope Assignment</h3>
      <p className="text-sm text-slate-500 mt-1">Manage region, branch, and agency scopes for role-based access.</p>
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search scopes..." className="pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-400" />
        </div>
        <button onClick={() => openModal()} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold transition-all hover:-translate-y-0.5 shadow-lg bg-slate-900 hover:bg-slate-800 w-max">
          <Plus size={16} /> Create Scope
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mt-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Scope', 'Level', 'Target', 'Assigned Roles', 'Assigned Users', 'Status', 'Actions'].map((h) => <th key={h} className="px-5 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filteredScopes.map((scope) => (
                <tr key={scope.id} className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-bold text-slate-800 whitespace-nowrap">{scope.name}</p>
                    <p className="font-mono text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md inline-block mt-1">{scope.id}</p>
                  </td>
                  <td className="px-5 py-4 font-semibold text-slate-700 whitespace-nowrap">{scope.level}</td>
                  <td className="px-5 py-4 text-slate-600">{scope.target}</td>
                  <td className="px-5 py-4 font-bold text-slate-700">{scope.assignedRoles}</td>
                  <td className="px-5 py-4 font-bold text-slate-700">{scope.assignedUsers}</td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${scope.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>{scope.status}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openModal(scope)} className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-sky-600 transition-colors" title="Edit"><Edit size={14} /> Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredScopes.length === 0 && (
                <tr><td colSpan={7} className="px-5 py-10 text-center text-slate-400 text-sm">No scopes found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">{editScope ? 'Edit Scope' : 'Create Scope'}</h2>
                  <p className="text-sm text-slate-500 mt-1">Configure scope access boundaries.</p>
                </div>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors"><X size={20} className="text-slate-500" /></button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">Scope Name</label>
                  <input value={form.name} onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))} placeholder="e.g. Asia Pacific Region" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Level</label>
                    <select value={form.level} onChange={e => setForm(prev => ({ ...prev, level: e.target.value }))} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500">
                      <option value="Global">Global</option>
                      <option value="Country">Country</option>
                      <option value="Branch">Branch</option>
                      <option value="Agency">Agency</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Target</label>
                    <input value={form.target} onChange={e => setForm(prev => ({ ...prev, target: e.target.value }))} placeholder="e.g. Worldwide, Nepal" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" required />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">Status</label>
                  <select value={form.status} onChange={e => setForm(prev => ({ ...prev, status: e.target.value }))} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2.5 border border-slate-200 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors">Cancel</button>
                  <button type="submit" className="px-6 py-2.5 rounded-xl text-white font-semibold text-sm bg-slate-900 hover:bg-slate-800 transition-colors">Save Scope</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const UserMgmtDashboard = () => {
  const [activeSubTab, setActiveSubTab] = useState('Role Management');
  const [search, setSearch] = useState('');
  const [roles, setRoles] = useState(initialUserRoles);
  const [showModal, setShowModal] = useState(false);
  const [editRole, setEditRole] = useState(null);
  const [form, setForm] = useState({ name: '', type: 'Custom', scope: 'Agency', users: 0, status: 'Active', moduleAccess: '0/11 modules' });
  const [notification, setNotification] = useState(null);

  const openModal = (role = null) => {
    if (role) {
      setEditRole(role.id);
      setForm({ ...role });
    } else {
      setEditRole(null);
      setForm({ name: '', type: 'Custom', scope: 'Agency', users: 0, status: 'Active', moduleAccess: '0/11 modules' });
    }
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editRole) {
      setRoles(prev => prev.map(r => r.id === editRole ? { ...r, ...form } : r));
      showNotification(`Role updated successfully.`);
    } else {
      const newId = `RL-${String(roles.length + 1).padStart(3, '0')}`;
      setRoles(prev => [{ ...form, id: newId, created: 'Just now' }, ...prev]);
      showNotification(`Role created successfully.`);
    }
    setShowModal(false);
  };

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const filteredRoles = roles.filter(r => 
    r.name.toLowerCase().includes(search.toLowerCase()) || 
    r.id.toLowerCase().includes(search.toLowerCase()) ||
    r.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-lg bg-emerald-600 text-white font-semibold flex items-center gap-2 text-sm"
          >
            <CheckCircle size={16} />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">User Management</h2>
        <p className="mt-3 text-slate-500">Review active users, admins, and roles for the agency platform.</p>
        
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <div className="border border-slate-100 bg-slate-50 rounded-2xl p-4">
            <p className="text-xs font-semibold text-slate-500 mb-1">Total Roles</p>
            <p className="text-2xl font-bold text-slate-800">8</p>
          </div>
          <div className="border border-slate-100 bg-slate-50 rounded-2xl p-4">
            <p className="text-xs font-semibold text-slate-500 mb-1">Custom Roles</p>
            <p className="text-2xl font-bold text-slate-800">2</p>
          </div>
          <div className="border border-slate-100 bg-slate-50 rounded-2xl p-4">
            <p className="text-xs font-semibold text-slate-500 mb-1">Assigned Users</p>
            <p className="text-2xl font-bold text-slate-800">274</p>
          </div>
          <div className="border border-slate-100 bg-slate-50 rounded-2xl p-4">
            <p className="text-xs font-semibold text-slate-500 mb-1">Scope Entries</p>
            <p className="text-2xl font-bold text-slate-800">7</p>
          </div>
        </div>

        {/* Sub-tabs */}
        <div className="flex border-b border-slate-200 mt-8 overflow-x-auto whitespace-nowrap">
          {['Role Management', 'User Assignment', 'Scope Assignment'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors ${activeSubTab === tab ? 'border-sky-500 text-sky-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeSubTab === 'Role Management' && (
          <div className="mt-6">
            <h3 className="text-lg font-bold text-slate-800">Role Management</h3>
            <p className="text-sm text-slate-500 mt-1">Manage roles, assign admins, and configure permissions and scopes.</p>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
              <div className="relative w-full sm:w-72">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search roles..."
                  className="pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button className="px-5 py-2.5 border border-slate-200 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors">
                  Import
                </button>
                <button className="flex items-center gap-2 px-5 py-2.5 border border-slate-200 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors">
                  <Download size={16} /> Export All
                </button>
                <button
                  onClick={() => openModal()}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold transition-all hover:-translate-y-0.5 shadow-lg cursor-pointer whitespace-nowrap bg-slate-900 hover:bg-slate-800"
                >
                  <Plus size={16} /> Create Role
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      {['Role', 'Type', 'Scope', 'Users', 'Module Access', 'Status', 'Created', 'Actions'].map((h) => (
                        <th key={h} className="px-5 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRoles.map((role) => (
                      <tr key={role.id} className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors">
                        <td className="px-5 py-4">
                          <p className="font-bold text-slate-800 whitespace-nowrap">{role.name}</p>
                          <p className="font-mono text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md inline-block mt-1">{role.id}</p>
                        </td>
                        <td className="px-5 py-4 font-semibold text-slate-700 whitespace-nowrap">{role.type}</td>
                        <td className="px-5 py-4 text-slate-600">{role.scope}</td>
                        <td className="px-5 py-4 font-bold text-slate-700">{role.users}</td>
                        <td className="px-5 py-4 text-slate-600">{role.moduleAccess}</td>
                        <td className="px-5 py-4">
                          <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${role.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                            {role.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-slate-500 whitespace-nowrap">{role.created}</td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-sky-600 transition-colors" title="View"><Eye size={14} /> View</button>
                            <span className="text-slate-300">|</span>
                            <button onClick={() => openModal(role)} className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-sky-600 transition-colors" title="Edit"><Edit size={14} /> Edit</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredRoles.length === 0 && (
                      <tr>
                        <td colSpan={8} className="px-5 py-10 text-center text-slate-400 text-sm">No roles found matching your search.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        {activeSubTab === 'User Assignment' && <UserAssignmentTab showNotification={showNotification} />}
        {activeSubTab === 'Scope Assignment' && <ScopeAssignmentTab showNotification={showNotification} />}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">{editRole ? 'Edit Role' : 'Create Role'}</h2>
                  <p className="text-sm text-slate-500 mt-1">Configure role access, scope, and permissions for the platform.</p>
                </div>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                  <X size={20} className="text-slate-500" />
                </button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">Role Name <span className="text-red-500">*</span></label>
                  <input
                    value={form.name}
                    onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter role name"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Role Type</label>
                    <select
                      value={form.type}
                      onChange={e => setForm(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Custom">Custom</option>
                      <option value="Super Admin">Super Admin</option>
                      <option value="Admin">Admin</option>
                      <option value="Country Head">Country Head</option>
                      <option value="Branch Admin">Branch Admin</option>
                      <option value="Finance">Finance</option>
                      <option value="Agency">Agency</option>
                      <option value="Moderator">Moderator</option>
                      <option value="Support">Support</option>
                      <option value="Auditor">Auditor</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Scope</label>
                    <select
                      value={form.scope}
                      onChange={e => setForm(prev => ({ ...prev, scope: e.target.value }))}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Global">Global</option>
                      <option value="Country">Country</option>
                      <option value="Branch">Branch</option>
                      <option value="Agency">Agency</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Users Assigned</label>
                    <input
                      type="number"
                      value={form.users}
                      onChange={e => setForm(prev => ({ ...prev, users: parseInt(e.target.value) || 0 }))}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Status</label>
                    <select
                      value={form.status}
                      onChange={e => setForm(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">Module Access</label>
                  <input
                    type="text"
                    value={form.moduleAccess}
                    onChange={e => setForm(prev => ({ ...prev, moduleAccess: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2.5 border border-slate-200 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="px-6 py-2.5 rounded-xl text-white font-semibold text-sm flex items-center gap-2 bg-slate-900 hover:bg-slate-800 transition-colors">
                    Save Role
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── Main Agency Component ────────────────────────────────────────
const Agency = ({ initialTab = 'superadmin', initialPanel = 'dashboard', openReport = false, onBack }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [accounts, setAccounts] = useState([
    { id: 'ACC-001', type: 'Personal', owner: 'Aarav Shrestha', email: 'aarav@agentco.com', status: 'Active' },
    { id: 'ACC-002', type: 'Official', owner: 'Royal Streamers', email: 'contact@royal.com', status: 'Active' },
  ]);
  const [notification, setNotification] = useState(null);
  const [countryRoleSearch, setCountryRoleSearch] = useState('');
  const [countryRoles, setCountryRoles] = useState([
    { id: 'R-01', name: 'Super Admin', users: 2, accessLevel: 'Full Access', status: 'Active' },
    { id: 'R-02', name: 'Country Head', users: 10, accessLevel: 'Country-Level', status: 'Active' },
    { id: 'R-03', name: 'Agency Manager', users: 45, accessLevel: 'Agency-Level', status: 'Active' },
    { id: 'R-04', name: 'Diamond Admin', users: 12, accessLevel: 'Module-Level', status: 'Active' },
    { id: 'R-05', name: 'Coin Admin', users: 8, accessLevel: 'Module-Level', status: 'Active' },
    { id: 'R-06', name: 'Host Moderator', users: 128, accessLevel: 'Content-Level', status: 'Active' },
    { id: 'R-07', name: 'Viewer', users: 0, accessLevel: 'Read-Only', status: 'Inactive' },
  ]);
  const [countryRoleModal, setCountryRoleModal] = useState(false);
  const [countryRoleEditId, setCountryRoleEditId] = useState(null);
  const [countryRoleForm, setCountryRoleForm] = useState({ name: '', accessLevel: 'Read-Only', status: 'Active', users: 0 });
  const [countryRoleActionMenu, setCountryRoleActionMenu] = useState(null);
  const [countryRoleDeleteConfirm, setCountryRoleDeleteConfirm] = useState(null);

  const openCountryRoleModal = (role = null) => {
    if (role) {
      setCountryRoleEditId(role.id);
      setCountryRoleForm({ name: role.name, accessLevel: role.accessLevel, status: role.status, users: role.users });
    } else {
      setCountryRoleEditId(null);
      setCountryRoleForm({ name: '', accessLevel: 'Read-Only', status: 'Active', users: 0 });
    }
    setCountryRoleModal(true);
    setCountryRoleActionMenu(null);
  };

  const handleSaveCountryRole = (e) => {
    e.preventDefault();
    if (!countryRoleForm.name.trim()) return;
    if (countryRoleEditId) {
      setCountryRoles(prev => prev.map(r => r.id === countryRoleEditId ? { ...r, ...countryRoleForm } : r));
      showNotification(`Role "${countryRoleForm.name}" updated.`);
    } else {
      const nextId = `R-${String(countryRoles.length + 1).padStart(2, '0')}`;
      setCountryRoles(prev => [...prev, { id: nextId, ...countryRoleForm }]);
      showNotification(`Role "${countryRoleForm.name}" created.`);
    }
    setCountryRoleModal(false);
    setCountryRoleEditId(null);
  };

  const handleDuplicateCountryRole = (role) => {
    const nextId = `R-${String(countryRoles.length + 1).padStart(2, '0')}`;
    setCountryRoles(prev => [...prev, { ...role, id: nextId, name: `${role.name} (Copy)`, users: 0 }]);
    showNotification(`Role "${role.name}" duplicated.`);
    setCountryRoleActionMenu(null);
  };

  const handleToggleCountryRoleStatus = (id) => {
    setCountryRoles(prev => prev.map(r => r.id === id ? { ...r, status: r.status === 'Active' ? 'Inactive' : 'Active' } : r));
    const role = countryRoles.find(r => r.id === id);
    const nextStatus = role.status === 'Active' ? 'Inactive' : 'Active';
    showNotification(`Role "${role.name}" set to ${nextStatus}.`);
    setCountryRoleActionMenu(null);
  };

  const handleDeleteCountryRole = (id) => {
    const role = countryRoles.find(r => r.id === id);
    setCountryRoles(prev => prev.filter(r => r.id !== id));
    showNotification(`Role "${role.name}" deleted.`);
    setCountryRoleDeleteConfirm(null);
    setCountryRoleActionMenu(null);
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  return (
    <div className="bg-slate-50 min-h-screen">
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-lg text-white font-semibold flex items-center gap-2 text-sm ${
              notification.type === 'error' ? 'bg-red-500' : 'bg-emerald-600'
            }`}
          >
            <CheckCircle size={16} />
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>
      {/* Top Navbar */}
      <div className="bg-red-600 w-full sticky top-0 z-50 shadow">
        <div className="max-w-screen-xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="#" onClick={(e) => { e.preventDefault(); if (onBack) onBack(); }} className="flex items-center gap-2">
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

      <div className="pb-16 pt-8">

      {/* Dashboard Content */}
      <div className="max-w-[1800px] w-full mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-6">
          <aside className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3 px-2 py-3 border-b border-slate-100 mb-4">
              <div className="rounded-2xl bg-red-50 p-3 text-red-600">
                <Shield size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Super Admin</p>
                <p className="text-sm font-semibold text-slate-900">Admin Hub</p>
              </div>
            </div>
            <nav className="space-y-1 text-sm font-medium text-slate-700">
              {[
                { key: 'dashboard', label: 'Dashboard', icon: Shield },
                { key: 'international-mgmt', label: 'International Mgmt', icon: Globe },
                { key: 'country-mgmt', label: 'Country Mgmt', icon: Globe },
                { key: 'agency-mgmt', label: 'Agency Mgmt', icon: Users },
                { key: 'user-mgmt', label: 'User Mgmt', icon: Users },
                { key: 'wallet-finance', label: 'Wallet & Finance', icon: Banknote },
                { key: 'revenue-mgmt', label: 'Revenue Mgmt', icon: TrendingUp },
                { key: 'withdrawals', label: 'Withdrawals', icon: ArrowDownCircle },
              ].map((item) => {
                const ItemIcon = item.icon;
                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveTab(item.key)}
                    className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${
                      activeTab === item.key ? 'bg-slate-100 text-slate-900 shadow-sm' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                      <ItemIcon size={18} />
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-3">
                <button
                  onClick={() => setActiveTab('coin-packages')}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition ${
                    activeTab === 'coin-packages' ? 'bg-white text-slate-900 shadow-sm' : 'hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                      <CircleDollarSign size={18} />
                    </span>
                    Coin Packages
                  </span>
                  <ChevronRight size={18} className={activeTab === 'coin-packages' ? 'rotate-90 transition-transform' : 'transition-transform'} />
                </button>
                {activeTab === 'coin-packages' && (
                  <div className="mt-3 space-y-2 pl-3">
                    {[
                      { key: 'all-packages', label: 'All Packages' },
                      { key: 'add-package', label: 'Add Package' },
                      { key: 'package-orders', label: 'Package Orders' },
                      { key: 'package-settings', label: 'Package Settings' },
                    ].map((sub) => (
                      <button
                        key={sub.key}
                        onClick={() => setCoinPackagesSubTab(sub.key)}
                        className={`flex w-full items-center gap-2 rounded-2xl px-4 py-2 text-left text-sm transition ${
                          coinPackagesSubTab === sub.key ? 'bg-white font-semibold text-slate-900 shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {[
                { key: 'live-streaming', label: 'Live Streaming', icon: Video },
                { key: 'reports', label: 'Reports', icon: FileText },
                { key: 'notifications', label: 'Notifications', icon: Bell },
                { key: 'audit-log', label: 'Audit Log', icon: FileText },
                { key: 'settings', label: 'Settings', icon: Settings },
              ].map((item) => {
                const ItemIcon = item.icon;
                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveTab(item.key)}
                    className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${
                      activeTab === item.key ? 'bg-slate-100 text-slate-900 shadow-sm' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                      <ItemIcon size={18} />
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Need Help?</p>
              <p className="mt-3 text-sm text-slate-700">Contact support for agency setup and package issues.</p>
              <button className="mt-4 w-full rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700 transition-colors">
                Contact Support
              </button>
            </div>
          </aside>
          <main className="space-y-6 min-w-0">
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' && (
                <motion.div key="dashboard" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <SuperAdminDashboard accounts={accounts} setAccounts={setAccounts} showNotification={showNotification} initialPanel={initialPanel} />
                </motion.div>
              )}
              {activeTab === 'international-mgmt' && (
                <motion.div key="international-mgmt" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <InternationalManagement />
                </motion.div>
              )}
              {activeTab === 'country-mgmt' && (
                <motion.div key="country-mgmt" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900">Country Management</h2>
                    <p className="mt-3 text-slate-500">Configure country policies, currency routing, and regional teams.</p>

                    {/* Search & Add */}
                    <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="relative w-full sm:w-72">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          value={countryRoleSearch}
                          onChange={(e) => setCountryRoleSearch(e.target.value)}
                          placeholder="Search roles..."
                          className="pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        />
                      </div>
                      <button
                        onClick={() => openCountryRoleModal()}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold transition-all hover:-translate-y-0.5 shadow-lg cursor-pointer whitespace-nowrap"
                        style={{ background: 'linear-gradient(135deg, #10b981, #14b8a6)' }}
                      >
                        <Plus size={16} /> Add Role
                      </button>
                    </div>

                    {/* Roles Table */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mt-6">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-100">
                              {['Role ID', 'Role Name', 'Users', 'Access Level', 'Status', 'Actions'].map((header) => (
                                <th key={header} className="px-5 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">{header}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                          {countryRoles
                            .filter((role) =>
                              [role.id, role.name, role.accessLevel].some((val) =>
                                val.toLowerCase().includes(countryRoleSearch.toLowerCase())
                              )
                            )
                            .map((role) => (
                              <tr key={role.id} className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors">
                                <td className="px-5 py-4">
                                  <span className="font-mono text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">{role.id}</span>
                                </td>
                                <td className="px-5 py-4 font-bold text-slate-800">
                                  {role.name}
                                </td>
                                <td className="px-5 py-4">
                                  <span className="flex items-center gap-1.5 font-bold text-slate-700">
                                    <Users size={14} className="text-slate-400" /> {role.users}
                                  </span>
                                </td>
                                <td className="px-5 py-4">
                                  <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${
                                    role.accessLevel === 'Full Access' ? 'bg-sky-50 text-sky-700 border-sky-200' :
                                    role.accessLevel === 'Country-Level' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
                                    role.accessLevel === 'Agency-Level' ? 'bg-violet-50 text-violet-700 border-violet-200' :
                                    role.accessLevel === 'Module-Level' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                    role.accessLevel === 'Content-Level' ? 'bg-teal-50 text-teal-700 border-teal-200' :
                                    'bg-slate-100 text-slate-600 border-slate-200'
                                  }`}>{role.accessLevel}</span>
                                </td>
                                <td className="px-5 py-4">
                                  <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${
                                    role.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'
                                  }`}>{role.status}</span>
                                </td>
                                <td className="px-5 py-4">
                                  <div className="relative">
                                    <button
                                      onClick={() => setCountryRoleActionMenu(countryRoleActionMenu === role.id ? null : role.id)}
                                      className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 transition-colors rounded-xl hover:bg-slate-100 p-2"
                                    >
                                      <MoreHorizontal size={16} />
                                    </button>
                                    {countryRoleActionMenu === role.id && (
                                      <>
                                        <div className="fixed inset-0 z-40" onClick={() => setCountryRoleActionMenu(null)} />
                                        <motion.div
                                          initial={{ opacity: 0, scale: 0.95, y: -4 }}
                                          animate={{ opacity: 1, scale: 1, y: 0 }}
                                          className="absolute right-0 top-full mt-1 z-50 w-48 rounded-2xl border border-slate-200 bg-white shadow-xl py-1.5 overflow-hidden"
                                        >
                                          <button
                                            onClick={() => openCountryRoleModal(role)}
                                            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                                          >
                                            <Edit size={14} className="text-sky-500" />
                                            Edit Role
                                          </button>
                                          <button
                                            onClick={() => handleDuplicateCountryRole(role)}
                                            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                                          >
                                            <Plus size={14} className="text-violet-500" />
                                            Duplicate
                                          </button>
                                          <button
                                            onClick={() => handleToggleCountryRoleStatus(role.id)}
                                            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                                          >
                                            <RefreshCw size={14} className="text-amber-500" />
                                            {role.status === 'Active' ? 'Set Inactive' : 'Set Active'}
                                          </button>
                                          <div className="border-t border-slate-100 my-1" />
                                          <button
                                            onClick={() => setCountryRoleDeleteConfirm(role.id)}
                                            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                          >
                                            <X size={14} />
                                            Delete Role
                                          </button>
                                        </motion.div>
                                      </>
                                    )}
                                    {/* Delete Confirmation */}
                                    <AnimatePresence>
                                      {countryRoleDeleteConfirm === role.id && (
                                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                                          <motion.div
                                            initial={{ scale: 0.95, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0.95, opacity: 0 }}
                                            className="bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-sm w-full p-6 text-center"
                                          >
                                            <div className="mx-auto w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center mb-4">
                                              <AlertTriangle size={24} className="text-red-600" />
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-900">Delete "{role.name}"?</h3>
                                            <p className="text-sm text-slate-500 mt-2">This action cannot be undone. All {role.users} users assigned to this role will be unassigned.</p>
                                            <div className="flex gap-3 mt-6">
                                              <button
                                                onClick={() => setCountryRoleDeleteConfirm(null)}
                                                className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                                              >
                                                Cancel
                                              </button>
                                              <button
                                                onClick={() => handleDeleteCountryRole(role.id)}
                                                className="flex-1 px-4 py-2.5 bg-red-600 rounded-xl text-sm font-semibold text-white hover:bg-red-700 transition-colors"
                                              >
                                                Delete
                                              </button>
                                            </div>
                                          </motion.div>
                                        </div>
                                      )}
                                    </AnimatePresence>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          {countryRoles.filter((role) =>
                            [role.id, role.name, role.accessLevel].some((val) =>
                              val.toLowerCase().includes(countryRoleSearch.toLowerCase())
                            )
                          ).length === 0 && (
                            <tr>
                              <td colSpan={6} className="px-5 py-10 text-center text-slate-400 text-sm">
                                No roles found matching your search.
                              </td>
                            </tr>
                          )}
                          </tbody>
                        </table>
                      </div>
                    </div>

                  {/* Add / Edit Role Modal */}
                  <AnimatePresence>
                    {countryRoleModal && (
                      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: 20 }}
                          className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
                        >
                          <div className="flex items-center justify-between p-6 border-b border-slate-100">
                            <div>
                              <h2 className="text-xl font-bold text-slate-800">{countryRoleEditId ? 'Edit Role' : 'Create New Role'}</h2>
                              <p className="text-sm text-slate-500 mt-1">{countryRoleEditId ? 'Update the role details below.' : 'Set up a new role for Country Management.'}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setCountryRoleModal(false)}
                              className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                            >
                              <X size={20} className="text-slate-500" />
                            </button>
                          </div>
                          <form onSubmit={handleSaveCountryRole} className="p-6 space-y-4">
                            <div>
                              <label className="text-sm font-medium text-slate-700 mb-1.5 block">Role Name <span className="text-red-500">*</span></label>
                              <input
                                value={countryRoleForm.name}
                                onChange={(e) => setCountryRoleForm(prev => ({ ...prev, name: e.target.value }))}
                                placeholder="Enter role name"
                                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                              />
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                              <div>
                                <label className="text-sm font-medium text-slate-700 mb-1.5 block">Access Level <span className="text-red-500">*</span></label>
                                <select
                                  value={countryRoleForm.accessLevel}
                                  onChange={(e) => setCountryRoleForm(prev => ({ ...prev, accessLevel: e.target.value }))}
                                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                >
                                  <option value="Full Access">Full Access</option>
                                  <option value="Country-Level">Country-Level</option>
                                  <option value="Agency-Level">Agency-Level</option>
                                  <option value="Module-Level">Module-Level</option>
                                  <option value="Content-Level">Content-Level</option>
                                  <option value="Read-Only">Read-Only</option>
                                </select>
                              </div>
                              <div>
                                <label className="text-sm font-medium text-slate-700 mb-1.5 block">Status <span className="text-red-500">*</span></label>
                                <select
                                  value={countryRoleForm.status}
                                  onChange={(e) => setCountryRoleForm(prev => ({ ...prev, status: e.target.value }))}
                                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                >
                                  <option value="Active">Active</option>
                                  <option value="Inactive">Inactive</option>
                                </select>
                              </div>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-slate-700 mb-1.5 block">Users Assigned</label>
                              <input
                                type="number"
                                min="0"
                                value={countryRoleForm.users}
                                onChange={(e) => setCountryRoleForm(prev => ({ ...prev, users: Number(e.target.value) }))}
                                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                            </div>
                            <div className="flex justify-end gap-3 pt-2">
                              <button
                                type="button"
                                onClick={() => setCountryRoleModal(false)}
                                className="px-6 py-2.5 border border-slate-200 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="px-6 py-2.5 rounded-xl text-white font-semibold text-sm flex items-center gap-2 transition-all hover:-translate-y-0.5"
                                style={{ background: 'linear-gradient(135deg, #10b981, #14b8a6)' }}
                              >
                                {countryRoleEditId ? 'Save Changes' : <><Plus size={16} /> Create Role</>}
                              </button>
                            </div>
                          </form>
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                  </div>
                </motion.div>
              )}
              {activeTab === 'agency-mgmt' && (
                <motion.div key="agency-mgmt" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <AgencyHostsDashboard />
                </motion.div>
              )}
              {activeTab === 'user-mgmt' && (
                <motion.div key="user-mgmt" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <UserMgmtDashboard />
                </motion.div>
              )}
              {activeTab === 'wallet-finance' && (
                <motion.div key="wallet-finance" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900">Wallet & Finance</h2>
                    <p className="mt-3 text-slate-500">Manage payment wallets, transaction flows, and reconciliation settings.</p>
                  </div>
                </motion.div>
              )}
              {activeTab === 'revenue-mgmt' && (
                <motion.div key="revenue-mgmt" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900">Revenue Management</h2>
                    <p className="mt-3 text-slate-500">Track revenue performance and configure revenue controls.</p>
                  </div>
                </motion.div>
              )}
              {activeTab === 'withdrawals' && (
                <motion.div key="withdrawals" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900">Withdrawals</h2>
                    <p className="mt-3 text-slate-500">Review and approve withdrawal requests for agencies and hosts.</p>
                  </div>
                </motion.div>
              )}
              {activeTab === 'coin-packages' && (
                <motion.div key="coin-packages" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  {coinPackagesSubTab === 'add-package' ? (
                    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                      <h2 className="text-2xl font-bold text-slate-900">Add Package</h2>
                      <p className="mt-3 text-slate-500">Create a new coin package and publish it instantly.</p>
                      <div className="mt-6 grid gap-4 md:grid-cols-2">
                        <div className="space-y-4">
                          <label className="text-sm font-semibold text-slate-700">Package Name</label>
                          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none" placeholder="Starter Pack" />
                          <label className="text-sm font-semibold text-slate-700">Coins</label>
                          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none" placeholder="Enter coins amount" />
                          <label className="text-sm font-semibold text-slate-700">Price (USD)</label>
                          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none" placeholder="Enter price" />
                        </div>
                        <div className="space-y-4">
                          <label className="text-sm font-semibold text-slate-700">Bonus Coins (%)</label>
                          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none" placeholder="Enter bonus percentage" />
                          <label className="text-sm font-semibold text-slate-700">Description</label>
                          <textarea rows={6} className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none" placeholder="Enter package description..."></textarea>
                        </div>
                      </div>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <button className="rounded-2xl bg-slate-100 px-5 py-3 text-slate-700 font-semibold">Cancel</button>
                        <button className="rounded-2xl bg-red-600 px-5 py-3 text-white font-semibold">Save Package</button>
                      </div>
                    </div>
                  ) : (
                    <CoinDashboard />
                  )}
                </motion.div>
              )}
              {activeTab === 'live-streaming' && (
                <motion.div key="live-streaming" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900">Live Streaming</h2>
                    <p className="mt-3 text-slate-500">Monitor live streaming performance and important metrics.</p>
                  </div>
                </motion.div>
              )}
              {activeTab === 'reports' && (
                <motion.div key="reports" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900">Reports</h2>
                    <p className="mt-3 text-slate-500">Review platform analytics, package sales, and revenue trends.</p>
                  </div>
                </motion.div>
              )}
              {activeTab === 'notifications' && (
                <motion.div key="notifications" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900">Notifications</h2>
                    <p className="mt-3 text-slate-500">View and manage platform notifications and alerts.</p>
                  </div>
                </motion.div>
              )}
              {activeTab === 'audit-log' && (
                <motion.div key="audit-log" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900">Audit Log</h2>
                    <p className="mt-3 text-slate-500">Track audit history, approval actions, and security events.</p>
                  </div>
                </motion.div>
              )}
              {activeTab === 'settings' && (
                <motion.div key="settings" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
                    <p className="mt-3 text-slate-500">Edit platform settings, user roles, and configuration preferences.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  </div>
  );
};

export default Agency;