# Task 4: Demonstrate the CRM & Operating Handover

**Friends of Finance — Growth Squad Assignment**

This document serves as the complete video demonstration script, operating guide, and handover documentation for the **Friends of Finance Community Activity CRM**.

---

## 5-Minute Handover Video Script Breakdown

### Video Overview
- **Target Audience:** Friends of Finance Community Management & Growth Team
- **Total Duration:** 4 minutes 45 seconds (under 5 minutes limit)
- **Presenter:** Volopay Growth Squad Lead

---

### [0:00 – 0:45] Section 1: Introduction & Operational Purpose
**Visual:** Presenter on camera / screen showing the **Friends of Finance CRM Dashboard** (`http://localhost:3000`).

**Script:**
> "Hi team! Today I'm handing over our new Community Activity CRM built specifically for growing and activating *Friends of Finance*.  
>  
> As you know, our core community motto is *'Real finance work. Shared openly — so finance professionals never have to solve the same problem alone.'*  
>  
> To support that motto, this CRM gives our community managers a centralized dashboard to track member engagement across all 8 Friends of Finance spaces — from *Say Hello* to *Finance Workflows* and *Tools & Systems*. It automatically classifies members into clear activity states, highlights pending follow-ups, and provides simulated AI assistance — all while enforcing strict safeguards so commercial intent never interferes with community trust."

---

### [0:45 – 2:15] Section 2: Representative Member Scenario Walkthrough
**Visual:** Screen recording navigating the CRM dashboard, clicking the **At Risk & Dormant** filter tab, and opening **Jessica Reed's** (Financial Controller at BioHealth Systems) member drawer.

**Script:**
> "Let's walk through a live operating scenario: managing an **At-Risk member**.  
>  
> When I click on the *At Risk & Dormant* tab, the CRM highlights **Jessica Reed**. Notice her state badge says *At Risk*. If we hover over or open her profile, the rules engine shows us exact deterministic math: Jessica's last recorded activity in *Ask Finance Peers* was 22 days ago — placing her squarely in our 15-to-30-day At-Risk window.  
>  
> In her activity history, we see her past post titled *'Not sure when to stop investigating and just ask'*. This gives us immediate context into her primary interest: peer judgment calls around controllership reconciliations.  
>  
> Right inside her record, we can update her Assigned Owner to **Kash G** and set a specific Next Action: *'Send targeted check-in referencing recent nominal account reconciliation discussion'* with a due date of August 20."

---

### [2:15 – 3:30] Section 3: AI-Assisted Recommendation & Human Judgment Override
**Visual:** Presenter clicks the **AI Assistant Action** button inside Jessica's record, selects *Draft Personalised Activation Message*, previews output, copies text, and clicks *Apply Action*.

**Script:**
> "Now let's look at our AI-assisted feature. Clicking *AI Assistant Action* opens our recommendation engine. We select *Draft Personalised Activation Message*.  
>  
> The AI instantly drafts a warm, personalized email referencing Jessica's interest in *Ask Finance Peers* without sounding generic or salesy.  
>  
> **Here is where human judgment overrides AI:** The AI suggests sending a general weekly roundup, but as a community manager, Kash knows Jessica prefers high-signal technical Q&As. Kash edits the draft to link directly to a specific controller discussion thread instead. We then click *Apply Action*, which updates Jessica's Next Action field on her member record automatically."

---

### [3:30 – 4:15] Section 4: Commercial Signal Safeguards
**Visual:** Screen recording showing **Paul Barnhurst's** member drawer with the amber **Commercial Signal** card highlighted.

**Script:**
> "A critical operating decision in this CRM is our **Commercial Signal Safeguard**.  
>  
> Looking at **Paul Barnhurst's** record, you'll see a flagged commercial signal note: *'Mentioned evaluating FP&A modeling software vendors for client recommendation'*.  
>  
> Our rule engine **strictly separates commercial buying signals from community activity scores**. Paul's activity state remains *Newly Joined* based purely on his engagement volume. Engagement is never treated as buying intent, and sales messages are never triggered automatically. Commercial signals require mandatory human review."

---

### [4:15 – 5:00] Section 5: Operating Decisions, Trade-offs & Future Roadmap
**Visual:** Presenter showing the **Help & Rules Modal** and summary slide.

**Script:**
> "To conclude, let's discuss our core trade-offs and current limitations:  
>  
> **Key Trade-off:** We prioritized transparency and client-side speed using React, Vite, and LocalStorage rather than requiring complex backend database infrastructure for this MVP.  
>  
> **Current Limitation:** Activity records are currently logged manually or via CSV import rather than live webhook streaming from the community platform.  
>  
> **Top Roadmap Priority:** For our next sprint, we prioritize building a direct **Discourse / Circle API Webhook integration** to auto-ingest member posts and comments in real-time.  
>  
> Thank you team! You can access the live CRM on port 3000 anytime."

---

## Operating Decisions & Trade-Off Matrix

| Decision Area | Choice Made | Rationale & Trade-off |
|---|---|---|
| **Tech Stack** | React 18 + Vite + Custom CSS + LocalStorage | Maximum client-side performance, instant state updates, zero latency, easy static deployment. Trade-off: Requires webhooks for live multi-user sync. |
| **Activity State Logic** | Deterministic 5-State Rule Engine | Eliminates black-box scoring. Every manager understands *why* a member is Newly Joined, Active, Highly Active, At Risk, or Dormant. |
| **AI Safeguards** | Human-in-the-Loop + Draft Only | Prevents generic auto-spam and protects community trust. AI never sends messages automatically. |
| **Commercial Signals** | Strict Isolation from Activity State | Ensures community managers treat members as peers, not sales leads. Commercial signals are flagged separately for human review. |

---

## Next Roadmap Improvements (Prioritized)

1. **Sprint +1: Live Webhook Integration**  
   Connect FoF platform webhooks (Discourse/Circle) to auto-log member posts, comments, and likes in real-time.
2. **Sprint +2: Automated Email/LinkedIn Task Reminders**  
   Add browser notifications and digest emails for community owners when follow-up action due dates are reached.
3. **Sprint +3: Advanced Member Cohort Analytics**  
   Track 30-day retention rates and conversion from *Newly Joined* to *Highly Active* champions across spaces.
