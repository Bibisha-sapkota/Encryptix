import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, Megaphone, TrendingUp, Eye, DollarSign, Calendar,
  Search, Filter, Download, Plus, Edit, Trash2, Play, Pause,
  CheckCircle, Clock, Target, BarChart3, Users, Globe, X
} from 'lucide-react';

const emptyCampaignForm = {
  title: '',
  type: 'Banner Ad',
  sponsor: '',
  country: '',
  startDate: '',
  endDate: '',
  budget: '',
  spent: '',
  impressions: '',
  clicks: '',
  conversions: '',
  status: 'scheduled',
  placement: '',
  ctr: '',
  cpc: ''
};

const emptySponsorForm = {
  name: '',
  country: '',
  contact: '',
  phone: '',
  tier: 'Standard',
  status: 'active',
  activeCampaigns: 0,
  totalSpent: 0,
  impressions: 0,
  joinedDate: ''
};

const AdvertisementSponsorship = ({ onBack }) => {
  const [campaigns, setCampaigns] = useState([]);
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('campaigns'); // campaigns | sponsors | analytics
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Campaign modal state
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [campaignForm, setCampaignForm] = useState(emptyCampaignForm);
  const [viewingCampaign, setViewingCampaign] = useState(null);

  // Sponsor modal state
  const [showSponsorModal, setShowSponsorModal] = useState(false);
  const [editingSponsor, setEditingSponsor] = useState(null);
  const [sponsorForm, setSponsorForm] = useState(emptySponsorForm);
  const [viewingSponsor, setViewingSponsor] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setCampaigns([
        {
          id: 'ADS-001',
          title: 'Summer Mega Sale 2024',
          type: 'Banner Ad',
          sponsor: 'Diamond Store Co.',
          country: 'Nepal',
          startDate: '2024-03-01',
          endDate: '2024-03-31',
          budget: 50000,
          spent: 32500,
          impressions: 2450000,
          clicks: 128000,
          conversions: 3400,
          status: 'active',
          placement: 'Home Screen',
          ctr: 5.2,
          cpc: 0.25
        },
        {
          id: 'ADS-002',
          title: 'New Year Diamond Bonanza',
          type: 'Video Ad',
          sponsor: 'Royal Diamonds',
          country: 'India',
          startDate: '2024-01-01',
          endDate: '2024-01-15',
          budget: 120000,
          spent: 120000,
          impressions: 5600000,
          clicks: 340000,
          conversions: 12500,
          status: 'completed',
          placement: 'In-Stream',
          ctr: 6.1,
          cpc: 0.35
        },
        {
          id: 'ADS-003',
          title: 'Premium Coin Pack Launch',
          type: 'Interstitial',
          sponsor: 'CoinVault Inc.',
          country: 'Philippines',
          startDate: '2024-03-10',
          endDate: '2024-04-10',
          budget: 75000,
          spent: 28000,
          impressions: 1800000,
          clicks: 95000,
          conversions: 2100,
          status: 'active',
          placement: 'Full Screen',
          ctr: 5.3,
          cpc: 0.29
        },
        {
          id: 'ADS-004',
          title: 'VIP Membership Campaign',
          type: 'Native Ad',
          sponsor: 'Elite Entertainment',
          country: 'Indonesia',
          startDate: '2024-02-15',
          endDate: '2024-03-15',
          budget: 45000,
          spent: 45000,
          impressions: 980000,
          clicks: 52000,
          conversions: 1850,
          status: 'completed',
          placement: 'Feed',
          ctr: 5.3,
          cpc: 0.87
        },
        {
          id: 'ADS-005',
          title: 'Festival Special Offer',
          type: 'Banner Ad',
          sponsor: 'Golden Star Agency',
          country: 'Nepal',
          startDate: '2024-03-20',
          endDate: '2024-04-05',
          budget: 38000,
          spent: 0,
          impressions: 0,
          clicks: 0,
          conversions: 0,
          status: 'scheduled',
          placement: 'Bottom Banner',
          ctr: 0,
          cpc: 0
        },
        {
          id: 'ADS-006',
          title: 'Brand Awareness Drive',
          type: 'Video Ad',
          sponsor: 'Crown Diamonds',
          country: 'India',
          startDate: '2024-02-01',
          endDate: '2024-02-20',
          budget: 95000,
          spent: 48000,
          impressions: 1200000,
          clicks: 45000,
          conversions: 890,
          status: 'paused',
          placement: 'Pre-Roll',
          ctr: 3.8,
          cpc: 1.07
        },
      ]);

      setSponsors([
        {
          id: 'SPR-001',
          name: 'Diamond Store Co.',
          country: 'Nepal',
          contact: 'contact@diamondstore.com',
          phone: '+977-9841234567',
          activeCampaigns: 2,
          totalSpent: 185000,
          impressions: 4200000,
          tier: 'Premium',
          status: 'active',
          joinedDate: '2023-11-15'
        },
        {
          id: 'SPR-002',
          name: 'Royal Diamonds',
          country: 'India',
          contact: 'info@royaldiamonds.in',
          phone: '+91-9876543210',
          activeCampaigns: 1,
          totalSpent: 450000,
          impressions: 12500000,
          tier: 'Platinum',
          status: 'active',
          joinedDate: '2023-09-01'
        },
        {
          id: 'SPR-003',
          name: 'CoinVault Inc.',
          country: 'Philippines',
          contact: 'marketing@coinvault.ph',
          phone: '+63-9171234567',
          activeCampaigns: 1,
          totalSpent: 125000,
          impressions: 2800000,
          tier: 'Premium',
          status: 'active',
          joinedDate: '2024-01-10'
        },
        {
          id: 'SPR-004',
          name: 'Elite Entertainment',
          country: 'Indonesia',
          contact: 'ads@elite.id',
          phone: '+62-8123456789',
          activeCampaigns: 0,
          totalSpent: 95000,
          impressions: 1500000,
          tier: 'Standard',
          status: 'inactive',
          joinedDate: '2023-12-05'
        },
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

  // ---------- Campaign actions ----------
  const openNewCampaign = () => {
    setEditingCampaign(null);
    setCampaignForm(emptyCampaignForm);
    setShowCampaignModal(true);
  };

  const openEditCampaign = (campaign) => {
    setEditingCampaign(campaign);
    setCampaignForm({ ...campaign });
    setShowCampaignModal(true);
  };

  const saveCampaign = (e) => {
    e.preventDefault();
    const parsed = {
      ...campaignForm,
      budget: Number(campaignForm.budget) || 0,
      spent: Number(campaignForm.spent) || 0,
      impressions: Number(campaignForm.impressions) || 0,
      clicks: Number(campaignForm.clicks) || 0,
      conversions: Number(campaignForm.conversions) || 0,
      ctr: Number(campaignForm.ctr) || 0,
      cpc: Number(campaignForm.cpc) || 0,
    };

    if (editingCampaign) {
      setCampaigns(campaigns.map(c => c.id === editingCampaign.id ? { ...c, ...parsed, id: c.id } : c));
    } else {
      const id = nextId(campaigns, 'ADS');
      setCampaigns([{ ...parsed, id }, ...campaigns]);
    }
    setShowCampaignModal(false);
    setEditingCampaign(null);
    setCampaignForm(emptyCampaignForm);
  };

  const deleteCampaign = (id) => {
    if (window.confirm('Delete this campaign?')) {
      setCampaigns(campaigns.filter(c => c.id !== id));
    }
  };

  const toggleCampaignPause = (id) => {
    setCampaigns(campaigns.map(c => {
      if (c.id !== id) return c;
      if (c.status === 'paused') return { ...c, status: 'active' };
      if (c.status === 'active') return { ...c, status: 'paused' };
      return c; // completed/scheduled campaigns aren't toggled by the pause icon
    }));
  };

  // ---------- Sponsor actions ----------
  const openNewSponsor = () => {
    setEditingSponsor(null);
    setSponsorForm(emptySponsorForm);
    setShowSponsorModal(true);
  };

  const openEditSponsor = (sponsor) => {
    setEditingSponsor(sponsor);
    setSponsorForm({ ...sponsor });
    setShowSponsorModal(true);
  };

  const saveSponsor = (e) => {
    e.preventDefault();
    const parsed = {
      ...sponsorForm,
      activeCampaigns: Number(sponsorForm.activeCampaigns) || 0,
      totalSpent: Number(sponsorForm.totalSpent) || 0,
      impressions: Number(sponsorForm.impressions) || 0,
    };

    if (editingSponsor) {
      setSponsors(sponsors.map(s => s.id === editingSponsor.id ? { ...s, ...parsed, id: s.id } : s));
    } else {
      const id = nextId(sponsors, 'SPR');
      setSponsors([{ ...parsed, id, joinedDate: parsed.joinedDate || new Date().toISOString().slice(0, 10) }, ...sponsors]);
    }
    setShowSponsorModal(false);
    setEditingSponsor(null);
    setSponsorForm(emptySponsorForm);
  };

  const deleteSponsor = (id) => {
    if (window.confirm('Delete this sponsor?')) {
      setSponsors(sponsors.filter(s => s.id !== id));
    }
  };

  const toggleSponsorStatus = (id) => {
    setSponsors(sponsors.map(s =>
      s.id === id ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s
    ));
  };

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch =
      campaign.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.sponsor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || campaign.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const filteredSponsors = sponsors.filter(sponsor => {
    const matchesSearch =
      sponsor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sponsor.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || sponsor.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    totalCampaigns: campaigns.length,
    activeCampaigns: campaigns.filter(c => c.status === 'active').length,
    totalBudget: campaigns.reduce((sum, c) => sum + c.budget, 0),
    totalSpent: campaigns.reduce((sum, c) => sum + c.spent, 0),
    totalImpressions: campaigns.reduce((sum, c) => sum + c.impressions, 0),
    totalClicks: campaigns.reduce((sum, c) => sum + c.clicks, 0),
    totalSponsors: sponsors.length,
    activeSponsors: sponsors.filter(s => s.status === 'active').length
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      active: 'bg-emerald-100 text-emerald-700',
      completed: 'bg-blue-100 text-blue-700',
      paused: 'bg-amber-100 text-amber-700',
      scheduled: 'bg-violet-100 text-violet-700',
      inactive: 'bg-slate-100 text-slate-500'
    };
    const icons = {
      active: <Play size={12} />,
      completed: <CheckCircle size={12} />,
      paused: <Pause size={12} />,
      scheduled: <Clock size={12} />,
      inactive: <Pause size={12} />
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${styles[status]}`}>
        {icons[status]}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const TierBadge = ({ tier }) => {
    const styles = {
      Platinum: 'bg-gradient-to-r from-slate-400 to-slate-600 text-white',
      Premium: 'bg-gradient-to-r from-amber-400 to-amber-600 text-white',
      Standard: 'bg-gradient-to-r from-blue-400 to-blue-600 text-white'
    };
    return (
      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${styles[tier]}`}>
        {tier}
      </span>
    );
  };

  // Reusable modal shell
  const Modal = ({ title, onClose, children, wide }) => (
    <div
      className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-2xl shadow-xl w-full ${wide ? 'max-w-2xl' : 'max-w-md'} max-h-[90vh] overflow-y-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white rounded-t-2xl">
          <h4 className="font-bold text-slate-800 text-base">{title}</h4>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
            <X size={18} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );

  const inputClass = "w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent";
  const labelClass = "text-xs font-semibold text-slate-600 mb-1 block";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
          >
            <ArrowLeft size={18} className="text-slate-600" />
          </button>
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Megaphone size={20} className="text-emerald-600" />
              Advertisement & Sponsorship
            </h3>
            <p className="text-sm text-slate-500 mt-0.5">
              Manage ad campaigns, sponsors & promotional activities
            </p>
          </div>
        </div>
        <button
          onClick={openNewCampaign}
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
        >
          <Plus size={18} />
          New Campaign
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Megaphone size={18} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Active Campaigns</p>
              <p className="text-2xl font-black text-emerald-600">{stats.activeCampaigns}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <DollarSign size={18} className="text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Spent</p>
              <p className="text-2xl font-black text-blue-600">
                ₹{(stats.totalSpent / 1000).toFixed(0)}K
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
              <Eye size={18} className="text-violet-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Impressions</p>
              <p className="text-2xl font-black text-violet-600">
                {(stats.totalImpressions / 1000000).toFixed(1)}M
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
              <Target size={18} className="text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Clicks</p>
              <p className="text-2xl font-black text-amber-600">
                {(stats.totalClicks / 1000).toFixed(0)}K
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-2">
        <div className="flex gap-2">
          {['campaigns', 'sponsors', 'analytics'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeTab === tab
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Search & Filters */}
      {activeTab !== 'analytics' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={`Search ${activeTab}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="completed">Completed</option>
                <option value="scheduled">Scheduled</option>
                {activeTab === 'sponsors' && <option value="inactive">Inactive</option>}
              </select>
              <button className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2 hover:bg-slate-100 transition-colors">
                <Download size={16} className="text-slate-600" />
                <span className="text-sm font-semibold text-slate-700">Export</span>
              </button>
              {activeTab === 'sponsors' && (
                <button
                  onClick={openNewSponsor}
                  className="px-4 py-2.5 bg-blue-600 text-white rounded-xl flex items-center gap-2 hover:bg-blue-700 transition-colors"
                >
                  <Plus size={16} />
                  <span className="text-sm font-semibold">Add Sponsor</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Campaigns Table */}
      {activeTab === 'campaigns' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-emerald-200 border-t-emerald-600"></div>
              <p className="text-sm text-slate-500 mt-3">Loading campaigns...</p>
            </div>
          ) : filteredCampaigns.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-500">No campaigns match your search.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Campaign ID</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Title</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Sponsor</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Type</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Duration</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Budget / Spent</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Performance</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Status</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCampaigns.map((campaign) => (
                    <tr key={campaign.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-4">
                        <span className="font-mono text-xs text-slate-400 font-semibold">{campaign.id}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div>
                          <p className="font-semibold text-slate-800">{campaign.title}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1">
                            <Globe size={10} />
                            {campaign.country}
                          </p>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-700">{campaign.sponsor}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-xs font-semibold">
                          {campaign.type}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-xs">
                          <p className="text-slate-600">{campaign.startDate}</p>
                          <p className="text-slate-400">{campaign.endDate}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div>
                          <p className="font-semibold text-slate-800">₹{(campaign.budget / 1000).toFixed(0)}K</p>
                          <p className="text-xs text-emerald-600">₹{(campaign.spent / 1000).toFixed(0)}K spent</p>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-xs space-y-0.5">
                          <p className="text-slate-600">
                            <Eye size={12} className="inline mr-1" />
                            {(campaign.impressions / 1000).toFixed(0)}K
                          </p>
                          <p className="text-slate-600">
                            <Target size={12} className="inline mr-1" />
                            {(campaign.clicks / 1000).toFixed(1)}K
                          </p>
                          <p className="text-emerald-600 font-semibold">
                            CTR: {campaign.ctr}%
                          </p>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={campaign.status} />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setViewingCampaign(campaign)}
                            className="p-1.5 rounded-lg hover:bg-sky-100 text-sky-600 transition-colors" title="View"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => openEditCampaign(campaign)}
                            className="p-1.5 rounded-lg hover:bg-emerald-100 text-emerald-600 transition-colors" title="Edit"
                          >
                            <Edit size={16} />
                          </button>
                          {(campaign.status === 'active' || campaign.status === 'paused') && (
                            <button
                              onClick={() => toggleCampaignPause(campaign.id)}
                              className="p-1.5 rounded-lg hover:bg-amber-100 text-amber-600 transition-colors"
                              title={campaign.status === 'paused' ? 'Resume' : 'Pause'}
                            >
                              {campaign.status === 'paused' ? <Play size={16} /> : <Pause size={16} />}
                            </button>
                          )}
                          <button
                            onClick={() => deleteCampaign(campaign.id)}
                            className="p-1.5 rounded-lg hover:bg-red-100 text-red-500 transition-colors" title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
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

      {/* Sponsors Grid */}
      {activeTab === 'sponsors' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSponsors.length === 0 && (
            <div className="col-span-full text-center text-sm text-slate-500 py-12">No sponsors match your search.</div>
          )}
          {filteredSponsors.map((sponsor) => (
            <div key={sponsor.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-slate-800 text-base">{sponsor.name}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{sponsor.id}</p>
                </div>
                <TierBadge tier={sponsor.tier} />
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Country</span>
                  <span className="font-semibold text-slate-700">{sponsor.country}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Active Campaigns</span>
                  <span className="font-bold text-emerald-600">{sponsor.activeCampaigns}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Total Spent</span>
                  <span className="font-bold text-blue-600">₹{(sponsor.totalSpent / 1000).toFixed(0)}K</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Impressions</span>
                  <span className="font-bold text-violet-600">{(sponsor.impressions / 1000000).toFixed(1)}M</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span
                  onClick={() => toggleSponsorStatus(sponsor.id)}
                  className="cursor-pointer"
                  title="Click to toggle active/inactive"
                >
                  <StatusBadge status={sponsor.status} />
                </span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setViewingSponsor(sponsor)}
                    className="p-1.5 rounded-lg hover:bg-sky-100 text-sky-600 transition-colors" title="View"
                  >
                    <Eye size={14} />
                  </button>
                  <button
                    onClick={() => openEditSponsor(sponsor)}
                    className="p-1.5 rounded-lg hover:bg-emerald-100 text-emerald-600 transition-colors" title="Edit"
                  >
                    <Edit size={14} />
                  </button>
                  <button
                    onClick={() => deleteSponsor(sponsor.id)}
                    className="p-1.5 rounded-lg hover:bg-red-100 text-red-500 transition-colors" title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Analytics */}
      {activeTab === 'analytics' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <TrendingUp size={20} className="text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Campaign ROI</p>
                  <p className="text-2xl font-black text-emerald-600">342%</p>
                </div>
              </div>
              <p className="text-xs text-slate-500">Based on total conversions vs spend</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <BarChart3 size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Avg. CTR</p>
                  <p className="text-2xl font-black text-blue-600">5.1%</p>
                </div>
              </div>
              <p className="text-xs text-slate-500">Across all active campaigns</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center">
                  <Users size={20} className="text-violet-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Reach</p>
                  <p className="text-2xl font-black text-violet-600">8.4M</p>
                </div>
              </div>
              <p className="text-xs text-slate-500">Unique users reached</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <BarChart3 size={28} className="text-slate-400" />
            </div>
            <h4 className="font-bold text-slate-800 text-lg mb-2">Campaign Analytics</h4>
            <p className="text-sm text-slate-500 mb-6">
              Detailed performance charts and insights coming soon
            </p>
            <button className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors">
              View Full Analytics
            </button>
          </div>
        </div>
      )}

      {/* Campaign Add/Edit Modal */}
      {showCampaignModal && (
        <Modal
          title={editingCampaign ? 'Edit Campaign' : 'New Campaign'}
          onClose={() => setShowCampaignModal(false)}
          wide
        >
          <form onSubmit={saveCampaign} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Campaign Title *</label>
                <input
                  required
                  className={inputClass}
                  value={campaignForm.title}
                  onChange={(e) => setCampaignForm({ ...campaignForm, title: e.target.value })}
                  placeholder="e.g. Summer Mega Sale"
                />
              </div>
              <div>
                <label className={labelClass}>Sponsor *</label>
                <input
                  required
                  className={inputClass}
                  value={campaignForm.sponsor}
                  onChange={(e) => setCampaignForm({ ...campaignForm, sponsor: e.target.value })}
                  placeholder="Sponsor name"
                  list="sponsor-options"
                />
                <datalist id="sponsor-options">
                  {sponsors.map(s => <option key={s.id} value={s.name} />)}
                </datalist>
              </div>

              <div>
                <label className={labelClass}>Ad Type</label>
                <select
                  className={inputClass}
                  value={campaignForm.type}
                  onChange={(e) => setCampaignForm({ ...campaignForm, type: e.target.value })}
                >
                  {['Banner Ad', 'Video Ad', 'Interstitial', 'Native Ad'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Country</label>
                <input
                  className={inputClass}
                  value={campaignForm.country}
                  onChange={(e) => setCampaignForm({ ...campaignForm, country: e.target.value })}
                  placeholder="e.g. Nepal"
                />
              </div>

              <div>
                <label className={labelClass}>Start Date</label>
                <input
                  type="date"
                  className={inputClass}
                  value={campaignForm.startDate}
                  onChange={(e) => setCampaignForm({ ...campaignForm, startDate: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>End Date</label>
                <input
                  type="date"
                  className={inputClass}
                  value={campaignForm.endDate}
                  onChange={(e) => setCampaignForm({ ...campaignForm, endDate: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Budget (₹)</label>
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={campaignForm.budget}
                  onChange={(e) => setCampaignForm({ ...campaignForm, budget: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <label className={labelClass}>Spent (₹)</label>
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={campaignForm.spent}
                  onChange={(e) => setCampaignForm({ ...campaignForm, spent: e.target.value })}
                  placeholder="0"
                />
              </div>

              <div>
                <label className={labelClass}>Placement</label>
                <input
                  className={inputClass}
                  value={campaignForm.placement}
                  onChange={(e) => setCampaignForm({ ...campaignForm, placement: e.target.value })}
                  placeholder="e.g. Home Screen"
                />
              </div>
              <div>
                <label className={labelClass}>Status</label>
                <select
                  className={inputClass}
                  value={campaignForm.status}
                  onChange={(e) => setCampaignForm({ ...campaignForm, status: e.target.value })}
                >
                  {['scheduled', 'active', 'paused', 'completed'].map(s => (
                    <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Impressions</label>
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={campaignForm.impressions}
                  onChange={(e) => setCampaignForm({ ...campaignForm, impressions: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <label className={labelClass}>Clicks</label>
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={campaignForm.clicks}
                  onChange={(e) => setCampaignForm({ ...campaignForm, clicks: e.target.value })}
                  placeholder="0"
                />
              </div>

              <div>
                <label className={labelClass}>Conversions</label>
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={campaignForm.conversions}
                  onChange={(e) => setCampaignForm({ ...campaignForm, conversions: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <label className={labelClass}>CTR (%)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  className={inputClass}
                  value={campaignForm.ctr}
                  onChange={(e) => setCampaignForm({ ...campaignForm, ctr: e.target.value })}
                  placeholder="0"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCampaignModal(false)}
                className="px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl font-semibold text-sm hover:bg-emerald-700 transition-colors"
              >
                {editingCampaign ? 'Save Changes' : 'Create Campaign'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Campaign View Modal */}
      {viewingCampaign && (
        <Modal title={viewingCampaign.title} onClose={() => setViewingCampaign(null)}>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Campaign ID</span><span className="font-mono font-semibold">{viewingCampaign.id}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Sponsor</span><span className="font-semibold">{viewingCampaign.sponsor}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Type</span><span className="font-semibold">{viewingCampaign.type}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Country</span><span className="font-semibold">{viewingCampaign.country}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Placement</span><span className="font-semibold">{viewingCampaign.placement}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Duration</span><span className="font-semibold">{viewingCampaign.startDate} → {viewingCampaign.endDate}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Budget / Spent</span><span className="font-semibold">₹{viewingCampaign.budget.toLocaleString()} / ₹{viewingCampaign.spent.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Impressions</span><span className="font-semibold">{viewingCampaign.impressions.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Clicks</span><span className="font-semibold">{viewingCampaign.clicks.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Conversions</span><span className="font-semibold">{viewingCampaign.conversions.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">CTR / CPC</span><span className="font-semibold">{viewingCampaign.ctr}% / ₹{viewingCampaign.cpc}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-500">Status</span><StatusBadge status={viewingCampaign.status} /></div>
          </div>
        </Modal>
      )}

      {/* Sponsor Add/Edit Modal */}
      {showSponsorModal && (
        <Modal
          title={editingSponsor ? 'Edit Sponsor' : 'Add Sponsor'}
          onClose={() => setShowSponsorModal(false)}
        >
          <form onSubmit={saveSponsor} className="space-y-4">
            <div>
              <label className={labelClass}>Sponsor Name *</label>
              <input
                required
                className={inputClass}
                value={sponsorForm.name}
                onChange={(e) => setSponsorForm({ ...sponsorForm, name: e.target.value })}
                placeholder="e.g. Diamond Store Co."
              />
            </div>
            <div>
              <label className={labelClass}>Country</label>
              <input
                className={inputClass}
                value={sponsorForm.country}
                onChange={(e) => setSponsorForm({ ...sponsorForm, country: e.target.value })}
                placeholder="e.g. Nepal"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Contact Email</label>
                <input
                  type="email"
                  className={inputClass}
                  value={sponsorForm.contact}
                  onChange={(e) => setSponsorForm({ ...sponsorForm, contact: e.target.value })}
                  placeholder="contact@brand.com"
                />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input
                  className={inputClass}
                  value={sponsorForm.phone}
                  onChange={(e) => setSponsorForm({ ...sponsorForm, phone: e.target.value })}
                  placeholder="+977-98XXXXXXXX"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Tier</label>
                <select
                  className={inputClass}
                  value={sponsorForm.tier}
                  onChange={(e) => setSponsorForm({ ...sponsorForm, tier: e.target.value })}
                >
                  {['Standard', 'Premium', 'Platinum'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Status</label>
                <select
                  className={inputClass}
                  value={sponsorForm.status}
                  onChange={(e) => setSponsorForm({ ...sponsorForm, status: e.target.value })}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowSponsorModal(false)}
                className="px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors"
              >
                {editingSponsor ? 'Save Changes' : 'Add Sponsor'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Sponsor View Modal */}
      {viewingSponsor && (
        <Modal title={viewingSponsor.name} onClose={() => setViewingSponsor(null)}>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Sponsor ID</span><span className="font-mono font-semibold">{viewingSponsor.id}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Country</span><span className="font-semibold">{viewingSponsor.country}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Contact</span><span className="font-semibold">{viewingSponsor.contact}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Phone</span><span className="font-semibold">{viewingSponsor.phone}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-500">Tier</span><TierBadge tier={viewingSponsor.tier} /></div>
            <div className="flex justify-between"><span className="text-slate-500">Active Campaigns</span><span className="font-semibold">{viewingSponsor.activeCampaigns}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Total Spent</span><span className="font-semibold">₹{viewingSponsor.totalSpent.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Impressions</span><span className="font-semibold">{viewingSponsor.impressions.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Joined</span><span className="font-semibold">{viewingSponsor.joinedDate}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-500">Status</span><StatusBadge status={viewingSponsor.status} /></div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AdvertisementSponsorship;