import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Building2,
  Users,
  DollarSign,
  Search,
  Download,
  Plus,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  X
} from 'lucide-react';

const DiamondAgency = ({ onBack }) => {
  const [agencies, setAgencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    country: 'Nepal',
    manager: '',
    phone: '',
    email: '',
    commission: ''
  });

  // ✅ Mock Data Load
  useEffect(() => {
    setTimeout(() => {
      setAgencies([
        {
          id: 'DA-001',
          name: 'Royal Diamond Agency',
          country: 'Nepal',
          manager: 'Ramesh Kumar',
          phone: '+977-9841234567',
          email: 'ramesh@royal.com',
          commission: 12.5,
          monthlySales: 450000,
          agents: 12,
          status: 'active'
        },
        {
          id: 'DA-002',
          name: 'Crown Diamonds Pvt Ltd',
          country: 'India',
          manager: 'Priya Sharma',
          phone: '+91-9876543210',
          email: 'priya@crown.in',
          commission: 15,
          monthlySales: 680000,
          agents: 18,
          status: 'active'
        }
      ]);
      setLoading(false);
    }, 500);
  }, []);

  // ✅ Generate Unique ID
  const generateId = () => {
    const number = agencies.length + 1;
    return `DA-${String(number).padStart(3, '0')}`;
  };

  // ✅ Add Agency
  const handleAddAgency = (e) => {
    e.preventDefault();

    const newAgency = {
      id: generateId(),
      name: formData.name,
      country: formData.country,
      manager: formData.manager,
      phone: formData.phone,
      email: formData.email,
      commission: parseFloat(formData.commission),
      monthlySales: 0,
      agents: 0,
      status: 'pending'
    };

    setAgencies([newAgency, ...agencies]);
    setShowAddModal(false);

    setFormData({
      name: '',
      country: 'Nepal',
      manager: '',
      phone: '',
      email: '',
      commission: ''
    });
  };

  // ✅ Delete Agency
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this agency?')) {
      setAgencies(agencies.filter(a => a.id !== id));
    }
  };

  // ✅ Filter Agencies
  const filteredAgencies = agencies.filter((agency) => {
    const matchesSearch =
      agency.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agency.manager.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      filterStatus === 'all' || agency.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // ✅ Stats
  const stats = {
    total: agencies.length,
    active: agencies.filter(a => a.status === 'active').length,
    revenue: agencies.reduce((sum, a) => sum + a.monthlySales, 0),
    agents: agencies.reduce((sum, a) => sum + a.agents, 0)
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      active: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      suspended: 'bg-red-100 text-red-700'
    };

    return (
      <span className={`px-3 py-1 text-xs font-bold rounded-full ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Building2 className="text-purple-600" size={20} />
              Diamond Agency Management
            </h2>
            <p className="text-sm text-gray-500">
              Manage diamond distribution agencies
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl flex items-center gap-2"
        >
          <Plus size={16} />
          Add Agency
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Total Agencies" value={stats.total} />
        <StatCard title="Active" value={stats.active} />
        <StatCard title="Monthly Revenue" value={`₹${(stats.revenue/1000).toFixed(0)}K`} />
        <StatCard title="Total Agents" value={stats.agents} />
      </div>

      {/* SEARCH */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search agencies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 py-2 border rounded-xl"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border rounded-xl px-4"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">Loading...</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4 text-left">ID</th>
                <th className="p-4 text-left">Agency</th>
                <th className="p-4 text-left">Manager</th>
                <th className="p-4 text-left">Commission</th>
                <th className="p-4 text-left">Agents</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAgencies.map((agency) => (
                <tr key={agency.id} className="border-t">
                  <td className="p-4">{agency.id}</td>
                  <td className="p-4">{agency.name}</td>
                  <td className="p-4">{agency.manager}</td>
                  <td className="p-4">{agency.commission}%</td>
                  <td className="p-4">{agency.agents}</td>
                  <td className="p-4">
                    <StatusBadge status={agency.status} />
                  </td>
                  <td className="p-4 flex gap-2">
                    <Eye size={16} className="cursor-pointer text-blue-500" />
                    <Edit size={16} className="cursor-pointer text-purple-500" />
                    <Trash2
                      size={16}
                      className="cursor-pointer text-red-500"
                      onClick={() => handleDelete(agency.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ✅ ADD MODAL */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-lg"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">Add New Agency</h3>
                <button onClick={() => setShowAddModal(false)}>
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddAgency} className="space-y-4">
                <input
                  type="text"
                  required
                  placeholder="Agency Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border rounded-xl p-3"
                />

                <input
                  type="text"
                  required
                  placeholder="Manager Name"
                  value={formData.manager}
                  onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                  className="w-full border rounded-xl p-3"
                />

                <input
                  type="number"
                  required
                  placeholder="Commission %"
                  value={formData.commission}
                  onChange={(e) => setFormData({ ...formData, commission: e.target.value })}
                  className="w-full border rounded-xl p-3"
                />

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 border rounded-xl p-3"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-purple-600 text-white rounded-xl p-3"
                  >
                    Save Agency
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div className="bg-white p-5 rounded-2xl shadow">
    <p className="text-xs text-gray-500">{title}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

export default DiamondAgency;