import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Lock, Unlock, AlertTriangle, ShieldAlert, Search,
  Filter, Clock, User, MapPin, Shield, CheckCircle, XCircle,
  Eye, RotateCcw, Ban, UserX
} from 'lucide-react';

const LockUnlockControls = ({ onBack }) => {
  const [agencies, setAgencies] = useState([]);
  const [lockHistory, setLockHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showLockModal, setShowLockModal] = useState(false);
  const [selectedAgency, setSelectedAgency] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setAgencies([
        {
          id: 'AGN-001',
          name: 'Royal Diamond Agency',
          type: 'Diamond',
          country: 'Nepal',
          manager: 'Ramesh Kumar',
          status: 'unlocked',
          lockReason: null,
          lockedBy: null,
          lockedAt: null,
          lastActivity: '2 hours ago',
          violations: 0,
          riskLevel: 'low'
        },
        {
          id: 'AGN-002',
          name: 'CoinMaster Hub',
          type: 'Coin',
          country: 'India',
          manager: 'Priya Sharma',
          status: 'unlocked',
          lockReason: null,
          lockedBy: null,
          lockedAt: null,
          lastActivity: '30 min ago',
          violations: 1,
          riskLevel: 'medium'
        },
        {
          id: 'AGN-003',
          name: 'Golden Star Agency',
          type: 'Diamond',
          country: 'Philippines',
          manager: 'Carlos Santos',
          status: 'locked',
          lockReason: 'Suspicious transaction pattern detected',
          lockedBy: 'Admin (Sarah)',
          lockedAt: '2024-03-15 14:30',
          lastActivity: '2 days ago',
          violations: 5,
          riskLevel: 'high'
        },
        {
          id: 'AGN-004',
          name: 'Elite Coin Solutions',
          type: 'Coin',
          country: 'Indonesia',
          manager: 'Budi Santoso',
          status: 'locked',
          lockReason: 'Failed payment verification',
          lockedBy: 'System Auto-Lock',
          lockedAt: '2024-03-16 09:15',
          lastActivity: '1 day ago',
          violations: 2,
          riskLevel: 'medium'
        },
        {
          id: 'AGN-005',
          name: 'Premium Diamond Co',
          type: 'Diamond',
          country: 'Nepal',
          manager: 'Sita Rai',
          status: 'pending',
          lockReason: 'Under review for compliance',
          lockedBy: 'Compliance Team',
          lockedAt: '2024-03-17 11:00',
          lastActivity: '5 hours ago',
          violations: 3,
          riskLevel: 'high'
        },
      ]);

      setLockHistory([
        {
          id: 'LH-001',
          agencyId: 'AGN-003',
          agencyName: 'Golden Star Agency',
          action: 'locked',
          reason: 'Suspicious transaction pattern',
          performedBy: 'Admin (Sarah)',
          timestamp: '2024-03-15 14:30',
          duration: '2 days'
        },
        {
          id: 'LH-002',
          agencyId: 'AGN-004',
          agencyName: 'Elite Coin Solutions',
          action: 'locked',
          reason: 'Failed payment verification',
          performedBy: 'System Auto-Lock',
          timestamp: '2024-03-16 09:15',
          duration: '1 day'
        },
        {
          id: 'LH-003',
          agencyId: 'AGN-002',
          agencyName: 'CoinMaster Hub',
          action: 'unlocked',
          reason: 'Issue resolved',
          performedBy: 'Admin (John)',
          timestamp: '2024-03-14 16:45',
          duration: '3 days'
        },
      ]);

      setLoading(false);
    }, 800);
  }, []);

  const filteredAgencies = agencies.filter(agency => {
    const matchesSearch = 
      agency.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agency.manager.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agency.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || agency.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: agencies.length,
    locked: agencies.filter(a => a.status === 'locked').length,
    unlocked: agencies.filter(a => a.status === 'unlocked').length,
    pending: agencies.filter(a => a.status === 'pending').length,
    highRisk: agencies.filter(a => a.riskLevel === 'high').length
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      locked: 'bg-red-100 text-red-700',
      unlocked: 'bg-emerald-100 text-emerald-700',
      pending: 'bg-amber-100 text-amber-700'
    };
    const icons = {
      locked: <Lock size={12} />,
      unlocked: <Unlock size={12} />,
      pending: <Clock size={12} />
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${styles[status]}`}>
        {icons[status]}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const RiskBadge = ({ level }) => {
    const styles = {
      low: 'bg-emerald-100 text-emerald-700',
      medium: 'bg-amber-100 text-amber-700',
      high: 'bg-red-100 text-red-700'
    };
    return (
      <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${styles[level]}`}>
        {level.toUpperCase()}
      </span>
    );
  };

  const handleLockToggle = (agency) => {
    setSelectedAgency(agency);
    setShowLockModal(true);
  };

  const confirmLockToggle = () => {
    if (!selectedAgency) return;
    
    setAgencies(prev => prev.map(a => {
      if (a.id === selectedAgency.id) {
        const newStatus = a.status === 'locked' ? 'unlocked' : 'locked';
        return {
          ...a,
          status: newStatus,
          lockReason: newStatus === 'locked' ? 'Manual lock by admin' : null,
          lockedBy: newStatus === 'locked' ? 'Admin (You)' : null,
          lockedAt: newStatus === 'locked' ? new Date().toISOString() : null
        };
      }
      return a;
    }));
    
    setShowLockModal(false);
    setSelectedAgency(null);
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
              <Shield size={20} className="text-red-600" />
              Lock / Unlock Controls
            </h3>
            <p className="text-sm text-slate-500 mt-0.5">
              Manage agency access, permissions & security restrictions
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <Shield size={18} className="text-slate-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total</p>
              <p className="text-2xl font-black text-slate-900">{stats.total}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <Lock size={18} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Locked</p>
              <p className="text-2xl font-black text-red-600">{stats.locked}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Unlock size={18} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Unlocked</p>
              <p className="text-2xl font-black text-emerald-600">{stats.unlocked}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
              <Clock size={18} className="text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Pending</p>
              <p className="text-2xl font-black text-amber-600">{stats.pending}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <AlertTriangle size={18} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">High Risk</p>
              <p className="text-2xl font-black text-red-600">{stats.highRisk}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search agencies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="locked">Locked</option>
            <option value="unlocked">Unlocked</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Agencies Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-red-200 border-t-red-600"></div>
            <p className="text-sm text-slate-500 mt-3">Loading agencies...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Agency ID</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Agency Name</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Type</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Manager</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Status</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Risk Level</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Violations</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Last Activity</th>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAgencies.map((agency) => (
                  <tr key={agency.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4">
                      <span className="font-mono text-xs text-slate-400 font-semibold">{agency.id}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div>
                        <p className="font-semibold text-slate-800">{agency.name}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <MapPin size={10} />
                          {agency.country}
                        </p>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-xs font-semibold">
                        {agency.type}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <User size={14} className="text-slate-400" />
                        <span className="font-medium text-slate-700">{agency.manager}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={agency.status} />
                    </td>
                    <td className="px-5 py-4">
                      <RiskBadge level={agency.riskLevel} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        {agency.violations > 0 && <AlertTriangle size={14} className="text-red-500" />}
                        <span className={`font-bold ${agency.violations > 3 ? 'text-red-600' : 'text-slate-600'}`}>
                          {agency.violations}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-xs text-slate-500">{agency.lastActivity}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleLockToggle(agency)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            agency.status === 'locked'
                              ? 'hover:bg-emerald-100 text-emerald-600'
                              : 'hover:bg-red-100 text-red-600'
                          }`}
                          title={agency.status === 'locked' ? 'Unlock' : 'Lock'}
                        >
                          {agency.status === 'locked' ? <Unlock size={16} /> : <Lock size={16} />}
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-sky-100 text-sky-600 transition-colors" title="View Details">
                          <Eye size={16} />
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

      {/* Lock History */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
        <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Clock size={18} className="text-slate-600" />
          Recent Lock/Unlock History
        </h4>
        <div className="space-y-3">
          {lockHistory.map((record) => (
            <div key={record.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  record.action === 'locked' ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'
                }`}>
                  {record.action === 'locked' ? <Lock size={18} /> : <Unlock size={18} />}
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{record.agencyName}</p>
                  <p className="text-xs text-slate-500">{record.reason}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">{record.performedBy}</p>
                <p className="text-xs text-slate-400">{record.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lock/Unlock Confirmation Modal */}
      {showLockModal && selectedAgency && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-6 max-w-md w-full"
          >
            <div className="text-center mb-6">
              <div className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center ${
                selectedAgency.status === 'locked' ? 'bg-emerald-100' : 'bg-red-100'
              }`}>
                {selectedAgency.status === 'locked' ? (
                  <Unlock size={28} className="text-emerald-600" />
                ) : (
                  <Lock size={28} className="text-red-600" />
                )}
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                {selectedAgency.status === 'locked' ? 'Unlock Agency?' : 'Lock Agency?'}
              </h3>
              <p className="text-sm text-slate-500">
                {selectedAgency.name} will be {selectedAgency.status === 'locked' ? 'unlocked' : 'locked'}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLockModal(false)}
                className="flex-1 px-4 py-3 border border-slate-200 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmLockToggle}
                className={`flex-1 px-4 py-3 rounded-xl font-semibold text-white transition-colors ${
                  selectedAgency.status === 'locked'
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                Confirm
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default LockUnlockControls;