import React, { useState } from 'react';
import { ArrowLeft, Download, ExternalLink, HelpCircle, ChevronDown, BookOpen, ShieldAlert, Award, Copy, Eye, EyeOff, Tv, MessageSquare, Sparkles, Gift, Mail, MapPin, Send } from 'lucide-react';

const DocPage = ({ type, onBack, onNavigate }) => {
  const [activeFaq, setActiveFaq] = useState(null);
  
  // Guide Interactive States
  const [activeStep, setActiveStep] = useState(1);
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [showStreamKey, setShowStreamKey] = useState(false);
  const [translationOn, setTranslationOn] = useState(false);
  const [targetLang, setTargetLang] = useState('Hindi');
  const [giftList, setGiftList] = useState([
    { id: 1, user: 'Sita Rai', action: 'joined the chat' },
    { id: 2, user: 'Bibek Karki', action: 'dropped a 💖 Super Heart' },
    { id: 3, user: 'Rahul Sharma', action: 'sent: Let\'s go guys!' }
  ]);

  const [activeLegalTab, setActiveLegalTab] = useState(type);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactSuccess, setContactSuccess] = useState(false);

  React.useEffect(() => {
    if (['terms', 'privacy', 'data-protection', 'cookies', 'legal'].includes(type)) {
      setActiveLegalTab(type);
    }
  }, [type]);

  const faqs = [
    { q: 'Is eRupai free?', a: 'Watching and starting a standard stream is completely free. We make revenue sharing simple through virtual gift purchases.' },
    { q: 'Which platforms are supported?', a: 'You can stream directly from the eRupai app on iOS and Android, or stream using OBS Studio, Streamlabs, or any RTMP-compatible desktop software.' },
    { q: 'How do creator payouts work?', a: 'Creators can cash out their received virtual gifts to bank accounts or e-wallets instantly once they reach the minimum payout threshold ($50 equivalent).' },
    { q: 'What languages does voice translation support?', a: 'Our built-in real-time translation supports over 40 languages, translating live speech to text subtitles and synthetic voice overs.' },
    { q: 'How do I report abuse?', a: 'Click the report icon on any stream, or email abuse@erupai.com with the streamer\'s name and details.' },
    { q: 'Can brands sponsor live streams?', a: 'Yes! Brands can partner with creators directly or set up custom gift drops via our advertising portal.' },
    { q: 'Do you offer an API?', a: 'Yes, we offer a comprehensive SDK and REST API for developers. Check our Developers documentation for details.' }
  ];

  if (type === 'faq') {
    return (
      <div className="min-h-screen bg-[#fafafa]">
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

        {/* Page Content */}
        <div className="max-w-screen-xl mx-auto px-6 py-20 animate-fade-in-up">
          <div className="grid md:grid-cols-3 gap-10 items-start">
            {/* Left side */}
            <div className="md:col-span-1 text-left space-y-4 animate-fade-in-up">
              <span className="text-red-600 font-bold text-xs uppercase tracking-widest block">
                FAQ
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                Questions,<br />
                <span className="text-red-600">answered.</span>
              </h1>
              <p className="text-gray-500 text-sm">
                Can't find what you're looking for?{' '}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) {
                      onNavigate('support');
                    } else {
                      alert('Redirecting to support...');
                    }
                  }}
                  className="text-red-650 font-bold hover:underline"
                >
                  Contact us
                </a>
                .
              </p>
            </div>

            {/* Right side - Accordions */}
            <div className="md:col-span-2 space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:border-red-100 transition-all duration-300">
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full text-left p-6 flex justify-between items-center bg-transparent border-none outline-none cursor-pointer"
                  >
                    <span className="font-bold text-gray-900 text-base leading-snug">{faq.q}</span>
                    <span className="text-gray-400 text-xl font-bold transition-transform duration-350 select-none">
                      {activeFaq === idx ? '−' : '+'}
                    </span>
                  </button>
                  <div
                    className={`transition-all duration-350 ease-in-out overflow-hidden ${
                      activeFaq === idx ? 'max-h-40 border-t border-gray-50' : 'max-h-0'
                    }`}
                  >
                    <p className="p-6 text-sm text-gray-500 leading-relaxed bg-gray-50/20">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getPageContent = () => {
    switch (type) {
      case 'press-kit':
        return {
          badge: 'Media Assets',
          title: 'Press Kit',
          subtitle: 'Official brand assets, logos, and guidelines.',
          jsx: (
            <div className="space-y-8">
              <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">eRupai Logo Assets</h4>
                  <p className="text-gray-500 text-sm">Includes high-resolution PNG, SVG, and vector files.</p>
                </div>
                <button
                  onClick={() => alert('Downloading Logo Pack...')}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-5 py-3 rounded-full transition-all shadow-md active:scale-95 whitespace-nowrap"
                >
                  <Download size={14} /> Download Logo Pack
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
                  <h4 className="font-bold text-gray-900 text-base mb-4">Brand Colors</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-red-600 shadow-inner" />
                      <div>
                        <p className="text-sm font-bold text-gray-900">Primary Red</p>
                        <p className="text-xs text-gray-400">#dc2626 (RGB: 220, 38, 38)</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-yellow-300 shadow-inner" />
                      <div>
                        <p className="text-sm font-bold text-gray-900">Secondary Yellow</p>
                        <p className="text-xs text-gray-400">#fde047 (RGB: 253, 224, 71)</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
                  <h4 className="font-bold text-gray-900 text-base mb-2">Press Contact</h4>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">
                    For media inquiries or interview requests, please contact our PR team.
                  </p>
                  <a href="mailto:press@erupai.com" className="text-red-600 font-bold text-sm hover:underline">
                    press@erupai.com
                  </a>
                </div>
              </div>
            </div>
          )
        };

      case 'advertise':
        return {
          badge: 'Sponsorships',
          title: 'Advertise',
          subtitle: 'Reach millions of active live stream viewers and creators.',
          jsx: (
            <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm space-y-6">
              <div className="grid sm:grid-cols-3 gap-6 text-center border-b border-gray-50 pb-8">
                <div>
                  <p className="text-3xl font-black text-red-600">5M+</p>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1">Monthly Viewers</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-red-600">100K+</p>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1">Active Streamers</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-red-600">40M+</p>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1">Gifts Sent Monthly</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 text-lg">Advertising Formats</h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-500">
                  <li><strong>Native Display Ads</strong>: In-feed placements on the live streams discover dashboard.</li>
                  <li><strong>Interactive Gift Drops</strong>: Customized sponsor brand gifts viewers can drop to creators.</li>
                  <li><strong>Overlay Stream Ads</strong>: Custom sponsor overlay banners rendered during live streams.</li>
                </ul>
              </div>

              <div className="pt-4">
                <a
                  href="mailto:ads@erupai.com"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold text-sm px-6 py-3 rounded-full transition-all shadow-md active:scale-95"
                >
                  Contact Ads Team
                </a>
              </div>
            </div>
          )
        };

      case 'faq':
        const faqs = [
          { q: 'Is eRupai free to use?', a: 'Yes! Watching and starting a standard stream is completely free. We make revenue sharing simple through virtual gift purchases.' },
          { q: 'How do payouts work for creators?', a: 'Creators can cash out their received virtual gifts to bank accounts or e-wallets instantly once they reach the minimum payout threshold ($50 equivalent).' },
          { q: 'What is voice translation?', a: 'Voice translation is our built-in real-time audio translation system that translates your live speech into 40+ languages as you talk, showing translated subtitles to your international audience.' },
          { q: 'How do I start live streaming?', a: 'You can stream directly from the eRupai app using your phone camera, or stream using external desktop encoders like OBS Studio by fetching your Stream Key from the Creator dashboard.' }
        ];
        return {
          badge: 'Help Center',
          title: 'FAQ',
          subtitle: 'Frequently Asked Questions about live streaming on eRupai.',
          jsx: (
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full text-left p-6 flex justify-between items-center hover:bg-gray-50/50 transition-colors"
                  >
                    <span className="font-bold text-gray-900 text-base">{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-gray-400 transition-transform duration-350 ${activeFaq === idx ? 'rotate-180 text-red-500' : ''}`}
                    />
                  </button>
                  <div
                    className={`transition-all duration-350 ease-in-out overflow-hidden ${
                      activeFaq === idx ? 'max-h-40 border-t border-gray-50' : 'max-h-0'
                    }`}
                  >
                    <p className="p-6 text-sm text-gray-500 leading-relaxed bg-gray-50/20">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          )
        };

      case 'guide': {
        const guideSteps = [
          { num: '01', title: 'Set up your profile', desc: 'Add a photo, bio, and links so your community knows who you are.' },
          { num: '02', title: 'Plan your first stream', desc: 'Pick a topic, schedule it, and post a countdown to build hype.' },
          { num: '03', title: 'Go live', desc: 'Use ring lights, a wired mic, and stable Wi-Fi. Interact with every comment.' },
          { num: '04', title: 'Grow with gifts', desc: 'Enable virtual gifting and shout out top supporters live.' },
          { num: '05', title: 'Repeat weekly', desc: 'Consistency wins on eRupai. Same day, same time, every week.' }
        ];

        return {
          badge: 'Creator Guide',
          title: 'Guide',
          subtitle: '',
          isGuide: true,
          guideSteps
        };
      }

      case 'community':
        return {
          badge: 'Creator Network',
          title: 'Community',
          subtitle: 'Join the chat, get help, and collaborate with other streamers.',
          jsx: (
            <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm text-center max-w-lg mx-auto space-y-6">
              <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-red-600 mx-auto">
                <BookOpen size={30} />
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-gray-950 text-xl">Official eRupai Discord</h4>
                <p className="text-sm text-gray-500 leading-relaxed max-w-sm mx-auto">
                  Connect with over 50,000 creators, share setups, troubleshoot stream issues, and get announcements first.
                </p>
              </div>
              <button
                onClick={() => alert('Redirecting to Discord...')}
                className="inline-flex items-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold text-sm px-6 py-3 rounded-full transition-all shadow-md active:scale-95"
              >
                Join Discord Server <ExternalLink size={14} />
              </button>
            </div>
          )
        };

      case 'contact':
        return {
          badge: 'CONTACT',
          title: 'Contact Us',
          subtitle: '',
          isContact: true
        };

      case 'terms':
      case 'privacy':
      case 'data-protection':
      case 'cookies':
      case 'legal': {
        const legalTabs = [
          { key: 'terms', label: 'Terms' },
          { key: 'privacy', label: 'Privacy' },
          { key: 'data-protection', label: 'Data Protection' },
          { key: 'cookies', label: 'Cookies' },
          { key: 'legal', label: 'Legal' }
        ];

        const legalContent = {
          terms: {
            title: 'Terms of Service',
            body: (
              <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
                <p>By using eRupai you agree to these terms. Read them carefully.</p>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">1. Your account</h3>
                  <p>You must be 13 or older to use eRupai. You are responsible for the security of your account and any activity that happens on it.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-3">2. Acceptable use</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Respect other users. Harassment, hate speech, and threats are not allowed.</li>
                    <li>Do not share illegal or harmful content.</li>
                    <li>Do not attempt to disrupt the platform or bypass safety systems.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">3. Content</h3>
                  <p>You own the content you post. You grant eRupai a license to host, display, and distribute it within the platform.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">4. Payments</h3>
                  <p>Purchases of virtual gifts and coins are final. Creator payouts follow our published schedule.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">5. Termination</h3>
                  <p>We may suspend accounts that violate these terms. You may delete your account at any time.</p>
                </div>
              </div>
            )
          },
          privacy: {
            title: 'Privacy Policy',
            body: (
              <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
                <p>Your privacy matters. Here's exactly what we collect and why.</p>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-3">What we collect</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Account details: name, email, phone (if provided).</li>
                    <li>Usage data: which features you use, device info, crash logs.</li>
                    <li>Content: streams, messages, gifts you send or receive.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">What we don't do</h3>
                  <p>We never sell your personal data. We don't share it with advertisers without your consent.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Your rights</h3>
                  <p>You can request access, correction, or deletion of your data at any time by emailing privacy@erupai.com.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Retention</h3>
                  <p>We keep data only as long as needed to operate the service or to comply with legal obligations.</p>
                </div>
              </div>
            )
          },
          'data-protection': {
            title: 'Data Protection',
            body: (
              <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
                <p>eRupai follows industry-standard practices to keep your data safe.</p>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-3">Security controls</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Encryption in transit (TLS 1.3) and at rest (AES-256).</li>
                    <li>Strict access controls and audit logs.</li>
                    <li>Regular third-party penetration testing.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Compliance</h3>
                  <p>We comply with GDPR, CCPA, and the DPDP Act. Our DPO can be reached at dpo@erupai.com.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Data transfers</h3>
                  <p>Data may be processed in the EU, US, and India. Cross-border transfers are protected by Standard Contractual Clauses.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Breach response</h3>
                  <p>We notify affected users and regulators within 72 hours of confirming a personal data breach.</p>
                </div>
              </div>
            )
          },
          cookies: {
            title: 'Cookie Policy',
            body: (
              <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
                <p>We use cookies to keep you signed in and improve how eRupai works.</p>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-3">Types of cookies</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Essential</strong> — sign-in, security, load balancing. Cannot be disabled.</li>
                    <li><strong>Preferences</strong> — remember language, theme, and layout choices.</li>
                    <li><strong>Analytics</strong> — help us understand what's working. Anonymous.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Managing cookies</h3>
                  <p>You can control cookies in your browser settings. Blocking essential cookies may break sign-in and other core features.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Third parties</h3>
                  <p>We use a small number of trusted providers (analytics, payments, error monitoring). See our data protection page for details.</p>
                </div>
              </div>
            )
          },
          legal: {
            title: 'Legal information',
            body: (
              <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Company</h3>
                  <p>eRupai is operated by <strong>eRupai Technologies Pvt. Ltd.</strong>, registered in India.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Trademarks</h3>
                  <p>eRupai, the eRupai logo, and related marks are trademarks of eRupai Technologies. All other trademarks are the property of their respective owners.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Copyright</h3>
                  <p>© 2026 eRupai Technologies. All rights reserved. Unauthorized reproduction is prohibited.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Reporting infringement</h3>
                  <p>To report copyright or trademark infringement, email <strong>legal@erupai.com</strong> with the details required by our takedown policy.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Contact</h3>
                  <p>General legal inquiries: <strong>legal@erupai.com</strong></p>
                </div>
              </div>
            )
          }
        };

        const currentLegal = legalContent[activeLegalTab] || legalContent.terms;

        return {
          badge: 'LEGAL',
          title: currentLegal.title,
          subtitle: '',
          isLegal: true,
          legalTabs,
          legalBody: currentLegal.body
        };
      }



      default:
        return {
          badge: 'Information',
          title: 'Page Not Found',
          subtitle: 'The requested information page could not be located.',
          jsx: <p className="text-gray-500 text-sm">Please return to home.</p>
        };
    }
  };

  const pageData = getPageContent();

  // Legal pages: sidebar + content card layout
  if (pageData.isLegal) {
    return (
      <div className="min-h-screen bg-[#fafafa]">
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

        {/* Legal Sidebar + Content */}
        <div className="max-w-screen-lg mx-auto px-6 py-16 animate-fade-in-up">
          <div className="flex flex-col md:flex-row gap-10">
            {/* Left Sidebar */}
            <div className="md:w-52 shrink-0">
              <div className="flex items-center gap-2 mb-6">
                <ShieldAlert size={18} className="text-red-600" />
                <span className="text-red-600 font-bold text-sm uppercase tracking-wider">LEGAL</span>
              </div>
              <nav className="flex flex-col gap-1">
                {pageData.legalTabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => {
                      setActiveLegalTab(tab.key);
                      if (onNavigate) onNavigate(tab.key);
                    }}
                    className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeLegalTab === tab.key
                        ? 'bg-red-600 text-white shadow-md'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Right Content Card */}
            <div className="flex-1 min-w-0">
              <div className="bg-white border border-gray-100 rounded-2xl p-8 md:p-10 shadow-sm">
                <span className="text-red-600 font-bold text-xs uppercase tracking-widest block mb-3">
                  LAST UPDATED JUL 2026
                </span>
                <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight">
                  {pageData.title}
                </h1>
                {pageData.legalBody}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Guide pages: hero + 5 step list layout
  if (pageData.isGuide) {
    return (
      <div className="min-h-screen bg-[#fafafa]">
        {/* Top Navbar */}
        <div className="bg-red-600 w-full sticky top-0 z-50 shadow">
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

        {/* Page Content */}
        <div className="max-w-screen-lg mx-auto px-6 py-16 animate-fade-in-up">
          {/* Hero Section */}
          <div className="grid md:grid-cols-12 gap-10 items-center mb-16">
            {/* Left Column */}
            <div className="md:col-span-6 text-left space-y-5">
              <span className="text-red-500 font-bold text-xs uppercase tracking-widest block">
                CREATOR GUIDE
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-none">
                Go from zero<br />
                to <span className="text-red-600">headliner.</span>
              </h1>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                A 5-step playbook used by top eRupai creators to grow their community and earnings.
              </p>
              <div>
                <button
                  onClick={() => alert('Launching intro video...')}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-5 py-3 rounded-full transition-all shadow-md active:scale-95"
                >
                  <span className="w-4 h-4 rounded-full bg-white flex items-center justify-center text-red-600">
                    <span className="text-[10px] pl-0.5">▶</span>
                  </span>
                  <span>Watch the intro (2 min)</span>
                </button>
              </div>
            </div>

            {/* Right Column */}
            <div className="md:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-lg border border-gray-100 bg-white">
                <img
                  src="/guide-hero.png"
                  alt="eRupai Creator Guide Hero"
                  className="w-full h-auto object-cover aspect-[4/3] md:aspect-auto"
                />
                
                {/* 5 Simple Steps Badge Overlay */}
                <div className="absolute bottom-4 left-4 bg-red-600 text-white px-4 py-2.5 rounded-2xl shadow-lg flex flex-col items-start leading-none text-left">
                  <span className="text-2xl font-black mb-0.5">5</span>
                  <span className="text-[9px] font-bold uppercase tracking-wider">SIMPLE STEPS</span>
                </div>
              </div>
            </div>
          </div>

          {/* Steps List */}
          <div className="max-w-screen-md mx-auto space-y-4">
            {pageData.guideSteps.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 flex items-start gap-6 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Number */}
                <div className="text-3xl md:text-4xl font-black text-red-200 select-none shrink-0 pt-0.5 font-mono">
                  {step.num}
                </div>
                {/* Content */}
                <div className="text-left space-y-1">
                  <h3 className="font-bold text-gray-950 text-base md:text-lg">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Contact page: split columns layout adapted to a white/light theme
  if (pageData.isContact) {
    const handleFormSubmit = (e) => {
      e.preventDefault();
      if (!contactForm.name || !contactForm.email || !contactForm.message) {
        alert('Please fill out all required fields.');
        return;
      }
      setContactSuccess(true);
      setContactForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setContactSuccess(false), 5000);
    };

    return (
      <div className="min-h-screen bg-[#fafafa]">
        {/* Top Navbar */}
        <div className="bg-red-600 w-full sticky top-0 z-50 shadow">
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

        {/* Page Content */}
        <div className="max-w-screen-lg mx-auto px-6 py-16 animate-fade-in-up">
          <div className="grid md:grid-cols-12 gap-12 items-start">
            {/* Left Column - Detail cards & brand graphic */}
            <div className="md:col-span-5 text-left space-y-6">
              <div className="space-y-3">
                <span className="text-red-600 font-bold text-xs uppercase tracking-widest block">
                  CONTACT
                </span>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                  Say <span className="italic text-red-600 font-serif">hi</span>.
                </h1>
                <p className="text-gray-500 text-sm">
                  We reply within 24 hours. Really.
                </p>
              </div>

              {/* Detail Cards list */}
              <div className="space-y-4">
                {/* Email card */}
                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">hello@erupai.com</h4>
                    <p className="text-gray-400 text-xs">General inquiries</p>
                  </div>
                </div>

                {/* Social card */}
                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                    <MessageSquare size={18} className="text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">@erupai</h4>
                    <p className="text-gray-400 text-xs">DMs open on X and Instagram</p>
                  </div>
                </div>

                {/* Location card */}
                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Mumbai · Berlin · Remote</h4>
                    <p className="text-gray-400 text-xs">We work across time zones</p>
                  </div>
                </div>
              </div>

              {/* Graphic Card */}
              <div className="rounded-3xl overflow-hidden shadow-md border border-gray-100 bg-white">
                <img
                  src="/contact-speech-bubbles.png"
                  alt="eRupai Contact Speech Bubbles"
                  className="w-full h-auto object-cover max-h-[220px]"
                />
              </div>
            </div>

            {/* Right Column - Send Message Form Card */}
            <div className="md:col-span-7">
              <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-10 shadow-sm text-left">
                <h2 className="text-2xl font-black text-gray-950 mb-6 tracking-tight">
                  Send a message
                </h2>

                {contactSuccess ? (
                  <div className="bg-green-50 border border-green-100 text-green-700 p-6 rounded-2xl text-sm leading-relaxed mb-6 animate-fade-in">
                    <p className="font-bold mb-1">✓ Message sent successfully!</p>
                    <p className="text-green-600 text-xs">Thank you for reaching out. We will get back to you shortly.</p>
                  </div>
                ) : null}

                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-gray-700 font-bold text-xs">Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full bg-[#fcfcfc] border border-gray-200 focus:border-red-500 rounded-xl px-4 py-3 text-xs md:text-sm outline-none transition-all"
                      />
                    </div>
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-gray-700 font-bold text-xs">Email</label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full bg-[#fcfcfc] border border-gray-200 focus:border-red-500 rounded-xl px-4 py-3 text-xs md:text-sm outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-gray-700 font-bold text-xs">Subject</label>
                    <input
                      type="text"
                      placeholder="What's this about?"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className="w-full bg-[#fcfcfc] border border-gray-200 focus:border-red-500 rounded-xl px-4 py-3 text-xs md:text-sm outline-none transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-gray-700 font-bold text-xs">Message</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us more..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full bg-[#fcfcfc] border border-gray-200 focus:border-red-500 rounded-xl px-4 py-3 text-xs md:text-sm outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-6 py-3 rounded-full transition-all shadow-md active:scale-95"
                    >
                      <Send size={13} />
                      <span>Send message</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default layout for non-legal pages
  const { badge, title, subtitle, jsx } = pageData;

  return (
    <div className="min-h-screen bg-[#fafafa]">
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

      {/* Page Content */}
      <div className="max-w-screen-md mx-auto px-6 py-20 animate-fade-in-up">
        <div className="text-left mb-10">
          <span className="text-red-600 font-bold text-xs uppercase tracking-widest block mb-3">
            {badge}
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            {title}
          </h1>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Custom JSX Render */}
        <div className="w-full">
          {jsx}
        </div>
      </div>
    </div>
  );
};

export default DocPage;
