import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, Coins, Lock, Megaphone, Music, Radio, ShieldAlert,
  ChevronRight, BarChart3, TrendingUp, TrendingDown, AlertCircle, ArrowLeft,
  Search, BookOpen, LifeBuoy, ScrollText,
} from 'lucide-react';

import DiamondAgency from './DiamondAgency';
import CoinAgency from './CoinAgency';
import LockUnlockControls from './LockUnlockControls';
import AdvertisementSponsorship from './AdvertisementSponsorship';
import CountryEntertainment from './CountryEntertainment';
import FMRedAlert from './FMRedAlert';
import FraudCenter from './FraudCenter';

// 🆕 Shared tutorial/onboarding card (purple, with favorite + Buy Now)
import VideoTutorialCard from '../VideoTutorialCard';

// Attention keys are metrics that represent something outstanding/at-risk,
// so they get a warning tone in the card footer instead of neutral slate.
const ATTENTION_KEYS = new Set(['pending', 'locked', 'alerts', 'blocked', 'reports']);

const agencyModules = [
  {
    key: 'diamond',
    label: 'Diamond Agency',
    icon: Building2,
    description: 'Manage diamond distribution, agents & commissions',
    stats: { total: '45', active: '42', revenue: '₹12.5M' },
  },
  {
    key: 'coin',
    label: 'Coin Agency',
    icon: Coins,
    description: 'Handle coin packages, sales & wallet transactions',
    stats: { total: '38', active: '35', revenue: '₹8.2M' },
  },
  {
    key: 'lock-unlock',
    label: 'Lock / Unlock Controls',
    icon: Lock,
    description: 'Control agency access, permissions & restrictions',
    stats: { locked: '3', unlocked: '80', pending: '2' },
  },
  {
    key: 'advertisement',
    label: 'Advertisement & Sponsorship',
    icon: Megaphone,
    description: 'Manage ads, sponsors & promotional campaigns',
    stats: { active: '24', pending: '8', revenue: '₹3.4M' },
  },
  {
    key: 'entertainment',
    label: 'Country Entertainment',
    icon: Music,
    description: 'Content moderation, events & entertainment features',
    stats: { events: '12', hosts: '156', views: '2.4M' },
  },
  {
    key: 'fm-alert',
    label: 'FM & Red Alert',
    icon: Radio,
    description: 'Emergency broadcasts & critical notifications',
    stats: { fmActive: '5', alerts: '2', reach: '450K' },
  },
  {
    key: 'fraud',
    label: 'Fraud Center',
    icon: ShieldAlert,
    description: 'Monitor suspicious activities & fraud detection',
    stats: { reports: '18', resolved: '14', blocked: '23' },
  },
];

const overviewStats = [
  {
    label: 'Total Agencies',
    value: '83',
    icon: Building2,
    trend: '+6 this month',
    direction: 'up',
  },
  {
    label: 'Monthly Revenue',
    value: '₹24.1M',
    icon: TrendingUp,
    trend: '+8.2% vs last month',
    direction: 'up',
  },
  {
    label: 'Active Campaigns',
    value: '24',
    icon: BarChart3,
    trend: '+3 this week',
    direction: 'up',
  },
  {
    label: 'Pending Issues',
    value: '5',
    icon: AlertCircle,
    trend: 'Needs review',
    direction: 'down',
  },
];

const quickLinks = [
  { label: 'Operations playbook', icon: BookOpen },
  { label: 'Audit log', icon: ScrollText },
  { label: 'Contact support', icon: LifeBuoy },
];

// 🆕 Same "orientation" content as before, now in VideoTutorialCard's
// slide format ({ title, subtitle, duration-in-seconds }) instead of the
// old introShorts shape ({ title, caption, duration-as-string, accent }).
const introSlides = [
  {
    title: 'How commissions are calculated',
    subtitle: 'A 40-second walkthrough of the Diamond Agency payout logic.',
    duration: 42,
  },
  {
    title: "This week's fraud patterns",
    subtitle: 'What the Fraud Center flagged most often, explained fast.',
    duration: 35,
  },
  {
    title: 'Locking an agency, step by step',
    subtitle: 'Where to find it and what happens after you confirm.',
    duration: 28,
  },
  {
    title: "What's new in Country Entertainment",
    subtitle: "A quick look at this month\u2019s top hosted events.",
    duration: 51,
  },
];

