import React from 'react';

const WalletAccounts = ({ filteredAgents, walletView, setWalletView, accountList }) => {
  return (
    <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
        <div className="max-w-2xl">
          <h3 className="text-2xl font-bold text-slate-900">Buy-coin Accounts</h3>
          <p className="text-sm text-slate-500 mt-2">Toggle wallet view and review each agent’s assigned personal or official coin account details.</p>
        </div>
        <div className="rounded-full bg-slate-100 p-1.5 inline-flex gap-1 shadow-sm">
          {['Personal', 'Official'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setWalletView(type)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                walletView === type ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredAgents.length > 0 ? (
          filteredAgents.map((agent) => (
            <div key={agent.id} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{agent.name}</p>
                  <p className="text-sm text-slate-500">{agent.assignedAgency}</p>
                </div>
                <span className="inline-flex items-center rounded-full bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-500 border border-slate-200">
                  {agent.status}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-slate-400">{walletView} Wallet</p>
                  <p className="mt-4 text-xl font-semibold text-slate-900">{walletView === 'Personal' ? agent.personalWallet : agent.officialWallet}</p>
                </div>
                <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-slate-400">Wallet Status</p>
                  <p className="mt-4 text-xl font-semibold text-slate-900">{agent.status}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6 text-center">
            <p className="text-sm text-slate-500">No matching agents found. Adjust your search or add new agents.</p>
          </div>
        )}
      </div>

      <div className="mt-6 rounded-[1.75rem] border border-slate-100 bg-slate-50 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">Super Admin Created Accounts</p>
            <p className="text-xs text-slate-500 mt-1">Accounts opened by Super Admin for agent onboarding and wallet review.</p>
          </div>
          <span className="text-xs font-semibold text-slate-500">{accountList.length} opened</span>
        </div>
        {accountList.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {accountList.map((account) => (
              <div key={account.id} className="rounded-[1.5rem] border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{account.owner}</p>
                    <p className="text-xs text-slate-500">{account.email}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    {account.type}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-700">
                  <span>Status</span>
                  <span className="font-semibold text-slate-900">{account.status}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">No Super Admin opened accounts yet.</p>
        )}
      </div>
    </div>
  );
};

export default WalletAccounts;
