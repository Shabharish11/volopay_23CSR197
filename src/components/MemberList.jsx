import React, { useState } from 'react';
import {
  Search,
  Filter,
  Clock,
  ShieldAlert,
  ChevronRight,
  Plus,
  Sparkles,
  ExternalLink,
  MessageSquare,
  UserCheck,
  Edit,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { FOF_SPACES, TEAM_OWNERS } from '../data/initialMembers';

export default function MemberList({
  classifiedMembers,
  onSelectMember,
  onLogActivity,
  onEditMember,
  activeTab,
  searchQuery,
  setSearchQuery
}) {
  const [selectedSpace, setSelectedSpace] = useState('ALL');
  const [selectedOwner, setSelectedOwner] = useState('ALL');
  const [selectedStateFilter, setSelectedStateFilter] = useState('ALL');
  const [commercialSignalOnly, setCommercialSignalOnly] = useState(false);

  // Filter Logic
  const filtered = classifiedMembers.filter(item => {
    const m = item.member;
    const c = item.classification;

    if (searchQuery && searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = m.name.toLowerCase().includes(q);
      const matchRole = m.role.toLowerCase().includes(q);
      const matchCompany = m.company.toLowerCase().includes(q);
      const matchSpace = m.primarySpace.toLowerCase().includes(q);
      const matchOwner = m.assignedOwner.toLowerCase().includes(q);
      const matchAction = (m.nextAction || '').toLowerCase().includes(q);

      if (!matchName && !matchRole && !matchCompany && !matchSpace && !matchOwner && !matchAction) {
        return false;
      }
    }

    if (activeTab === 'followups') {
      if (!m.nextAction || m.nextAction.trim().length === 0) return false;
    } else if (activeTab === 'newly_joined') {
      if (c.key !== 'newly_joined') return false;
    } else if (activeTab === 'highly_active') {
      if (c.key !== 'highly_active') return false;
    } else if (activeTab === 'at_risk_dormant') {
      if (c.key !== 'at_risk' && c.key !== 'dormant') return false;
    }

    if (selectedSpace !== 'ALL' && m.primarySpace !== selectedSpace) return false;
    if (selectedOwner !== 'ALL' && m.assignedOwner !== selectedOwner) return false;
    if (selectedStateFilter !== 'ALL' && c.key !== selectedStateFilter) return false;
    if (commercialSignalOnly && (!m.commercialSignal || !m.commercialSignal.flagged)) return false;

    return true;
  });

  return (
    <div className="space-y-4">

      {/* Control Bar */}
      <div className="card-enterprise p-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <h2 className="text-base font-bold text-white tracking-tight">
              {activeTab === 'overview' && 'All Members Directory'}
              {activeTab === 'all' && 'All Members Directory'}
              {activeTab === 'followups' && 'Pending Follow-up Action Items'}
              {activeTab === 'newly_joined' && 'Newly Joined Onboarding Cohort'}
              {activeTab === 'highly_active' && 'Highly Active Community Champions'}
              {activeTab === 'at_risk_dormant' && 'At Risk & Dormant Members'}
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold border border-slate-700">
              {filtered.length} showing
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto text-xs">

            {/* Space Dropdown */}
            <select
              value={selectedSpace}
              onChange={(e) => setSelectedSpace(e.target.value)}
              className="bg-slate-900 text-slate-200 border border-slate-700 rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-medium"
            >
              <option value="ALL">All FoF Spaces</option>
              {FOF_SPACES.map(sp => (
                <option key={sp} value={sp}>{sp}</option>
              ))}
            </select>

            {/* Owner Dropdown */}
            <select
              value={selectedOwner}
              onChange={(e) => setSelectedOwner(e.target.value)}
              className="bg-slate-900 text-slate-200 border border-slate-700 rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-medium"
            >
              <option value="ALL">All Assigned Owners</option>
              {TEAM_OWNERS.map(ow => (
                <option key={ow} value={ow}>{ow}</option>
              ))}
            </select>

            {/* State Filter */}
            <select
              value={selectedStateFilter}
              onChange={(e) => setSelectedStateFilter(e.target.value)}
              className="bg-slate-900 text-slate-200 border border-slate-700 rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-medium"
            >
              <option value="ALL">All Activity States</option>
              <option value="newly_joined">Newly Joined</option>
              <option value="active">Active</option>
              <option value="highly_active">Highly Active</option>
              <option value="at_risk">At Risk</option>
              <option value="dormant">Dormant</option>
            </select>

            {/* Commercial Signals Filter Toggle */}
            <button
              onClick={() => setCommercialSignalOnly(!commercialSignalOnly)}
              className={`px-3 py-1.5 rounded-lg border font-semibold transition-colors flex items-center gap-1.5 ${commercialSignalOnly
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                  : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-slate-200'
                }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Commercial Signals</span>
            </button>

          </div>

        </div>
      </div>

      {/* Enterprise Data Table */}
      <div className="card-enterprise overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">

            <thead>
              <tr className="bg-slate-900/90 border-b border-slate-800 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-3.5 px-4">Member Name & Role</th>
                <th className="py-3.5 px-4">Activity State</th>
                <th className="py-3.5 px-4">FoF Primary Space</th>
                <th className="py-3.5 px-4">Assigned Owner</th>
                <th className="py-3.5 px-4">Next Action & Due Date</th>
                <th className="py-3.5 px-4 text-center">Activities</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800/60">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-slate-400">
                    <p className="text-sm font-medium">No member records match the selected filters.</p>
                    <button
                      onClick={() => {
                        setSelectedSpace('ALL');
                        setSelectedOwner('ALL');
                        setSelectedStateFilter('ALL');
                        setCommercialSignalOnly(false);
                        setSearchQuery('');
                      }}
                      className="mt-2 text-xs text-indigo-400 hover:underline font-semibold"
                    >
                      Reset all filters
                    </button>
                  </td>
                </tr>
              ) : (
                filtered.map(({ member: m, classification: c }) => {
                  const hasFollowup = m.nextAction && m.nextAction.trim().length > 0;
                  const isCommercial = m.commercialSignal && m.commercialSignal.flagged;

                  return (
                    <tr
                      key={m.id}
                      className="hover:bg-slate-800/40 transition-colors cursor-pointer group"
                      onClick={() => onSelectMember(m.id)}
                    >

                      {/* Member Info */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={m.avatar}
                            alt={m.name}
                            className="w-9 h-9 rounded-full object-cover border border-slate-700 shadow-sm shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white group-hover:text-indigo-400 transition-colors">
                                {m.name}
                              </span>
                              {isCommercial && (
                                <span
                                  className="p-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30"
                                  title={`Commercial Signal: ${m.commercialSignal.notes}`}
                                >
                                  <ShieldAlert className="w-3 h-3" />
                                </span>
                              )}
                            </div>
                            <p className="text-slate-400 text-[11px] font-medium">{m.role} &bull; <span className="text-slate-200">{m.company}</span></p>
                          </div>
                        </div>
                      </td>

                      {/* State Badge with Hover Rule Tooltip */}
                      <td className="py-3.5 px-4">
                        <div className="relative group/tooltip inline-block">
                          <span className={`badge border ${c.badgeColor}`}>
                            {c.state}
                          </span>

                          <div className="absolute left-0 top-full mt-1.5 hidden group-hover/tooltip:block z-30 w-60 p-3 rounded-lg bg-slate-900 border border-slate-700 shadow-2xl text-[11px] text-slate-300 pointer-events-none">
                            <p className="font-bold text-white mb-1">{c.ruleCode}</p>
                            <p className="leading-relaxed">{c.ruleSummary}</p>
                          </div>
                        </div>
                      </td>

                      {/* Primary Space */}
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-medium">
                          {m.primarySpace}
                        </span>
                      </td>

                      {/* Assigned Owner */}
                      <td className="py-3.5 px-4">
                        <span className="text-slate-200 font-semibold flex items-center gap-1.5">
                          <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
                          {m.assignedOwner}
                        </span>
                      </td>

                      {/* Next Action & Due Date */}
                      <td className="py-3.5 px-4 max-w-xs">
                        {hasFollowup ? (
                          <div className="space-y-1">
                            <p className="text-slate-200 line-clamp-1 font-medium">{m.nextAction}</p>
                            {m.nextActionDueDate && (
                              <span className="inline-flex items-center gap-1 text-[10px] text-amber-400 font-semibold">
                                <Clock className="w-3 h-3" />
                                Due: {new Date(m.nextActionDueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-slate-500 italic">No pending action</span>
                        )}
                      </td>

                      {/* Activity Count */}
                      <td className="py-3.5 px-4 text-center">
                        <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-200 font-mono font-bold border border-slate-700">
                          {(m.activities || []).length}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onLogActivity(m.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-400 border border-slate-700"
                            title="Log Activity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => onEditMember(m)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                            title="Edit Member Profile"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => onSelectMember(m.id)}
                            className="btn-ghost text-[11px] py-1 px-2 text-indigo-300 font-semibold"
                          >
                            <span>Details</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
