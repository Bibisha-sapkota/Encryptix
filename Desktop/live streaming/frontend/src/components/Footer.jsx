import React, { useState } from 'react';
import { Send, ChevronRight, Heart } from 'lucide-react';
import { FaYoutube, FaInstagram, FaTwitter, FaFacebookF } from 'react-icons/fa';

const socials = [
  { icon: <FaYoutube size={18} />, label: 'YouTube', href: '#', color: 'hover:bg-red-600' },
  { icon: <FaInstagram size={18} />, label: 'Instagram', href: '#', color: 'hover:bg-pink-600' },
  { icon: <FaTwitter size={18} />, label: 'Twitter', href: '#', color: 'hover:bg-black' },
  { icon: <FaFacebookF size={18} />, label: 'Facebook', href: '#', color: 'hover:bg-black' },
];

const Footer = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const handleClick = (pageName) => {
    if (pageName && onNavigate) {
      onNavigate(pageName);
    }
  };

  const sections = [
    {
      title: 'ABOUT US',
      links: [
        { label: 'Our Story', page: 'our-story' },
        { label: 'Team', page: 'team' },
        { label: 'Press Kit', page: 'press-kit' },
      ],
    },
    {
      title: 'CONTACT',
      links: [
        { label: 'Support', page: 'support' },
        { label: 'Contact Us', page: 'contact' },
        { label: 'Feedback', page: 'feedback' },
        { label: 'Partners', page: 'partners' },
        { label: 'Advertise', page: 'advertise' },
      ],
    },
    {
      title: 'HELP',
      links: [
        { label: 'FAQ', page: 'faq' },
        { label: 'Guide', page: 'guide' },
        { label: 'Terms', page: 'terms' },
        { label: 'Community', page: 'community' },
      ],
    },
    {
      title: 'PRIVACY',
      links: [
        { label: 'Data Protection', page: 'data-protection' },
        { label: 'Cookies', page: 'cookies' },
        { label: 'Legal', page: 'legal' },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #000000 0%, #111111 60%, #000000 100%)' }}>

      {/* Top glowing border */}
      <div className="w-full h-0.5" style={{ background: 'linear-gradient(90deg, transparent, #ef4444, #f97316, #ef4444, transparent)' }} />

      {/* Background decorative orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ef4444, transparent)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ef4444, transparent)', filter: 'blur(60px)' }} />

      <div className="max-w-screen-xl mx-auto px-6 pt-16 pb-8 relative z-10">

        {/* Top row: Logo | Newsletter | Social */}
        <div className="flex flex-wrap items-center gap-4 mb-10 pb-8 border-b border-white/10">
          <div className="flex items-center gap-2 min-w-fit">
            <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/40">
              <span className="text-white font-black text-lg leading-none">e</span>
            </div>
            <span className="text-white font-extrabold text-xl tracking-tight whitespace-nowrap">
              e<span className="text-red-400">Rupai</span>
            </span>
          </div>

          <div className="hidden sm:block h-8 w-px bg-white/10" />

          <form onSubmit={handleSubscribe} className="flex flex-1 min-w-[220px] gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email to stay updated..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-red-500 focus:bg-white/10 transition-all"
            />
            <button
              type="submit"
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-500 text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-500/40 active:scale-95 whitespace-nowrap"
            >
              <Send size={14} />
              {subscribed ? 'Sent! ✅' : 'Subscribe'}
            </button>
          </form>

          <div className="hidden sm:block h-8 w-px bg-white/10" />

          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a key={s.label} href={s.href} title={s.label}
                className={`w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all hover:border-transparent hover:scale-110 ${s.color}`}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-14">
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-red-400 font-bold text-sm uppercase tracking-wider mb-5">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => handleClick(link.page)}
                      className="group flex items-center gap-1.5 text-gray-400 text-sm hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 font-normal"
                    >
                      <ChevronRight
                        size={12}
                        className="text-red-500 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all"
                      />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/10">
          <p className="text-gray-500 text-sm flex items-center gap-1.5">
            © 2025 eRupai. All rights reserved. Made with{' '}
            <Heart size={13} className="text-red-500 fill-red-500 inline" /> in India
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleClick('terms')}
              className="text-gray-500 text-xs hover:text-red-400 transition-colors bg-transparent border-none p-0 cursor-pointer font-normal"
            >
              Terms
            </button>
            <button
              onClick={() => handleClick('privacy')}
              className="text-gray-500 text-xs hover:text-red-400 transition-colors bg-transparent border-none p-0 cursor-pointer font-normal"
            >
              Privacy
            </button>
            <button
              onClick={() => handleClick('cookies')}
              className="text-gray-500 text-xs hover:text-red-400 transition-colors bg-transparent border-none p-0 cursor-pointer font-normal"
            >
              Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
