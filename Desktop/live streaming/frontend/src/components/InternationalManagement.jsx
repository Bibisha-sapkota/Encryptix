import React, { useState } from 'react';
import { Search, Filter, Plus, X, Globe, ShieldCheck, MapPin, CheckCircle, AlertTriangle } from 'lucide-react';

const initialRegions = [
  { id: 'apac', name: 'APAC', countries: 8, routes: 24, compliance: 'Compliant', open: true },
  { id: 'emea', name: 'EMEA', countries: 12, routes: 31, compliance: 'Compliant', open: true },
  { id: 'latam', name: 'LATAM', countries: 6, routes: 14, compliance: 'Review', open: false },
  { id: 'na', name: 'North America', countries: 4, routes: 10, compliance: 'Compliant', open: true },
  { id: 'mena', name: 'MENA', countries: 5, routes: 18, compliance: 'Review', open: false },
];

const complianceLevels = [
  { label: 'Compliant', value: 72, icon: ShieldCheck, color: 'bg-emerald-500/10 text-emerald-700' },
  { label: 'Review', value: 18, icon: AlertTriangle, color: 'bg-amber-500/10 text-amber-700' },
  { label: 'Pending', value: 10, icon: MapPin, color: 'bg-slate-100 text-slate-700' },
];

const stats = [
  { label: 'Global Regions', value: 5, icon: Globe, bg: 'bg-sky-50 text-sky-600' },
  { label: 'Active Routes', value: 97, icon: MapPin, bg: 'bg-indigo-50 text-indigo-600' },
  { label: 'Compliance Status', value: '72% Compliant', icon: ShieldCheck, bg: 'bg-emerald-50 text-emerald-600' },
];

const InternationalManagement = () => {
  const [search, setSearch] = useState('');
  const [regions, setRegions] = useState(initialRegions);
  const [addOpen, setAddOpen] = useState(false);
  const [newRegion, setNewRegion] = useState({ name: '', countries: '', routes: '', compliance: 'Review', open: false });

  const filtered = regions.filter((region) =>
    region.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleRegionOpen = (id) => {
    setRegions((prev) => prev.map((region) =>
      region.id === id ? { ...region, open: !region.open } : region
    ));
  };

  const handleAddRegion = (e) => {
    e.preventDefault();
    if (!newRegion.name.trim()) return;
    setRegions((prev) => [
      {
        id: newRegion.name.toLowerCase().replace(/\s+/g, '-'),
        name: newRegion.name,
        countries: Number(newRegion.countries) || 0,
        routes: Number(newRegion.routes) || 0,
        compliance: newRegion.compliance,
        open: newRegion.open,
      },
      ...prev,
    ]);
    setNewRegion({ name: '', countries: '', routes: '', compliance: 'Review', open: false });
    setAddOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">International Management</p>
            <h2 className="text-3xl font-bold text-slate-900">Global regions, compliance, and cross-border workflows</h2>
            <p className="mt-3 text-sm text-slate-500 max-w-2xl">View and manage international routing, compliance review status, and cross-border region access from one place.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search region..."
                className="w-full min-w-[220px] rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
              />
            </div>
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white hover:bg-sky-600 transition"
            >
              <Plus size={16} /> Add Region
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="rounded-3xl border border-slate-100 bg-slate-50 p-5">
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${item.bg}`}>
                <item.icon size={20} />
              </div>
              <p className="mt-4 text-3xl font-bold text-slate-900">{item.value}</p>
              <p className="mt-2 text-sm text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Region Operations</h3>
              <p className="text-sm text-slate-500 mt-1">Toggle cross-border access and review compliance health per region.</p>
            </div>
            <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">{filtered.length} regions</span>
          </div>

          <div className="space-y-4">
            {filtered.map((region) => (
              <div key={region.id} className="rounded-3xl border border-slate-100 p-4 hover:border-slate-200 transition">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-bold text-slate-900">{region.name}</span>
                      <span className={`text-xs font-semibold rounded-full px-2.5 py-1 ${region.compliance === 'Compliant' ? 'bg-emerald-100 text-emerald-700' : region.compliance === 'Review' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
                        {region.compliance}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mt-2">{region.countries} countries · {region.routes} active routes</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleRegionOpen(region.id)}
                      className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${region.open ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                    >
                      {region.open ? 'Open Routes' : 'Pause Routes'}
                    </button>
                    <button
                      type="button"
                      className="rounded-2xl border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      Review Policies
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">Compliance Snapshot</h3>
          <p className="text-sm text-slate-500 mt-1">Quick view of compliance state across regions.</p>
          <div className="mt-6 space-y-4">
            {complianceLevels.map((level) => (
              <div key={level.label} className="flex items-center justify-between rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center gap-3">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${level.color}`}>
                    <level.icon size={18} />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{level.label}</p>
                    <p className="text-sm text-slate-500">{level.value}% of regions</p>
                  </div>
                </div>
                <div className="h-2 w-24 rounded-full bg-slate-200">
                  <div className="h-2 rounded-full bg-slate-900" style={{ width: `${level.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Add International Region</h3>
                <p className="text-sm text-slate-500 mt-1">Create a new region and configure its cross-border routing.</p>
              </div>
              <button type="button" onClick={() => setAddOpen(false)} className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddRegion} className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-700">
                  <span>Region Name</span>
                  <input
                    type="text"
                    value={newRegion.name}
                    onChange={(e) => setNewRegion((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Sub-Saharan Africa"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    required
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-700">
                  <span>Compliance Level</span>
                  <select
                    value={newRegion.compliance}
                    onChange={(e) => setNewRegion((prev) => ({ ...prev, compliance: e.target.value }))}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  >
                    <option value="Compliant">Compliant</option>
                    <option value="Review">Review</option>
                    <option value="Pending">Pending</option>
                  </select>
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="space-y-2 text-sm text-slate-700">
                  <span>Countries</span>
                  <input
                    type="number"
                    value={newRegion.countries}
                    onChange={(e) => setNewRegion((prev) => ({ ...prev, countries: e.target.value }))}
                    placeholder="0"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-700">
                  <span>Routes</span>
                  <input
                    type="number"
                    value={newRegion.routes}
                    onChange={(e) => setNewRegion((prev) => ({ ...prev, routes: e.target.value }))}
                    placeholder="0"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-700">
                  <span>Routes Active</span>
                  <select
                    value={newRegion.open ? 'yes' : 'no'}
                    onChange={(e) => setNewRegion((prev) => ({ ...prev, open: e.target.value === 'yes' }))}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </label>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button type="button" onClick={() => setAddOpen(false)} className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Cancel
                </button>
                <button type="submit" className="rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-600">
                  Add Region
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InternationalManagement;
