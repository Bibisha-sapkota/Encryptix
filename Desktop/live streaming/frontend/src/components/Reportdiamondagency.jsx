import React, { useState } from 'react';
import {
  Diamond, TrendingUp, ShoppingBag, Users, Download,
  ArrowLeft, Calendar, Trophy, Package, ArrowUpRight, ArrowDownRight,
  PieChart as PieChartIcon
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend
} from 'recharts';

// ─── Report Data (Diamond Agency) ─────────────────────────────────
const reportSummary = [
  { label: 'Total Revenue',      value: '$98,450.75', change: '+19.3%', up: true,  icon: <TrendingUp size={20}/>, color: '#10b981', bg: '#d1fae5' },
  { label: 'Diamonds Sold',      value: '45,680',     change: '+16.8%', up: true,  icon: <Diamond size={20}/>,    color: '#6366f1', bg: '#e0e7ff' },
  { label: 'Total Orders',       value: '12,540',     change: '+14.6%', up: true,  icon: <ShoppingBag size={20}/>, color: '#f97316', bg: '#ffedd5' },
  { label: 'Avg. Order Value',   value: '$7.85',      change: '-2.1%',  up: false, icon: <Package size={20}/>,    color: '#8b5cf6', bg: '#ede9fe' },
];

const revenueByDay = [
  { day: 'Mon', revenue: 12500 },
  { day: 'Tue', revenue: 15200 },
  { day: 'Wed', revenue: 21800 },
  { day: 'Thu', revenue: 18400 },
  { day: 'Fri', revenue: 26900 },
  { day: 'Sat', revenue: 24100 },
  { day: 'Sun', revenue: 16300 },
];

const packagePerformance = [
  { name: 'Super Diamond Pack',  icon: '💎', orders: 1840, revenue: '$183,984.60', share: 32 },
  { name: 'Ultra Diamond Pack',  icon: '💎', orders: 2960, revenue: '$147,970.40', share: 26 },
  { name: 'Mega Diamond Pack',   icon: '💎', orders: 3620, revenue: '$72,363.80',  share: 13 },
  { name: 'Large Diamond Pack',  icon: '💎', orders: 4110, revenue: '$41,058.90',  share: 11 },
  { name: 'Medium Diamond Pack', icon: '💎', orders: 5230, revenue: '$15,637.70',  share: 10 },
  { name: 'Small Diamond Pack',  icon: '💎', orders: 6800, revenue: '$6,732.00',   share: 8  },
];

const topAgenciesByRevenue = [
  { rank: 1, name: 'Royal Streamers',  id: 'AG-1039', diamonds: 48200, revenue: '$14,500.00' },
  { rank: 2, name: 'Asia Live Group',  id: 'AG-1037', diamonds: 39800, revenue: '$9,800.00' },
  { rank: 3, name: 'Global Talents',   id: 'AG-1038', diamonds: 31500, revenue: '$8,200.00' },
  { rank: 4, name: 'Desert Star',      id: 'AG-1040', diamonds: 27400, revenue: '$6,750.00' },
  { rank: 5, name: 'Skyline Media',    id: 'AG-1042', diamonds: 21300, revenue: '$5,120.00' },
];

const rankMedal = { 1: '🥇', 2: '🥈', 3: '🥉' };

// Indigo/purple/amber palette pulled from the dashboard's existing accent colors
const PIE_COLORS = ['#6366f1', '#818cf8', '#a5b4fc', '#8b5cf6', '#c4b5fd', '#f59e0b'];

const CustomBarTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-slate-900 text-white rounded-lg px-3 py-2 text-xs font-bold shadow-lg">
      <p className="text-slate-300 font-medium mb-0.5">{label}</p>
      <p>${payload[0].value.toLocaleString()}</p>
    </div>
  );
};

const CustomPieTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-slate-900 text-white rounded-lg px-3 py-2 text-xs font-bold shadow-lg">
      <p className="text-slate-300 font-medium mb-0.5">{d.name}</p>
      <p>{d.share}% of sales</p>
      <p className="text-emerald-400">{d.revenue}</p>
    </div>
  );
};

