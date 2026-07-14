import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Globe, Shield, Lock, CircleDollarSign, Banknote, Key, Settings,
  Users, ChevronRight, LayoutDashboard, ShieldCheck, CreditCard, Bell,
  TrendingUp, Activity, BarChart3, Wallet, FileText, Search, Filter,
  ToggleLeft, ToggleRight, Plus, X, History, SlidersHorizontal, UserCog,
  Wrench, Mail, ShieldAlert, Clock, ScanFace, Heart, Star, Check, BellOff,
  Gamepad2,
} from 'lucide-react';

import {
  SuperAdminOverviewPanel,
  CountryManagementPanel,
  CountryHeadsPanel,
  IPGeoSecurityPanel,
  AgencyManagementPanel,
  superAdminNavItems,
} from './Countryheadpanels';

// 🆕 Import Agency Management Hub
import AgencyManagementHub from './AgencyManagement/index';
// 🆕 Import Agent Account Opening
import AgentAccountOpening from './AgencyManagement/Agentaccountopening';
// 🆕 Import Game Play List
import GamePlayListPanel from './AgencyManagement/GamePlayList';

// ============================================
// SIDEBAR NAV ITEMS
// ============================================

const sidebarItems = [
  {
    key: 'dashboard',
    label: 'Country Dashboard',
    icon: LayoutDashboard,
    color: '#3b82f6',
    bg: '#eff6ff'
  },
  {
    key: 'country-management',
    label: 'Country Management',
    icon: Globe,
    color: '#10b981',
    bg: '#ecfdf5'
  },
  {
    key: 'ip-geo',
    label: 'IP & Geo Security',
    icon: ShieldCheck,
    color: '#f59e0b',
    bg: '#fffbeb'
  },
  {
    key: 'access-control',
    label: 'Access Control',
    icon: Key,
    color: '#8b5cf6',
    bg: '#f5f3ff'
  },
  {
    key: 'currency-management',
    label: 'Currency Management',
    icon: CreditCard,
    color: '#ec4899',
    bg: '#fdf2f8'
  },
  {
    key: 'banking-wallet',
    label: 'Banking & Wallet Integration',
    icon: Banknote,
    color: '#14b8a6',
    bg: '#f0fdfa'
  },
  {
    key: 'login-control',
    label: 'Country Login Control',
    icon: Lock,
    color: '#ef4444',
    bg: '#fef2f2'
  },
  {
    key: 'agency-management',
    label: 'Agency Management',
    icon: Settings,
    color: '#64748b',
    bg: '#f1f5f9'
  },
  // 🆕 Agent account opening
  {
    key: 'agent-accounts',
    label: 'Agent Accounts',
    icon: UserCog,
    color: '#0ea5e9',
    bg: '#f0f9ff'
  },
  // 🆕 Game Play List
  {
    key: 'game-play-list',
    label: 'Game Play List',
    icon: Gamepad2,
    color: '#f97316',
    bg: '#fff7ed'
  },
  // 🆕 Favorites
  {
    key: 'favorites',
    label: 'Favorites',
    icon: Heart,
    color: '#e11d48',
    bg: '#fff1f2'
  },
  // 🆕 History
  {
    key: 'history',
    label: 'History',
    icon: History,
    color: '#a855f7',
    bg: '#faf5ff'
  },
  // 🆕 Settings
  {
    key: 'settings',
    label: 'Settings',
    icon: SlidersHorizontal,
    color: '#475569',
    bg: '#f8fafc'
  },
];

// ============================================
// PLACEHOLDER DATA FOR PANELS NOT YET BUILT
// ============================================

const accessControlRoles = [
  {
    id: 'R-01',
    name: 'Super Admin',
    users: 2,
    level: 'Full Access',
    status: 'Active'
  },
  {
    id: 'R-02',
    name: 'Country Head',
    users: 10,
    level: 'Country-Level',
    status: 'Active'
  },
  {
    id: 'R-03',
    name: 'Agency Manager',
    users: 45,
    level: 'Agency-Level',
    status: 'Active'
  },
  {
    id: 'R-04',
    name: 'Diamond Admin',
    users: 12,
    level: 'Module-Level',
    status: 'Active'
  },
  {
    id: 'R-05',
    name: 'Coin Admin',
    users: 8,
    level: 'Module-Level',
    status: 'Active'
  },
  {
    id: 'R-06',
    name: 'Host Moderator',
    users: 128,
    level: 'Content-Level',
    status: 'Active'
  },
  {
    id: 'R-07',
    name: 'Viewer',
    users: 0,
    level: 'Read-Only',
    status: 'Inactive'
  },
];

