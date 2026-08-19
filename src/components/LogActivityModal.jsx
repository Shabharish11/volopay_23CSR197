import React, { useState } from 'react';
import { X, Plus, BookOpen, Calendar, ShieldAlert } from 'lucide-react';
import { FOF_SPACES } from '../data/initialMembers';

export default function LogActivityModal({
  members,
  preselectedMemberId,
  onClose,
  onSaveActivity
}) {
  const [memberId, setMemberId] = useState(preselectedMemberId || (members[0] ? members[0].id : ''));
  const [type, setType] = useState('Post');
  const [space, setSpace] = useState(FOF_SPACES[0]);
  const [date, setDate] = useState('2026-08-19');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isCommercial, setIsCommercial] = useState(false);
  const [commercialNotes, setCommercialNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const newActivity = {
      id: `act-${Date.now()}`,
      date: new Date(date).toISOString(),
      type,
      space,
      title: title.trim(),
      content: content.trim(),
      likes: 0,
      comments: 0
    };

    onSaveActivity(memberId, newActivity, isCommercial ? { flagged: true, notes: commercialNotes, detectedDate: date } : null);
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
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white tracking-tight">Record Member Activity</h2>
              <p className="text-xs text-gray-400">Log posts, comments or interactions in FoF spaces</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white rounded-lg bg-gray-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Member Selection */}
          <div>
            <label className="text-gray-300 font-semibold block mb-1">Select Member</label>
            <select
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
              className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
            >
              {members.map(m => (
                <option key={m.id} value={m.id}>{m.name} ({m.company})</option>
              ))}
            </select>
          </div>

          {/* Grid: Type & Space */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-300 font-semibold block mb-1">Activity Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              >
                <option value="Post">Post / Thread</option>
                <option value="Comment">Comment / Reply</option>
                <option value="Introduction">Introduction</option>
                <option value="Peer Intro">Peer Introduction</option>
                <option value="Event">Event Attendance</option>
              </select>
            </div>

            <div>
              <label className="text-gray-300 font-semibold block mb-1">FoF Space</label>
              <select
                value={space}
                onChange={(e) => setSpace(e.target.value)}
                className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
              >
                {FOF_SPACES.map(sp => (
                  <option key={sp} value={sp}>{sp}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Date Picker */}
          <div>
            <label className="text-gray-300 font-semibold block mb-1">Activity Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
            />
          </div>

          {/* Title */}
          <div>
            <label className="text-gray-300 font-semibold block mb-1">Title / Headline</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Collaborative FP&A forecasting technique..."
              className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
            />
          </div>

          {/* Content */}
          <div>
            <label className="text-gray-300 font-semibold block mb-1">Content / Excerpt</label>
            <textarea
              required
              rows="3"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Summary of post or comment content..."
              className="w-full bg-gray-900 text-white rounded-lg border border-white/10 p-2.5 focus:border-indigo-500"
            />
          </div>

          {/* Commercial Signal Toggle */}
          <div className="p-3 rounded-lg bg-gray-900/80 border border-amber-500/20 space-y-2">
            <label className="flex items-center gap-2 text-amber-300 font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={isCommercial}
                onChange={(e) => setIsCommercial(e.target.checked)}
                className="rounded border-amber-500 text-amber-500 focus:ring-amber-500"
              />
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Flag as Commercial Signal</span>
            </label>

            {isCommercial && (
              <input
                type="text"
                value={commercialNotes}
                onChange={(e) => setCommercialNotes(e.target.value)}
                placeholder="Describe commercial intent (e.g. requested vendor recommendation)..."
                className="w-full bg-gray-800 text-white rounded border border-white/10 p-2 text-xs"
              />
            )}
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
            <button type="button" onClick={onClose} className="btn-secondary text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Save Activity
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
