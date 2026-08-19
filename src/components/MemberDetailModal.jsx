import React, { useState } from 'react';
import {
  X,
  Linkedin,
  Mail,
  Calendar,
  UserCheck,
  Clock,
  ShieldAlert,
  Sparkles,
  Plus,
  Edit,
  CheckCircle,
  BookOpen,
  MessageSquare,
  Flame,
  AlertTriangle,
  Award
} from 'lucide-react';
import { TEAM_OWNERS } from '../data/initialMembers';

export default function MemberDetailModal({
  member,
  classification,
  onClose,
  onUpdateMember,
  onLogActivity,
  onTriggerAiAction
}) {
  if (!member) return null;

  const [isEditingAction, setIsEditingAction] = useState(false);
  const [nextActionText, setNextActionText] = useState(member.nextAction || '');
  const [dueDateText, setDueDateText] = useState(member.nextActionDueDate || '');
  const [ownerText, setOwnerText] = useState(member.assignedOwner || 'Kash G');

  const handleSaveAction = (e) => {
    e.preventDefault();
    onUpdateMember({
      ...member,
      nextAction: nextActionText,
      nextActionDueDate: dueDateText,
      assignedOwner: ownerText
    });
    setIsEditingAction(false);
  };

  const activities = (member.activities || []).sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content max-w-4xl p-6 space-y-6 relative"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Member Profile Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-4">
            <img
              src={member.avatar}
              alt={member.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500/40 shadow-lg"
            />
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-extrabold text-white tracking-tight">{member.name}</h2>
                <span className={`badge border ${classification.badgeColor}`}>
                  {classification.state}
                </span>
              </div>

              <p className="text-sm text-gray-300 font-medium mt-0.5">
                {member.role} &bull; <span className="text-indigo-400 font-semibold">{member.company}</span>
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mt-2">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-500" />
                  Joined {new Date(member.joinedDate).toLocaleDateString()}
                </span>
                {member.email && (
                  <a href={`mailto:${member.email}`} className="flex items-center gap-1 hover:text-indigo-300">
                    <Mail className="w-3.5 h-3.5 text-gray-500" />
                    {member.email}
                  </a>
                )}
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-indigo-300">
                    <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                    LinkedIn Profile
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* AI Trigger Button */}
          <button
            onClick={() => onTriggerAiAction(member)}
            className="btn-primary text-xs"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>AI Assistant Action</span>
          </button>
        </div>

        {/* Rule Trigger & Recommendation Banner */}
        <div className="p-4 rounded-xl bg-gray-900/90 border border-indigo-500/30 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-4 h-4 text-indigo-400" />
              Activity State Rule Trigger: {classification.ruleCode}
            </span>
            <span className="text-[11px] text-gray-400">Score Priority: #{classification.priority}</span>
          </div>

          <p className="text-xs text-gray-200">
            <strong className="text-white">Rule Logic:</strong> {classification.ruleSummary}
          </p>

          <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-indigo-400 shrink-0" />
            <span><strong>Recommended Action:</strong> {classification.recommendedAction}</span>
          </div>
        </div>

        {/* Two Column Section: Next Action & FoF Space Alignment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Owner & Next Action Management */}
          <div className="p-4 rounded-xl bg-gray-900/60 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-indigo-400" />
                Assigned Owner & Action
              </h3>
              {!isEditingAction && (
                <button
                  onClick={() => setIsEditingAction(true)}
                  className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
                >
                  <Edit className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              )}
            </div>

            {isEditingAction ? (
              <form onSubmit={handleSaveAction} className="space-y-3 pt-1">
                <div>
                  <label className="text-[11px] text-gray-400 block mb-1">Community Manager Owner</label>
                  <select
                    value={ownerText}
                    onChange={(e) => setOwnerText(e.target.value)}
                    className="w-full text-xs bg-gray-800 text-white rounded border border-white/10 p-2"
                  >
                    {TEAM_OWNERS.map(ow => (
                      <option key={ow} value={ow}>{ow}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] text-gray-400 block mb-1">Next Action Description</label>
                  <textarea
                    value={nextActionText}
                    onChange={(e) => setNextActionText(e.target.value)}
                    rows="2"
                    placeholder="Enter next action step..."
                    className="w-full text-xs bg-gray-800 text-white rounded border border-white/10 p-2 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-gray-400 block mb-1">Action Due Date</label>
                  <input
                    type="date"
                    value={dueDateText}
                    onChange={(e) => setDueDateText(e.target.value)}
                    className="w-full text-xs bg-gray-800 text-white rounded border border-white/10 p-2"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button type="submit" className="btn-primary text-xs py-1 px-3">
                    Save Action
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditingAction(false)}
                    className="btn-secondary text-xs py-1 px-3"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Assigned Owner:</span>
                  <span className="font-semibold text-white bg-white/10 px-2 py-0.5 rounded">
                    {member.assignedOwner || 'Unassigned'}
                  </span>
                </div>

                <div>
                  <span className="text-gray-400 block mb-1">Next Action Step:</span>
                  <p className="p-2.5 rounded-lg bg-gray-800/80 text-gray-200 border border-white/5 font-medium">
                    {member.nextAction || 'No pending action step set.'}
                  </p>
                </div>

                {member.nextActionDueDate && (
                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span className="text-gray-400">Target Completion Date:</span>
                    <span className="text-amber-400 font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(member.nextActionDueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* FoF Space & Commercial Signal */}
          <div className="space-y-4">

            {/* Primary & Secondary FoF Spaces */}
            <div className="p-4 rounded-xl bg-gray-900/60 border border-white/10 space-y-2">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                Friends of Finance Space Alignment
              </h3>

              <div className="space-y-2 pt-1 text-xs">
                <div>
                  <span className="text-gray-400 block text-[11px] mb-1">Primary Community Space:</span>
                  <span className="inline-block px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-bold">
                    {member.primarySpace}
                  </span>
                </div>

                {member.secondarySpaces && member.secondarySpaces.length > 0 && (
                  <div>
                    <span className="text-gray-400 block text-[11px] mb-1">Secondary Space Interests:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {member.secondarySpaces.map(sp => (
                        <span key={sp} className="px-2 py-0.5 rounded bg-gray-800 text-gray-300 border border-white/5 text-[11px]">
                          {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Commercial Signal Safeguard Card */}
            <div className={`p-4 rounded-xl border space-y-2 ${member.commercialSignal && member.commercialSignal.flagged
                ? 'bg-amber-500/10 border-amber-500/30'
                : 'bg-gray-900/40 border-white/5'
              }`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 text-amber-300">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  Commercial Signal Status
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold">
                  {member.commercialSignal && member.commercialSignal.flagged ? 'FLAGGED' : 'NONE DETECTED'}
                </span>
              </div>

              {member.commercialSignal && member.commercialSignal.flagged ? (
                <div className="space-y-1.5 text-xs">
                  <p className="text-amber-200">
                    <strong>Note:</strong> {member.commercialSignal.notes}
                  </p>
                  <p className="text-[10px] text-gray-400 italic">
                    *Safeguard Notice: Commercial signals are kept separate from the member's activity score. Never treat community engagement as automated buying intent. Human review required.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-gray-400">
                  No active commercial buying signals recorded for this member.
                </p>
              )}
            </div>

          </div>

        </div>

        {/* Activity Timeline Section */}
        <div className="space-y-4 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                <span>Member Activity History Log</span>
              </h3>
              <p className="text-xs text-gray-400">{activities.length} total activities recorded</p>
            </div>

            <button
              onClick={() => onLogActivity(member.id)}
              className="btn-secondary text-xs py-1.5 px-3"
            >
              <Plus className="w-3.5 h-3.5 text-indigo-400" />
              <span>Log Activity</span>
            </button>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {activities.length === 0 ? (
              <div className="p-6 text-center text-gray-400 text-xs bg-gray-900/40 rounded-xl border border-white/5">
                No activity records logged for this member yet.
              </div>
            ) : (
              activities.map(act => (
                <div
                  key={act.id}
                  className="p-3.5 rounded-xl bg-gray-900/80 border border-white/5 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                        {act.space}
                      </span>
                      <span className="text-gray-400 font-medium uppercase text-[10px]">
                        {act.type}
                      </span>
                    </div>
                    <span className="text-gray-400 text-[11px]">
                      {new Date(act.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-white">{act.title}</h4>
                  <p className="text-xs text-gray-300 leading-relaxed">{act.content}</p>

                  <div className="flex items-center gap-4 text-[11px] text-gray-400 pt-1">
                    <span>👍 {act.likes || 0} Likes</span>
                    <span>💬 {act.comments || 0} Comments</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
