import React from 'react';
import {
  Users,
  UserPlus,
  Search,
  Sparkles,
  HelpCircle,
  RefreshCw,
  Clock,
  TrendingUp,
  AlertTriangle,
  LayoutDashboard,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function Header({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  onOpenAddMember,
  onOpenAiHub,
  onOpenHelp,
  onResetData,
  memberCounts
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#0f172a] border-b border-slate-800 shadow-xl">

      {/* Top Branding & Main Action Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Brand Logo & Subtitle */}
        <div className="flex items-center gap-3.5 w-full md:w-auto justify-between md:justify-start">
          <div
            onClick={() => setActiveTab('overview')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-indigo-700 flex items-center justify-center text-white font-extrabold text-base shadow-md group-hover:scale-105 transition-transform border border-indigo-400/30">
              F/F
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-slate-100 tracking-tight group-hover:text-indigo-400 transition-colors">
                  Friends of Finance
                </h1>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  Growth Squad CRM
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Real finance work. Shared openly.</p>
            </div>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by member, role, company, space or keyword..."
            className="w-full pl-10 pr-12 py-2 text-xs bg-slate-900/90 text-slate-100 rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 placeholder-slate-500 font-medium transition-all"
          />
          {searchQuery ? (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-[11px] text-slate-400 hover:text-slate-200 font-bold"
            >
              Clear
            </button>
          ) : (
            <span className="absolute right-3 top-2 text-[10px] text-slate-500 font-mono bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">
              Ctrl K
            </span>
          )}
        </div>

        {/* Main Action Buttons */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <button
            onClick={onOpenAddMember}
            className="btn-primary-pro text-xs"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Member</span>
          </button>

          <button
            onClick={onOpenAiHub}
            className="btn-secondary-pro text-xs text-indigo-300 border-indigo-500/30 hover:border-indigo-500/60"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>AI Actions</span>
          </button>

          <button
            onClick={onOpenHelp}
            className="btn-secondary-pro text-xs"
          >
            <HelpCircle className="w-4 h-4 text-slate-400" />
            <span>Guide & Rules</span>
          </button>

          <button
            onClick={onResetData}
            className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-slate-100 hover:bg-slate-800 border border-slate-700 transition-colors"
            title="Reset Baseline Demo Data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Sub-Header Navigation Tabs Bar */}
      <div className="bg-slate-900/80 border-t border-slate-800/80 px-4 sm:px-6 lg:px-8 py-2">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">

          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-semibold transition-all ${activeTab === 'overview'
              ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Overview Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('all')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-semibold transition-all ${activeTab === 'all'
              ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>All Members</span>
            <span className="ml-1 text-[11px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300 font-bold border border-slate-700">
              {memberCounts.total}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('followups')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-semibold transition-all ${activeTab === 'followups'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
          >
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>Follow-ups Due</span>
            {memberCounts.followups > 0 && (
              <span className="ml-1 text-[11px] px-1.5 py-0.2 rounded-full bg-amber-500/30 text-amber-200 font-bold border border-amber-500/40">
                {memberCounts.followups}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('newly_joined')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-semibold transition-all ${activeTab === 'newly_joined'
              ? 'bg-blue-600/20 text-blue-300 border border-blue-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
          >
            <UserPlus className="w-3.5 h-3.5 text-blue-400" />
            <span>Newly Joined</span>
            <span className="ml-1 text-[11px] px-1.5 py-0.2 rounded-full bg-blue-500/20 text-blue-300 font-semibold border border-blue-500/30">
              {memberCounts.newlyJoined}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('highly_active')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-semibold transition-all ${activeTab === 'highly_active'
              ? 'bg-purple-600/20 text-purple-300 border border-purple-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
          >
            <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
            <span>Highly Active</span>
            <span className="ml-1 text-[11px] px-1.5 py-0.2 rounded-full bg-purple-500/20 text-purple-300 font-semibold border border-purple-500/30">
              {memberCounts.highlyActive}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('at_risk_dormant')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-semibold transition-all ${activeTab === 'at_risk_dormant'
              ? 'bg-red-500/20 text-red-300 border border-red-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
            <span>At Risk & Dormant</span>
            <span className="ml-1 text-[11px] px-1.5 py-0.2 rounded-full bg-red-500/20 text-red-300 font-semibold border border-red-500/30">
              {memberCounts.atRisk + memberCounts.dormant}
            </span>
          </button>

        </div>
      </div>
    </header>
  );
}
