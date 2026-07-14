import React, { useState } from 'react';
import {
  Wallet as WalletIcon, ArrowUpRight, ArrowDownRight, Filter,
  Download, Search, ChevronDown, Clock, CheckCircle, XCircle,
  AlertCircle, Coins, DollarSign, TrendingUp, Users, Eye
} from 'lucide-react';

const transactions = [
  { id: '#TXN-8821', user: 'Sophia Ray', type: 'Coin Purchase', amount: +5000, usd: +49.99, status: 'completed', date: '2026-07-06 10:22' },
  { id: '#TXN-8820', user: 'Kevin Storm', type: 'Gift Sent', amount: -1200, usd: -11.99, status: 'completed', date: '2026-07-06 10:18' },
  { id: '#TXN-8819', user: 'Luna Park', type: 'Withdrawal', amount: -25000, usd: -249.00, status: 'pending', date: '2026-07-06 10:15' },
  { id: '#TXN-8818', user: 'Aarav Singh', type: 'Coin Purchase', amount: +10000, usd: +99.99, status: 'completed', date: '2026-07-06 09:55' },
  { id: '#TXN-8817', user: 'Mei Chen', type: 'Agency Payout', amount: -50000, usd: -499.00, status: 'processing', date: '2026-07-06 09:40' },
  { id: '#TXN-8816', user: 'Carlos V.', type: 'Refund', amount: +2000, usd: +19.99, status: 'completed', date: '2026-07-06 09:20' },
  { id: '#TXN-8815', user: 'Zara M.', type: 'VIP Subscription', amount: -3000, usd: -29.99, status: 'failed', date: '2026-07-06 08:58' },
  { id: '#TXN-8814', user: 'Tom Blake', type: 'Coin Purchase', amount: +50000, usd: +499.99, status: 'completed', date: '2026-07-06 08:30' },
];

const statusConfig = {
  completed: { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', label: 'Completed' },
  pending: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', label: 'Pending' },
  processing: { icon: AlertCircle, color: 'text-blue-600', bg: 'bg-blue-50', label: 'Processing' },
  failed: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', label: 'Failed' },
};

function StatusBadge({ status }) {
  const cfg = statusConfig[status];
  const Icon = cfg.icon;
  return (
    <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.color} ${cfg.bg}`}>
      <Icon size={11} />
      {cfg.label}
    </span>
  );
}

export default function Wallet() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const walletStats = [
    { icon: Coins, label: 'Total Coins', value: '948.2M', change: '+23.5%', up: true, gradient: 'from-amber-500 to-orange-600' },
    { icon: DollarSign, label: 'USD Value', value: '$9.48M', change: '+18.2%', up: true, gradient: 'from-emerald-500 to-teal-600' },
    { icon: ArrowUpRight, label: 'Total Deposits', value: '$1.24M', change: '+8.4%', up: true, gradient: 'from-blue-500 to-indigo-600' },
    { icon: ArrowDownRight, label: 'Total Payouts', value: '$820K', change: '+12.1%', up: false, gradient: 'from-red-500 to-rose-600' },
  ];

  const filtered = transactions.filter(t =>
    (filter === 'All' || t.status === filter.toLowerCase() || t.type.includes(filter)) &&
    (t.user.toLowerCase().includes(search.toLowerCase()) || t.id.includes(search))
  );

  return (
    <div className="px-6 pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Wallet Management</h1>
          <p className="text-sm text-gray-500 mt-0.5">Coins, transactions, and payouts</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm shadow-red-200">
          <Download size={15} /> Export CSV
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {walletStats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className={`relative overflow-hidden rounded-2xl p-5 text-white shadow-lg bg-gradient-to-br ${s.gradient}`}>
              <div className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-10 bg-white -translate-y-1/2 translate-x-1/2" />
              <Icon size={20} className="mb-3 opacity-80" />
              <div className="text-2xl font-black">{s.value}</div>
              <div className="text-white/70 text-xs mt-0.5">{s.label}</div>
              <div className={`text-xs font-semibold mt-2 flex items-center gap-1 ${s.up ? 'text-white/90' : 'text-white/90'}`}>
                {s.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {s.change} this month
              </div>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-50">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search user or TX ID..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400"
            />
          </div>
          <div className="flex gap-1.5">
            {['All', 'Pending', 'Failed'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${filter === f ? 'bg-red-600 text-white' : 'text-gray-500 bg-gray-50 hover:bg-gray-100'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50/50">
                <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3">Transaction</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">User</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Type</th>
                <th className="text-right text-xs font-semibold text-gray-500 px-4 py-3">Coins</th>
                <th className="text-right text-xs font-semibold text-gray-500 px-4 py-3">USD</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Status</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-red-50/30 transition-colors">
                  <td className="px-5 py-3.5 text-sm font-mono font-semibold text-gray-700">{tx.id}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {tx.user.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-gray-800">{tx.user}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-gray-600">{tx.type}</td>
                  <td className={`px-4 py-3.5 text-sm font-bold text-right ${tx.amount > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()}
                  </td>
                  <td className={`px-4 py-3.5 text-sm font-bold text-right ${tx.usd > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                    {tx.usd > 0 ? '+' : ''}{tx.usd.toFixed(2)}
                  </td>
                  <td className="px-4 py-3.5"><StatusBadge status={tx.status} /></td>
                  <td className="px-4 py-3.5 text-xs text-gray-400">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-5 py-3.5 border-t border-gray-50 bg-gray-50/30">
          <span className="text-xs text-gray-500">Showing {filtered.length} of {transactions.length} transactions</span>
          <div className="flex gap-1">
            {[1, 2, 3].map(p => (
              <button key={p} className={`w-7 h-7 text-xs font-semibold rounded-lg ${p === 1 ? 'bg-red-600 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
