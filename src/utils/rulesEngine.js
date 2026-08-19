// Friends of Finance CRM - Activity-State Classification Rules Engine
// Base simulated reference date: 2026-08-19

export const CURRENT_REF_DATE = new Date("2026-08-19T00:00:00Z");

/**
 * Calculates days between two date objects or string dates
 */
export function getDaysDiff(date1, date2 = CURRENT_REF_DATE) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2 - d1);
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Classifies member activity state based on clear, transparent rules
 * Returns state name, badge styles, rule explanation, and priority score
 */
export function classifyMemberState(member, referenceDate = CURRENT_REF_DATE) {
  const ref = new Date(referenceDate);
  const daysSinceJoined = getDaysDiff(member.joinedDate, ref);
  const activities = member.activities || [];
  const totalActivities = activities.length;

  // Filter activities by timeframe
  const activitiesInLast30 = activities.filter(a => getDaysDiff(a.date, ref) <= 30);
  const activitiesInLast14 = activities.filter(a => getDaysDiff(a.date, ref) <= 14);

  // High-value space posts in last 30 days
  const highValueSpaces = ["Finance Workflows", "Ask Finance Peers", "Tools & Systems"];
  const highValuePostsIn30 = activities.filter(
    a => highValueSpaces.includes(a.space) && 
         (a.type === "Post" || a.type === "Discussion") && 
         getDaysDiff(a.date, ref) <= 30
  ).length;

  // Latest activity date calculation
  let latestActivityDate = member.joinedDate;
  let daysSinceLatestActivity = daysSinceJoined;

  if (activities.length > 0) {
    const sorted = [...activities].sort((a, b) => new Date(b.date) - new Date(a.date));
    latestActivityDate = sorted[0].date;
    daysSinceLatestActivity = getDaysDiff(latestActivityDate, ref);
  }

  // RULE 1: Newly Joined
  // Joined <= 14 days ago AND total activities <= 2
  if (daysSinceJoined <= 14 && totalActivities <= 2) {
    return {
      state: "Newly joined",
      key: "newly_joined",
      badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
      pillBg: "#1e3a8a",
      textColor: "#60a5fa",
      priority: 3,
      ruleSummary: `Joined ${daysSinceJoined} days ago with ${totalActivities} recorded activities.`,
      ruleCode: "RULE_NEWLY_JOINED",
      recommendedAction: "Send personalized onboarding welcome & highlight relevant FoF space."
    };
  }

  // RULE 2: Highly Active
  // Total activities >= 7 OR high value posts in last 30 days >= 2
  if (totalActivities >= 7 || highValuePostsIn30 >= 2) {
    const reason = totalActivities >= 7 
      ? `High total volume (${totalActivities} activities).`
      : `${highValuePostsIn30} core-space posts in the last 30 days.`;
    return {
      state: "Highly active",
      key: "highly_active",
      badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
      pillBg: "#581c87",
      textColor: "#c084fc",
      priority: 1,
      ruleSummary: `Community Champion. ${reason}`,
      ruleCode: "RULE_HIGHLY_ACTIVE",
      recommendedAction: "Nominate for member spotlight or guest host in 'Interviews & Stories'."
    };
  }

  // RULE 3: Active
  // Total activities >= 3 AND at least 1 activity in last 14 days
  if (totalActivities >= 3 && activitiesInLast14.length >= 1) {
    return {
      state: "Active",
      key: "active",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      pillBg: "#065f46",
      textColor: "#34d399",
      priority: 4,
      ruleSummary: `Consistent engagement (${activitiesInLast14.length} activity in last 14d, ${totalActivities} total).`,
      ruleCode: "RULE_ACTIVE",
      recommendedAction: "Maintain regular engagement; tag in relevant peer discussions."
    };
  }

  // RULE 4: At Risk
  // Latest activity was 15 to 30 days ago
  if (daysSinceLatestActivity > 14 && daysSinceLatestActivity <= 30) {
    return {
      state: "At risk",
      key: "at_risk",
      badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
      pillBg: "#78350f",
      textColor: "#fbbf24",
      priority: 2,
      ruleSummary: `Engagement dropping. Last active ${daysSinceLatestActivity} days ago (15-30d window).`,
      ruleCode: "RULE_AT_RISK",
      recommendedAction: "Send targeted check-in referencing a topic in their primary space."
    };
  }

  // RULE 5: Dormant
  // Latest activity > 30 days ago (or no activity after 14 days)
  return {
    state: "Dormant",
    key: "dormant",
    badgeColor: "bg-slate-500/10 text-slate-400 border-slate-500/30",
    pillBg: "#334155",
    textColor: "#94a3b8",
    priority: 5,
    ruleSummary: `Inactive for ${daysSinceLatestActivity} days (>30 day threshold).`,
    ruleCode: "RULE_DORMANT",
    recommendedAction: "Initiate win-back email with high-value template or roundup recap."
  };
}
