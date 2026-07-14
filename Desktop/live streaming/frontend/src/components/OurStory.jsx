import React from 'react';
import { Zap, Rocket, Globe2, Heart, ArrowLeft, Users, Diamond } from 'lucide-react';

const timeline = [
  {
    year: '2026',
    icon: <Zap size={16} className="text-white" />,
    title: 'The spark',
    desc: 'Two friends prototype a live-gifting app over one weekend.',
  },
  {
    year: '2026',
    icon: <Rocket size={16} className="text-white" />,
    title: 'eRupai launches',
    desc: '10k creators join in the first month.',
  },
  {
    year: '2026',
    icon: <Globe2 size={16} className="text-white" />,
    title: 'Going global',
    desc: 'Voice translation opens 40+ languages to live streams.',
  },
  {
    year: '2026',
    icon: <Globe2 size={16} className="text-white" />,
    title: 'Going international',
    desc: 'Expanding to 60+ countries with localized experiences and regional partnerships.',
  },
  {
    year: '2026',
    icon: <Heart size={16} className="text-white" />,
    title: 'Today',
    desc: 'Millions of moments, one platform, one community.',
  },
];

const stats = [
  { value: '12M+', label: 'Creators' },
  { value: '40+',  label: 'Countries' },
  { value: '1B+',  label: 'Gifts sent' },
  { value: '4.8★', label: 'Rating' },
];

const international = [
  {
    region: 'South Asia',
    flag: 'https://flagcdn.com/w40/np.png',
    countries: [
      { name: 'Nepal', code: 'np' },
      { name: 'India', code: 'in' },
      { name: 'Bangladesh', code: 'bd' },
      { name: 'Sri Lanka', code: 'lk' },
    ],
  },
  {
    region: 'Southeast Asia',
    flag: 'https://flagcdn.com/w40/ph.png',
    countries: [
      { name: 'Philippines', code: 'ph' },
      { name: 'Indonesia', code: 'id' },
      { name: 'Vietnam', code: 'vn' },
      { name: 'Thailand', code: 'th' },
    ],
  },
  {
    region: 'Middle East',
    flag: 'https://flagcdn.com/w40/ae.png',
    countries: [
      { name: 'UAE', code: 'ae' },
      { name: 'Saudi Arabia', code: 'sa' },
      { name: 'Qatar', code: 'qa' },
      { name: 'Kuwait', code: 'kw' },
    ],
  },
  {
    region: 'Europe',
    flag: 'https://flagcdn.com/w40/gb.png',
    countries: [
      { name: 'UK', code: 'gb' },
      { name: 'Germany', code: 'de' },
      { name: 'France', code: 'fr' },
      { name: 'Netherlands', code: 'nl' },
    ],
  },
  {
    region: 'Americas',
    flag: 'https://flagcdn.com/w40/us.png',
    countries: [
      { name: 'USA', code: 'us' },
      { name: 'Canada', code: 'ca' },
      { name: 'Brazil', code: 'br' },
      { name: 'Mexico', code: 'mx' },
    ],
  },
  {
    region: 'Africa',
    flag: 'https://flagcdn.com/w40/ng.png',
    countries: [
      { name: 'Nigeria', code: 'ng' },
      { name: 'Kenya', code: 'ke' },
      { name: 'Ghana', code: 'gh' },
      { name: 'South Africa', code: 'za' },
    ],
  },
];

const agencyList = [
  { id: 'AG-1039', name: 'Royal Streamers', hosts: 120, topHost: 'Anisha Gurung', diamonds: 48200 },
  { id: 'AG-1038', name: 'Global Talents', hosts: 85, topHost: 'David Osei', diamonds: 31500 },
  { id: 'AG-1037', name: 'Asia Live Group', hosts: 94, topHost: 'Mei Ling Tan', diamonds: 39800 },
  { id: 'AG-1042', name: 'Skyline Media', hosts: 42, topHost: 'Ravi Thapa', diamonds: 21300 },
];

