import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Coins, Package, TrendingUp, Wallet, Search,
  Filter, Download, Plus, Edit, Eye, RefreshCw, DollarSign,
  CreditCard, CheckCircle, Clock, ShoppingCart, X, ArrowUpCircle, ArrowDownCircle,
  Sparkles, ShieldCheck, Percent, Calendar
} from 'lucide-react';

const emptyAgencyForm = { name: '', country: '', manager: '', phone: '', email: '', commission: '', status: 'pending' };
const emptyPackageForm = { name: '', coins: '', price: '', currency: 'NPR', discount: '', validity: '30 days', status: 'active' };

const CoinAgency = ({ onBack }) => {
  const [agencies, setAgencies] = useState([]);
  const [packages, setPackages] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('agencies');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Agency modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingAgency, setEditingAgency] = useState(null);
  const [formData, setFormData] = useState(emptyAgencyForm);
  const [viewingAgency, setViewingAgency] = useState(null);

  // Recharge modal state
  const [rechargingAgency, setRechargingAgency] = useState(null);
  const [rechargeAmount, setRechargeAmount] = useState('');

  // Package modal state
  const [showPackageModal, setShowPackageModal] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);
  const [packageForm, setPackageForm] = useState(emptyPackageForm);

  const [toast, setToast] = useState(null);
  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  // Mock Data Load
  useEffect(() => {
    setTimeout(() => {
      setAgencies([
        { id: 'CA-001', name: 'CoinMaster Hub', country: 'Nepal', manager: 'Suman Thapa', phone: '+977-9851234567', email: 'suman@coinmaster.com', commission: 8.5, totalSales: 1850000, monthlySales: 420000, totalCoins: 12500000, monthlyCoins: 2800000, packages: ['Basic', 'Premium', 'VIP'], status: 'active', walletBalance: 145000, lastTransaction: '1 hour ago' },
        { id: 'CA-002', name: 'Golden Coin Agency', country: 'India', manager: 'Anjali Patel', phone: '+91-9123456789', email: 'anjali@goldencoin.in', commission: 10.0, totalSales: 2900000, monthlySales: 680000, totalCoins: 18500000, monthlyCoins: 4200000, packages: ['Basic', 'Premium', 'VIP', 'Diamond'], status: 'active', walletBalance: 220000, lastTransaction: '30 min ago' },
        { id: 'CA-003', name: 'CoinVault Philippines', country: 'Philippines', manager: 'Maria Santos', phone: '+63-9171234567', email: 'maria@coinvault.ph', commission: 9.0, totalSales: 1450000, monthlySales: 320000, totalCoins: 9200000, monthlyCoins: 2100000, packages: ['Basic', 'Premium'], status: 'active', walletBalance: 98000, lastTransaction: '2 hours ago' },
        { id: 'CA-004', name: 'Royal Coin Traders', country: 'Indonesia', manager: 'Adi Wijaya', phone: '+62-8123456789', email: 'adi@royalcoin.id', commission: 7.5, totalSales: 980000, monthlySales: 180000, totalCoins: 6500000, monthlyCoins: 1400000, packages: ['Basic'], status: 'suspended', walletBalance: 45000, lastTransaction: '3 days ago' },
        { id: 'CA-005', name: 'Elite Coin Solutions', country: 'Nepal', manager: 'Bishal KC', phone: '+977-9812345678', email: 'bishal@elitecoin.com', commission: 8.0, totalSales: 1200000, monthlySales: 250000, totalCoins: 7800000, monthlyCoins: 1600000, packages: ['Basic', 'Premium', 'VIP'], status: 'pending', walletBalance: 0, lastTransaction: 'Never' },
      ]);

      setPackages([
        { id: 'PKG-001', name: 'Basic Pack', coins: 1000, price: 100, currency: 'NPR', discount: 0, validity: '30 days', status: 'active', sales: 2450, revenue: 245000 },
        { id: 'PKG-002', name: 'Premium Pack', coins: 5000, price: 450, currency: 'NPR', discount: 10, validity: '30 days', status: 'active', sales: 1820, revenue: 819000 },
        { id: 'PKG-003', name: 'VIP Pack', coins: 12000, price: 1000, currency: 'NPR', discount: 15, validity: '30 days', status: 'active', sales: 980, revenue: 980000 },
        { id: 'PKG-004', name: 'Diamond Pack', coins: 30000, price: 2300, currency: 'NPR', discount: 20, validity: '30 days', status: 'active', sales: 450, revenue: 1035000 },
        { id: 'PKG-005', name: 'Starter Pack', coins: 500, price: 55, currency: 'NPR', discount: 0, validity: '15 days', status: 'inactive', sales: 120, revenue: 6600 },
      ]);

      setTransactions([
        { id: 'TXN-8821', agency: 'CoinMaster Hub', type: 'Deposit', amount: 50000, coins: 350000, status: 'success', date: '2024-03-18 14:30', method: 'eSewa' },
        { id: 'TXN-8820', agency: 'Golden Coin Agency', type: 'Withdrawal', amount: 120000, coins: 0, status: 'pending', date: '2024-03-18 13:15', method: 'Bank Transfer' },
        { id: 'TXN-8819', agency: 'CoinVault Philippines', type: 'Purchase', amount: 4500, coins: 50000, status: 'success', date: '2024-03-18 12:45', method: 'GCash' },
        { id: 'TXN-8818', agency: 'Royal Coin Traders', type: 'Deposit', amount: 25000, coins: 175000, status: 'failed', date: '2024-03-18 11:20', method: 'Credit Card' },
        { id: 'TXN-8817', agency: 'Elite Coin Solutions', type: 'Purchase', amount: 1000, coins: 10000, status: 'success', date: '2024-03-18 10:05', method: 'Khalti' },
        { id: 'TXN-8816', agency: 'CoinMaster Hub', type: 'Withdrawal', amount: 80000, coins: 0, status: 'success', date: '2024-03-17 16:40', method: 'Bank Transfer' },
        { id: 'TXN-8815', agency: 'Golden Coin Agency', type: 'Deposit', amount: 200000, coins: 1400000, status: 'success', date: '2024-03-17 15:20', method: 'IME Pay' },
      ]);

      setLoading(false);
    }, 800);
  }, []);

  const nextId = (list, prefix) => {
    const max = list.reduce((m, item) => {
      const n = parseInt(item.id.split('-')[1], 10);
      return Number.isFinite(n) && n > m ? n : m;
    }, 0);
    return `${prefix}-${String(max + 1).padStart(3, '0')}`;
  };

  const nowStamp = () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  // Filter Logic
  const filteredAgencies = agencies.filter(agency => {
    const matchesSearch = agency.name.toLowerCase().includes(searchQuery.toLowerCase()) || agency.manager.toLowerCase().includes(searchQuery.toLowerCase()) || agency.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || agency.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || pkg.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const filteredTransactions = transactions.filter(txn => {
    const matchesSearch = txn.agency.toLowerCase().includes(searchQuery.toLowerCase()) || txn.id.toLowerCase().includes(searchQuery.toLowerCase()) || txn.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || txn.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Status Badge Component
  const StatusBadge = ({ status }) => {
    const styles = {
      active: 'bg-emerald-100 text-emerald-700', suspended: 'bg-red-100 text-red-700', pending: 'bg-amber-100 text-amber-700', inactive: 'bg-slate-100 text-slate-500',
      success: 'bg-emerald-100 text-emerald-700', failed: 'bg-red-100 text-red-700'
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${styles[status] || styles.inactive}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  // Stats
  const stats = {
    totalAgencies: agencies.length,
    activeAgencies: agencies.filter(a => a.status === 'active').length,
    totalRevenue: agencies.reduce((sum, a) => sum + a.monthlySales, 0),
    totalCoins: agencies.reduce((sum, a) => sum + a.monthlyCoins, 0),
    totalPackages: packages.length,
    packageRevenue: packages.reduce((sum, p) => sum + p.revenue, 0),
    totalTxns: transactions.length,
    totalVolume: transactions.reduce((sum, t) => sum + t.amount, 0),
    successTxns: transactions.filter(t => t.status === 'success').length
  };

  // ---------- Agency actions ----------
  const openAddAgency = () => {
    setEditingAgency(null);
    setFormData(emptyAgencyForm);
    setShowAddModal(true);
  };

  const openEditAgency = (agency) => {
    setEditingAgency(agency);
    setFormData({
      name: agency.name, country: agency.country, manager: agency.manager,
      phone: agency.phone, email: agency.email, commission: agency.commission, status: agency.status
    });
    setShowAddModal(true);
  };

  const handleSaveAgency = (e) => {
    e.preventDefault();
    const commission = parseFloat(formData.commission) || 0;

    if (editingAgency) {
      setAgencies(agencies.map(a => a.id === editingAgency.id
        ? { ...a, name: formData.name, country: formData.country, manager: formData.manager, phone: formData.phone, email: formData.email, commission, status: formData.status }
        : a
      ));
      notify(`${formData.name} updated`);
    } else {
      const newAgency = {
        id: nextId(agencies, 'CA'), name: formData.name, country: formData.country, manager: formData.manager, phone: formData.phone, email: formData.email,
        commission, totalSales: 0, monthlySales: 0, totalCoins: 0, monthlyCoins: 0, packages: [], status: 'pending', walletBalance: 0, lastTransaction: 'Never'
      };
      setAgencies([newAgency, ...agencies]);
      notify(`${formData.name} added`);
    }
    setShowAddModal(false);
    setEditingAgency(null);
    setFormData(emptyAgencyForm);
  };

  const openRecharge = (agency) => {
    setRechargingAgency(agency);
    setRechargeAmount('');
  };

  const submitRecharge = (e) => {
    e.preventDefault();
    const amount = Number(rechargeAmount) || 0;
    if (amount <= 0) return;
    setAgencies(agencies.map(a => a.id === rechargingAgency.id
      ? { ...a, walletBalance: a.walletBalance + amount, lastTransaction: 'Just now' }
      : a
    ));
    const txnId = nextId(transactions, 'TXN');
    setTransactions([{
      id: txnId, agency: rechargingAgency.name, type: 'Deposit', amount,
      coins: 0, status: 'success', date: nowStamp(), method: 'Manual Recharge'
    }, ...transactions]);
    notify(`₹${amount.toLocaleString()} added to ${rechargingAgency.name}`);
    setRechargingAgency(null);
    setRechargeAmount('');
  };

  // ---------- Package actions ----------
  const openAddPackage = () => {
    setEditingPackage(null);
    setPackageForm(emptyPackageForm);
    setShowPackageModal(true);
  };

  const openEditPackage = (pkg) => {
    setEditingPackage(pkg);
    setPackageForm({
      name: pkg.name, coins: pkg.coins, price: pkg.price, currency: pkg.currency,
      discount: pkg.discount, validity: pkg.validity, status: pkg.status
    });
    setShowPackageModal(true);
  };

  const savePackage = (e) => {
    e.preventDefault();
    const parsed = {
      name: packageForm.name,
      coins: Number(packageForm.coins) || 0,
      price: Number(packageForm.price) || 0,
      currency: packageForm.currency,
      discount: Number(packageForm.discount) || 0,
      validity: packageForm.validity,
      status: packageForm.status
    };

    if (editingPackage) {
      setPackages(packages.map(p => p.id === editingPackage.id ? { ...p, ...parsed } : p));
      notify(`${parsed.name} updated`);
    } else {
      const id = nextId(packages, 'PKG');
      setPackages([{ ...parsed, id, sales: 0, revenue: 0 }, ...packages]);
      notify(`${parsed.name} created`);
    }
    setShowPackageModal(false);
    setEditingPackage(null);
    setPackageForm(emptyPackageForm);
  };

  const togglePackageStatus = (id) => {
    setPackages(packages.map(p => p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p));
  };

  const inputClass = "w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-shadow";
  const labelClass = "text-xs font-semibold text-slate-600 mb-1 block";

  const Modal = ({ title, subtitle, onClose, children, wide }) => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className={`bg-white rounded-3xl w-full ${wide ? 'max-w-2xl' : 'max-w-md'} max-h-[90vh] overflow-y-auto shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 sticky top-0 bg-white rounded-t-3xl">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{title}</h3>
            {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-colors">
            <X size={18} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </motion.div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-5 right-5 z-[60] bg-slate-900 text-white text-sm font-semibold px-4 py-3 rounded-xl shadow-xl flex items-center gap-2"
          >
            <Sparkles size={16} className="text-amber-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
            <ArrowLeft size={18} className="text-slate-600" />
          </button>
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-sm shadow-amber-200">
                <Coins size={18} className="text-white" />
              </span>
              Coin Agency Management
            </h3>
            <p className="text-sm text-slate-500 mt-0.5">Manage coin agencies, packages, sales & wallet transactions</p>
          </div>
        </div>
        <div className="flex gap-2">
          {activeTab === 'packages' && (
            <button onClick={openAddPackage} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200">
              <Plus size={18} /> Add Package
            </button>
          )}
          {activeTab === 'agencies' && (
            <button onClick={openAddAgency} className="flex items-center gap-2 px-4 py-2.5 bg-amber-600 text-white rounded-xl font-semibold hover:bg-amber-700 transition-colors shadow-sm shadow-amber-200">
              <Plus size={18} /> Add Agency
            </button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center"><Coins size={18} className="text-amber-600" /></div>
            <div><p className="text-xs text-slate-500">Coin Agencies</p><p className="text-2xl font-black text-slate-900">{stats.totalAgencies}</p></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center"><DollarSign size={18} className="text-emerald-600" /></div>
            <div><p className="text-xs text-slate-500">Monthly Revenue</p><p className="text-2xl font-black text-emerald-600">₹{(stats.totalRevenue / 1000000).toFixed(1)}M</p></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center"><Package size={18} className="text-blue-600" /></div>
            <div><p className="text-xs text-slate-500">Coin Packages</p><p className="text-2xl font-black text-blue-600">{stats.totalPackages}</p></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center"><Wallet size={18} className="text-violet-600" /></div>
            <div><p className="text-xs text-slate-500">Monthly Coins</p><p className="text-2xl font-black text-violet-600">{(stats.totalCoins / 1000000).toFixed(1)}M</p></div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-2">
        <div className="flex gap-2">
          {['agencies', 'packages', 'transactions'].map(tab => (
            <button key={tab} onClick={() => { setActiveTab(tab); setSearchQuery(''); setFilterStatus('all'); }} className={`flex-1 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${activeTab === tab ? 'bg-amber-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder={`Search ${activeTab}...`} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent" />
          </div>
          <div className="flex gap-2">
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none cursor-pointer">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="pending">Pending</option>
              <option value="inactive">Inactive</option>
              <option value="success">Success</option>
              <option value="failed">Failed</option>
            </select>
            <button className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2 hover:bg-slate-100 transition-colors">
              <Download size={16} className="text-slate-600" />
              <span className="text-sm font-semibold text-slate-700">Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Agencies Tab */}
      {activeTab === 'agencies' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-12 text-center"><div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-amber-200 border-t-amber-600"></div><p className="text-sm text-slate-500 mt-3">Loading agencies...</p></div>
          ) : filteredAgencies.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-500">No agencies match your search.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Agency ID</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Agency Name</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Manager</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Commission</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Monthly Sales</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Monthly Coins</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Wallet Balance</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Status</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAgencies.map((agency) => (
                    <tr key={agency.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-4"><span className="font-mono text-xs text-slate-400 font-semibold">{agency.id}</span></td>
                      <td className="px-5 py-4"><div><p className="font-semibold text-slate-800">{agency.name}</p><p className="text-xs text-slate-500">{agency.country}</p></div></td>
                      <td className="px-5 py-4"><div className="text-xs"><p className="font-medium text-slate-700">{agency.manager}</p><p className="text-slate-400">{agency.phone}</p></div></td>
                      <td className="px-5 py-4"><span className="px-2.5 py-1 bg-amber-100 text-amber-700 rounded-lg text-xs font-bold">{agency.commission}%</span></td>
                      <td className="px-5 py-4"><p className="font-semibold text-slate-800">₹{(agency.monthlySales / 1000).toFixed(0)}K</p></td>
                      <td className="px-5 py-4"><div className="flex items-center gap-1.5"><Coins size={14} className="text-amber-500" /><span className="font-semibold text-slate-700">{(agency.monthlyCoins / 1000000).toFixed(1)}M</span></div></td>
                      <td className="px-5 py-4"><div className="flex items-center gap-1.5"><Wallet size={14} className="text-emerald-500" /><span className="font-semibold text-slate-700">₹{(agency.walletBalance / 1000).toFixed(0)}K</span></div></td>
                      <td className="px-5 py-4"><StatusBadge status={agency.status} /></td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => setViewingAgency(agency)} className="p-1.5 rounded-lg hover:bg-sky-100 text-sky-600 transition-colors" title="View"><Eye size={16} /></button>
                          <button onClick={() => openEditAgency(agency)} className="p-1.5 rounded-lg hover:bg-amber-100 text-amber-600 transition-colors" title="Edit"><Edit size={16} /></button>
                          <button onClick={() => openRecharge(agency)} className="p-1.5 rounded-lg hover:bg-emerald-100 text-emerald-600 transition-colors" title="Recharge"><RefreshCw size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Packages Tab */}
      {activeTab === 'packages' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPackages.length === 0 ? (
            <div className="col-span-full text-center text-sm text-slate-500 py-12">No packages match your search.</div>
          ) : filteredPackages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-lg transition-all relative overflow-hidden">
              {pkg.discount > 0 && (
                <div className="absolute -right-8 top-4 rotate-45 bg-emerald-500 text-white text-[10px] font-bold px-8 py-0.5">
                  -{pkg.discount}%
                </div>
              )}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-sm shadow-amber-200"><Package size={20} className="text-white" /></div>
                  <div><h4 className="font-bold text-slate-800">{pkg.name}</h4><p className="text-xs text-slate-500">{pkg.id}</p></div>
                </div>
                <span onClick={() => togglePackageStatus(pkg.id)} className="cursor-pointer" title="Click to toggle active/inactive">
                  <StatusBadge status={pkg.status} />
                </span>
              </div>
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between"><span className="text-xs text-slate-500">Coins</span><span className="font-bold text-amber-600 flex items-center gap-1"><Coins size={14} />{pkg.coins.toLocaleString()}</span></div>
                <div className="flex items-center justify-between"><span className="text-xs text-slate-500">Price</span><span className="font-bold text-slate-800">{pkg.currency} {pkg.price}</span></div>
                <div className="flex items-center justify-between"><span className="text-xs text-slate-500 flex items-center gap-1"><Percent size={12} />Discount</span><span className="font-bold text-emerald-600">{pkg.discount}%</span></div>
                <div className="flex items-center justify-between"><span className="text-xs text-slate-500 flex items-center gap-1"><Calendar size={12} />Validity</span><span className="font-semibold text-slate-700">{pkg.validity}</span></div>
              </div>
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs"><span className="text-slate-500">Total Sales</span><span className="font-bold text-slate-700">{pkg.sales}</span></div>
                <div className="flex items-center justify-between text-xs"><span className="text-slate-500">Revenue</span><span className="font-bold text-emerald-600">₹{(pkg.revenue / 1000).toFixed(0)}K</span></div>
              </div>
              <button onClick={() => openEditPackage(pkg)} className="w-full mt-4 px-4 py-2.5 bg-amber-50 border border-amber-200 text-amber-700 rounded-xl font-semibold hover:bg-amber-100 transition-colors">Edit Package</button>
            </div>
          ))}
        </div>
      )}

      {/* Transactions Tab */}
      {activeTab === 'transactions' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center"><TrendingUp size={18} className="text-blue-600" /></div>
                  <div><p className="text-xs text-slate-500">Total Volume</p><p className="text-2xl font-black text-blue-600">₹{(stats.totalVolume / 1000).toFixed(0)}K</p></div>
                </div>
             </div>
             <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center"><CheckCircle size={18} className="text-emerald-600" /></div>
                  <div><p className="text-xs text-slate-500">Successful</p><p className="text-2xl font-black text-emerald-600">{stats.successTxns}</p></div>
                </div>
             </div>
             <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center"><Clock size={18} className="text-slate-600" /></div>
                  <div><p className="text-xs text-slate-500">Total Transactions</p><p className="text-2xl font-black text-slate-900">{stats.totalTxns}</p></div>
                </div>
             </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
             <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Transaction ID</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Agency</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Type</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Amount</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Coins</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Method</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Date</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.length === 0 ? (
                     <tr><td colSpan="8" className="text-center py-8 text-slate-500">No transactions found.</td></tr>
                  ) : (
                    filteredTransactions.map((txn) => (
                      <tr key={txn.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-4"><span className="font-mono text-xs font-bold text-slate-600">{txn.id}</span></td>
                        <td className="px-5 py-4"><span className="font-semibold text-slate-800">{txn.agency}</span></td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            {txn.type === 'Deposit' ? <ArrowDownCircle size={14} className="text-emerald-500"/> : txn.type === 'Withdrawal' ? <ArrowUpCircle size={14} className="text-red-500"/> : <Coins size={14} className="text-blue-500"/>}
                            <span className="text-slate-700 font-medium">{txn.type}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4"><span className="font-bold text-slate-800">₹{txn.amount.toLocaleString()}</span></td>
                        <td className="px-5 py-4"><span className="text-slate-600">{txn.coins > 0 ? txn.coins.toLocaleString() : '-'}</span></td>
                        <td className="px-5 py-4"><span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{txn.method}</span></td>
                        <td className="px-5 py-4"><span className="text-xs text-slate-500">{txn.date}</span></td>
                        <td className="px-5 py-4"><StatusBadge status={txn.status} /></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
             </div>
          </div>
        </div>
      )}

      {/* Add/Edit Agency Modal */}
      <AnimatePresence>
        {showAddModal && (
          <Modal
            title={editingAgency ? 'Edit Coin Agency' : 'Add New Coin Agency'}
            subtitle={editingAgency ? 'Update this agency\'s details.' : 'Fill in the details to register a new coin agency.'}
            onClose={() => setShowAddModal(false)}
            wide
          >
            <form onSubmit={handleSaveAgency} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="col-span-1 md:col-span-2">
                  <label className={labelClass}>Agency Name *</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. CoinMaster Hub" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Country *</label>
                  <input type="text" required value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })} placeholder="e.g. Nepal" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Manager Name *</label>
                  <input type="text" required value={formData.manager} onChange={(e) => setFormData({ ...formData, manager: e.target.value })} placeholder="Full Name" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Contact Number</label>
                  <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+977-9800000000" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Email Address</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="agency@example.com" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Commission Rate (%)</label>
                  <div className="relative">
                    <input type="number" step="0.1" min="0" max="100" value={formData.commission} onChange={(e) => setFormData({ ...formData, commission: e.target.value })} placeholder="e.g. 8.5" className={`${inputClass} pr-8`} />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
                  </div>
                </div>
                {editingAgency && (
                  <div>
                    <label className={labelClass}>Status</label>
                    <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className={inputClass}>
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="suspended">Suspended</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-slate-100">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-3 border border-slate-200 bg-white text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors shadow-md shadow-amber-200">
                  {editingAgency ? 'Save Changes' : 'Save Agency'}
                </button>
              </div>
            </form>
          </Modal>
        )}
      </AnimatePresence>

      {/* Agency View Modal */}
      <AnimatePresence>
        {viewingAgency && (
          <Modal title={viewingAgency.name} subtitle={viewingAgency.id} onClose={() => setViewingAgency(null)}>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">Country</span><span className="font-semibold">{viewingAgency.country}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Manager</span><span className="font-semibold">{viewingAgency.manager}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Phone</span><span className="font-semibold">{viewingAgency.phone}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Email</span><span className="font-semibold">{viewingAgency.email}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Commission</span><span className="font-semibold">{viewingAgency.commission}%</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Total Sales</span><span className="font-semibold">₹{viewingAgency.totalSales.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Monthly Sales</span><span className="font-semibold">₹{viewingAgency.monthlySales.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Total Coins Sold</span><span className="font-semibold">{viewingAgency.totalCoins.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Wallet Balance</span><span className="font-bold text-emerald-600">₹{viewingAgency.walletBalance.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Packages</span><span className="font-semibold">{viewingAgency.packages.join(', ') || '—'}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Last Transaction</span><span className="font-semibold">{viewingAgency.lastTransaction}</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-500">Status</span><StatusBadge status={viewingAgency.status} /></div>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Recharge Modal */}
      <AnimatePresence>
        {rechargingAgency && (
          <Modal title={`Recharge Wallet`} subtitle={rechargingAgency.name} onClose={() => setRechargingAgency(null)}>
            <form onSubmit={submitRecharge} className="space-y-5">
              <div className="bg-slate-50 rounded-xl p-4 flex items-center justify-between">
                <span className="text-sm text-slate-500">Current Balance</span>
                <span className="font-bold text-emerald-600 flex items-center gap-1"><Wallet size={16} /> ₹{rechargingAgency.walletBalance.toLocaleString()}</span>
              </div>
              <div>
                <label className={labelClass}>Recharge Amount (₹) *</label>
                <input
                  type="number"
                  required
                  min="1"
                  autoFocus
                  value={rechargeAmount}
                  onChange={(e) => setRechargeAmount(e.target.value)}
                  placeholder="e.g. 50000"
                  className={inputClass}
                />
              </div>
              <div className="flex gap-2">
                {[10000, 25000, 50000, 100000].map(amt => (
                  <button
                    type="button"
                    key={amt}
                    onClick={() => setRechargeAmount(String(amt))}
                    className="flex-1 px-2 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-amber-50 hover:border-amber-200 hover:text-amber-700 transition-colors"
                  >
                    ₹{(amt / 1000)}K
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setRechargingAgency(null)} className="flex-1 px-4 py-3 border border-slate-200 bg-white text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-200 flex items-center justify-center gap-2">
                  <RefreshCw size={16} /> Confirm Recharge
                </button>
              </div>
            </form>
          </Modal>
        )}
      </AnimatePresence>

      {/* Add/Edit Package Modal */}
      <AnimatePresence>
        {showPackageModal && (
          <Modal
            title={editingPackage ? 'Edit Coin Package' : 'Add New Coin Package'}
            subtitle={editingPackage ? 'Update package pricing and availability.' : 'Create a new coin package for agencies to sell.'}
            onClose={() => setShowPackageModal(false)}
            wide
          >
            <form onSubmit={savePackage} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="col-span-1 md:col-span-2">
                  <label className={labelClass}>Package Name *</label>
                  <input required className={inputClass} value={packageForm.name} onChange={(e) => setPackageForm({ ...packageForm, name: e.target.value })} placeholder="e.g. Premium Pack" />
                </div>
                <div>
                  <label className={labelClass}>Coins *</label>
                  <input type="number" required min="1" className={inputClass} value={packageForm.coins} onChange={(e) => setPackageForm({ ...packageForm, coins: e.target.value })} placeholder="e.g. 5000" />
                </div>
                <div>
                  <label className={labelClass}>Price *</label>
                  <div className="flex gap-2">
                    <select className={`${inputClass} w-24`} value={packageForm.currency} onChange={(e) => setPackageForm({ ...packageForm, currency: e.target.value })}>
                      <option value="NPR">NPR</option>
                      <option value="INR">INR</option>
                      <option value="PHP">PHP</option>
                      <option value="IDR">IDR</option>
                      <option value="USD">USD</option>
                    </select>
                    <input type="number" required min="0" className={inputClass} value={packageForm.price} onChange={(e) => setPackageForm({ ...packageForm, price: e.target.value })} placeholder="e.g. 450" />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Discount (%)</label>
                  <input type="number" min="0" max="100" className={inputClass} value={packageForm.discount} onChange={(e) => setPackageForm({ ...packageForm, discount: e.target.value })} placeholder="0" />
                </div>
                <div>
                  <label className={labelClass}>Validity</label>
                  <input className={inputClass} value={packageForm.validity} onChange={(e) => setPackageForm({ ...packageForm, validity: e.target.value })} placeholder="e.g. 30 days" />
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label className={labelClass}>Status</label>
                  <select className={inputClass} value={packageForm.status} onChange={(e) => setPackageForm({ ...packageForm, status: e.target.value })}>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-slate-100">
                <button type="button" onClick={() => setShowPackageModal(false)} className="flex-1 px-4 py-3 border border-slate-200 bg-white text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-md shadow-blue-200">
                  {editingPackage ? 'Save Changes' : 'Create Package'}
                </button>
              </div>
            </form>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CoinAgency;