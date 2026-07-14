import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Radio, AlertCircle, Send, Clock, MapPin, Users,
  Search, Filter, Download, Plus, Edit, Trash2, CheckCircle,
  XCircle, Volume2, MessageSquare, TrendingUp, Eye, Lock,
  Zap, Activity
} from 'lucide-react';

const FMRedAlert = ({ onBack }) => {
  const [stations, setStations] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [broadcasts, setBroadcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('alerts'); // alerts | stations | broadcasts
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [showNewAlertModal, setShowNewAlertModal] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setAlerts([
        {
          id: 'ALT-001',
          title: 'Earthquake Alert - 4.2 Magnitude',
          type: 'Natural Disaster',
          priority: 'high',
          country: 'Nepal',
          message: 'Moderate earthquake detected in Kathmandu Valley. No immediate threat reported.',
          location: 'Kathmandu, Nepal',
          affectedUsers: 2450000,
          createdAt: '2024-03-18 14:32',
          expiresAt: '2024-03-18 16:32',
          status: 'active',
          sentTo: ['FM-001', 'FM-002', 'FM-003'],
          readCount: 1850000,
          actions: 125
        },
        {
          id: 'ALT-002',
          title: 'Severe Weather Warning - Heavy Rain',
          type: 'Weather Alert',
          priority: 'medium',
          country: 'India',
          message: 'Heavy rainfall expected in coastal regions. Residents advised to stay indoors.',
          location: 'Kerala, Tamil Nadu',
          affectedUsers: 1200000,
          createdAt: '2024-03-18 10:15',
          expiresAt: '2024-03-18 22:00',
          status: 'active',
          sentTo: ['FM-004', 'FM-005'],
          readCount: 890000,
          actions: 2340
        },
        {
          id: 'ALT-003',
          title: 'Traffic Advisory - Major Road Closure',
          type: 'Traffic Alert',
          priority: 'medium',
          country: 'Philippines',
          message: 'Main highway closed for maintenance. Use alternate routes.',
          location: 'Manila-Quezon City Highway',
          affectedUsers: 450000,
          createdAt: '2024-03-18 08:30',
          expiresAt: '2024-03-18 18:00',
          status: 'active',
          sentTo: ['FM-006'],
          readCount: 380000,
          actions: 5600
        },
        {
          id: 'ALT-004',
          title: 'Public Health Alert - Disease Outbreak',
          type: 'Health Alert',
          priority: 'critical',
          country: 'Indonesia',
          message: 'Dengue fever cases reported in urban areas. Practice preventive measures.',
          location: 'Jakarta, Surabaya',
          affectedUsers: 3200000,
          createdAt: '2024-03-17 16:45',
          expiresAt: '2024-03-20 16:45',
          status: 'active',
          sentTo: ['FM-007', 'FM-008'],
          readCount: 2890000,
          actions: 12300
        },
        {
          id: 'ALT-005',
          title: 'Festival Information - Holi Celebrations',
          type: 'Information',
          priority: 'low',
          country: 'Nepal',
          message: 'Holi festival begins today. Enjoy festivities responsibly!',
          location: 'Entire Country',
          affectedUsers: 5600000,
          createdAt: '2024-03-25 06:00',
          expiresAt: '2024-03-26 23:59',
          status: 'scheduled',
          sentTo: ['FM-001', 'FM-002', 'FM-003'],
          readCount: 0,
          actions: 0
        },
      ]);

      setStations([
        {
          id: 'FM-001',
          name: 'Radio Nepal FM',
          country: 'Nepal',
          frequency: '100.8 FM',
          reach: 2400000,
          activeListeners: 125000,
          status: 'active',
          broadcastPower: '100kW',
          coverage: 'Nationwide',
          manager: 'Raj Poudel',
          email: 'info@radioNepal.com.np',
          phone: '+977-1-4123456',
          joinedDate: '2023-06-15',
          uptime: 99.8
        },
        {
          id: 'FM-002',
          name: 'Hits FM',
          country: 'Nepal',
          frequency: '95.8 FM',
          reach: 1800000,
          activeListeners: 98000,
          status: 'active',
          broadcastPower: '50kW',
          coverage: 'Kathmandu Valley',
          manager: 'Priya Sharma',
          email: 'management@hitsfm.com.np',
          phone: '+977-1-4234567',
          joinedDate: '2023-08-20',
          uptime: 99.5
        },
        {
          id: 'FM-003',
          name: 'Peak FM',
          country: 'Nepal',
          frequency: '102.4 FM',
          reach: 1200000,
          activeListeners: 65000,
          status: 'active',
          broadcastPower: '25kW',
          coverage: 'Kathmandu & Surrounding',
          manager: 'Suman Thapa',
          email: 'contact@peakfm.com.np',
          phone: '+977-1-4345678',
          joinedDate: '2024-01-10',
          uptime: 99.2
        },
        {
          id: 'FM-004',
          name: 'Big FM India',
          country: 'India',
          frequency: '104.8 FM',
          reach: 4500000,
          activeListeners: 320000,
          status: 'active',
          broadcastPower: '150kW',
          coverage: 'National',
          manager: 'Arjun Singh',
          email: 'network@bigfmindia.com',
          phone: '+91-11-4123456',
          joinedDate: '2023-02-01',
          uptime: 99.9
        },
        {
          id: 'FM-005',
          name: 'Radio City',
          country: 'India',
          frequency: '91.1 FM',
          reach: 3200000,
          activeListeners: 210000,
          status: 'maintenance',
          broadcastPower: '100kW',
          coverage: 'Regional',
          manager: 'Kavya Desai',
          email: 'ops@radiocity.in',
          phone: '+91-22-4234567',
          joinedDate: '2023-05-15',
          uptime: 98.5
        },
      ]);

      setBroadcasts([
        {
          id: 'BRD-001',
          title: 'Morning News Update',
          type: 'News',
          country: 'Nepal',
          station: 'Radio Nepal FM',
          scheduledTime: '2024-03-19 06:00',
          duration: '30 minutes',
          reach: 890000,
          status: 'scheduled',
          priority: 'normal'
        },
        {
          id: 'BRD-002',
          title: 'Live Weather Broadcast',
          type: 'Weather',
          country: 'India',
          station: 'Big FM India',
          scheduledTime: '2024-03-18 18:00',
          duration: '15 minutes',
          reach: 1200000,
          status: 'completed',
          priority: 'normal'
        },
        {
          id: 'BRD-003',
          title: 'Emergency Traffic Update',
          type: 'Traffic',
          country: 'Philippines',
          station: 'DZMM',
          scheduledTime: '2024-03-18 17:30',
          duration: '10 minutes',
          reach: 450000,
          status: 'live',
          priority: 'high'
        },
        {
          id: 'BRD-004',
          title: 'Health Department Public Service',
          type: 'Health',
          country: 'Indonesia',
          station: 'Elshinta FM',
          scheduledTime: '2024-03-18 12:00',
          duration: '20 minutes',
          reach: 650000,
          status: 'completed',
          priority: 'critical'
        },
      ]);

      setLoading(false);
    }, 800);
  }, []);

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = 
      alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterPriority === 'all' || alert.priority === filterPriority;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    activeAlerts: alerts.filter(a => a.status === 'active').length,
    criticalAlerts: alerts.filter(a => a.priority === 'critical' && a.status === 'active').length,
    totalStations: stations.length,
    activeStations: stations.filter(s => s.status === 'active').length,
    totalReach: stations.reduce((sum, s) => sum + s.reach, 0),
    activeListeners: stations.reduce((sum, s) => sum + s.activeListeners, 0)
  };

  const PriorityBadge = ({ priority }) => {
    const styles = {
      critical: 'bg-red-100 text-red-700 animate-pulse',
      high: 'bg-orange-100 text-orange-700',
      medium: 'bg-amber-100 text-amber-700',
      low: 'bg-emerald-100 text-emerald-700'
    };
    const icons = {
      critical: '🔴',
      high: '🟠',
      medium: '🟡',
      low: '🟢'
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${styles[priority]}`}>
        {icons[priority]}
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </span>
    );
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      active: 'bg-emerald-100 text-emerald-700',
      scheduled: 'bg-blue-100 text-blue-700',
      completed: 'bg-slate-100 text-slate-500',
      live: 'bg-red-100 text-red-700 animate-pulse',
      maintenance: 'bg-amber-100 text-amber-700'
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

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
              <Radio size={20} className="text-cyan-600" />
              FM & Red Alert System
            </h3>
            <p className="text-sm text-slate-500 mt-0.5">
              Manage emergency broadcasts, FM stations & critical alerts
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowNewAlertModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors"
        >
          <Zap size={18} />
          Send Alert
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <AlertCircle size={18} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Active Alerts</p>
              <p className="text-2xl font-black text-red-600">{stats.activeAlerts}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center animate-pulse">
              <Zap size={18} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Critical</p>
              <p className="text-2xl font-black text-red-600">{stats.criticalAlerts}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-100 flex items-center justify-center">
              <Radio size={18} className="text-cyan-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">FM Stations</p>
              <p className="text-2xl font-black text-cyan-600">{stats.activeStations}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Users size={18} className="text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Active Listeners</p>
              <p className="text-2xl font-black text-blue-600">
                {(stats.activeListeners / 1000).toFixed(1)}K
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-2">
        <div className="flex gap-2">
          {['alerts', 'stations', 'broadcasts'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeTab === tab
                  ? 'bg-cyan-600 text-white shadow-md'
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
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
          </div>
          {activeTab === 'alerts' && (
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none cursor-pointer"
            >
              <option value="all">All Priority</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          )}
          <button className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2 hover:bg-slate-100 transition-colors">
            <Download size={16} className="text-slate-600" />
            <span className="text-sm font-semibold text-slate-700">Export</span>
          </button>
        </div>
      </div>

      {/* Alerts List */}
      {activeTab === 'alerts' && (
        <div className="space-y-3">
          {filteredAlerts.map((alert) => (
            <motion.div
              key={alert.id}
              layout
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-lg transition-all"
            >
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                  alert.priority === 'critical' ? 'bg-red-100 animate-pulse' : 'bg-slate-100'
                }`}>
                  <AlertCircle 
                    size={20} 
                    className={alert.priority === 'critical' ? 'text-red-600' : 'text-slate-600'}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">{alert.title}</h4>
                      <p className="text-sm text-slate-500 mt-1">{alert.message}</p>
                    </div>
                    <PriorityBadge priority={alert.priority} />
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs">
                      <MapPin size={12} className="text-slate-400" />
                      <span className="text-slate-600">{alert.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <Users size={12} className="text-slate-400" />
                      <span className="text-slate-600">{(alert.affectedUsers / 1000000).toFixed(1)}M affected</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <Eye size={12} className="text-slate-400" />
                      <span className="text-slate-600">{(alert.readCount / 1000000).toFixed(1)}M read</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <Clock size={12} className="text-slate-400" />
                      <span className="text-slate-600">{alert.createdAt}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                    <StatusBadge status={alert.status} />
                    <span className="text-xs text-slate-500">
                      Sent to {alert.sentTo.length} station{alert.sentTo.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-sky-100 text-sky-600 transition-colors" title="Edit">
                    <Edit size={16} />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-red-100 text-red-600 transition-colors" title="Recall">
                    <XCircle size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* FM Stations Table */}
      {activeTab === 'stations' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-cyan-200 border-t-cyan-600"></div>
              <p className="text-sm text-slate-500 mt-3">Loading stations...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Station ID</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Station Name</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Frequency</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Country</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Reach</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Active Listeners</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Uptime</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Status</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {stations.map((station) => (
                    <tr key={station.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-4">
                        <span className="font-mono text-xs text-slate-400 font-semibold">{station.id}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div>
                          <p className="font-semibold text-slate-800">{station.name}</p>
                          <p className="text-xs text-slate-500">{station.manager}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="px-2.5 py-1 bg-cyan-100 text-cyan-700 rounded-lg text-xs font-bold">
                          {station.frequency}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-slate-600">{station.country}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-800">
                          {(station.reach / 1000000).toFixed(1)}M
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5">
                          <Volume2 size={14} className="text-cyan-500" />
                          <span className="font-semibold text-slate-700">
                            {(station.activeListeners / 1000).toFixed(0)}K
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-500"
                              style={{ width: `${station.uptime}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-slate-700">{station.uptime}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={station.status} />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button className="p-1.5 rounded-lg hover:bg-sky-100 text-sky-600 transition-colors">
                            <Eye size={16} />
                          </button>
                          <button className="p-1.5 rounded-lg hover:bg-cyan-100 text-cyan-600 transition-colors">
                            <Edit size={16} />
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

      {/* Broadcasts Table */}
      {activeTab === 'broadcasts' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Broadcast ID</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Title</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Type</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Station</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Scheduled Time</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Duration</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Reach</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Status</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Priority</th>
                </tr>
              </thead>
              <tbody>
                {broadcasts.map((broadcast) => (
                  <tr key={broadcast.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4">
                      <span className="font-mono text-xs text-slate-400 font-semibold">{broadcast.id}</span>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">{broadcast.title}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-xs font-semibold">
                        {broadcast.type}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-slate-600">{broadcast.station}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-xs text-slate-600">{broadcast.scheduledTime}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-slate-600">{broadcast.duration}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-700">
                        {(broadcast.reach / 1000000).toFixed(1)}M
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={broadcast.status} />
                    </td>
                    <td className="px-5 py-4">
                      <PriorityBadge priority={broadcast.priority} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* New Alert Modal */}
      {showNewAlertModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Zap size={20} className="text-red-600" />
                Create Red Alert
              </h3>
              <button
                onClick={() => setShowNewAlertModal(false)}
                className="p-2 rounded-lg hover:bg-slate-100"
              >
                <XCircle size={20} className="text-slate-400" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Alert Title</label>
                <input
                  type="text"
                  placeholder="Enter alert title..."
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Priority</label>
                  <select className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-red-500">
                    <option>Critical</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Country</label>
                  <select className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-red-500">
                    <option>Nepal</option>
                    <option>India</option>
                    <option>Philippines</option>
                    <option>Indonesia</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                <textarea
                  placeholder="Enter alert message..."
                  rows="4"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={() => setShowNewAlertModal(false)}
                  className="flex-1 px-4 py-3 border border-slate-200 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
                  <Send size={16} />
                  Send Alert
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default FMRedAlert;