// 🆕 Updated to accept initialModule prop
const AgencyManagementHub = ({ initialModule = null, onBack, onNavigate }) => {
  const [activeModule, setActiveModule] = useState(initialModule);
  const [query, setQuery] = useState('');
  const [showIntro, setShowIntro] = useState(false);

  // Opens once, automatically, the moment the hub is landed on —
  // not on a click, and only when we're on the overview (not deep-linked
  // straight into a module).
  useEffect(() => {
    if (!initialModule) {
      setShowIntro(true);
    }
  }, [initialModule]);

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return agencyModules;
    return agencyModules.filter(
      (m) => m.label.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)
    );
  }, [query]);

  if (activeModule) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={activeModule}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeModule === 'diamond' && (
            <DiamondAgency onBack={() => setActiveModule(null)} />
          )}
          {activeModule === 'coin' && (
            <CoinAgency onBack={() => setActiveModule(null)} />
          )}
          {activeModule === 'lock-unlock' && (
            <LockUnlockControls onBack={() => setActiveModule(null)} />
          )}
          {activeModule === 'advertisement' && (
            <AdvertisementSponsorship onBack={() => setActiveModule(null)} />
          )}
          {activeModule === 'entertainment' && (
            <CountryEntertainment onBack={() => setActiveModule(null)} />
          )}
          {activeModule === 'fm-alert' && (
            <FMRedAlert onBack={() => setActiveModule(null)} />
          )}
          {activeModule === 'fraud' && (
            <FraudCenter onBack={() => setActiveModule(null)} />
          )}
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <>
      {/* 🆕 Orientation popup — now the shared purple VideoTutorialCard
          instead of the old hardcoded dark "shorts" carousel. */}
      {showIntro && (
        <VideoTutorialCard
          slides={introSlides}
          onClose={() => setShowIntro(false)}
          onBuy={(slide) => {
            // TODO: replace with real purchase/action flow
            console.log('Buy Now clicked for slide:', slide.title);
          }}
        />
      )}

    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <button
            onClick={onBack}
            aria-label="Go back"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">
              Operations
            </p>
            <h3 className="text-xl font-bold tracking-tight text-white">
              Agency Management
            </h3>
          </div>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules…"
            className="w-full rounded-xl border-0 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-700 placeholder:text-slate-400 shadow-lg shadow-indigo-900/20 transition-shadow focus:outline-none focus:ring-4 focus:ring-white/40"
          />
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {overviewStats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.direction === 'up' ? TrendingUp : TrendingDown;
          const trendColor = stat.direction === 'up' ? 'text-emerald-600' : 'text-red-500';
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-md shadow-slate-200/60 transition-transform hover:-translate-y-0.5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Icon size={19} strokeWidth={2} />
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                {stat.label}
              </p>
              <p className="mt-1 text-2xl font-black tabular-nums tracking-tight text-slate-900">
                {stat.value}
              </p>
              <p className={`mt-1.5 flex items-center gap-1 text-xs font-bold ${trendColor}`}>
                <TrendIcon size={13} strokeWidth={2.75} />
                {stat.trend}
              </p>
            </div>
          );
        })}
      </div>

      {/* Module Grid */}
      <div>
        <div className="mb-3.5 flex items-baseline justify-between">
          <h4 className="text-sm font-bold text-slate-700">Modules</h4>
          <span className="text-xs font-medium text-slate-400">
            {filteredModules.length} of {agencyModules.length}
          </span>
        </div>

        {filteredModules.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-14 text-center">
            <p className="text-sm font-medium text-slate-600">No modules match “{query}”</p>
            <p className="mt-1 text-xs text-slate-400">Try a different search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredModules.map((module) => {
              const Icon = module.icon;
              return (
                <motion.button
                  key={module.key}
                  onClick={() => setActiveModule(module.key)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.15 }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 text-left shadow-md shadow-slate-200/60 transition-all hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  {/* Icon & Title */}
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-slate-900 group-hover:text-white">
                      <Icon size={21} strokeWidth={2} />
                    </div>
                    <ChevronRight
                      size={18}
                      className="mt-1.5 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-slate-500"
                    />
                  </div>

                  <h4 className="mt-4 text-[15px] font-bold text-slate-900">{module.label}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {module.description}
                  </p>

                  {/* Stats */}
                  <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-4">
                    {Object.entries(module.stats).map(([key, value]) => (
                      <div key={key} className="flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {key}
                        </p>
                        <p
                          className={`text-sm font-bold tabular-nums ${
                            ATTENTION_KEYS.has(key) ? 'text-amber-600' : 'text-slate-700'
                          }`}
                        >
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="text-sm font-bold text-slate-800">Resources</h4>
            <p className="mt-0.5 text-xs text-slate-500">
              References for managing agencies day to day
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.label}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-sm transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <Icon size={14} />
                  {link.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default AgencyManagementHub;