const ReportDiamondAgency = ({ onBack }) => {
  const [range, setRange] = useState('7d');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-slate-500"
            >
              <ArrowLeft size={16} />
            </button>
          )}
          <div>
            <h2 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
              Diamond Agency Report <Trophy size={20} className="text-amber-500" />
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">Revenue, package performance, and top agencies at a glance.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-slate-100 rounded-xl p-1">
            {[
              { key: '7d', label: '7 Days' },
              { key: '30d', label: '30 Days' },
              { key: '90d', label: '90 Days' },
            ].map(r => (
              <button
                key={r.key}
                onClick={() => setRange(r.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  range === r.key ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-bold transition-all hover:-translate-y-0.5 shadow-lg cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)' }}>
            <Download size={15} /> Export Report
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {reportSummary.map((s, i) => (
          <div key={i}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: s.bg, color: s.color }}>
              {s.icon}
            </div>
            <div className="text-xl font-extrabold text-slate-800">{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
            <div className={`text-xs font-bold mt-1.5 flex items-center gap-1 ${s.up ? 'text-emerald-600' : 'text-red-500'}`}>
              {s.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {s.change} vs previous period
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue Trend — real bar chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-base font-bold text-slate-800">Revenue Trend</h3>
              <p className="text-xs text-slate-500 mt-0.5">Diamond package revenue over the selected period</p>
            </div>
            <Calendar size={16} className="text-slate-400" />
          </div>
          <div className="h-64 -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByDay} margin={{ top: 16, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }}
                  tickFormatter={(v) => `$${v / 1000}k`} width={40} />
                <Tooltip content={<CustomBarTooltip />} cursor={{ fill: '#eef2ff' }} />
                <Bar dataKey="revenue" radius={[8, 8, 0, 0]} maxBarSize={40}>
                  {revenueByDay.map((_, i) => (
                    <Cell key={i} fill={i === revenueByDay.length - 2 ? '#6366f1' : '#c7d2fe'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Package Sales Share — real pie chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 className="text-base font-bold text-slate-800 mb-1 flex items-center gap-2">
            <PieChartIcon size={16} className="text-indigo-500" /> Sales Share by Package
          </h3>
          <p className="text-xs text-slate-500 mb-2">Percentage of total revenue this period</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={packagePerformance}
                  dataKey="share"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={78}
                  paddingAngle={2}
                  stroke="none"
                >
                  {packagePerformance.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-1">
            {packagePerformance.map((p, i) => (
              <div key={i} className="flex items-center gap-1.5 min-w-0">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                <span className="text-[10px] font-semibold text-slate-600 truncate">{p.name.replace(' Diamond Pack', '')}</span>
                <span className="text-[10px] font-bold text-slate-400 ml-auto flex-shrink-0">{p.share}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Agencies */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h3 className="text-base font-bold text-slate-800 mb-1 flex items-center gap-2">
          <Users size={16} className="text-indigo-500" /> Top Agencies
        </h3>
        <p className="text-xs text-slate-500 mb-4">Ranked by diamonds received this period</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {topAgenciesByRevenue.map(a => (
            <div key={a.id} className="border border-slate-100 rounded-xl p-3.5 flex flex-col gap-1.5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base flex-shrink-0">{rankMedal[a.rank] || a.rank}</span>
                <p className="text-sm font-semibold text-slate-800 truncate">{a.name}</p>
              </div>
              <p className="text-[10px] text-slate-400 font-mono">{a.id}</p>
              <p className="text-xs font-bold text-slate-700">{a.diamonds.toLocaleString()} 💎</p>
              <p className="text-[10px] text-emerald-600 font-semibold">{a.revenue}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Package Performance Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-800">Package Performance</h3>
          <p className="text-xs text-slate-500 mt-0.5">Orders, revenue, and share of total sales by package</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Package', 'Orders', 'Revenue', 'Share of Sales'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {packagePerformance.map((p, i) => (
                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-base">{p.icon}</div>
                      <span className="font-semibold text-slate-800 whitespace-nowrap">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 font-medium text-slate-700">{p.orders.toLocaleString()}</td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800">{p.revenue}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-400" style={{ width: `${p.share}%` }} />
                      </div>
                      <span className="text-xs font-bold text-slate-600">{p.share}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportDiamondAgency;