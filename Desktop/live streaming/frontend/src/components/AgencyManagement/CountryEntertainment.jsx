import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, Music, Video, Calendar, Users, TrendingUp, Eye,
  Search, Filter, Download, Plus, Edit, Trash2, Play, Star,
  MapPin, Clock, Heart, MessageCircle, Share2, Flag, CheckCircle, X
} from 'lucide-react';

const THUMBNAILS = ['🎵', '😂', '💃', '🎤', '🎬', '🎸', '🎮', '🎨'];

const emptyEventForm = {
  title: '',
  type: 'Live Music',
  country: '',
  host: '',
  hostId: '',
  date: '',
  time: '',
  duration: '',
  expectedViewers: '',
  currentViewers: 0,
  likes: 0,
  comments: 0,
  status: 'scheduled',
  featured: false,
  thumbnail: '🎵'
};

const emptyHostForm = {
  name: '',
  country: '',
  category: 'Music',
  followers: 0,
  totalEvents: 0,
  totalViews: 0,
  avgRating: 4.5,
  earnings: 0,
  status: 'active',
  verified: false,
  joinedDate: ''
};

const CountryEntertainment = ({ onBack }) => {
  const [events, setEvents] = useState([]);
  const [hosts, setHosts] = useState([]);
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('events'); // events | hosts | content
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Event modal state
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [eventForm, setEventForm] = useState(emptyEventForm);
  const [viewingEvent, setViewingEvent] = useState(null);

  // Host modal state
  const [showHostModal, setShowHostModal] = useState(false);
  const [editingHost, setEditingHost] = useState(null);
  const [hostForm, setHostForm] = useState(emptyHostForm);
  const [viewingHost, setViewingHost] = useState(null);

  // Content view state
  const [viewingContent, setViewingContent] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setEvents([
        {
          id: 'EVT-001',
          title: 'Holi Festival Live Concert',
          type: 'Live Music',
          country: 'Nepal',
          host: 'Sushant KC',
          hostId: 'HST-001',
          date: '2024-03-25',
          time: '19:00',
          duration: '2 hours',
          expectedViewers: 50000,
          currentViewers: 0,
          likes: 12500,
          comments: 3400,
          status: 'scheduled',
          featured: true,
          thumbnail: '🎵'
        },
        {
          id: 'EVT-002',
          title: 'Comedy Night with Top Comedians',
          type: 'Comedy Show',
          country: 'India',
          host: 'Kapil Sharma',
          hostId: 'HST-002',
          date: '2024-03-20',
          time: '20:00',
          duration: '1.5 hours',
          expectedViewers: 0,
          currentViewers: 32000,
          likes: 45000,
          comments: 8900,
          status: 'live',
          featured: true,
          thumbnail: '😂'
        },
        {
          id: 'EVT-003',
          title: 'Weekend Dance Party',
          type: 'Dance',
          country: 'Philippines',
          host: 'DJ Maria',
          hostId: 'HST-003',
          date: '2024-03-15',
          time: '21:00',
          duration: '3 hours',
          expectedViewers: 0,
          currentViewers: 0,
          likes: 28000,
          comments: 5600,
          status: 'completed',
          featured: false,
          thumbnail: '💃'
        },
        {
          id: 'EVT-004',
          title: 'Karaoke Night - Sing Along',
          type: 'Karaoke',
          country: 'Indonesia',
          host: 'Rina Wijaya',
          hostId: 'HST-004',
          date: '2024-03-18',
          time: '19:30',
          duration: '2 hours',
          expectedViewers: 15000,
          currentViewers: 0,
          likes: 8900,
          comments: 1200,
          status: 'scheduled',
          featured: false,
          thumbnail: '🎤'
        },
      ]);

      setHosts([
        {
          id: 'HST-001',
          name: 'Sushant KC',
          country: 'Nepal',
          category: 'Music',
          followers: 125000,
          totalEvents: 45,
          totalViews: 2400000,
          avgRating: 4.8,
          earnings: 450000,
          status: 'active',
          verified: true,
          joinedDate: '2023-06-15'
        },
        {
          id: 'HST-002',
          name: 'Kapil Sharma',
          country: 'India',
          category: 'Comedy',
          followers: 450000,
          totalEvents: 128,
          totalViews: 8900000,
          avgRating: 4.9,
          earnings: 1250000,
          status: 'active',
          verified: true,
          joinedDate: '2023-01-10'
        },
        {
          id: 'HST-003',
          name: 'DJ Maria',
          country: 'Philippines',
          category: 'Dance/DJ',
          followers: 85000,
          totalEvents: 67,
          totalViews: 1500000,
          avgRating: 4.6,
          earnings: 320000,
          status: 'active',
          verified: true,
          joinedDate: '2023-08-22'
        },
        {
          id: 'HST-004',
          name: 'Rina Wijaya',
          country: 'Indonesia',
          category: 'Karaoke',
          followers: 42000,
          totalEvents: 34,
          totalViews: 680000,
          avgRating: 4.5,
          earnings: 145000,
          status: 'active',
          verified: false,
          joinedDate: '2023-11-05'
        },
        {
          id: 'HST-005',
          name: 'Raj Patel',
          country: 'India',
          category: 'Music',
          followers: 28000,
          totalEvents: 12,
          totalViews: 220000,
          avgRating: 4.3,
          earnings: 58000,
          status: 'suspended',
          verified: false,
          joinedDate: '2024-01-15'
        },
      ]);

      setContent([
        {
          id: 'CNT-001',
          title: 'Best Nepali Songs 2024',
          type: 'Playlist',
          country: 'Nepal',
          views: 450000,
          likes: 28000,
          shares: 5600,
          status: 'published',
          moderationStatus: 'approved',
          uploadDate: '2024-03-01'
        },
        {
          id: 'CNT-002',
          title: 'Comedy Clips Compilation',
          type: 'Video',
          country: 'India',
          views: 890000,
          likes: 67000,
          shares: 12000,
          status: 'published',
          moderationStatus: 'approved',
          uploadDate: '2024-02-28'
        },
        {
          id: 'CNT-003',
          title: 'Dance Tutorial - Basic Steps',
          type: 'Tutorial',
          country: 'Philippines',
          views: 125000,
          likes: 8900,
          shares: 2100,
          status: 'published',
          moderationStatus: 'approved',
          uploadDate: '2024-03-10'
        },
        {
          id: 'CNT-004',
          title: 'Inappropriate Content Test',
          type: 'Video',
          country: 'Indonesia',
          views: 0,
          likes: 0,
          shares: 0,
          status: 'draft',
          moderationStatus: 'flagged',
          uploadDate: '2024-03-18'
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

  // ---------- Event actions ----------
  const openNewEvent = () => {
    setEditingEvent(null);
    setEventForm(emptyEventForm);
    setShowEventModal(true);
  };

  const openEditEvent = (event) => {
    setEditingEvent(event);
    setEventForm({ ...event });
    setShowEventModal(true);
  };

  const saveEvent = (e) => {
    e.preventDefault();
    // auto-link hostId if a matching host exists
    const matchedHost = hosts.find(h => h.name.toLowerCase() === eventForm.host.toLowerCase());
    const parsed = {
      ...eventForm,
      hostId: matchedHost ? matchedHost.id : eventForm.hostId,
      expectedViewers: Number(eventForm.expectedViewers) || 0,
      currentViewers: Number(eventForm.currentViewers) || 0,
      likes: Number(eventForm.likes) || 0,
      comments: Number(eventForm.comments) || 0,
    };

    if (editingEvent) {
      setEvents(events.map(ev => ev.id === editingEvent.id ? { ...ev, ...parsed, id: ev.id } : ev));
    } else {
      const id = nextId(events, 'EVT');
      setEvents([{ ...parsed, id }, ...events]);
    }
    setShowEventModal(false);
    setEditingEvent(null);
    setEventForm(emptyEventForm);
  };

  const deleteEvent = (id) => {
    if (window.confirm('Delete this event?')) {
      setEvents(events.filter(ev => ev.id !== id));
    }
  };

  const goLive = (id) => {
    setEvents(events.map(ev => ev.id === id ? { ...ev, status: 'live', currentViewers: ev.currentViewers || Math.floor(ev.expectedViewers * 0.3) } : ev));
  };

  const endEvent = (id) => {
    setEvents(events.map(ev => ev.id === id ? { ...ev, status: 'completed' } : ev));
  };

  // ---------- Host actions ----------
  const openNewHost = () => {
    setEditingHost(null);
    setHostForm(emptyHostForm);
    setShowHostModal(true);
  };

  const openEditHost = (host) => {
    setEditingHost(host);
    setHostForm({ ...host });
    setShowHostModal(true);
  };

  const saveHost = (e) => {
    e.preventDefault();
    const parsed = {
      ...hostForm,
      followers: Number(hostForm.followers) || 0,
      totalEvents: Number(hostForm.totalEvents) || 0,
      totalViews: Number(hostForm.totalViews) || 0,
      avgRating: Number(hostForm.avgRating) || 0,
      earnings: Number(hostForm.earnings) || 0,
    };

    if (editingHost) {
      setHosts(hosts.map(h => h.id === editingHost.id ? { ...h, ...parsed, id: h.id } : h));
    } else {
      const id = nextId(hosts, 'HST');
      setHosts([{ ...parsed, id, joinedDate: parsed.joinedDate || new Date().toISOString().slice(0, 10) }, ...hosts]);
    }
    setShowHostModal(false);
    setEditingHost(null);
    setHostForm(emptyHostForm);
  };

  const toggleHostSuspend = (id) => {
    setHosts(hosts.map(h => h.id === id ? { ...h, status: h.status === 'active' ? 'suspended' : 'active' } : h));
  };

  // ---------- Content moderation actions ----------
  const approveContent = (id) => {
    setContent(content.map(c => c.id === id ? { ...c, moderationStatus: 'approved', status: 'published' } : c));
  };

  const flagContent = (id) => {
    setContent(content.map(c => c.id === id ? { ...c, moderationStatus: 'flagged' } : c));
  };

  const deleteContent = (id) => {
    if (window.confirm('Delete this content permanently?')) {
      setContent(content.filter(c => c.id !== id));
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.host.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || event.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const filteredHosts = hosts.filter(host => {
    const matchesSearch = host.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || host.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const filteredContent = content.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || item.moderationStatus === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    totalEvents: events.length,
    liveEvents: events.filter(e => e.status === 'live').length,
    totalHosts: hosts.length,
    activeHosts: hosts.filter(h => h.status === 'active').length,
    totalViews: events.reduce((sum, e) => sum + e.currentViewers, 0),
    totalContent: content.length,
    flaggedContent: content.filter(c => c.moderationStatus === 'flagged').length
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      live: 'bg-red-100 text-red-700 animate-pulse',
      scheduled: 'bg-blue-100 text-blue-700',
      completed: 'bg-slate-100 text-slate-500',
      active: 'bg-emerald-100 text-emerald-700',
      suspended: 'bg-red-100 text-red-700',
      published: 'bg-emerald-100 text-emerald-700',
      draft: 'bg-slate-100 text-slate-500'
    };
    const icons = {
      live: '🔴',
      scheduled: '📅',
      completed: '✅'
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
        {icons[status]} {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const ModerationBadge = ({ status }) => {
    const styles = {
      approved: 'bg-emerald-100 text-emerald-700',
      pending: 'bg-amber-100 text-amber-700',
      flagged: 'bg-red-100 text-red-700'
    };
    return (
      <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${styles[status]}`}>
        {status === 'approved' && <CheckCircle size={12} className="inline mr-1" />}
        {status === 'flagged' && <Flag size={12} className="inline mr-1" />}
        {status.charAt(0).toUpperCase() + status.slice(1)}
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

  const inputClass = "w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent";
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
              <Music size={20} className="text-pink-600" />
              Country Entertainment Content
            </h3>
            <p className="text-sm text-slate-500 mt-0.5">
              Manage events, hosts, content moderation & entertainment features
            </p>
          </div>
        </div>
        <button
          onClick={openNewEvent}
          className="flex items-center gap-2 px-4 py-2.5 bg-pink-600 text-white rounded-xl font-semibold hover:bg-pink-700 transition-colors"
        >
          <Plus size={18} />
          Create Event
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <Play size={18} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Live Events</p>
              <p className="text-2xl font-black text-red-600">{stats.liveEvents}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
              <Users size={18} className="text-pink-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Active Hosts</p>
              <p className="text-2xl font-black text-pink-600">{stats.activeHosts}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Eye size={18} className="text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Current Viewers</p>
              <p className="text-2xl font-black text-blue-600">
                {(stats.totalViews / 1000).toFixed(1)}K
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
              <Flag size={18} className="text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Flagged Content</p>
              <p className="text-2xl font-black text-amber-600">{stats.flaggedContent}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-2">
        <div className="flex gap-2">
          {['events', 'hosts', 'content'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeTab === tab
                  ? 'bg-pink-600 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none cursor-pointer"
            >
              <option value="all">All Status</option>
              {activeTab === 'events' && (
                <>
                  <option value="live">Live</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="completed">Completed</option>
                </>
              )}
              {activeTab === 'hosts' && (
                <>
                  <option value="active">Active</option>
                  <option value="suspended">Suspended</option>
                </>
              )}
              {activeTab === 'content' && (
                <>
                  <option value="approved">Approved</option>
                  <option value="pending">Pending</option>
                  <option value="flagged">Flagged</option>
                </>
              )}
            </select>
            <button className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2 hover:bg-slate-100 transition-colors">
              <Download size={16} className="text-slate-600" />
              <span className="text-sm font-semibold text-slate-700">Export</span>
            </button>
            {activeTab === 'hosts' && (
              <button
                onClick={openNewHost}
                className="px-4 py-2.5 bg-pink-600 text-white rounded-xl flex items-center gap-2 hover:bg-pink-700 transition-colors"
              >
                <Plus size={16} />
                <span className="text-sm font-semibold">Add Host</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Events Grid */}
      {activeTab === 'events' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading ? (
            <div className="col-span-full p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-pink-200 border-t-pink-600"></div>
              <p className="text-sm text-slate-500 mt-3">Loading events...</p>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="col-span-full text-center text-sm text-slate-500 py-12">No events match your search.</div>
          ) : filteredEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg transition-all">
              <div className="h-32 bg-gradient-to-br from-pink-400 to-purple-600 flex items-center justify-center text-6xl">
                {event.thumbnail}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 text-sm mb-1">{event.title}</h4>
                    <p className="text-xs text-slate-500">{event.type}</p>
                  </div>
                  <StatusBadge status={event.status} />
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-xs">
                    <Users size={12} className="text-slate-400" />
                    <span className="text-slate-600">{event.host}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Calendar size={12} className="text-slate-400" />
                    <span className="text-slate-600">{event.date} at {event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <MapPin size={12} className="text-slate-400" />
                    <span className="text-slate-600">{event.country}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-3 border-t border-slate-100 text-xs">
                  <div className="flex items-center gap-1">
                    <Eye size={12} className="text-slate-400" />
                    <span className="font-semibold text-slate-700">
                      {event.status === 'live'
                        ? `${(event.currentViewers / 1000).toFixed(1)}K`
                        : `${(event.expectedViewers / 1000).toFixed(0)}K exp`}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart size={12} className="text-red-400" />
                    <span className="font-semibold text-slate-700">{(event.likes / 1000).toFixed(1)}K</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle size={12} className="text-blue-400" />
                    <span className="font-semibold text-slate-700">{(event.comments / 1000).toFixed(1)}K</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  <button
                    onClick={() => setViewingEvent(event)}
                    className="flex-1 px-3 py-2.5 bg-pink-50 border border-pink-200 text-pink-700 rounded-xl font-semibold hover:bg-pink-100 transition-colors text-sm"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => openEditEvent(event)}
                    className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
                    title="Edit"
                  >
                    <Edit size={16} />
                  </button>
                  {event.status === 'scheduled' && (
                    <button
                      onClick={() => goLive(event.id)}
                      className="p-2.5 rounded-xl border border-red-200 hover:bg-red-50 text-red-600 transition-colors"
                      title="Go Live"
                    >
                      <Play size={16} />
                    </button>
                  )}
                  {event.status === 'live' && (
                    <button
                      onClick={() => endEvent(event.id)}
                      className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
                      title="End Event"
                    >
                      <CheckCircle size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => deleteEvent(event.id)}
                    className="p-2.5 rounded-xl border border-slate-200 hover:bg-red-50 text-red-500 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hosts Table */}
      {activeTab === 'hosts' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Host ID</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Name</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Category</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Followers</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Total Views</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Events</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Rating</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Earnings</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Status</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredHosts.length === 0 && (
                  <tr><td colSpan={10} className="text-center text-sm text-slate-500 py-10">No hosts match your search.</td></tr>
                )}
                {filteredHosts.map((host) => (
                  <tr key={host.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4">
                      <span className="font-mono text-xs text-slate-400 font-semibold">{host.id}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-600 flex items-center justify-center text-white font-bold text-xs">
                          {host.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 flex items-center gap-1">
                            {host.name}
                            {host.verified && <CheckCircle size={12} className="text-blue-500" />}
                          </p>
                          <p className="text-xs text-slate-500">{host.country}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2 py-0.5 bg-pink-100 text-pink-700 rounded-md text-xs font-semibold">
                        {host.category}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-700">{(host.followers / 1000).toFixed(0)}K</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-700">{(host.totalViews / 1000000).toFixed(1)}M</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-700">{host.totalEvents}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <Star size={14} className="text-amber-400 fill-amber-400" />
                        <span className="font-bold text-slate-700">{host.avgRating}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-emerald-600">₹{(host.earnings / 1000).toFixed(0)}K</p>
                    </td>
                    <td className="px-5 py-4">
                      <span onClick={() => toggleHostSuspend(host.id)} className="cursor-pointer" title="Click to toggle active/suspended">
                        <StatusBadge status={host.status} />
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setViewingHost(host)}
                          className="p-1.5 rounded-lg hover:bg-sky-100 text-sky-600 transition-colors" title="View"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => openEditHost(host)}
                          className="p-1.5 rounded-lg hover:bg-pink-100 text-pink-600 transition-colors" title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Content Moderation */}
      {activeTab === 'content' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Content ID</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Title</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Type</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Country</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Engagement</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Upload Date</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Moderation</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContent.length === 0 && (
                  <tr><td colSpan={8} className="text-center text-sm text-slate-500 py-10">No content matches your search.</td></tr>
                )}
                {filteredContent.map((item) => (
                  <tr key={item.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4">
                      <span className="font-mono text-xs text-slate-400 font-semibold">{item.id}</span>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">{item.title}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-xs font-semibold">
                        {item.type}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-slate-600">{item.country}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3 text-xs">
                        <div className="flex items-center gap-1">
                          <Eye size={12} className="text-slate-400" />
                          <span className="font-semibold">{(item.views / 1000).toFixed(0)}K</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart size={12} className="text-red-400" />
                          <span className="font-semibold">{(item.likes / 1000).toFixed(0)}K</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Share2 size={12} className="text-blue-400" />
                          <span className="font-semibold">{(item.shares / 1000).toFixed(1)}K</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-xs text-slate-500">{item.uploadDate}</p>
                    </td>
                    <td className="px-5 py-4">
                      <ModerationBadge status={item.moderationStatus} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setViewingContent(item)}
                          className="p-1.5 rounded-lg hover:bg-sky-100 text-sky-600 transition-colors" title="View"
                        >
                          <Eye size={16} />
                        </button>
                        {item.moderationStatus === 'flagged' && (
                          <>
                            <button
                              onClick={() => approveContent(item.id)}
                              className="p-1.5 rounded-lg hover:bg-emerald-100 text-emerald-600 transition-colors" title="Approve"
                            >
                              <CheckCircle size={16} />
                            </button>
                            <button
                              onClick={() => deleteContent(item.id)}
                              className="p-1.5 rounded-lg hover:bg-red-100 text-red-600 transition-colors" title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </>
                        )}
                        {item.moderationStatus === 'approved' && (
                          <button
                            onClick={() => flagContent(item.id)}
                            className="p-1.5 rounded-lg hover:bg-amber-100 text-amber-600 transition-colors" title="Flag"
                          >
                            <Flag size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Event Add/Edit Modal */}
      {showEventModal && (
        <Modal
          title={editingEvent ? 'Edit Event' : 'Create Event'}
          onClose={() => setShowEventModal(false)}
          wide
        >
          <form onSubmit={saveEvent} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className={labelClass}>Event Title *</label>
                <input
                  required
                  className={inputClass}
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  placeholder="e.g. Holi Festival Live Concert"
                />
              </div>

              <div>
                <label className={labelClass}>Event Type</label>
                <select
                  className={inputClass}
                  value={eventForm.type}
                  onChange={(e) => setEventForm({ ...eventForm, type: e.target.value })}
                >
                  {['Live Music', 'Comedy Show', 'Dance', 'Karaoke', 'Talk Show', 'Gaming'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Country</label>
                <input
                  className={inputClass}
                  value={eventForm.country}
                  onChange={(e) => setEventForm({ ...eventForm, country: e.target.value })}
                  placeholder="e.g. Nepal"
                />
              </div>

              <div>
                <label className={labelClass}>Host *</label>
                <input
                  required
                  className={inputClass}
                  value={eventForm.host}
                  onChange={(e) => setEventForm({ ...eventForm, host: e.target.value })}
                  placeholder="Host name"
                  list="host-options"
                />
                <datalist id="host-options">
                  {hosts.map(h => <option key={h.id} value={h.name} />)}
                </datalist>
              </div>
              <div>
                <label className={labelClass}>Thumbnail Emoji</label>
                <select
                  className={inputClass}
                  value={eventForm.thumbnail}
                  onChange={(e) => setEventForm({ ...eventForm, thumbnail: e.target.value })}
                >
                  {THUMBNAILS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className={labelClass}>Date</label>
                <input
                  type="date"
                  className={inputClass}
                  value={eventForm.date}
                  onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>Time</label>
                <input
                  type="time"
                  className={inputClass}
                  value={eventForm.time}
                  onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Duration</label>
                <input
                  className={inputClass}
                  value={eventForm.duration}
                  onChange={(e) => setEventForm({ ...eventForm, duration: e.target.value })}
                  placeholder="e.g. 2 hours"
                />
              </div>
              <div>
                <label className={labelClass}>Status</label>
                <select
                  className={inputClass}
                  value={eventForm.status}
                  onChange={(e) => setEventForm({ ...eventForm, status: e.target.value })}
                >
                  {['scheduled', 'live', 'completed'].map(s => (
                    <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Expected Viewers</label>
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={eventForm.expectedViewers}
                  onChange={(e) => setEventForm({ ...eventForm, expectedViewers: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div className="flex items-center gap-2 pt-6">
                <input
                  id="featured"
                  type="checkbox"
                  checked={eventForm.featured}
                  onChange={(e) => setEventForm({ ...eventForm, featured: e.target.checked })}
                  className="w-4 h-4"
                />
                <label htmlFor="featured" className="text-sm font-semibold text-slate-600">Featured event</label>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowEventModal(false)}
                className="px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-pink-600 text-white rounded-xl font-semibold text-sm hover:bg-pink-700 transition-colors"
              >
                {editingEvent ? 'Save Changes' : 'Create Event'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Event View Modal */}
      {viewingEvent && (
        <Modal title={viewingEvent.title} onClose={() => setViewingEvent(null)}>
          <div className="space-y-3 text-sm">
            <div className="text-5xl text-center mb-2">{viewingEvent.thumbnail}</div>
            <div className="flex justify-between"><span className="text-slate-500">Event ID</span><span className="font-mono font-semibold">{viewingEvent.id}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Type</span><span className="font-semibold">{viewingEvent.type}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Host</span><span className="font-semibold">{viewingEvent.host}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Country</span><span className="font-semibold">{viewingEvent.country}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Date / Time</span><span className="font-semibold">{viewingEvent.date} at {viewingEvent.time}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Duration</span><span className="font-semibold">{viewingEvent.duration}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Viewers</span><span className="font-semibold">{viewingEvent.status === 'live' ? viewingEvent.currentViewers.toLocaleString() + ' live' : viewingEvent.expectedViewers.toLocaleString() + ' expected'}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Likes</span><span className="font-semibold">{viewingEvent.likes.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Comments</span><span className="font-semibold">{viewingEvent.comments.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Featured</span><span className="font-semibold">{viewingEvent.featured ? 'Yes' : 'No'}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-500">Status</span><StatusBadge status={viewingEvent.status} /></div>
          </div>
        </Modal>
      )}

      {/* Host Add/Edit Modal */}
      {showHostModal && (
        <Modal
          title={editingHost ? 'Edit Host' : 'Add Host'}
          onClose={() => setShowHostModal(false)}
        >
          <form onSubmit={saveHost} className="space-y-4">
            <div>
              <label className={labelClass}>Host Name *</label>
              <input
                required
                className={inputClass}
                value={hostForm.name}
                onChange={(e) => setHostForm({ ...hostForm, name: e.target.value })}
                placeholder="e.g. Sushant KC"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Country</label>
                <input
                  className={inputClass}
                  value={hostForm.country}
                  onChange={(e) => setHostForm({ ...hostForm, country: e.target.value })}
                  placeholder="e.g. Nepal"
                />
              </div>
              <div>
                <label className={labelClass}>Category</label>
                <select
                  className={inputClass}
                  value={hostForm.category}
                  onChange={(e) => setHostForm({ ...hostForm, category: e.target.value })}
                >
                  {['Music', 'Comedy', 'Dance/DJ', 'Karaoke', 'Talk Show', 'Gaming'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Followers</label>
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={hostForm.followers}
                  onChange={(e) => setHostForm({ ...hostForm, followers: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>Avg. Rating</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  className={inputClass}
                  value={hostForm.avgRating}
                  onChange={(e) => setHostForm({ ...hostForm, avgRating: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Status</label>
                <select
                  className={inputClass}
                  value={hostForm.status}
                  onChange={(e) => setHostForm({ ...hostForm, status: e.target.value })}
                >
                  <option value="active">Active</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
              <div className="flex items-center gap-2 pt-6">
                <input
                  id="verified"
                  type="checkbox"
                  checked={hostForm.verified}
                  onChange={(e) => setHostForm({ ...hostForm, verified: e.target.checked })}
                  className="w-4 h-4"
                />
                <label htmlFor="verified" className="text-sm font-semibold text-slate-600">Verified host</label>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowHostModal(false)}
                className="px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-pink-600 text-white rounded-xl font-semibold text-sm hover:bg-pink-700 transition-colors"
              >
                {editingHost ? 'Save Changes' : 'Add Host'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Host View Modal */}
      {viewingHost && (
        <Modal title={viewingHost.name} onClose={() => setViewingHost(null)}>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Host ID</span><span className="font-mono font-semibold">{viewingHost.id}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Country</span><span className="font-semibold">{viewingHost.country}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Category</span><span className="font-semibold">{viewingHost.category}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Followers</span><span className="font-semibold">{viewingHost.followers.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Total Events</span><span className="font-semibold">{viewingHost.totalEvents}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Total Views</span><span className="font-semibold">{viewingHost.totalViews.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Rating</span><span className="font-semibold">⭐ {viewingHost.avgRating}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Earnings</span><span className="font-semibold">₹{viewingHost.earnings.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Verified</span><span className="font-semibold">{viewingHost.verified ? 'Yes' : 'No'}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Joined</span><span className="font-semibold">{viewingHost.joinedDate}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-500">Status</span><StatusBadge status={viewingHost.status} /></div>
          </div>
        </Modal>
      )}

      {/* Content View Modal */}
      {viewingContent && (
        <Modal title={viewingContent.title} onClose={() => setViewingContent(null)}>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Content ID</span><span className="font-mono font-semibold">{viewingContent.id}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Type</span><span className="font-semibold">{viewingContent.type}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Country</span><span className="font-semibold">{viewingContent.country}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Views</span><span className="font-semibold">{viewingContent.views.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Likes</span><span className="font-semibold">{viewingContent.likes.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Shares</span><span className="font-semibold">{viewingContent.shares.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Upload Date</span><span className="font-semibold">{viewingContent.uploadDate}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-500">Moderation</span><ModerationBadge status={viewingContent.moderationStatus} /></div>
            {viewingContent.moderationStatus === 'flagged' && (
              <div className="flex gap-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => { approveContent(viewingContent.id); setViewingContent(null); }}
                  className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-xl font-semibold text-sm hover:bg-emerald-700 transition-colors"
                >
                  Approve
                </button>
                <button
                  onClick={() => { deleteContent(viewingContent.id); setViewingContent(null); }}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-xl font-semibold text-sm hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CountryEntertainment;