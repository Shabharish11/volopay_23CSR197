import React from 'react';
import {
  Users,
  UserPlus,
  TrendingUp,
  AlertTriangle,
  Clock,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  ChevronRight,
  Flame,
  Zap,
  BookOpen,
  ArrowUpRight
} from 'lucide-react';
import { FOF_SPACES } from '../data/initialMembers';

export default function Dashboard({ members, classifiedMembers, onSelectMember, setActiveTab }) {
  // Metrics calculation
  const total = members.length;
  const newlyJoined = classifiedMembers.filter(m => m.classification.key === 'newly_joined');
  const highlyActive = classifiedMembers.filter(m => m.classification.key === 'highly_active');
  const active = classifiedMembers.filter(m => m.classification.key === 'active');
  const atRisk = classifiedMembers.filter(m => m.classification.key === 'at_risk');
  const dormant = classifiedMembers.filter(m => m.classification.key === 'dormant');

  const followups = members.filter(m => m.nextAction && m.nextAction.trim().length > 0);
  const commercialSignals = members.filter(m => m.commercialSignal && m.commercialSignal.flagged);

  // Activities by space breakdown
  const spaceCounts = {};
  FOF_SPACES.forEach(sp => spaceCounts[sp] = 0);

  let allActivities = [];
  members.forEach(m => {
    (m.activities || []).forEach(act => {
      allActivities.push({ ...act, memberName: m.name, memberRole: m.role, memberAvatar: m.avatar, memberId: m.id });
      if (spaceCounts[act.space] !== undefined) {
        spaceCounts[act.space] += 1;
      }
    });
  });

  allActivities.sort((a, b) => new Date(b.date) - new Date(a.date));
  const recentActivities = allActivities.slice(0, 6);

  return (
    <div className="space-y-6">

      {/* Community Motto Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Friends of Finance Motto</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug mb-2">
            "Friends of Finance exists so that finance professionals <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">never have to solve the same problem alone.</span>"
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            Real finance work. Shared openly. Manage practitioner engagement across 8 purpose-built discussion and resource spaces.
          </p>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">

        {/* Total Members */}
        <div
          onClick={() => setActiveTab('all')}
          className="card-enterprise p-5 cursor-pointer hover:border-indigo-500/50 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Members</span>
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-white">{total}</span>
            <span className="ml-2 text-xs text-slate-400 font-medium">registered</span>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-xs text-indigo-400 font-semibold">
            <span>View directory</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Follow-ups Due */}
        <div
          onClick={() => setActiveTab('followups')}
          className="card-enterprise p-5 cursor-pointer hover:border-amber-500/50 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Follow-ups Due</span>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 group-hover:scale-110 transition-transform">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-amber-400">{followups.length}</span>
            <span className="ml-2 text-xs text-slate-400 font-medium">action items</span>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-xs text-amber-400 font-semibold">
            <span>Review tasks</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Highly Active */}
        <div
          onClick={() => setActiveTab('highly_active')}
          className="card-enterprise p-5 cursor-pointer hover:border-purple-500/50 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Highly Active</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-purple-400">{highlyActive.length}</span>
            <span className="ml-2 text-xs text-slate-400 font-medium">({Math.round((highlyActive.length / total) * 100)}%)</span>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-xs text-purple-400 font-semibold">
            <span>Champions list</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* At Risk & Dormant */}
        <div
          onClick={() => setActiveTab('at_risk_dormant')}
          className="card-enterprise p-5 cursor-pointer hover:border-red-500/50 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">At Risk / Dormant</span>
            <div className="p-2 rounded-lg bg-red-500/10 text-red-400 group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-red-400">{atRisk.length + dormant.length}</span>
            <span className="ml-2 text-xs text-slate-400 font-medium">members</span>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-xs text-red-400 font-semibold">
            <span>Re-engagement</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Commercial Signals */}
        <div className="card-enterprise p-5 border-amber-500/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">Commercial Signals</span>
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-amber-300">{commercialSignals.length}</span>
            <span className="ml-2 text-xs text-slate-400 font-medium">flagged</span>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800/60 text-[10px] text-slate-400 font-medium leading-tight">
            *Isolated from state rules; human review required.
          </div>
        </div>

      </div>

      {/* Core Grid: Rules Engine Breakdown & FoF Space Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Activity State Rules Card */}
        <div className="card-enterprise p-6 space-y-4 lg:col-span-1">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>Activity State Classification Rules</span>
            </h3>
            <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
              Engine Logic
            </span>
          </div>

          <div className="space-y-3 text-xs">

            {/* Highly Active */}
            <div
              onClick={() => setActiveTab('highly_active')}
              className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30 cursor-pointer hover:bg-purple-500/20 transition-colors"
            >
              <div className="flex items-center justify-between font-bold text-purple-300">
                <span className="flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-purple-400" />
                  Highly Active
                </span>
                <span className="px-2 py-0.5 rounded-full bg-purple-500/30 font-extrabold">{highlyActive.length}</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                &ge; 7 total activities OR &ge; 2 core-space posts in last 30 days.
              </p>
            </div>

            {/* Active */}
            <div
              onClick={() => setActiveTab('all')}
              className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 cursor-pointer hover:bg-emerald-500/20 transition-colors"
            >
              <div className="flex items-center justify-between font-bold text-emerald-300">
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  Active
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/30 font-extrabold">{active.length}</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                &ge; 3 total activities with &ge; 1 activity in the last 14 days.
              </p>
            </div>

            {/* Newly Joined */}
            <div
              onClick={() => setActiveTab('newly_joined')}
              className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 cursor-pointer hover:bg-blue-500/20 transition-colors"
            >
              <div className="flex items-center justify-between font-bold text-blue-300">
                <span className="flex items-center gap-1.5">
                  <UserPlus className="w-3.5 h-3.5 text-blue-400" />
                  Newly Joined
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-500/30 font-extrabold">{newlyJoined.length}</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                Joined &le; 14 days ago AND total activities &le; 2.
              </p>
            </div>

            {/* At Risk */}
            <div
              onClick={() => setActiveTab('at_risk_dormant')}
              className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 cursor-pointer hover:bg-amber-500/20 transition-colors"
            >
              <div className="flex items-center justify-between font-bold text-amber-300">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  At Risk
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/30 font-extrabold">{atRisk.length}</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                No activity in the last 15 to 30 days.
              </p>
            </div>

            {/* Dormant */}
            <div
              onClick={() => setActiveTab('at_risk_dormant')}
              className="p-3 rounded-lg bg-slate-500/10 border border-slate-500/30 cursor-pointer hover:bg-slate-500/20 transition-colors"
            >
              <div className="flex items-center justify-between font-bold text-slate-300">
                <span className="flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-slate-400" />
                  Dormant
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-500/30 font-extrabold">{dormant.length}</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                No recorded activity for &gt; 30 days.
              </p>
            </div>

          </div>
        </div>

        {/* Space Distribution Card */}
        <div className="card-enterprise p-6 space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <span>Engagement Across Friends of Finance Spaces</span>
              </h3>
              <p className="text-xs text-slate-400">Total posts, comments & peer interactions</p>
            </div>
            <span className="text-xs font-bold text-indigo-300 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              {allActivities.length} total logged
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
            {FOF_SPACES.map(sp => {
              const count = spaceCounts[sp] || 0;
              const percentage = allActivities.length > 0 ? Math.round((count / allActivities.length) * 100) : 0;

              return (
                <div key={sp} className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200">{sp}</span>
                    <span className="text-slate-400 font-mono font-semibold">{count} ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(percentage, 5)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Member Activity Feed Section */}
      <div className="card-enterprise p-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-400" />
              <span>Recent Community Member Activity Timeline</span>
            </h3>
            <p className="text-xs text-slate-400">Live practitioner conversations across spaces</p>
          </div>
          <button
            onClick={() => setActiveTab('all')}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
          >
            <span>View all member records</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentActivities.map(act => (
            <div
              key={act.id}
              onClick={() => onSelectMember(act.memberId)}
              className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-indigo-500/50 cursor-pointer transition-all hover:translate-y-[-2px] space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-semibold">
                  {act.space}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  {new Date(act.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-bold text-white line-clamp-1">{act.title}</h4>
                <p className="text-[11px] text-slate-300 line-clamp-2 mt-1 font-normal leading-relaxed">{act.content}</p>
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-slate-800 text-[11px]">
                <div className="flex items-center gap-2">
                  <img
                    src={act.memberAvatar}
                    alt={act.memberName}
                    className="w-5 h-5 rounded-full object-cover border border-slate-700"
                  />
                  <span className="text-slate-200 font-semibold">{act.memberName}</span>
                </div>
                <span className="text-slate-400 text-[10px] uppercase font-bold">{act.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