const currencies = [
  { code: 'USD', name: 'US Dollar', symbol: '$', rate: 1.0, status: 'Active' },
  { code: 'NPR', name: 'Nepalese Rupee', symbol: '₨', rate: 133.5, status: 'Active' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', rate: 83.12, status: 'Active' },
  { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp', rate: 15650, status: 'Active' },
  { code: 'PHP', name: 'Philippine Peso', symbol: '₱', rate: 56.3, status: 'Active' },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', rate: 3.67, status: 'Active' },
  { code: 'SAR', name: 'Saudi Riyal', symbol: '﷼', rate: 3.75, status: 'Suspended' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', rate: 4.92, status: 'Active' },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺', rate: 27.1, status: 'Active' },
  { code: 'EGP', name: 'Egyptian Pound', symbol: 'E£', rate: 30.85, status: 'Active' },
];

const bankingProviders = [
  {
    name: 'eSewa',
    type: 'Wallet',
    countries: 'Nepal',
    txns: '12.4K',
    status: 'Active'
  },
  {
    name: 'Khalti',
    type: 'Wallet',
    countries: 'Nepal',
    txns: '8.2K',
    status: 'Active'
  },
  {
    name: 'PayPal',
    type: 'Gateway',
    countries: 'Global',
    txns: '34.1K',
    status: 'Active'
  },
  {
    name: 'Stripe',
    type: 'Gateway',
    countries: 'US, EU, APAC',
    txns: '67.8K',
    status: 'Active'
  },
  {
    name: 'Razorpay',
    type: 'Gateway',
    countries: 'India',
    txns: '22.5K',
    status: 'Active'
  },
  {
    name: 'GCash',
    type: 'Wallet',
    countries: 'Philippines',
    txns: '15.3K',
    status: 'Active'
  },
  {
    name: 'Dana',
    type: 'Wallet',
    countries: 'Indonesia',
    txns: '9.7K',
    status: 'Active'
  },
  {
    name: 'Apple Pay',
    type: 'Wallet',
    countries: 'Global',
    txns: '19.2K',
    status: 'Maintenance'
  },
];

const loginMethods = [
  {
    method: 'Phone OTP',
    enabled: true,
    countries: 10,
    desc: 'SMS-based one-time password verification'
  },
  {
    method: 'Email Password',
    enabled: true,
    countries: 10,
    desc: 'Traditional email & password login'
  },
  {
    method: 'Google SSO',
    enabled: true,
    countries: 8,
    desc: 'Google OAuth2 single sign-on'
  },
  {
    method: 'Facebook SSO',
    enabled: true,
    countries: 7,
    desc: 'Facebook OAuth login integration'
  },
  {
    method: 'Apple SSO',
    enabled: false,
    countries: 3,
    desc: 'Apple Sign-In for iOS users'
  },
  {
    method: 'Biometric',
    enabled: false,
    countries: 0,
    desc: 'Fingerprint or Face ID authentication'
  },
];

// 🆕 Placeholder activity feed for the History panel
const activityLog = [
  {
    id: 1,
    actor: 'Super Admin',
    action: 'Approved agency application for Royal Streamers',
    time: '5 minutes ago'
  },
  {
    id: 2,
    actor: 'System',
    action: 'Auto-verified 3 hosts under Diamond Agency',
    time: '42 minutes ago'
  },
  {
    id: 3,
    actor: 'Country Head — Nepal',
    action: 'Suspended currency rate override for SAR',
    time: '2 hours ago'
  },
  {
    id: 4,
    actor: 'Super Admin',
    action: 'Created official account for Royal Streamers',
    time: 'Yesterday, 4:12 PM'
  },
  {
    id: 5,
    actor: 'System',
    action: 'Flagged 2 accounts in Fraud Center',
    time: 'Yesterday, 11:03 AM'
  },
  {
    id: 6,
    actor: 'Super Admin',
    action: 'Updated minimum hosts requirement to 5',
    time: '2 days ago'
  },
];

// 🆕 Notification feed for the header bell. Separate from activityLog since
// notifications are things that need attention, not just a history record.
const initialNotifications = [
  {
    id: 'n1',
    title: 'New agency application received',
    detail: 'Royal Streamers submitted documents for review.',
    time: '5 minutes ago',
    read: false,
  },
  {
    id: 'n2',
    title: 'Fraud Center flagged 2 accounts',
    detail: 'Automated compliance monitoring caught unusual activity.',
    time: '42 minutes ago',
    read: false,
  },
  {
    id: 'n3',
    title: 'Currency rate suspended',
    detail: 'SAR was suspended by a Nepal country head.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 'n4',
    title: 'Session timeout updated',
    detail: 'Platform-wide timeout changed to 30 minutes.',
    time: 'Yesterday',
    read: true,
  },
];

// 🆕 Placeholder favorited items. In a real app this would be shared state
// (context, a store, or backend) fed by heart/favorite buttons across the
// app — e.g. the one on VideoTutorialCard. Wired up locally here for now.
const initialFavorites = [
  {
    id: 'fav1',
    label: 'Diamond Agency',
    section: 'Agency Management',
    icon: Settings,
  },
  {
    id: 'fav2',
    label: 'Currency Management',
    section: 'Country Dashboard',
    icon: CreditCard,
  },
  {
    id: 'fav3',
    label: 'How commissions are calculated',
    section: 'Tutorial video',
    icon: Star,
  },
];

// ============================================
// ACCESS CONTROL PANEL
// ============================================

const AccessControlPanel = () => {
  const [roles, setRoles] = useState(accessControlRoles);
  const statusColor = {
    Active: 'bg-emerald-100 text-emerald-700',
    Inactive: 'bg-slate-100 text-slate-500'
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-900">Access Control</h3>
        <p className="text-sm text-slate-500 mt-0.5">
          Manage roles, permissions, and access levels across all countries.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Total Roles</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{roles.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Active Roles</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">
            {roles.filter(r => r.status === 'Active').length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Total Users</p>
          <p className="text-2xl font-black text-sky-600 mt-1">
            {roles.reduce((s, r) => s + r.users, 0)}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Access Levels</p>
          <p className="text-2xl font-black text-violet-600 mt-1">
            {new Set(roles.map(r => r.level)).size}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {['Role ID', 'Role Name', 'Users', 'Access Level', 'Status', 'Actions'].map(h => (
                <th
                  key={h}
                  className="text-left px-5 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roles.map(role => (
              <tr key={role.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3 font-mono text-xs text-slate-400">{role.id}</td>
                <td className="px-5 py-3 font-semibold text-slate-800">{role.name}</td>
                <td className="px-5 py-3 text-slate-600">{role.users}</td>
                <td className="px-5 py-3">
                  <span className="px-2.5 py-0.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-600">
                    {role.level}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <button
                    onClick={() =>
                      setRoles(prev =>
                        prev.map(r =>
                          r.id === role.id
                            ? {
                                ...r,
                                status: r.status === 'Active' ? 'Inactive' : 'Active'
                              }
                            : r
                        )
                      )
                    }
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                      statusColor[role.status]
                    }`}
                  >
                    {role.status}
                  </button>
                </td>
                <td className="px-5 py-3">
                  <button className="text-xs font-semibold text-sky-600 hover:underline">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================
// CURRENCY MANAGEMENT PANEL
// ============================================

const CurrencyManagementPanel = () => {
  const [data, setData] = useState(currencies);
  const statusColor = {
    Active: 'bg-emerald-100 text-emerald-700',
    Suspended: 'bg-red-100 text-red-700'
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-900">Currency Management</h3>
        <p className="text-sm text-slate-500 mt-0.5">
          Configure supported currencies, exchange rates, and country mappings.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Currencies</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{data.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Active</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">
            {data.filter(c => c.status === 'Active').length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Base Currency</p>
          <p className="text-2xl font-black text-sky-600 mt-1">USD</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Last Sync</p>
          <p className="text-2xl font-black text-slate-900 mt-1">2m ago</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {['Code', 'Currency', 'Symbol', 'Exchange Rate (to USD)', 'Status', 'Actions'].map(
                h => (
                  <th
                    key={h}
                    className="text-left px-5 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {data.map(c => (
              <tr key={c.code} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3 font-mono text-xs font-bold text-slate-400">{c.code}</td>
                <td className="px-5 py-3 font-semibold text-slate-800">{c.name}</td>
                <td className="px-5 py-3 text-lg">{c.symbol}</td>
                <td className="px-5 py-3">
                  <span className="font-mono text-sm font-semibold text-slate-700">
                    {c.rate.toLocaleString()}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <button
                    onClick={() =>
                      setData(prev =>
                        prev.map(x =>
                          x.code === c.code
                            ? {
                                ...x,
                                status: x.status === 'Active' ? 'Suspended' : 'Active'
                              }
                            : x
                        )
                      )
                    }
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                      statusColor[c.status]
                    }`}
                  >
                    {c.status}
                  </button>
                </td>
                <td className="px-5 py-3">
                  <button className="text-xs font-semibold text-sky-600 hover:underline">
                    Edit Rate
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================
// BANKING & WALLET PANEL
// ============================================

const BankingWalletPanel = () => {
  const [providers, setProviders] = useState(bankingProviders);
  const statusColor = {
    Active: 'bg-emerald-100 text-emerald-700',
    Maintenance: 'bg-sky-100 text-sky-700'
  };
  const typeColor = {
    Wallet: 'bg-violet-100 text-violet-700',
    Gateway: 'bg-blue-100 text-blue-700'
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-900">Banking & Wallet Integration</h3>
        <p className="text-sm text-slate-500 mt-0.5">
          Manage payment gateways, digital wallets, and transaction providers.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Providers</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{providers.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Wallets</p>
          <p className="text-2xl font-black text-violet-600 mt-1">
            {providers.filter(p => p.type === 'Wallet').length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Gateways</p>
          <p className="text-2xl font-black text-blue-600 mt-1">
            {providers.filter(p => p.type === 'Gateway').length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Total Txns</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">189.2K</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {providers.map(p => (
          <div key={p.name} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${typeColor[p.type]}`}>
                {p.type}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusColor[p.status]}`}>
                {p.status}
              </span>
            </div>
            <h4 className="font-bold text-slate-800 text-base">{p.name}</h4>
            <div className="mt-3 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Countries</span>
                <span className="font-semibold text-slate-700">{p.countries}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Transactions</span>
                <span className="font-semibold text-slate-700">{p.txns}</span>
              </div>
            </div>
            <button
              onClick={() =>
                setProviders(prev =>
                  prev.map(x =>
                    x.name === p.name
                      ? {
                          ...x,
                          status: x.status === 'Active' ? 'Maintenance' : 'Active'
                        }
                      : x
                  )
                )
              }
              className="mt-4 w-full text-xs font-semibold py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            >
              {p.status === 'Active' ? 'Set Maintenance' : 'Activate'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// LOGIN CONTROL PANEL
// ============================================

const LoginControlPanel = () => {
  const [methods, setMethods] = useState(loginMethods);

  const toggle = (method) => {
    setMethods(prev =>
      prev.map(m => (m.method === method ? { ...m, enabled: !m.enabled } : m))
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-900">Country Login Control</h3>
        <p className="text-sm text-slate-500 mt-0.5">
          Enable or disable authentication methods per country.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Auth Methods</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{methods.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Enabled</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">
            {methods.filter(m => m.enabled).length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Disabled</p>
          <p className="text-2xl font-black text-red-500 mt-1">
            {methods.filter(m => !m.enabled).length}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {methods.map(m => (
          <div
            key={m.method}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  m.enabled ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'
                }`}
              >
                <Lock size={18} />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-slate-800 text-sm">{m.method}</p>
                <p className="text-xs text-slate-500 mt-0.5">{m.desc}</p>
                <p className="text-xs text-slate-400 mt-1">Available in {m.countries} countries</p>
              </div>
            </div>
            <button
              onClick={() => toggle(m.method)}
              className={`relative w-12 h-7 rounded-full transition-colors flex-shrink-0 ${
                m.enabled ? 'bg-emerald-500' : 'bg-slate-200'
              }`}
            >
              <span
                className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  m.enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// 🆕 FAVORITES PANEL
// ============================================

const FavoritesPanel = () => {
  const [favorites, setFavorites] = useState(initialFavorites);

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-900">Favorites</h3>
        <p className="text-sm text-slate-500 mt-0.5">
          Modules, panels, and tutorials you've starred for quick access.
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white py-14 text-center">
          <Heart size={28} className="mx-auto text-slate-300" />
          <p className="mt-3 text-sm font-medium text-slate-600">No favorites yet</p>
          <p className="mt-1 text-xs text-slate-400">
            Tap the heart icon on a module or tutorial to save it here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {favorites.map((fav) => {
            const Icon = fav.icon;
            return (
              <div
                key={fav.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-800 truncate">{fav.label}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{fav.section}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeFavorite(fav.id)}
                  aria-label="Remove from favorites"
                  className="shrink-0 rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 transition-colors"
                >
                  <Heart size={16} fill="currentColor" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ============================================
// 🆕 HISTORY PANEL
// ============================================

const HistoryPanel = () => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-900">History</h3>
        <p className="text-sm text-slate-500 mt-0.5">
          A running log of actions taken across countries, agencies, and accounts.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm">
        <div className="divide-y divide-slate-50">
          {activityLog.map((entry, i) => (
            <div key={entry.id} className="flex items-start gap-4 px-5 py-4">
              <div className="flex flex-col items-center pt-1">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                  <Activity size={14} />
                </span>
                {i < activityLog.length - 1 && (
                  <span className="mt-1 h-full w-px flex-1 bg-slate-100" />
                )}
              </div>
              <div className="min-w-0 pb-1">
                <p className="text-sm font-semibold text-slate-800">{entry.action}</p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {entry.actor} &middot; {entry.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================
// 🆕 SETTINGS PANEL
// ============================================

// Shared toggle switch — matches the style used in Agent Account Opening
const SettingsSwitch = ({ checked, onChange }) => (
  <button
    onClick={onChange}
    aria-pressed={checked}
    className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
      checked ? 'bg-emerald-500' : 'bg-slate-200'
    }`}
  >
    <span
      className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${
        checked ? 'translate-x-6' : 'translate-x-1'
      }`}
    />
  </button>
);

// Simple toggle row (label + description + switch)
const SettingsToggleRow = ({ label, desc, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 p-4">
    <div>
      <p className="text-sm font-bold text-slate-800">{label}</p>
      <p className="mt-0.5 text-xs text-slate-500">{desc}</p>
    </div>
    <SettingsSwitch checked={checked} onChange={onChange} />
  </div>
);

// Highlighted / explanatory toggle card — matches the "Biometric Ad-View" style
const SettingsHighlightToggle = ({ icon: Icon, label, desc, checked, onChange, iconBg, iconColor }) => (
  <div className="flex items-start justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
    <div className="flex items-start gap-3">
      <div
        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: iconBg, color: iconColor }}
      >
        <Icon size={17} />
      </div>
      <div>
        <p className="text-sm font-bold text-slate-800">{label}</p>
        <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">{desc}</p>
      </div>
    </div>
    <SettingsSwitch checked={checked} onChange={onChange} />
  </div>
);

const SettingsPanel = () => {
  const [platformName, setPlatformName] = useState('LiveConnect');
  const [supportEmail, setSupportEmail] = useState('support@liveconnect.app');
  const [sessionTimeout, setSessionTimeout] = useState(30);

  const [settings, setSettings] = useState({
    maintenanceMode: false,
    twoFactorRequired: true,
    emailNotifications: true,
    publicSignup: false,
    complianceMonitoring: true,
    biometricAdVerification: true,
  });

  const [savedFlash, setSavedFlash] = useState(false);

  const toggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const saveSettings = () => {
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-900">Settings</h3>
        <p className="text-sm text-slate-500 mt-0.5">
          Platform-wide configuration for the Super Admin console.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-5">
        {/* Text inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">
              Platform Name
            </label>
            <input
              value={platformName}
              onChange={(e) => setPlatformName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">
              Support Email
            </label>
            <input
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-50"
            />
          </div>
        </div>

        {/* Simple toggles */}
        <SettingsToggleRow
          label="Maintenance Mode"
          desc="Temporarily block non-admin access to the platform."
          checked={settings.maintenanceMode}
          onChange={() => toggle('maintenanceMode')}
        />
        <SettingsToggleRow
          label="Require Two-Factor for Admins"
          desc="All Super Admin and Country Head logins require 2FA."
          checked={settings.twoFactorRequired}
          onChange={() => toggle('twoFactorRequired')}
        />
        <SettingsToggleRow
          label="Email Notifications"
          desc="Send admins an email when critical events occur."
          checked={settings.emailNotifications}
          onChange={() => toggle('emailNotifications')}
        />
        <SettingsToggleRow
          label="Public Agent Signup"
          desc="Allow new agents to register without an invite link."
          checked={settings.publicSignup}
          onChange={() => toggle('publicSignup')}
        />

        {/* Highlighted explanatory toggle — matches the Biometric Ad-View style */}
        <SettingsHighlightToggle
          icon={ShieldAlert}
          iconBg="#ecfdf5"
          iconColor="#059669"
          label="Automated Compliance Monitoring"
          desc="Scans transactions and account activity for patterns that match known fraud or policy violations, then flags them for review in the Fraud Center. This runs automatically in the background and does not block any transactions on its own — a Super Admin still reviews and approves any action taken."
          checked={settings.complianceMonitoring}
          onChange={() => toggle('complianceMonitoring')}
        />

        {/* Biometric Ad-View Verification — same copy/styling as Agent Accounts */}
        <SettingsHighlightToggle
          icon={ScanFace}
          iconBg="#ecfdf5"
          iconColor="#059669"
          label="Biometric Ad-View Verification"
          desc="Creators are paid for a sponsored view either way. A viewer can additionally opt in to a retina / face-detection scan that confirms a real person watched — this is what lets us guarantee sponsors the ad was actually seen, and it's how the viewer unlocks the verified-view payout. Leaving this off keeps a viewer's privacy fully intact: nothing is scanned and no biometric data is collected, they simply don't receive that specific payout."
          checked={settings.biometricAdVerification}
          onChange={() => toggle('biometricAdVerification')}
        />

        {/* Numeric field, matches the Minimum Hosts input style */}
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 p-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
              <Clock size={17} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Session Timeout (minutes)</p>
              <p className="mt-0.5 text-xs text-slate-500">
                Auto-logout admins after this many minutes of inactivity.
              </p>
            </div>
          </div>
          <input
            type="number"
            min={1}
            value={sessionTimeout}
            onChange={(e) => setSessionTimeout(Number(e.target.value))}
            className="w-20 rounded-xl border border-slate-200 px-3 py-2 text-center text-sm font-semibold text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-50"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={saveSettings}
            className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-sky-200 transition-opacity hover:opacity-90"
          >
            Save Changes
          </button>
          <AnimatePresence>
            {savedFlash && (
              <motion.span
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600"
              >
                Settings saved
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// ============================================
// 🆕 NOTIFICATIONS DROPDOWN
// ============================================

const NotificationsDropdown = ({ notifications, onClose, onMarkAllRead, onDismiss }) => (
  <>
    {/* Invisible layer to catch outside clicks and close the dropdown */}
    <div className="fixed inset-0 z-40" onClick={onClose} />
    <div className="absolute right-0 top-12 z-50 w-80 max-w-[90vw] rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <p className="text-sm font-bold text-slate-800">Notifications</p>
        {notifications.some((n) => !n.read) && (
          <button
            onClick={onMarkAllRead}
            className="text-xs font-semibold text-sky-600 hover:underline"
          >
            Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="px-4 py-10 text-center">
          <BellOff size={22} className="mx-auto text-slate-300" />
          <p className="mt-2 text-xs text-slate-400">You're all caught up.</p>
        </div>
      ) : (
        <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`flex items-start gap-3 px-4 py-3 ${!n.read ? 'bg-sky-50/50' : ''}`}
            >
              <span
                className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                  n.read ? 'bg-slate-200' : 'bg-sky-500'
                }`}
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-800">{n.title}</p>
                <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">{n.detail}</p>
                <p className="mt-1 text-[11px] text-slate-400">{n.time}</p>
              </div>
              <button
                onClick={() => onDismiss(n.id)}
                aria-label="Dismiss"
                className="shrink-0 rounded-md p-1 text-slate-300 hover:bg-slate-100 hover:text-slate-500 transition-colors"
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  </>
);

// ============================================
// MAIN COUNTRY DASHBOARD COMPONENT
// ============================================

const CountryDashboard = ({ initialPanel = 'dashboard', onBack, onNavigate }) => {
  const [activePanel, setActivePanel] = useState(initialPanel);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // 🆕 Notification state
  const [notifications, setNotifications] = useState(initialNotifications);
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const activeItem = sidebarItems.find(i => i.key === activePanel) || sidebarItems[0];

  const renderPanel = () => {
    switch (activePanel) {
      case 'dashboard':
        return <SuperAdminOverviewPanel />;
      case 'country-management':
        return <CountryManagementPanel />;
      case 'ip-geo':
        return <IPGeoSecurityPanel />;
      case 'access-control':
        return <AccessControlPanel />;
      case 'currency-management':
        return <CurrencyManagementPanel />;
      case 'banking-wallet':
        return <BankingWalletPanel />;
      case 'login-control':
        return <LoginControlPanel />;
      case 'agency-management':
        // 🆕 Open full Agency Management Hub
        return (
          <AgencyManagementHub
            onBack={() => setActivePanel('dashboard')}
            onNavigate={onNavigate}
          />
        );
      case 'agent-accounts':
        // 🆕 Open Agent Account Opening
        return <AgentAccountOpening onBack={() => setActivePanel('dashboard')} />;
      case 'game-play-list':
        // 🆕 Game Play List
        return <GamePlayListPanel />;
      case 'favorites':
        // 🆕 Favorites
        return <FavoritesPanel />;
      case 'history':
        // 🆕 History log
        return <HistoryPanel />;
      case 'settings':
        // 🆕 Platform settings
        return <SettingsPanel />;
      default:
        return <SuperAdminOverviewPanel />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Globe size={16} className="text-emerald-600" />
                </div>
                <h1 className="text-xl font-black text-slate-900">Country Head</h1>
              </div>
              <p className="text-xs text-slate-500 mt-0.5 ml-10">
                Manage regional operations, security & agencies
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 gap-2">
              <Search size={14} className="text-slate-400" />
              <input
                placeholder="Search..."
                className="bg-transparent text-sm outline-none w-40 text-slate-700 placeholder-slate-400"
              />
            </div>

            {/* 🆕 Functional notification bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications((v) => !v)}
                aria-label="Notifications"
                aria-expanded={showNotifications}
                className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors relative"
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                  >
                    <NotificationsDropdown
                      notifications={notifications}
                      onClose={() => setShowNotifications(false)}
                      onMarkAllRead={markAllRead}
                      onDismiss={dismissNotification}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <div
            className={`flex-shrink-0 transition-all duration-300 ${
              sidebarCollapsed ? 'w-20' : 'w-72'
            }`}
          >
            <div className="sticky top-24">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Sidebar Header */}
                <div className="p-5 border-b border-slate-100">
                  <div className="flex items-center justify-between">
                    {!sidebarCollapsed && (
                      <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400 font-bold">
                        Navigation
                      </p>
                    )}
                    <button
                      onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                      className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 transition-colors"
                    >
                      <ChevronRight
                        size={14}
                        className={`transition-transform ${sidebarCollapsed ? '' : 'rotate-180'}`}
                      />
                    </button>
                  </div>
                </div>

                {/* Nav Items */}
                <div className="p-3 space-y-1">
                  {sidebarItems.map(item => {
                    const Icon = item.icon;
                    const isActive = activePanel === item.key;
                    return (
                      <button
                        key={item.key}
                        onClick={() => setActivePanel(item.key)}
                        className={`w-full flex items-center gap-3 rounded-2xl px-3.5 py-3 text-left transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-200'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                        title={sidebarCollapsed ? item.label : ''}
                      >
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl flex-shrink-0 transition-colors ${
                            isActive ? 'bg-white/20 text-white' : ''
                          }`}
                          style={
                            !isActive ? { backgroundColor: item.bg, color: item.color } : {}
                          }
                        >
                          <Icon size={16} />
                        </span>
                        {!sidebarCollapsed && (
                          <span className="text-sm font-semibold leading-tight">{item.label}</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Sidebar Footer */}
                {!sidebarCollapsed && (
                  <div className="p-4 border-t border-slate-100">
                    <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-4 text-white">
                      <h4 className="text-sm font-bold">Country Head Guide</h4>
                      <p className="text-[11px] text-white/70 mt-1 leading-relaxed">
                        Learn how to manage regions, agencies, and security.
                      </p>
                      <button
                        onClick={() => onNavigate && onNavigate('guide')}
                        className="mt-3 w-full bg-white text-emerald-600 text-xs font-bold px-3 py-2 rounded-xl hover:bg-emerald-50 transition-colors"
                      >
                        Read Guide
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-5">
              <button onClick={onBack} className="hover:text-slate-600 transition-colors">
                Home
              </button>
              <ChevronRight size={12} />
              <span className="text-slate-600">Country Head</span>
              <ChevronRight size={12} />
              <span className="font-semibold text-slate-800">{activeItem.label}</span>
            </div>

            {/* Panel Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePanel}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
              >
                {renderPanel()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDashboard;