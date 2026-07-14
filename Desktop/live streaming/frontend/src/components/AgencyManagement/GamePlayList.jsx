import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gamepad2, Eye, Pencil, Trash2, Plus, X, Search, Check,
  Dices, Fish, Spade, Layers, Shuffle, Palette, Grid3x3,
  Crown, Rocket, CircleDot, Puzzle, Trophy, Settings2,
} from 'lucide-react';

// ============================================
// GAME SEED DATA
// ============================================
const initialGames = [
  { id: 'G-01', name: 'Ludo', category: 'Board', icon: Dices, players: '2-4', minBet: 10, maxBet: 5000, commission: 5, visible: true },
  { id: 'G-02', name: 'Hunting (Fish Hunter)', category: 'Arcade', icon: Fish, players: '1-8', minBet: 20, maxBet: 10000, commission: 8, visible: true },
  { id: 'G-03', name: 'Teen Patti', category: 'Card', icon: Spade, players: '2-6', minBet: 50, maxBet: 20000, commission: 6, visible: true },
  { id: 'G-04', name: 'Rummy', category: 'Card', icon: Layers, players: '2-6', minBet: 50, maxBet: 15000, commission: 5, visible: true },
  { id: 'G-05', name: 'Andar Bahar', category: 'Card', icon: Shuffle, players: '2-10', minBet: 20, maxBet: 8000, commission: 7, visible: true },
  { id: 'G-06', name: 'Color Prediction', category: 'Prediction', icon: Palette, players: '1-∞', minBet: 10, maxBet: 5000, commission: 10, visible: false },
  { id: 'G-07', name: 'Dice King', category: 'Dice', icon: Dices, players: '2-4', minBet: 10, maxBet: 3000, commission: 5, visible: true },
  { id: 'G-08', name: 'Fruit Slot', category: 'Slot', icon: CircleDot, players: '1', minBet: 5, maxBet: 2000, commission: 12, visible: false },
  { id: 'G-09', name: 'Carrom', category: 'Board', icon: Grid3x3, players: '2-4', minBet: 10, maxBet: 4000, commission: 4, visible: true },
  { id: 'G-10', name: 'Chess', category: 'Board', icon: Crown, players: '2', minBet: 20, maxBet: 6000, commission: 3, visible: true },
  { id: 'G-11', name: 'Roulette', category: 'Casino', icon: Puzzle, players: '1-8', minBet: 50, maxBet: 25000, commission: 9, visible: false },
  { id: 'G-12', name: 'Aviator (Crash)', category: 'Crash', icon: Rocket, players: '1-∞', minBet: 10, maxBet: 10000, commission: 8, visible: true },
];

const categoryColor = {
  Board: 'bg-emerald-100 text-emerald-700',
  Arcade: 'bg-sky-100 text-sky-700',
  Card: 'bg-violet-100 text-violet-700',
  Prediction: 'bg-pink-100 text-pink-700',
  Dice: 'bg-amber-100 text-amber-700',
  Slot: 'bg-orange-100 text-orange-700',
  Casino: 'bg-red-100 text-red-700',
  Crash: 'bg-blue-100 text-blue-700',
};

