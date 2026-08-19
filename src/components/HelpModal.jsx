import React from 'react';
import { X, HelpCircle, BookOpen, ShieldAlert, Zap, CheckCircle, Code, Play } from 'lucide-react';

export default function HelpModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content max-w-3xl p-6 space-y-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white tracking-tight">CRM Guide & Operating Rules</h2>
              <p className="text-xs text-gray-400">Assignment documentation: Tool stack, activity rules, AI safeguards & testing guide</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white rounded-lg bg-gray-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 1. Tool Used */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
            <Code className="w-4 h-4 text-indigo-400" />
            1. Technology Stack & Implementation
          </h3>
          <div className="p-3.5 rounded-xl bg-gray-900 border border-white/10 text-xs text-gray-300 space-y-1.5 leading-relaxed">
            <p>
              This CRM is custom built as a single-page web application using <strong>React 18</strong>, <strong>Vite</strong>, <strong>Lucide React Icons</strong>, and a custom CSS Design System with dark mode glassmorphism aesthetics.
            </p>
            <p>
              All member records, activities, next actions, and state modifications persist dynamically using browser <strong>LocalStorage</strong>, with a single-click <em>Reset Demo Data</em> option to restore baseline data anytime.
            </p>
          </div>
        </div>

        {/* 2. Activity-State Rules */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-purple-400" />
            2. Activity-State Classification Rules
          </h3>
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left text-xs bg-gray-900">
              <thead>
                <tr className="bg-gray-800 text-gray-300 border-b border-white/10 font-semibold">
                  <th className="py-2.5 px-3">State</th>
                  <th className="py-2.5 px-3">Trigger Condition</th>
                  <th className="py-2.5 px-3">Community Manager Goal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                <tr>
                  <td className="py-2.5 px-3 font-bold text-blue-400">Newly Joined</td>
                  <td className="py-2.5 px-3 font-mono text-[11px]">Joined &le; 14 days ago AND total activities &le; 2</td>
                  <td className="py-2.5 px-3">Send onboarding welcome & guide to primary space</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-emerald-400">Active</td>
                  <td className="py-2.5 px-3 font-mono text-[11px]">&ge; 3 activities total AND &ge; 1 activity in last 14 days</td>
                  <td className="py-2.5 px-3">Maintain steady engagement & tag in peer threads</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-purple-400">Highly Active</td>
                  <td className="py-2.5 px-3 font-mono text-[11px]">&ge; 7 total activities OR &ge; 2 core-space posts in last 30d</td>
                  <td className="py-2.5 px-3">Nominate for member spotlights / guest contributions</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-amber-400">At Risk</td>
                  <td className="py-2.5 px-3 font-mono text-[11px]">No activity in the last 15 to 30 days</td>
                  <td className="py-2.5 px-3">Send targeted check-in referencing their primary space</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-slate-400">Dormant</td>
                  <td className="py-2.5 px-3 font-mono text-[11px]">No recorded activity for &gt; 30 days</td>
                  <td className="py-2.5 px-3">Initiate re-engagement email with high-value roundup</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. AI Feature & Safeguards */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            3. AI Assistant & Ethical Safeguards
          </h3>
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-gray-200 space-y-2 leading-relaxed">
            <p>
              The CRM includes an interactive AI Assistant supporting 4 modes: Activity Summariser, Peer Introduction Recommender, Personalised Activation Drafter, and Strategic Next Step Recommender.
            </p>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1 text-[11px]">
              <p className="font-bold text-amber-300">Mandatory Safeguards Enforced:</p>
              <p>&bull; <strong>No Auto-Messaging:</strong> All AI outputs are drafts requiring human review and approval.</p>
              <p>&bull; <strong>No Commercial Conflation:</strong> Commercial intent signals (e.g., asking for software vendor recommendations) are tracked separately and NEVER inflate community activity scores.</p>
            </div>
          </div>
        </div>

        {/* 4. Testing Steps */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
            <Play className="w-4 h-4 text-emerald-400" />
            4. Step-by-Step Testing Workflow for Reviewers
          </h3>
          <ol className="p-3.5 rounded-xl bg-gray-900 border border-white/10 text-xs text-gray-300 space-y-2 list-decimal list-inside leading-relaxed">
            <li><strong>Test View Filtering:</strong> Click the tab buttons (<em>Follow-ups Due</em>, <em>Newly Joined</em>, <em>Highly Active</em>, <em>At Risk & Dormant</em>) to test filtered list views.</li>
            <li><strong>Test Member Detail & State Rule:</strong> Click on <strong>Paul Barnhurst</strong> to view his member drawer, state classification rule trigger, and commercial signal flag.</li>
            <li><strong>Test Activity Logging & Dynamic Re-classification:</strong> Click <em>Log Activity</em> on a member and add 3 posts. Observe how their state automatically updates (e.g. from Active to Highly Active).</li>
            <li><strong>Test AI Assistant:</strong> Click <em>AI Actions</em> in the top header, pick a member, select <em>Draft Activation Message</em>, copy the text, or click <em>Apply Action</em> to update the member's record.</li>
            <li><strong>Test Reset:</strong> Click the refresh icon in the header to reset all data back to the default baseline state.</li>
          </ol>
        </div>

      </div>
    </div>
  );
}
