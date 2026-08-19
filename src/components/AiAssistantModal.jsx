import React, { useState } from 'react';
import { X, Sparkles, Copy, Check, ShieldAlert, ArrowRight, BookOpen, MessageSquare, UserCheck } from 'lucide-react';
import { FOF_SPACES } from '../data/initialMembers';

export default function AiAssistantModal({
  members,
  preselectedMember,
  onClose,
  onApplyNextAction
}) {
  const [selectedMemberId, setSelectedMemberId] = useState(
    preselectedMember ? preselectedMember.id : (members[0] ? members[0].id : '')
  );
  const [actionMode, setActionMode] = useState('SUMMARY');
  const [copied, setCopied] = useState(false);
  const [applied, setApplied] = useState(false);

  const activeMember = members.find(m => m.id === selectedMemberId) || members[0];

  if (!activeMember) return null;

  // Generate simulated AI outputs based on mode and member state
  const generateAiOutput = () => {
    const activities = activeMember.activities || [];
    const space = activeMember.primarySpace || "Tools & Systems";
    const name = activeMember.name;
    const role = activeMember.role;
    const company = activeMember.company;

    if (actionMode === 'SUMMARY') {
      return {
        title: `AI Activity Summary for ${name}`,
        content: `${name} (${role} at ${company}) joined Friends of Finance on ${new Date(activeMember.joinedDate).toLocaleDateString()}. Across ${activities.length} recorded activities, their primary space of interaction is ${space}.\n\nKey Highlights:\n- Recent focus: ${activities[0] ? activities[0].title : 'Initial community onboarding'}\n- Primary contribution: Practical operational insights and peer Q&A in ${space}.\n- Overall posture: Highly valuable practitioner voice with strong potential for community co-creation.`,
        suggestedNextAction: `Invite ${name} to co-author or review an operational guide in ${space}.`
      };
    }

    if (actionMode === 'PEER_INTRO') {
      return {
        title: `AI Peer Introduction & Space Recommendation`,
        content: `Recommended FoF Space: ${space}\n\nSuggested Peer Connections:\n1. Michael Foster (AP Lead at CloudScale Inc) - Shares operational process focus in ${space}.\n2. Harshit Dusad (Controller & FP&A Leader) - Great match for joint discussions on systems and budgeting workflows.\n\nIntro Framing Rationale:\n${name}'s recent activity in ${space} mirrors topics currently being discussed by Michael and Harshit. Connecting them in a focused thread will accelerate peer-to-peer learning without admin overhead.`,
        suggestedNextAction: `Tag ${name} and Michael Foster in the pinned '${space}' discussion thread.`
      };
    }

    if (actionMode === 'ACTIVATION_DRAFT') {
      return {
        title: `Personalised Activation Draft for ${name}`,
        content: `Subject: Peer thoughts on ${space} from Friends of Finance\n\nHi ${name.split(' ')[0]},\n\nI was reviewing recent practitioner discussions in our '${space}' space and noticed your work at ${company}.\n\nWe recently had a thread on operational workflows where several members shared how they handle month-end close bottlenecks. Given your background as ${role}, I'd love to invite your perspective on this topic:\n\n[Link to ${space} Thread]\n\nNo pressure at all — we exist so finance leaders never have to solve these problems alone!\n\nBest,\n${activeMember.assignedOwner || 'Kash G'} | Friends of Finance Team`,
        suggestedNextAction: `Send activation message via email or LinkedIn follow-up.`
      };
    }

    if (actionMode === 'NEXT_STEP') {
      return {
        title: `Recommended Strategic Next Step`,
        content: `Based on ${name}'s activity patterns and primary space (${space}):\n\n1. Priority Level: High\n2. Next Action Step: Touch base regarding recent discussion in ${space} and share relevant FoF resource template.\n3. Community Owner: ${activeMember.assignedOwner || 'Kash G'}\n4. Estimated Value: High practitioner relevance; strengthens peer learning ecosystem.`,
        suggestedNextAction: `Touch base regarding recent discussion in ${space} and share relevant FoF template.`
      };
    }
  };

  const output = generateAiOutput();

  const handleCopy = () => {
    navigator.clipboard.writeText(output.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApply = () => {
    if (onApplyNextAction && output.suggestedNextAction) {
      onApplyNextAction(activeMember.id, output.suggestedNextAction);
      setApplied(true);
      setTimeout(() => setApplied(false), 2000);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content max-w-2xl p-6 space-y-5 relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white shadow-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-extrabold text-white tracking-tight">AI Community Assistant</h2>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Simulated Engine
                </span>
              </div>
              <p className="text-xs text-gray-400">Summaries, peer intros, activation drafts & recommendations</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white rounded-lg bg-gray-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Member Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-gray-300 block mb-1">Target Member</label>
            <select
              value={selectedMemberId}
              onChange={(e) => setSelectedMemberId(e.target.value)}
              className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 text-xs focus:border-indigo-500"
            >
              {members.map(m => (
                <option key={m.id} value={m.id}>{m.name} - {m.role} ({m.company})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 block mb-1">AI Assistant Action Mode</label>
            <select
              value={actionMode}
              onChange={(e) => setActionMode(e.target.value)}
              className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 text-xs focus:border-indigo-500"
            >
              <option value="SUMMARY">Summarise Member Activity History</option>
              <option value="PEER_INTRO">Suggest Peer Introductions & FoF Space</option>
              <option value="ACTIVATION_DRAFT">Draft Personalised Activation Message</option>
              <option value="NEXT_STEP">Recommend Strategic Next Step</option>
            </select>
          </div>
        </div>

        {/* AI Output Display Box */}
        <div className="p-4 rounded-xl bg-gray-900 border border-indigo-500/30 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              {output.title}
            </h3>
            <button
              onClick={handleCopy}
              className="btn-ghost text-xs py-1 px-2.5 text-indigo-300 hover:bg-indigo-500/10"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy text'}</span>
            </button>
          </div>

          <pre className="text-xs text-gray-200 whitespace-pre-wrap font-sans leading-relaxed bg-black/40 p-3 rounded-lg border border-white/5 max-h-56 overflow-y-auto">
            {output.content}
          </pre>

          {output.suggestedNextAction && (
            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
              <span className="text-gray-400 truncate max-w-sm">
                <strong>Suggested Next Action:</strong> {output.suggestedNextAction}
              </span>
              <button
                onClick={handleApply}
                className="btn-primary text-xs py-1 px-3 shrink-0"
              >
                {applied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <ArrowRight className="w-3.5 h-3.5" />}
                <span>{applied ? 'Applied to Record!' : 'Apply Action'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Explicit Ethical Safeguards Notice Banner */}
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs space-y-1">
          <div className="flex items-center gap-2 text-amber-300 font-bold">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            <span>AI Safeguards & Ethical Rules Enforced</span>
          </div>
          <p className="text-[11px] text-gray-300 leading-normal">
            &bull; AI outputs are <strong>recommendations only</strong> and require human community manager review before sending.<br />
            &bull; AI <strong>never auto-sends messages</strong> or invents fake member activity.<br />
            &bull; Community engagement is strictly separated from commercial sales intent.
          </p>
        </div>

      </div>
    </div>
  );
}