// ============================================
// VIEW / EDIT MODAL
// ============================================
const GameModal = ({ game, mode, onClose, onSave }) => {
  const [form, setForm] = useState(game);
  const isView = mode === 'view';
  const Icon = form.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        className="w-full max-w-md rounded-3xl bg-white shadow-xl overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <Icon size={17} />
            </span>
            <p className="text-sm font-bold text-slate-800">
              {isView ? 'Game Details' : 'Edit Game'} &middot; {form.id}
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4 px-5 py-5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Game Name</label>
            <input
              disabled={isView}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 disabled:bg-slate-50 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-50"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Category</label>
              <input
                disabled={isView}
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm disabled:bg-slate-50 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-50"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Players</label>
              <input
                disabled={isView}
                value={form.players}
                onChange={(e) => setForm({ ...form, players: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm disabled:bg-slate-50 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Min Bet</label>
              <input
                type="number"
                disabled={isView}
                value={form.minBet}
                onChange={(e) => setForm({ ...form, minBet: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm disabled:bg-slate-50 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-50"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Max Bet</label>
              <input
                type="number"
                disabled={isView}
                value={form.maxBet}
                onChange={(e) => setForm({ ...form, maxBet: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm disabled:bg-slate-50 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-50"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Commission %</label>
              <input
                type="number"
                disabled={isView}
                value={form.commission}
                onChange={(e) => setForm({ ...form, commission: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm disabled:bg-slate-50 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-50"
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-slate-100 p-3.5">
            <div>
              <p className="text-sm font-bold text-slate-800">Visible to Users</p>
              <p className="text-xs text-slate-500 mt-0.5">Tick bhayo vane matra user le app ma dekhchan.</p>
            </div>
            <button
              disabled={isView}
              onClick={() => setForm({ ...form, visible: !form.visible })}
              className={`relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-60 ${
                form.visible ? 'bg-emerald-500' : 'bg-slate-200'
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  form.visible ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-100 px-5 py-4">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            {isView ? 'Close' : 'Cancel'}
          </button>
          {!isView && (
            <button
              onClick={() => onSave(form)}
              className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2 text-xs font-bold text-white hover:opacity-90"
            >
              Save Changes
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

// ============================================
// DELETE CONFIRM MODAL
// ============================================
const DeleteConfirmModal = ({ game, onClose, onConfirm }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-100 text-red-600">
        <Trash2 size={18} />
      </div>
      <p className="mt-4 text-sm font-bold text-slate-800">Remove "{game.name}"?</p>
      <p className="mt-1 text-xs text-slate-500">
        Yo game list bata hataunxa. Yesले users lai dekhinu banda huncha. Undo hudaina.
      </p>
      <div className="mt-5 flex justify-end gap-2">
        <button
          onClick={onClose}
          className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </motion.div>
  </div>
);

// ============================================
// MAIN PANEL
// ============================================
const GamePlayListPanel = () => {
  const [games, setGames] = useState(initialGames);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // { mode: 'view'|'edit', game }
  const [deleteTarget, setDeleteTarget] = useState(null);

  const toggleVisible = (id) => {
    setGames((prev) => prev.map((g) => (g.id === id ? { ...g, visible: !g.visible } : g)));
  };

  const handleSave = (updated) => {
    setGames((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
    setModal(null);
  };

  const handleDelete = () => {
    setGames((prev) => prev.filter((g) => g.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const filtered = games.filter(
    (g) =>
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.category.toLowerCase().includes(search.toLowerCase())
  );

  const visibleCount = games.filter((g) => g.visible).length;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Game Play List</h3>
          <p className="text-sm text-slate-500 mt-0.5">
            Platform ma available games manage garnus. Tick garepachi matra user lai visible huncha.
          </p>
        </div>
        <button className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm shadow-sky-200 hover:opacity-90 whitespace-nowrap">
          <Plus size={14} />
          Add Game
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Total Games</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{games.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Visible to Users</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">{visibleCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Hidden</p>
          <p className="text-2xl font-black text-red-500 mt-1">{games.length - visibleCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs text-slate-500">Categories</p>
          <p className="text-2xl font-black text-violet-600 mt-1">
            {new Set(games.map((g) => g.category)).size}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center bg-white border border-slate-200 rounded-xl px-3 py-2.5 gap-2 max-w-xs">
        <Search size={14} className="text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search games..."
          className="bg-transparent text-sm outline-none w-full text-slate-700 placeholder-slate-400"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {['Show', 'Game', 'Category', 'Players', 'Min/Max Bet', 'Commission', 'Actions'].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((g) => {
              const Icon = g.icon;
              return (
                <tr key={g.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3">
                    <button
                      onClick={() => toggleVisible(g.id)}
                      aria-pressed={g.visible}
                      className={`flex h-6 w-6 items-center justify-center rounded-md border-2 transition-colors ${
                        g.visible
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <Check size={13} strokeWidth={3} />
                    </button>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                        <Icon size={15} />
                      </span>
                      <div>
                        <p className="font-semibold text-slate-800">{g.name}</p>
                        <p className="text-[11px] text-slate-400">{g.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${categoryColor[g.category] || 'bg-slate-100 text-slate-600'}`}>
                      {g.category}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{g.players}</td>
                  <td className="px-5 py-3">
                    <span className="font-mono text-xs font-semibold text-slate-700">
                      {g.minBet} / {g.maxBet}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{g.commission}%</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setModal({ mode: 'view', game: g })}
                        title="View"
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-sky-600"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        onClick={() => setModal({ mode: 'edit', game: g })}
                        title="Edit"
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-amber-600"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(g)}
                        title="Delete"
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-600"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-sm text-slate-400">
                  No games match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Extra global settings block */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-1">
          <Settings2 size={16} className="text-slate-500" />
          <h4 className="text-sm font-bold text-slate-800">Global Game Settings</h4>
        </div>
        <p className="text-xs text-slate-500 mb-4">Yi settings sabai game ma apply huncha, jaba samma game-specific override nagareko.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-slate-100 p-4">
            <p className="text-xs text-slate-500">Default Commission</p>
            <p className="text-lg font-bold text-slate-800 mt-1">6%</p>
          </div>
          <div className="rounded-2xl border border-slate-100 p-4">
            <p className="text-xs text-slate-500">Auto-hide on Maintenance</p>
            <p className="text-lg font-bold text-slate-800 mt-1">Enabled</p>
          </div>
          <div className="rounded-2xl border border-slate-100 p-4">
            <p className="text-xs text-slate-500">Countries with Access</p>
            <p className="text-lg font-bold text-slate-800 mt-1">10</p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modal && (
          <GameModal
            game={modal.game}
            mode={modal.mode}
            onClose={() => setModal(null)}
            onSave={handleSave}
          />
        )}
        {deleteTarget && (
          <DeleteConfirmModal
            game={deleteTarget}
            onClose={() => setDeleteTarget(null)}
            onConfirm={handleDelete}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default GamePlayListPanel;