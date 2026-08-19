import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import MemberList from './components/MemberList';
import MemberDetailModal from './components/MemberDetailModal';
import AddMemberModal from './components/AddMemberModal';
import LogActivityModal from './components/LogActivityModal';
import AiAssistantModal from './components/AiAssistantModal';
import HelpModal from './components/HelpModal';

import { INITIAL_MEMBERS } from './data/initialMembers';
import { classifyMemberState } from './utils/rulesEngine';

const LOCAL_STORAGE_KEY = 'fof_crm_members_v1';

export default function App() {
  // Load initial state from LocalStorage or default dataset
  const [members, setMembers] = useState(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse local storage', e);
      }
    }
    return INITIAL_MEMBERS;
  });

  // Save to LocalStorage on change
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(members));
  }, [members]);

  // Active View & Search state
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal States
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [memberToEdit, setMemberToEdit] = useState(null);
  const [isLogActivityOpen, setIsLogActivityOpen] = useState(false);
  const [preselectedActivityMemberId, setPreselectedActivityMemberId] = useState(null);
  const [isAiHubOpen, setIsAiHubOpen] = useState(false);
  const [preselectedAiMember, setPreselectedAiMember] = useState(null);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Compute Rule-Based Classifications for all members
  const classifiedMembers = members.map(m => ({
    member: m,
    classification: classifyMemberState(m)
  }));

  // Aggregate Counts for Header Badges
  const memberCounts = {
    total: members.length,
    followups: members.filter(m => m.nextAction && m.nextAction.trim().length > 0).length,
    newlyJoined: classifiedMembers.filter(m => m.classification.key === 'newly_joined').length,
    highlyActive: classifiedMembers.filter(m => m.classification.key === 'highly_active').length,
    atRisk: classifiedMembers.filter(m => m.classification.key === 'at_risk').length,
    dormant: classifiedMembers.filter(m => m.classification.key === 'dormant').length
  };

  // Handlers
  const handleSaveMember = (memberData) => {
    setMembers(prev => {
      const exists = prev.some(m => m.id === memberData.id);
      if (exists) {
        return prev.map(m => m.id === memberData.id ? memberData : m);
      } else {
        return [memberData, ...prev];
      }
    });
  };

  const handleSaveActivity = (memberId, activity, commercialSignal) => {
    setMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        const updatedActivities = [activity, ...(m.activities || [])];
        let updatedCommercial = m.commercialSignal;
        if (commercialSignal) {
          updatedCommercial = commercialSignal;
        }
        return {
          ...m,
          activities: updatedActivities,
          commercialSignal: updatedCommercial
        };
      }
      return m;
    }));
  };

  const handleApplyAiNextAction = (memberId, actionText) => {
    setMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        return {
          ...m,
          nextAction: actionText,
          nextActionDueDate: '2026-08-22'
        };
      }
      return m;
    }));
  };

  const handleResetData = () => {
    if (window.confirm('Reset CRM dataset back to default 16 baseline members?')) {
      setMembers(INITIAL_MEMBERS);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  const selectedMemberData = members.find(m => m.id === selectedMemberId);
  const selectedMemberClassification = selectedMemberData ? classifyMemberState(selectedMemberData) : null;

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-100 flex flex-col font-sans">

      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenAddMember={() => { setMemberToEdit(null); setIsAddMemberOpen(true); }}
        onOpenAiHub={() => { setPreselectedAiMember(null); setIsAiHubOpen(true); }}
        onOpenHelp={() => setIsHelpOpen(true)}
        onResetData={handleResetData}
        memberCounts={memberCounts}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6">

        {activeTab === 'overview' && (
          <Dashboard
            members={members}
            classifiedMembers={classifiedMembers}
            onSelectMember={(id) => setSelectedMemberId(id)}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab !== 'overview' && (
          <MemberList
            classifiedMembers={classifiedMembers}
            onSelectMember={(id) => setSelectedMemberId(id)}
            onLogActivity={(id) => {
              setPreselectedActivityMemberId(id);
              setIsLogActivityOpen(true);
            }}
            onEditMember={(m) => {
              setMemberToEdit(m);
              setIsAddMemberOpen(true);
            }}
            activeTab={activeTab}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

      </main>

      {/* Modals */}

      {/* Member Detail Drawer Modal */}
      {selectedMemberId && selectedMemberData && (
        <MemberDetailModal
          member={selectedMemberData}
          classification={selectedMemberClassification}
          onClose={() => setSelectedMemberId(null)}
          onUpdateMember={handleSaveMember}
          onLogActivity={(id) => {
            setPreselectedActivityMemberId(id);
            setIsLogActivityOpen(true);
          }}
          onTriggerAiAction={(m) => {
            setPreselectedAiMember(m);
            setIsAiHubOpen(true);
          }}
        />
      )}

      {/* Add / Edit Member Modal */}
      {isAddMemberOpen && (
        <AddMemberModal
          memberToEdit={memberToEdit}
          onClose={() => { setIsAddMemberOpen(false); setMemberToEdit(null); }}
          onSaveMember={handleSaveMember}
        />
      )}

      {/* Log Activity Modal */}
      {isLogActivityOpen && (
        <LogActivityModal
          members={members}
          preselectedMemberId={preselectedActivityMemberId}
          onClose={() => { setIsLogActivityOpen(false); setPreselectedActivityMemberId(null); }}
          onSaveActivity={handleSaveActivity}
        />
      )}

      {/* AI Assistant Modal */}
      {isAiHubOpen && (
        <AiAssistantModal
          members={members}
          preselectedMember={preselectedAiMember}
          onClose={() => { setIsAiHubOpen(false); setPreselectedAiMember(null); }}
          onApplyNextAction={handleApplyAiNextAction}
        />
      )}

      {/* Help & Documentation Modal */}
      {isHelpOpen && (
        <HelpModal onClose={() => setIsHelpOpen(false)} />
      )}

      {/* Footer */}
      <footer className="border-t border-white/5 py-4 px-4 text-center text-xs text-gray-500">
        <p>Friends of Finance Community Activity CRM &bull; Volopay Growth Squad Assignment</p>
      </footer>

    </div>
  );
}
