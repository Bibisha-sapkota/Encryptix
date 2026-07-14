import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WelcomeSection from './components/WelcomeSection';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';
import OurStory from './components/OurStory';
import TeamPage from './components/TeamPage';
import SupportPage from './components/SupportPage';
import FeedbackPage from './components/FeedbackPage';
import PartnersPage from './components/PartnersPage';
import DocPage from './components/DocPage';
import Agency from './components/Agency';
import CountryDashboard from './components/CountryDashboard';

// 🆕 Import Agency Management Hub
import AgencyManagementHub from './components/AgencyManagement/index';

// 🆕 Onboarding tutorial card (video walkthrough + favorite)
import VideoTutorialCard from './components/VideoTutorialCard';

import './index.css';

// Key used to remember which module tutorials have already been dismissed,
// so returning users don't see the overlay every time.
const TUTORIAL_STORAGE_KEY = 'seenModuleTutorials';

function getSeenTutorials() {
  try {
    return JSON.parse(localStorage.getItem(TUTORIAL_STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function markTutorialSeen(moduleKey) {
  const seen = getSeenTutorials();
  seen[moduleKey] = true;
  try {
    localStorage.setItem(TUTORIAL_STORAGE_KEY, JSON.stringify(seen));
  } catch {
    // localStorage unavailable (private browsing, etc.) — fail silently
  }
}

// 🆕 Which Agency Management modules have a tutorial card, and which
// slide deck each one should show. Add an entry here to enable the
// overlay for another module.
const MODULE_TUTORIALS = {
  advertisement: [
    {
      title: 'How commissions are calculated',
      subtitle: 'A 40-second walkthrough of the Diamond Agency payout logic.',
      duration: 42,
    },
    {
      title: 'Creating a campaign',
      subtitle: 'Set budget, placement, and schedule in a few steps.',
      duration: 30,
    },
    {
      title: 'Reading campaign performance',
      subtitle: 'What impressions, CTR, and CPC tell you at a glance.',
      duration: 25,
    },
  ],
};

function App() {
  const [page, setPage] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setPage(hash);
      } else {
        setPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (p) => {
    setPage(p);
    window.location.hash = p === 'home' ? '' : `#${p}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ============================================
  // 📋 PAGE CONFIGURATION
  // ============================================

  const docPages = [
    'press-kit',
    'advertise',
    'faq',
    'guide',
    'terms',
    'privacy',
    'community',
    'data-protection',
    'cookies',
    'legal',
    'contact'
  ];

  // ============================================
  // 🔀 STATE VARIABLES FOR ROUTING
  // ============================================

  let displayPage = page;
  let initialTab = 'superadmin';
  let initialPanel = 'dashboard';
  let openReport = false;
  let countryHeadPanel = null;
  let agencyManagementModule = null;

  // ============================================
  // 🔗 ROUTE MAPPINGS
  // ============================================

  // 🆕 Agency Management Module Routes
  // These routes directly access individual agency management modules
  const agencyManagementRoutes = {
    'agency-diamond': 'diamond',
    'agency-coin': 'coin',
    'agency-lock-unlock': 'lock-unlock',
    'agency-advertisement': 'advertisement',
    'agency-entertainment': 'entertainment',
    'agency-fm-alert': 'fm-alert',
    'agency-fraud': 'fraud',
  };

  // Country Head Dashboard Routes
  // These routes are accessed from the Country Dashboard
  const countryHeadRoutes = {
  'agency-country-dashboard': 'dashboard',
  'agency-country-management': 'country-management',
  'agency-ip-geo': 'ip-geo',
  'agency-access-control': 'access-control',
  'agency-currency': 'currency-management',
  'agency-banking': 'banking-wallet',
  'agency-login-control': 'login-control',
  'agency-agency-management': 'agency-management',
  'agency-agent-accounts': 'agent-accounts', // add
  'agency-history': 'history',               // add
  'agency-settings': 'settings',             // add
};

  // Legacy Agency Routes
  const legacyAgencyRoutes = {
    'agency-coin': 'coin',
    'agency-diamond': 'diamond',
    'agency-diamond-report': 'diamond',
    'agency-hosts': 'hosts',
    'agency-agent': 'agent',
    'agency-countryhead': 'superadmin',
  };

  // ============================================
  // 🎯 ROUTE DETERMINATION LOGIC
  // ============================================

  // Check if it's an Agency Management Module route (Priority 1)
  if (agencyManagementRoutes[page]) {
    displayPage = 'agency-management-module';
    agencyManagementModule = agencyManagementRoutes[page];
  }
  // Check if it's a Country Head route (Priority 2)
  else if (countryHeadRoutes[page]) {
    displayPage = 'country-dashboard';
    countryHeadPanel = countryHeadRoutes[page];
  }
  // Check if it's a legacy Agency route (Priority 3)
  else if (page.startsWith('agency')) {
    displayPage = 'agency';
    
    if (page === 'agency-coin') {
      initialTab = 'coin';
    } else if (page === 'agency-diamond') {
      initialTab = 'diamond';
    } else if (page === 'agency-diamond-report') {
      initialTab = 'diamond';
      openReport = true;
    } else if (page === 'agency-hosts') {
      initialTab = 'hosts';
    } else if (page === 'agency-agent') {
      initialTab = 'agent';
    } else if (page === 'agency-countryhead') {
      initialTab = 'superadmin';
      initialPanel = 'countryhead';
    } else {
      initialTab = 'superadmin';
    }
  }

  // ============================================
  // 🆕 ONBOARDING TUTORIAL STATE (per module)
  // ============================================

  const tutorialSlides = agencyManagementModule
    ? MODULE_TUTORIALS[agencyManagementModule]
    : null;

  const [showTutorial, setShowTutorial] = useState(false);

  useEffect(() => {
    if (tutorialSlides && !getSeenTutorials()[agencyManagementModule]) {
      setShowTutorial(true);
    } else {
      setShowTutorial(false);
    }
    // Re-check whenever the active module changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [agencyManagementModule]);

  const dismissTutorial = () => {
    if (agencyManagementModule) {
      markTutorialSeen(agencyManagementModule);
    }
    setShowTutorial(false);
  };

  // ============================================
  // 📄 PAGE RENDERING LOGIC
  // ============================================

  // Our Story Page
  if (page === 'our-story') {
    return (
      <OurStory
        onBack={() => navigate('home')}
        onNavigate={navigate}
      />
    );
  }

  // Team Page
  if (page === 'team') {
    return (
      <TeamPage
        onBack={() => navigate('home')}
        onNavigate={navigate}
      />
    );
  }

  // Support Page
  if (page === 'support') {
    return (
      <SupportPage
        onBack={() => navigate('home')}
        onNavigate={navigate}
      />
    );
  }

  // Feedback Page
  if (page === 'feedback') {
    return (
      <FeedbackPage
        onBack={() => navigate('home')}
        onNavigate={navigate}
      />
    );
  }

  // Partners Page
  if (page === 'partners') {
    return (
      <PartnersPage
        onBack={() => navigate('home')}
        onNavigate={navigate}
      />
    );
  }

  // Documentation Pages
  if (docPages.includes(page)) {
    return (
      <DocPage
        type={page}
        onBack={() => navigate('home')}
        onNavigate={navigate}
      />
    );
  }

  // 🆕 Agency Management Module (Direct Route)
  if (displayPage === 'agency-management-module') {
    return (
      <>
        <AgencyManagementHub
          initialModule={agencyManagementModule}
          onBack={() => navigate('home')}
          onNavigate={navigate}
        />
        {showTutorial && tutorialSlides && (
          <VideoTutorialCard
            slides={tutorialSlides}
            onClose={dismissTutorial}
            onBuy={(slide) => {
              // TODO: replace with real purchase flow (checkout modal, route, API call, etc.)
              console.log('Buy Now clicked for slide:', slide.title);
              dismissTutorial();
            }}
          />
        )}
      </>
    );
  }

  // Country Head Dashboard
  if (displayPage === 'country-dashboard') {
    return (
      <CountryDashboard
        initialPanel={countryHeadPanel}
        onBack={() => navigate('home')}
        onNavigate={navigate}
      />
    );
  }

  // Legacy Agency Dashboard
  if (displayPage === 'agency') {
    return (
      <Agency
        initialTab={initialTab}
        initialPanel={initialPanel}
        openReport={openReport}
        onBack={() => navigate('home')}
        onNavigate={navigate}
      />
    );
  }

  // ============================================
  // 🏠 HOME PAGE (DEFAULT)
  // ============================================

  return (
    <div className="min-h-screen bg-white">
      <Navbar onNavigate={navigate} />
      <main>
        <HeroSection />
        <WelcomeSection />
        <FeaturesSection />
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;