import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Building2, Mail, X, ScanFace, CheckCircle2, ArrowLeft,
} from 'lucide-react';

const initialAccounts = [
  {
    id: 'ACC-01',
    name: 'Aarav Shrestha',
    email: 'aarav@agentco.com',
    type: 'Personal',
  },
  {
    id: 'ACC-02',
    name: 'Royal Streamers',
    email: 'contact@royal.com',
    type: 'Official',
  },
];

const defaultSettings = {
  allowApplications: true,
  requireVerification: true,
  autoVerifyHosts: false,
  minHosts: 5,
  biometricAdVerification: true,
};

// Small shared toggle switch — matches the style used elsewhere in the dashboard.
const Switch = ({ checked, onChange }) => (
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

const SettingToggle = ({ label, desc, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 p-4">
    <div>
      <p className="text-sm font-bold text-slate-800">{label}</p>
      <p className="mt-0.5 text-xs text-slate-500">{desc}</p>
    </div>
    <Switch checked={checked} onChange={onChange} />
  </div>
);

const AgentAccountOpening = ({ onBack }) => {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [settings, setSettings] = useState(defaultSettings);
  const [modalType, setModalType] = useState(null); // null | 'Personal' | 'Official'
  const [form, setForm] = useState({ type: 'Personal', owner: '', email: '' });
  const [savedFlash, setSavedFlash] = useState(false);

  const personalCount = accounts.filter((a) => a.type === 'Personal').length;
  const officialCount = accounts.filter((a) => a.type === 'Official').length;

  const openModal = (type) => {
    setForm({ type, owner: '', email: '' });
    setModalType(type);
  };

  const closeModal = () => setModalType(null);

  const createAccount = () => {
    if (!form.owner.trim() || !form.email.trim()) return;
    setAccounts((prev) => [
      ...prev,
      {
        id: `ACC-${String(prev.length + 1).padStart(2, '0')}`,
        name: form.owner.trim(),
        email: form.email.trim(),
        type: form.type,
      },
    ]);
    closeModal();
  };

  const toggleSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const saveSettings = () => {
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        {onBack && (
          <button
            onClick={onBack}
            aria-label="Go back"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
          >
            <ArrowLeft size={18} />
          </button>
        )}
        <div>
          <h3 className="text-lg font-bold text-slate-900">Agent Account Opening</h3>
          <p className="mt-0.5 text-sm text-slate-500">
            Create personal or official accounts for agents directly from Super Admin.
          </p>
        </div>
      </div>

      {/* Open account buttons */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button
          onClick={() => openModal('Personal')}
          className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
            <User size={22} />
          </div>
          <div>
            <p className="font-bold text-slate-900">Open Personal Account</p>
            <p className="text-xs text-slate-500">For an individual agent</p>
          </div>
        </button>
        <button
          onClick={() => openModal('Official')}
          className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
            <Building2 size={22} />
          </div>
          <div>
            <p className="font-bold text-slate-900">Open Official Account</p>
            <p className="text-xs text-slate-500">For a registered agency</p>
          </div>
        </button>
      </div>

      {/* Accounts created + list */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-xs text-slate-500">Accounts Created</p>
          <p className="mt-1 text-3xl font-black text-slate-900">{accounts.length}</p>
          <p className="mt-1.5 text-xs font-semibold text-slate-500">
            {personalCount} Personal &middot; {officialCount} Official
          </p>
        </div>

        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm lg:col-span-2">
          <div className="border-b border-slate-100 px-5 py-4">
            <h4 className="text-sm font-bold text-slate-800">Recent Accounts</h4>
          </div>
          <div className="divide-y divide-slate-50">
            {accounts.map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      a.type === 'Personal'
                        ? 'bg-sky-100 text-sky-600'
                        : 'bg-violet-100 text-violet-600'
                    }`}
                  >
                    {a.type === 'Personal' ? <User size={16} /> : <Building2 size={16} />}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">{a.name}</p>
                    <p className="truncate text-xs text-slate-500">{a.email}</p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                    a.type === 'Personal'
                      ? 'bg-sky-50 text-sky-700'
                      : 'bg-violet-50 text-violet-700'
                  }`}
                >
                  {a.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agency General Settings */}
      <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
        <h4 className="text-base font-bold text-slate-900">Agency General Settings</h4>
        <p className="mt-0.5 text-xs text-slate-500">
          Controls that apply across every agency application.
        </p>

        <div className="mt-5 space-y-4">
          <SettingToggle
            label="Allow Applications"
            desc="Allow agencies to submit online forms."
            checked={settings.allowApplications}
            onChange={() => toggleSetting('allowApplications')}
          />
          <SettingToggle
            label="Require Verification"
            desc="Must verify government document ID."
            checked={settings.requireVerification}
            onChange={() => toggleSetting('requireVerification')}
          />
          <SettingToggle
            label="Auto Verify Hosts"
            desc="Skip manual review for agency hosts."
            checked={settings.autoVerifyHosts}
            onChange={() => toggleSetting('autoVerifyHosts')}
          />

          {/* Biometric ad-view verification — opt-in only */}
          <div className="flex items-start justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <ScanFace size={17} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Biometric Ad-View Verification
                </p>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">
                  Creators are paid for a sponsored view either way. A viewer can
                  additionally opt in to a retina / face-detection scan that confirms a
                  real person watched — this is what lets us guarantee sponsors the ad was
                  actually seen, and it's how the viewer unlocks the verified-view payout.
                  Leaving this off keeps a viewer's privacy fully intact: nothing is
                  scanned and no biometric data is collected, they simply don't receive
                  that specific payout.
                </p>
              </div>
            </div>
            <Switch
              checked={settings.biometricAdVerification}
              onChange={() => toggleSetting('biometricAdVerification')}
            />
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 p-4">
            <div>
              <p className="text-sm font-bold text-slate-800">Minimum Hosts Required</p>
              <p className="mt-0.5 text-xs text-slate-500">
                Lowest number of active hosts an agency must maintain.
              </p>
            </div>
            <input
              type="number"
              min={0}
              value={settings.minHosts}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, minHosts: Number(e.target.value) }))
              }
              className="w-20 rounded-xl border border-slate-200 px-3 py-2 text-center text-sm font-semibold text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-50"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={saveSettings}
            className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-sky-200 transition-opacity hover:opacity-90"
          >
            Save
          </button>
          <AnimatePresence>
            {savedFlash && (
              <motion.span
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600"
              >
                <CheckCircle2 size={14} />
                Settings saved
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Create account modal */}
      <AnimatePresence>
        {modalType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    Create {form.type} Account
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Add a new account for the Super Admin-controlled agent wallet system.
                  </p>
                </div>
                <button
                  onClick={closeModal}
                  aria-label="Close"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-600">Account Type</p>
                  <div className="grid grid-cols-2 gap-2">
                    {['Personal', 'Official'].map((t) => (
                      <button
                        key={t}
                        onClick={() => setForm((prev) => ({ ...prev, type: t }))}
                        className={`rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
                          form.type === t
                            ? 'border-sky-500 bg-sky-50 text-sky-700'
                            : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Account Owner
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 focus-within:border-sky-400 focus-within:ring-4 focus-within:ring-sky-50">
                    <User size={15} className="text-slate-400" />
                    <input
                      value={form.owner}
                      onChange={(e) => setForm((prev) => ({ ...prev, owner: e.target.value }))}
                      placeholder="e.g. Aarav Shrestha"
                      className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Email
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 focus-within:border-sky-400 focus-within:ring-4 focus-within:ring-sky-50">
                    <Mail size={15} className="text-slate-400" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="name@example.com"
                      className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2.5">
                <button
                  onClick={closeModal}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  onClick={createAccount}
                  disabled={!form.owner.trim() || !form.email.trim()}
                  className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-sky-200 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Create Account
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AgentAccountOpening;