import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ShieldAlert, AlertTriangle, TrendingDown, Lock,
  Search, Filter, Download, Eye, MoreVertical, CheckCircle,
  XCircle, Clock, User, DollarSign, Zap, Ban, Unlock,
  BarChart3, TrendingUp, Flag, Plus, X, ShieldCheck, ChevronDown
} from 'lucide-react';

const emptyReportForm = {
  reportedAgency: '',
  reportedBy: '',
  type: 'Suspicious Transaction Pattern',
  severity: 'medium',
  amount: '',
  description: '',
  evidence: '',
  investigator: 'Unassigned'
};

const emptyBlockForm = {
  agencyId: '',
  agencyName: '',
  country: '',
  manager: '',
  blockReason: '',
  severity: 'high'
};

const FraudCenter = ({ onBack }) => {
  const [reports, setReports] = useState([]);
  const [blockedAgencies, setBlockedAgencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('reports'); // reports | blocked | analytics
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const [showReportModal, setShowReportModal] = useState(false);
  const [reportForm, setReportForm] = useState(emptyReportForm);

  const [showBlockModal, setShowBlockModal] = useState(false);
  const [blockForm, setBlockForm] = useState(emptyBlockForm);
  const [viewingBlocked, setViewingBlocked] = useState(null);

  const [toast, setToast] = useState(null);
  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    setTimeout(() => {
      setReports([
        {
          id: 'FRD-001',
          reportedAgency: 'Golden Star Agency',
          reportedBy: 'System Auto-Detection',
          type: 'Suspicious Transaction Pattern',
          severity: 'critical',
          amount: 450000,
          description: 'Multiple large transactions detected within 30 minutes from different accounts',
          reportedDate: '2024-03-18 14:32',
          status: 'investigating',
          evidence: ['IP Anomaly', 'Velocity Check Failed', 'Geographic Mismatch'],
          investigator: 'Fraud Team Lead',
          actionTaken: 'Account locked pending investigation'
        },
        {
          id: 'FRD-002',
          reportedAgency: 'Elite Coin Solutions',
          reportedBy: 'User (Ramesh K)',
          type: 'Unauthorized Access',
          severity: 'high',
          amount: 125000,
          description: 'Unauthorized login attempt from unknown location detected',
          reportedDate: '2024-03-17 10:15',
          status: 'resolved',
          evidence: ['Unauthorized IP', 'Password Changed'],
          investigator: 'John Doe',
          actionTaken: 'Account secured, user notified'
        },
        {
          id: 'FRD-003',
          reportedAgency: 'Royal Diamond Agency',
          reportedBy: 'System Auto-Detection',
          type: 'Chargeback Fraud',
          severity: 'high',
          amount: 850000,
          description: '3 chargeback disputes filed within 24 hours for same items',
          reportedDate: '2024-03-16 09:45',
          status: 'resolved',
          evidence: ['Multiple Chargebacks', 'Same Items'],
          investigator: 'Sarah Miller',
          actionTaken: 'Account suspended, chargebacks filed'
        },
        {
          id: 'FRD-004',
          reportedAgency: 'CoinMaster Hub',
          reportedBy: 'Compliance Team',
          type: 'Money Laundering Suspicion',
          severity: 'critical',
          amount: 2500000,
          description: 'Large amount of structured deposits to avoid detection threshold',
          reportedDate: '2024-03-15 16:20',
          status: 'investigating',
          evidence: ['Structured Deposits', 'KYC Issues', 'Beneficial Owner Unknown'],
          investigator: 'Fraud Specialist',
          actionTaken: 'Account frozen, authority notified'
        },
        {
          id: 'FRD-005',
          reportedAgency: 'Premium Diamond Co',
          reportedBy: 'System Auto-Detection',
          type: 'Identity Fraud',
          severity: 'medium',
          amount: 320000,
          description: 'Documents appear forged or from another person',
          reportedDate: '2024-03-14 13:30',
          status: 'pending_review',
          evidence: ['Forged Documents', 'Mismatched Photos'],
          investigator: 'Unassigned',
          actionTaken: 'Pending manual review'
        },
        {
          id: 'FRD-006',
          reportedAgency: 'Peak FM Agency',
          reportedBy: 'User (Priya S)',
          type: 'Refund Fraud',
          severity: 'medium',
          amount: 45000,
          description: 'Refund requested after product already received and used',
          reportedDate: '2024-03-13 11:00',
          status: 'resolved',
          evidence: ['Delivery Proof', 'Usage Detected'],
          investigator: 'Michael Chen',
          actionTaken: 'Refund denied, documented'
        },
      ]);

      setBlockedAgencies([
        {
          id: 'BLK-001',
          agencyId: 'AGN-003',
          agencyName: 'Golden Star Agency',
          country: 'Indonesia',
          manager: 'Budi Santoso',
          blockReason: 'Multiple fraud investigations ongoing',
          severity: 'critical',
          blockedDate: '2024-03-18 14:45',
          blockedBy: 'Fraud Center System',
          lastReviewDate: '2024-03-18 16:00',
          unblockRequest: null,
          relatedReports: ['FRD-001']
        },
        {
          id: 'BLK-002',
          agencyId: 'AGN-004',
          agencyName: 'Elite Coin Solutions',
          country: 'Indonesia',
          manager: 'Adi Wijaya',
          blockReason: 'Unauthorized access and chargeback fraud',
          severity: 'high',
          blockedDate: '2024-03-17 10:30',
          blockedBy: 'Investigation Team',
          lastReviewDate: '2024-03-17 14:20',
          unblockRequest: null,
          relatedReports: ['FRD-002', 'FRD-003']
        },
        {
          id: 'BLK-003',
          agencyId: 'AGN-005',
          agencyName: 'CoinMaster Hub',
          country: 'Nepal',
          manager: 'Suman Thapa',
          blockReason: 'Suspected money laundering activities',
          severity: 'critical',
          blockedDate: '2024-03-15 16:30',
          blockedBy: 'Compliance Officer',
          lastReviewDate: '2024-03-18 10:00',
          unblockRequest: 'Pending',
          relatedReports: ['FRD-004']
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

  const nowStamp = () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  // ---------- Report actions ----------
  const openNewReport = () => {
    setReportForm(emptyReportForm);
    setShowReportModal(true);
  };

  const saveReport = (e) => {
    e.preventDefault();
    const id = nextId(reports, 'FRD');
    const newReport = {
      ...reportForm,
      id,
      amount: Number(reportForm.amount) || 0,
      evidence: reportForm.evidence ? reportForm.evidence.split(',').map(s => s.trim()).filter(Boolean) : [],
      reportedDate: nowStamp(),
      status: 'pending_review',
      actionTaken: 'Awaiting review'
    };
    setReports([newReport, ...reports]);
    setShowReportModal(false);
    setReportForm(emptyReportForm);
    notify(`Report ${id} filed`);
  };

  const setReportStatus = (id, status, actionTaken) => {
    setReports(reports.map(r => r.id === id ? { ...r, status, actionTaken: actionTaken || r.actionTaken } : r));
    setOpenMenuId(null);
    if (selectedReport?.id === id) {
      setSelectedReport(prev => ({ ...prev, status, actionTaken: actionTaken || prev.actionTaken }));
    }
  };

  const dismissReport = (id) => {
    if (window.confirm('Dismiss and remove this report?')) {
      setReports(reports.filter(r => r.id !== id));
      setOpenMenuId(null);
      if (selectedReport?.id === id) setSelectedReport(null);
      notify(`Report ${id} dismissed`);
    }
  };

  const blockAgencyFromReport = (report) => {
    const alreadyBlocked = blockedAgencies.some(b => b.agencyName === report.reportedAgency);
    if (!alreadyBlocked) {
      const id = nextId(blockedAgencies, 'BLK');
      setBlockedAgencies([{
        id,
        agencyId: 'AGN-' + Math.floor(100 + Math.random() * 900),
        agencyName: report.reportedAgency,
        country: '—',
        manager: '—',
        blockReason: `${report.type} (from report ${report.id})`,
        severity: report.severity,
        blockedDate: nowStamp(),
        blockedBy: 'Fraud Center',
        lastReviewDate: nowStamp(),
        unblockRequest: null,
        relatedReports: [report.id]
      }, ...blockedAgencies]);
    } else {
      setBlockedAgencies(blockedAgencies.map(b =>
        b.agencyName === report.reportedAgency && !b.relatedReports.includes(report.id)
          ? { ...b, relatedReports: [...b.relatedReports, report.id] }
          : b
      ));
    }
    setReportStatus(report.id, 'resolved', 'Agency blocked');
    notify(`${report.reportedAgency} blocked`);
    setSelectedReport(null);
  };

  // ---------- Blocked agency actions ----------
  const openNewBlock = () => {
    setBlockForm(emptyBlockForm);
    setShowBlockModal(true);
  };

  const saveBlock = (e) => {
    e.preventDefault();
    const id = nextId(blockedAgencies, 'BLK');
    setBlockedAgencies([{
      ...blockForm,
      id,
      blockedDate: nowStamp(),
      blockedBy: 'Fraud Center Admin',
      lastReviewDate: nowStamp(),
      unblockRequest: null,
      relatedReports: []
    }, ...blockedAgencies]);
    setShowBlockModal(false);
    setBlockForm(emptyBlockForm);
    notify(`${blockForm.agencyName} blocked`);
  };

  const approveUnblock = (id) => {
    const agency = blockedAgencies.find(b => b.id === id);
    setBlockedAgencies(blockedAgencies.filter(b => b.id !== id));
    setViewingBlocked(null);
    if (agency) notify(`${agency.agencyName} unblocked`);
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch =
      report.reportedAgency.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterSeverity === 'all' || report.severity === filterSeverity;
    return matchesSearch && matchesFilter;
  });

  const filteredBlocked = blockedAgencies.filter(b =>
    b.agencyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalReports: reports.length,
    activeReports: reports.filter(r => r.status !== 'resolved').length,
    resolvedReports: reports.filter(r => r.status === 'resolved').length,
    totalFraudAmount: reports.reduce((sum, r) => sum + r.amount, 0),
    blockedAgencies: blockedAgencies.length,
    fraudDetectionRate: 94.2,
    avgResolutionTime: '2.4 days',
    topFraudType: (() => {
      const counts = {};
      reports.forEach(r => { counts[r.type] = (counts[r.type] || 0) + 1; });
      const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
      return sorted.length ? sorted[0][0] : '—';
    })()
  };

  const SeverityBadge = ({ severity }) => {
    const styles = {
      critical: 'bg-red-100 text-red-700',
      high: 'bg-orange-100 text-orange-700',
      medium: 'bg-amber-100 text-amber-700',
      low: 'bg-emerald-100 text-emerald-700'
    };
    const dot = {
      critical: 'bg-red-500',
      high: 'bg-orange-500',
      medium: 'bg-amber-500',
      low: 'bg-emerald-500'
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${styles[severity]} ${severity === 'critical' ? 'animate-pulse' : ''}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${dot[severity]}`} />
        {severity.charAt(0).toUpperCase() + severity.slice(1)}
      </span>
    );
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      investigating: 'bg-blue-100 text-blue-700',
      pending_review: 'bg-amber-100 text-amber-700',
      resolved: 'bg-emerald-100 text-emerald-700'
    };
    const icons = {
      investigating: '🔍',
      pending_review: '⏳',
      resolved: '✅'
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${styles[status]}`}>
        {icons[status]}
        {status === 'pending_review' ? 'Pending Review' : status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const severityBarColor = {
    critical: 'bg-red-500',
    high: 'bg-orange-500',
    medium: 'bg-amber-400',
    low: 'bg-emerald-500'
  };

  const Modal = ({ title, subtitle, onClose, children, wide, tone = 'red' }) => (
    <div
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className={`bg-white rounded-2xl shadow-2xl w-full ${wide ? 'max-w-2xl' : 'max-w-md'} max-h-[90vh] overflow-y-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white rounded-t-2xl`}>
          <div>
            <h4 className="font-bold text-slate-900 text-base">{title}</h4>
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
            <X size={18} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </motion.div>
    </div>
  );

  const inputClass = "w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-shadow";
  const labelClass = "text-xs font-semibold text-slate-600 mb-1 block";

  return (
    <div className="space-y-6">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-5 right-5 z-[60] bg-slate-900 text-white text-sm font-semibold px-4 py-3 rounded-xl shadow-xl flex items-center gap-2"
          >
            <ShieldCheck size={16} className="text-emerald-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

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
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-sm shadow-red-200">
                <ShieldAlert size={18} className="text-white" />
              </span>
              Fraud Center
            </h3>
            <p className="text-sm text-slate-500 mt-0.5">
              Monitor fraud reports, investigations & blocked agencies
            </p>
          </div>
        </div>
        <button
          onClick={openNewReport}
          className="flex items-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors shadow-sm shadow-red-200"
        >
          <Plus size={18} />
          File Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <AlertTriangle size={18} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Reports</p>
              <p className="text-2xl font-black text-red-600">{stats.totalReports}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
              <Zap size={18} className="text-orange-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Active Cases</p>
              <p className="text-2xl font-black text-orange-600">{stats.activeReports}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <Lock size={18} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Blocked Agencies</p>
              <p className="text-2xl font-black text-red-600">{stats.blockedAgencies}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <DollarSign size={18} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Fraud Amount</p>
              <p className="text-2xl font-black text-red-600">
                ₹{(stats.totalFraudAmount / 1000000).toFixed(2)}M
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-2">
        <div className="flex gap-2">
          {['reports', 'blocked', 'analytics'].map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setSearchQuery(''); }}
              className={`flex-1 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeTab === tab
                  ? 'bg-red-600 text-white shadow-md'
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
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            {activeTab === 'reports' && (
              <select
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value)}
                className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Severity</option>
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
            {activeTab === 'blocked' && (
              <button
                onClick={openNewBlock}
                className="px-4 py-2.5 bg-red-600 text-white rounded-xl flex items-center gap-2 hover:bg-red-700 transition-colors"
              >
                <Ban size={16} />
                <span className="text-sm font-semibold">Block Agency</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Fraud Reports */}
      {activeTab === 'reports' && (
        <div className="space-y-3">
          {loading ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-slate-100">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-red-200 border-t-red-600"></div>
              <p className="text-sm text-slate-500 mt-3">Loading reports...</p>
            </div>
          ) : filteredReports.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-slate-100 text-sm text-slate-500">
              No reports match your search.
            </div>
          ) : filteredReports.map((report) => (
            <motion.div
              key={report.id}
              layout
              className="relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all overflow-hidden"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${severityBarColor[report.severity]}`} />
              <div className="p-6 pl-7 flex items-start gap-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                  report.severity === 'critical' ? 'bg-red-100 animate-pulse' : 'bg-slate-100'
                }`}>
                  <AlertTriangle
                    size={20}
                    className={report.severity === 'critical' ? 'text-red-600' : 'text-slate-600'}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900 text-base">{report.type}</h4>
                      <p className="text-sm text-slate-500 mt-1">{report.description}</p>
                    </div>
                    <div className="flex flex-col gap-2 items-end">
                      <SeverityBadge severity={report.severity} />
                      <StatusBadge status={report.status} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-100 text-xs">
                    <div>
                      <p className="text-slate-500 mb-1">Agency</p>
                      <p className="font-semibold text-slate-700">{report.reportedAgency}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 mb-1">Amount</p>
                      <p className="font-semibold text-red-600">₹{(report.amount / 1000).toFixed(0)}K</p>
                    </div>
                    <div>
                      <p className="text-slate-500 mb-1">Reported By</p>
                      <p className="font-semibold text-slate-700">{report.reportedBy}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 mb-1">Date</p>
                      <p className="font-semibold text-slate-700">{report.reportedDate}</p>
                    </div>
                  </div>

                  {report.evidence.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <p className="text-xs text-slate-500 mb-2 font-semibold">Evidence:</p>
                      <div className="flex flex-wrap gap-2">
                        {report.evidence.map((item, idx) => (
                          <span key={idx} className="px-2.5 py-1 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-semibold">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <p className="text-slate-500 mb-0.5">Investigator</p>
                      <p className="font-semibold text-slate-700">{report.investigator}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-500 mb-0.5">Action Taken</p>
                      <p className="font-semibold text-slate-700">{report.actionTaken}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2 relative">
                  <button
                    onClick={() => setSelectedReport(report)}
                    className="p-2 rounded-lg hover:bg-sky-100 text-sky-600 transition-colors"
                    title="View Details"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    onClick={() => setOpenMenuId(openMenuId === report.id ? null : report.id)}
                    className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
                  >
                    <MoreVertical size={16} />
                  </button>

                  <AnimatePresence>
                    {openMenuId === report.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -4 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -4 }}
                        transition={{ duration: 0.12 }}
                        className="absolute right-0 top-10 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-20"
                      >
                        {report.status !== 'investigating' && (
                          <button
                            onClick={() => setReportStatus(report.id, 'investigating', 'Investigation opened')}
                            className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                          >
                            <Search size={14} className="text-blue-500" /> Mark Investigating
                          </button>
                        )}
                        {report.status !== 'resolved' && (
                          <button
                            onClick={() => setReportStatus(report.id, 'resolved', 'Marked resolved')}
                            className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                          >
                            <CheckCircle size={14} className="text-emerald-500" /> Mark Resolved
                          </button>
                        )}
                        <button
                          onClick={() => blockAgencyFromReport(report)}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <Ban size={14} className="text-red-500" /> Block Agency
                        </button>
                        <div className="border-t border-slate-100 my-1" />
                        <button
                          onClick={() => dismissReport(report.id)}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                        >
                          <XCircle size={14} /> Dismiss Report
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Blocked Agencies */}
      {activeTab === 'blocked' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          {filteredBlocked.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-500">No blocked agencies match your search.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Agency Name</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Country</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Block Reason</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Severity</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Blocked Date</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Related Reports</th>
                    <th className="text-left px-5 py-4 text-xs font-semibold text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBlocked.map((blocked) => (
                    <tr key={blocked.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-4">
                        <div>
                          <p className="font-semibold text-slate-800">{blocked.agencyName}</p>
                          <p className="text-xs text-slate-500">{blocked.manager}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-slate-600">{blocked.country}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-slate-700">{blocked.blockReason}</p>
                      </td>
                      <td className="px-5 py-4">
                        <SeverityBadge severity={blocked.severity} />
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-xs text-slate-600">{blocked.blockedDate}</p>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-1.5 flex-wrap">
                          {blocked.relatedReports.map((report, idx) => (
                            <span key={idx} className="px-2 py-1 bg-red-100 text-red-700 rounded-md text-xs font-semibold">
                              {report}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setViewingBlocked(blocked)}
                            className="p-1.5 rounded-lg hover:bg-sky-100 text-sky-600 transition-colors" title="View"
                          >
                            <Eye size={16} />
                          </button>
                          {blocked.unblockRequest === 'Pending' ? (
                            <button
                              onClick={() => approveUnblock(blocked.id)}
                              className="p-1.5 rounded-lg hover:bg-emerald-100 text-emerald-600 transition-colors" title="Approve Unblock"
                            >
                              <CheckCircle size={16} />
                            </button>
                          ) : (
                            <button
                              onClick={() => approveUnblock(blocked.id)}
                              className="p-1.5 rounded-lg hover:bg-emerald-100 text-emerald-600 transition-colors" title="Unblock"
                            >
                              <Unlock size={16} />
                            </button>
                          )}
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
                  <p className="text-xs text-slate-500">Detection Rate</p>
                  <p className="text-2xl font-black text-emerald-600">{stats.fraudDetectionRate}%</p>
                </div>
              </div>
              <p className="text-xs text-slate-500">Automated fraud detection accuracy</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Clock size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Avg Resolution</p>
                  <p className="text-2xl font-black text-blue-600">{stats.avgResolutionTime}</p>
                </div>
              </div>
              <p className="text-xs text-slate-500">Average case resolution time</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center">
                  <Flag size={20} className="text-violet-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Top Fraud Type</p>
                  <p className="text-lg font-black text-violet-600">{stats.topFraudType}</p>
                </div>
              </div>
              <p className="text-xs text-slate-500">Most common fraud pattern</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h4 className="font-bold text-slate-800 text-sm mb-4">Reports by Severity</h4>
            <div className="space-y-3">
              {['critical', 'high', 'medium', 'low'].map(sev => {
                const count = reports.filter(r => r.severity === sev).length;
                const pct = reports.length ? Math.round((count / reports.length) * 100) : 0;
                return (
                  <div key={sev}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-600 capitalize">{sev}</span>
                      <span className="text-slate-500">{count} report{count !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${severityBarColor[sev]}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* File Report Modal */}
      {showReportModal && (
        <Modal
          title="File Fraud Report"
          subtitle="Log a new suspicious activity for investigation"
          onClose={() => setShowReportModal(false)}
          wide
        >
          <form onSubmit={saveReport} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Reported Agency *</label>
                <input
                  required
                  className={inputClass}
                  value={reportForm.reportedAgency}
                  onChange={(e) => setReportForm({ ...reportForm, reportedAgency: e.target.value })}
                  placeholder="Agency name"
                />
              </div>
              <div>
                <label className={labelClass}>Reported By</label>
                <input
                  className={inputClass}
                  value={reportForm.reportedBy}
                  onChange={(e) => setReportForm({ ...reportForm, reportedBy: e.target.value })}
                  placeholder="e.g. System Auto-Detection"
                />
              </div>

              <div>
                <label className={labelClass}>Fraud Type</label>
                <select
                  className={inputClass}
                  value={reportForm.type}
                  onChange={(e) => setReportForm({ ...reportForm, type: e.target.value })}
                >
                  {['Suspicious Transaction Pattern', 'Unauthorized Access', 'Chargeback Fraud', 'Money Laundering Suspicion', 'Identity Fraud', 'Refund Fraud'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Severity</label>
                <select
                  className={inputClass}
                  value={reportForm.severity}
                  onChange={(e) => setReportForm({ ...reportForm, severity: e.target.value })}
                >
                  {['critical', 'high', 'medium', 'low'].map(s => (
                    <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Amount (₹)</label>
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={reportForm.amount}
                  onChange={(e) => setReportForm({ ...reportForm, amount: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <label className={labelClass}>Investigator</label>
                <input
                  className={inputClass}
                  value={reportForm.investigator}
                  onChange={(e) => setReportForm({ ...reportForm, investigator: e.target.value })}
                  placeholder="Unassigned"
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Description *</label>
                <textarea
                  required
                  rows={3}
                  className={inputClass}
                  value={reportForm.description}
                  onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                  placeholder="Describe the suspicious activity..."
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Evidence (comma-separated)</label>
                <input
                  className={inputClass}
                  value={reportForm.evidence}
                  onChange={(e) => setReportForm({ ...reportForm, evidence: e.target.value })}
                  placeholder="e.g. IP Anomaly, Velocity Check Failed"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-red-600 text-white rounded-xl font-semibold text-sm hover:bg-red-700 transition-colors"
              >
                File Report
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Block Agency Modal */}
      {showBlockModal && (
        <Modal
          title="Block Agency"
          subtitle="Manually restrict an agency's account access"
          onClose={() => setShowBlockModal(false)}
        >
          <form onSubmit={saveBlock} className="space-y-4">
            <div>
              <label className={labelClass}>Agency Name *</label>
              <input
                required
                className={inputClass}
                value={blockForm.agencyName}
                onChange={(e) => setBlockForm({ ...blockForm, agencyName: e.target.value })}
                placeholder="e.g. Golden Star Agency"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Agency ID</label>
                <input
                  className={inputClass}
                  value={blockForm.agencyId}
                  onChange={(e) => setBlockForm({ ...blockForm, agencyId: e.target.value })}
                  placeholder="AGN-XXX"
                />
              </div>
              <div>
                <label className={labelClass}>Country</label>
                <input
                  className={inputClass}
                  value={blockForm.country}
                  onChange={(e) => setBlockForm({ ...blockForm, country: e.target.value })}
                  placeholder="e.g. Nepal"
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Manager</label>
              <input
                className={inputClass}
                value={blockForm.manager}
                onChange={(e) => setBlockForm({ ...blockForm, manager: e.target.value })}
                placeholder="Agency manager name"
              />
            </div>
            <div>
              <label className={labelClass}>Severity</label>
              <select
                className={inputClass}
                value={blockForm.severity}
                onChange={(e) => setBlockForm({ ...blockForm, severity: e.target.value })}
              >
                {['critical', 'high', 'medium', 'low'].map(s => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Block Reason *</label>
              <textarea
                required
                rows={3}
                className={inputClass}
                value={blockForm.blockReason}
                onChange={(e) => setBlockForm({ ...blockForm, blockReason: e.target.value })}
                placeholder="Why is this agency being blocked?"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowBlockModal(false)}
                className="px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-red-600 text-white rounded-xl font-semibold text-sm hover:bg-red-700 transition-colors"
              >
                Block Agency
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Blocked Agency View Modal */}
      {viewingBlocked && (
        <Modal title={viewingBlocked.agencyName} onClose={() => setViewingBlocked(null)}>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Agency ID</span><span className="font-mono font-semibold">{viewingBlocked.agencyId}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Country</span><span className="font-semibold">{viewingBlocked.country}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Manager</span><span className="font-semibold">{viewingBlocked.manager}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-500">Severity</span><SeverityBadge severity={viewingBlocked.severity} /></div>
            <div className="flex justify-between"><span className="text-slate-500">Blocked Date</span><span className="font-semibold">{viewingBlocked.blockedDate}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Blocked By</span><span className="font-semibold">{viewingBlocked.blockedBy}</span></div>
            <div>
              <p className="text-slate-500 mb-2">Block Reason</p>
              <p className="text-sm text-slate-700 p-3 bg-slate-50 rounded-lg">{viewingBlocked.blockReason}</p>
            </div>
            {viewingBlocked.relatedReports.length > 0 && (
              <div>
                <p className="text-slate-500 mb-2">Related Reports</p>
                <div className="flex gap-1.5 flex-wrap">
                  {viewingBlocked.relatedReports.map((r, idx) => (
                    <span key={idx} className="px-2 py-1 bg-red-100 text-red-700 rounded-md text-xs font-semibold">{r}</span>
                  ))}
                </div>
              </div>
            )}
            <div className="pt-4 border-t border-slate-100 flex gap-3">
              <button
                onClick={() => setViewingBlocked(null)}
                className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 transition-colors text-sm"
              >
                Close
              </button>
              <button
                onClick={() => approveUnblock(viewingBlocked.id)}
                className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors text-sm flex items-center justify-center gap-2"
              >
                <Unlock size={16} /> Unblock Agency
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Report Details Modal */}
      {selectedReport && (
        <Modal title="Fraud Report Details" onClose={() => setSelectedReport(null)} wide>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h4 className="font-bold text-slate-900">{selectedReport.type}</h4>
              <div className="flex gap-2">
                <SeverityBadge severity={selectedReport.severity} />
                <StatusBadge status={selectedReport.status} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">Report ID</p>
                <p className="font-semibold text-slate-700">{selectedReport.id}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Reported Date</p>
                <p className="font-semibold text-slate-700">{selectedReport.reportedDate}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Agency Name</p>
                <p className="font-semibold text-slate-700">{selectedReport.reportedAgency}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Fraud Amount</p>
                <p className="font-bold text-red-600">₹{(selectedReport.amount / 1000).toFixed(0)}K</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-slate-500 mb-2 font-semibold">Description</p>
              <p className="text-sm text-slate-700 p-3 bg-slate-50 rounded-lg">
                {selectedReport.description}
              </p>
            </div>

            {selectedReport.evidence.length > 0 && (
              <div>
                <p className="text-xs text-slate-500 mb-2 font-semibold">Evidence</p>
                <div className="flex flex-wrap gap-2">
                  {selectedReport.evidence.map((item, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-semibold">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 space-y-2">
              <p className="text-xs text-slate-500 font-semibold mb-1">Take Action</p>
              <div className="flex flex-wrap gap-2">
                {selectedReport.status !== 'investigating' && (
                  <button
                    onClick={() => setReportStatus(selectedReport.id, 'investigating', 'Investigation opened')}
                    className="px-4 py-2 rounded-xl border border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 font-semibold text-sm flex items-center gap-2 transition-colors"
                  >
                    <Search size={14} /> Mark Investigating
                  </button>
                )}
                {selectedReport.status !== 'resolved' && (
                  <button
                    onClick={() => setReportStatus(selectedReport.id, 'resolved', 'Marked resolved')}
                    className="px-4 py-2 rounded-xl border border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 font-semibold text-sm flex items-center gap-2 transition-colors"
                  >
                    <CheckCircle size={14} /> Mark Resolved
                  </button>
                )}
                <button
                  onClick={() => blockAgencyFromReport(selectedReport)}
                  className="px-4 py-2 rounded-xl border border-red-200 text-red-700 bg-red-50 hover:bg-red-100 font-semibold text-sm flex items-center gap-2 transition-colors"
                >
                  <Ban size={14} /> Block Agency
                </button>
                <button
                  onClick={() => dismissReport(selectedReport.id)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-sm flex items-center gap-2 transition-colors"
                >
                  <XCircle size={14} /> Dismiss
                </button>
              </div>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                onClick={() => setSelectedReport(null)}
                className="flex-1 px-4 py-3 border border-slate-200 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default FraudCenter;