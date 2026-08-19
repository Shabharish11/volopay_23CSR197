import React, { useState } from 'react';
import { X, UserPlus, Save } from 'lucide-react';
import { FOF_SPACES, TEAM_OWNERS } from '../data/initialMembers';

export default function AddMemberModal({ memberToEdit, onClose, onSaveMember }) {
  const isEdit = !!memberToEdit;

  const [name, setName] = useState(isEdit ? memberToEdit.name : '');
  const [role, setRole] = useState(isEdit ? memberToEdit.role : '');
  const [company, setCompany] = useState(isEdit ? memberToEdit.company : '');
  const [email, setEmail] = useState(isEdit ? memberToEdit.email || '' : '');
  const [linkedin, setLinkedin] = useState(isEdit ? memberToEdit.linkedin || '' : '');
  const [avatar, setAvatar] = useState(isEdit ? memberToEdit.avatar || '' : '');
  const [joinedDate, setJoinedDate] = useState(isEdit ? memberToEdit.joinedDate : '2026-08-19');
  const [primarySpace, setPrimarySpace] = useState(isEdit ? memberToEdit.primarySpace : FOF_SPACES[0]);
  const [assignedOwner, setAssignedOwner] = useState(isEdit ? memberToEdit.assignedOwner : TEAM_OWNERS[0]);
  const [nextAction, setNextAction] = useState(isEdit ? memberToEdit.nextAction || '' : '');
  const [nextActionDueDate, setNextActionDueDate] = useState(isEdit ? memberToEdit.nextActionDueDate || '' : '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !company.trim()) return;

    const defaultAvatar = avatar.trim() !== '' 
      ? avatar.trim() 
      : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';

    const memberData = {
      id: isEdit ? memberToEdit.id : `fof-m-${Date.now()}`,
      name: name.trim(),
      role: role.trim(),
      company: company.trim(),
      email: email.trim(),
      linkedin: linkedin.trim(),
      avatar: defaultAvatar,
      joinedDate,
      primarySpace,
      secondarySpaces: isEdit ? memberToEdit.secondarySpaces : [FOF_SPACES[1]],
      assignedOwner,
      nextAction: nextAction.trim(),
      nextActionDueDate,
      commercialSignal: isEdit ? memberToEdit.commercialSignal : { flagged: false, notes: null, detectedDate: null },
      activities: isEdit ? memberToEdit.activities : []
    };

    onSaveMember(memberData);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content max-w-lg p-6 space-y-5 relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white tracking-tight">
                {isEdit ? 'Edit Member Profile' : 'Add New FoF Community Member'}
              </h2>
              <p className="text-xs text-gray-400">Manage member information and assigned owner</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white rounded-lg bg-gray-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Name & Company */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-300 font-semibold block mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jane Doe"
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-gray-300 font-semibold block mb-1">Company / Org *</label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Acme Finance"
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Role & Email */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-300 font-semibold block mb-1">Role / Title</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Head of FP&A"
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-gray-300 font-semibold block mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@acme.com"
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Joined Date & Space */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-300 font-semibold block mb-1">Joined Date</label>
              <input
                type="date"
                value={joinedDate}
                onChange={(e) => setJoinedDate(e.target.value)}
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-gray-300 font-semibold block mb-1">Primary FoF Space</label>
              <select
                value={primarySpace}
                onChange={(e) => setPrimarySpace(e.target.value)}
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              >
                {FOF_SPACES.map(sp => (
                  <option key={sp} value={sp}>{sp}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Owner & LinkedIn */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-300 font-semibold block mb-1">Assigned Owner</label>
              <select
                value={assignedOwner}
                onChange={(e) => setAssignedOwner(e.target.value)}
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              >
                {TEAM_OWNERS.map(ow => (
                  <option key={ow} value={ow}>{ow}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-gray-300 font-semibold block mb-1">LinkedIn Profile URL</label>
              <input
                type="url"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                placeholder="https://linkedin.com/in/..."
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Next Action & Due Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-300 font-semibold block mb-1">Next Action Step</label>
              <input
                type="text"
                value={nextAction}
                onChange={(e) => setNextAction(e.target.value)}
                placeholder="e.g. Send welcome touch..."
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-gray-300 font-semibold block mb-1">Action Due Date</label>
              <input
                type="date"
                value={nextActionDueDate}
                onChange={(e) => setNextActionDueDate(e.target.value)}
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
            <button type="button" onClick={onClose} className="btn-secondary text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              <Save className="w-3.5 h-3.5" />
              <span>{isEdit ? 'Update Profile' : 'Add Member'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