const OurStory = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-white">

      {/* Top Navbar */}
      <div className="bg-red-600 w-full z-50 shadow">
        <div className="max-w-screen-xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} className="flex items-center gap-2">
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

      {/* Hero */}
      <div className="relative overflow-hidden" style={{ minHeight: 320 }}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&q=80')`,
          }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(220,38,38,0.85) 0%, rgba(0,0,0,0.6) 100%)' }} />
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 py-16">
          <p className="text-red-300 text-xs font-bold uppercase tracking-widest mb-3">Our Story</p>
          <h1 className="text-white font-black text-4xl md:text-5xl leading-tight mb-4">
            Built for the people<br />who go <em>live.</em>
          </h1>
          <p className="text-white/70 text-sm max-w-md leading-relaxed">
            From a weekend prototype to a platform used across 40+ countries — eRupai is
            what happens when creators build for creators.
          </p>
        </div>
      </div>

      {/* Journey Timeline */}
      <div className="max-w-screen-xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-black text-gray-900 mb-10">The journey so far</h2>
        <div className="relative ml-4">
          {/* vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-100" />
          <div className="flex flex-col gap-10">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-6 relative">
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-200 z-10 flex-shrink-0">
                  {item.icon}
                </div>
                <div className="pt-0.5">
                  <p className="text-red-500 text-xs font-bold mb-0.5">{item.year}</p>
                  <h3 className="text-gray-900 font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="bg-red-600 py-12 px-6">
        <div className="max-w-screen-xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p className="text-white font-black text-3xl md:text-4xl">{value}</p>
              <p className="text-red-200 text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* International Section */}
      <div className="max-w-screen-xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-3">
          <Globe2 size={22} className="text-red-600" />
          <p className="text-red-500 text-xs font-bold uppercase tracking-widest">International</p>
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-3">
          A platform without <span className="text-red-600">borders.</span>
        </h2>
        <p className="text-gray-500 text-sm max-w-lg mb-10 leading-relaxed">
          eRupai is available in 40+ countries across 6 continents, connecting creators and viewers worldwide in real time.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {international.map(({ region, countries, flag }) => (
            <div
              key={region}
              className="border border-gray-100 rounded-2xl p-5 hover:border-red-200 hover:shadow-md hover:shadow-red-50 transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <img src={flag} alt={region} className="w-8 h-5 object-cover rounded shadow-sm" />
                <h3 className="font-bold text-gray-800 group-hover:text-red-600 transition-colors">{region}</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {countries.map((c) => (
                  <div key={c.code} className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2.5 py-1.5 hover:bg-red-50 transition-colors">
                    <img
                      src={`https://flagcdn.com/w40/${c.code}.png`}
                      alt={c.name}
                      className="w-5 h-3.5 object-cover rounded-sm"
                    />
                    <span className="text-gray-600 text-xs font-medium">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <div className="flex items-center gap-3 mb-4">
            <Users size={22} className="text-red-600" />
            <p className="text-red-500 text-xs font-bold uppercase tracking-widest">Agency Highlights</p>
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-3">Top agency performance</h2>
          <p className="text-gray-500 text-sm max-w-lg mb-8 leading-relaxed">
            Track your agency network with agency name, ID, total hosts, and the highest-performing host in each group.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {agencyList.map((agency) => (
              <div key={agency.id} className="border border-gray-100 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-[0.2em]">Agency ID</p>
                    <p className="font-semibold text-slate-800 mt-1">{agency.id}</p>
                  </div>
                  <div className="rounded-2xl bg-red-50 text-red-600 px-3 py-1 text-[11px] font-bold">{agency.hosts} hosts</div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{agency.name}</h3>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center text-sm font-bold">{agency.topHost.charAt(0)}</div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Top Host</p>
                    <p className="text-sm text-gray-500">{agency.topHost}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm">
                  <Diamond size={14} />
                  <span>{agency.diamonds.toLocaleString()} diamonds</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2026 milestone */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 p-8 text-white relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-48 opacity-10"
            style={{ background: 'radial-gradient(circle, white, transparent)' }} />
          <p className="text-red-200 text-xs font-bold uppercase tracking-widest mb-2">2026 Milestone</p>
          <h3 className="font-black text-2xl md:text-3xl mb-2">Expanding to 60+ countries</h3>
          <p className="text-red-100 text-sm max-w-md">
            In 2026, eRupai is accelerating its global expansion with localized experiences, regional payment integrations, and community-led growth in every market.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurStory;
