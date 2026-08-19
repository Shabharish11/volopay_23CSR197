// Pre-loaded realistic fictional members dataset for Friends of Finance CRM
// Aligned with the Friends of Finance Orientation Guide spaces & community behaviors

export const INITIAL_MEMBERS = [
  {
    id: "fof-m-001",
    name: "Paul Barnhurst",
    role: "Founder & FP&A Consultant",
    company: "The FP&A Guy",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    email: "paul@thefpandaguy.com",
    linkedin: "https://linkedin.com/in/paulbarnhurst",
    joinedDate: "2026-08-10", // 9 days ago
    primarySpace: "Tools & Systems",
    secondarySpaces: ["Ask Finance Peers", "Finance Workflows"],
    assignedOwner: "Kash G",
    nextAction: "Send welcome sequence Touch 2 & invite to Tools & Systems thread on KPI spreadsheets",
    nextActionDueDate: "2026-08-20",
    commercialSignal: {
      flagged: true,
      notes: "Mentioned evaluating FP&A modeling software vendors for client recommendation",
      detectedDate: "2026-08-14"
    },
    activities: [
      {
        id: "act-101",
        date: "2026-08-14T14:30:00Z",
        type: "Post",
        space: "Tools & Systems",
        title: "Standardizing KPI dashboards across multi-entity controllerships",
        content: "Shared a breakdown on how controllers can build reusable financial model templates without custom code.",
        likes: 12,
        comments: 4
      },
      {
        id: "act-102",
        date: "2026-08-11T09:15:00Z",
        type: "Introduction",
        space: "Say Hello",
        title: "Hello from The FP&A Guy!",
        content: "Excited to join FoF! I host podcasts and consult on FP&A modeling. Looking forward to real practitioner exchanges.",
        likes: 18,
        comments: 6
      }
    ]
  },
  {
    id: "fof-m-002",
    name: "Harshit Dusad",
    role: "Head of Finance & Controllership",
    company: "Apex Global BPO",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    email: "harshit.d@apexglobal.com",
    linkedin: "https://linkedin.com/in/harshitdusad",
    joinedDate: "2026-06-15",
    primarySpace: "Finance Workflows",
    secondarySpaces: ["Say Hello", "Ask Finance Peers", "Tools & Systems"],
    assignedOwner: "Sarah M",
    nextAction: "Invite to contribute to upcoming FP&A Workflow Masterclass discussion",
    nextActionDueDate: "2026-08-22",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-201",
        date: "2026-08-18T16:00:00Z",
        type: "Comment",
        space: "Finance Workflows",
        title: "RE: Collaborative FP&A forecasting vs top-down mandates",
        content: "We moved to monthly rolling forecasts with commercial owners directly updating unit volumes. Reduced variance by 14%.",
        likes: 7,
        comments: 2
      },
      {
        id: "act-202",
        date: "2026-08-12T11:20:00Z",
        type: "Post",
        space: "Ask Finance Peers",
        title: "Handling multi-currency intercompany reconciliations at month-end",
        content: "Curious how peer teams handle automated FX revaluation differences across European subsidiaries.",
        likes: 15,
        comments: 9
      },
      {
        id: "act-203",
        date: "2026-08-05T10:00:00Z",
        type: "Post",
        space: "Finance Workflows",
        title: "Streamlining audit readiness for SaaS revenue recognition",
        content: "A detailed walkthrough of our ASC 606 revenue schedule automation process.",
        likes: 22,
        comments: 11
      },
      {
        id: "act-204",
        date: "2026-07-28T08:45:00Z",
        type: "Comment",
        space: "Tools & Systems",
        title: "RE: NetSuite vs Sage Intacct for mid-market scaling",
        content: "We chose NetSuite due to multi-entity consolidation needs, but implementation took 2 months longer than quoted.",
        likes: 9,
        comments: 3
      },
      {
        id: "act-205",
        date: "2026-07-20T14:10:00Z",
        type: "Post",
        space: "Say Hello",
        title: "Introduction: Controllership & BPO Systems Lead",
        content: "Hi FoF! 12+ years in controllership, audit, and FP&A. Happy to share practical workflows.",
        likes: 25,
        comments: 8
      },
      {
        id: "act-206",
        date: "2026-07-15T09:30:00Z",
        type: "Comment",
        space: "Water Cooler",
        title: "RE: Month-end close coffee consumption chart",
        content: "Day 3 of close is officially sponsored by espresso #4!",
        likes: 14,
        comments: 1
      },
      {
        id: "act-207",
        date: "2026-07-10T15:00:00Z",
        type: "Comment",
        space: "Career & Compensation",
        title: "RE: Showing process improvements on CV",
        content: "Focus on quantified output (e.g. 'reduced close cycle from 9 days to 5 days') rather than project titles.",
        likes: 11,
        comments: 4
      }
    ]
  },
  {
    id: "fof-m-003",
    name: "Emily Carter",
    role: "Treasury Operations Manager",
    company: "Apex Logistics",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    email: "emily.carter@apexlogistics.com",
    linkedin: "https://linkedin.com/in/emilycarter-treasury",
    joinedDate: "2026-07-01",
    primarySpace: "Ask Finance Peers",
    secondarySpaces: ["Interviews & Stories", "Finance Workflows"],
    assignedOwner: "Kash G",
    nextAction: "Confirm quote for upcoming 'Faces of Finance' feature article",
    nextActionDueDate: "2026-08-21",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-301",
        date: "2026-08-17T08:30:00Z",
        type: "Post",
        space: "Ask Finance Peers",
        title: "What do your Monday mornings look like in treasury?",
        content: "Monday mornings are always a scramble for me 🍊 Weekend transactions to account for, things from Friday that haven't cleared...",
        likes: 24,
        comments: 12
      },
      {
        id: "act-302",
        date: "2026-08-02T13:45:00Z",
        type: "Post",
        space: "Interviews & Stories",
        title: "Faces of Finance: Journey from Audit to Treasury Leadership",
        content: "Interview featuring Emily Carter's career path and her perspective on liquidity management in logistics.",
        likes: 31,
        comments: 8
      },
      {
        id: "act-303",
        date: "2026-07-18T10:15:00Z",
        type: "Comment",
        space: "Ask Finance Peers",
        title: "RE: Cash positioning accuracy during volatile interest rate cycles",
        content: "Daily bank scraping plus rolling 13-week cash forecast has kept our yield optimized.",
        likes: 8,
        comments: 2
      },
      {
        id: "act-304",
        date: "2026-07-05T11:00:00Z",
        type: "Introduction",
        space: "Say Hello",
        title: "Hello FoF community!",
        content: "Treasury specialist looking forward to connecting on cash management and banking relationships.",
        likes: 19,
        comments: 5
      }
    ]
  },
  {
    id: "fof-m-004",
    name: "Michael Foster",
    role: "AP & Operations Lead",
    company: "CloudScale Inc",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    email: "mfoster@cloudscale.io",
    linkedin: "https://linkedin.com/in/michaelfoster-ap",
    joinedDate: "2026-06-01",
    primarySpace: "Finance Workflows",
    secondarySpaces: ["Career & Compensation", "Tools & Systems"],
    assignedOwner: "Alex T",
    nextAction: "Nominate for 'AP as a Strategic Career Path' panel session",
    nextActionDueDate: "2026-08-25",
    commercialSignal: {
      flagged: true,
      notes: "Asked for recommendations on OCR invoice capture tools with ERP integration",
      detectedDate: "2026-08-16"
    },
    activities: [
      {
        id: "act-401",
        date: "2026-08-18T10:00:00Z",
        type: "Post",
        space: "Finance Workflows",
        title: "When the PO comes after the invoice",
        content: "Three-way matching is straightforward when you have all three... invoice, PO, goods receipt. Then someone needs something urgently, buys it first, and PO shows up later 😅 AP matches what we can...",
        likes: 29,
        comments: 14
      },
      {
        id: "act-402",
        date: "2026-08-11T14:20:00Z",
        type: "Post",
        space: "Career & Compensation",
        title: "Do people still see AP as just a stepping stone?",
        content: "Challenging the notion that Accounts Payable is just an entry-level stepping stone rather than a crucial specialization.",
        likes: 38,
        comments: 19
      },
      {
        id: "act-403",
        date: "2026-08-04T09:00:00Z",
        type: "Comment",
        space: "Tools & Systems",
        title: "RE: Automated AP approval matrix setup",
        content: "We enforced hard spending thresholds per manager level in our AP software to stop rogue spending.",
        likes: 12,
        comments: 3
      },
      {
        id: "act-404",
        date: "2026-07-29T16:30:00Z",
        type: "Post",
        space: "Finance Workflows",
        title: "Vendor onboarding checklists that prevent fraudulent bank detail changes",
        content: "Sharing our callback verification process for any bank detail update over $5k.",
        likes: 26,
        comments: 8
      },
      {
        id: "act-405",
        date: "2026-07-19T11:10:00Z",
        type: "Comment",
        space: "Water Cooler",
        title: "RE: Unapproved vendor invoices found on printer",
        content: "Classic Friday afternoon surprise! Always found right before leaving.",
        likes: 16,
        comments: 2
      },
      {
        id: "act-406",
        date: "2026-07-08T13:00:00Z",
        type: "Comment",
        space: "Ask Finance Peers",
        title: "RE: Early payment discount negotiation strategies",
        content: "2/10 net 30 works if your cash flow allows, but only if AP processing lead time is < 4 days.",
        likes: 9,
        comments: 1
      },
      {
        id: "act-407",
        date: "2026-06-25T15:45:00Z",
        type: "Post",
        space: "Tools & Systems",
        title: "Evaluating invoice processing software: Lessons learned",
        content: "What we got right and wrong when moving away from manual email invoice ingestion.",
        likes: 33,
        comments: 10
      }
    ]
  },
  {
    id: "fof-m-005",
    name: "Ryan Mitchell",
    role: "Head of FP&A",
    company: "SaaS Dynamics",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
    email: "ryan.m@saasdynamics.io",
    linkedin: "https://linkedin.com/in/ryanmitchell-fpa",
    joinedDate: "2026-07-10",
    primarySpace: "Finance Workflows",
    secondarySpaces: ["Tools & Systems", "Ask Finance Peers"],
    assignedOwner: "Sarah M",
    nextAction: "Check in on FP&A template feedback and share SaaS metrics benchmarking thread",
    nextActionDueDate: "2026-08-23",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-501",
        date: "2026-08-16T11:45:00Z",
        type: "Post",
        space: "Finance Workflows",
        title: "The forecast improved when we stopped building it alone",
        content: "For a long time FP&A built the forecast and then sent it to the commercial team for comments. Technically everyone was involved, but Finance owned most assumptions. We changed that...",
        likes: 27,
        comments: 9
      },
      {
        id: "act-502",
        date: "2026-08-06T14:15:00Z",
        type: "Comment",
        space: "Tools & Systems",
        title: "RE: CRM probability drift in revenue forecasting",
        content: "We found account executives were marking deals at 80% when actual historical conversion was 35%. Aligning CRM stages to historical win rate doubled forecast accuracy.",
        likes: 14,
        comments: 4
      },
      {
        id: "act-503",
        date: "2026-07-22T09:30:00Z",
        type: "Post",
        space: "Ask Finance Peers",
        title: "Gross margin allocation for customer success teams in SaaS",
        content: "Should CS spend sit in COGS or OpEx? Looking for industry consensus among SaaS finance leaders.",
        likes: 18,
        comments: 11
      },
      {
        id: "act-504",
        date: "2026-07-10T12:00:00Z",
        type: "Introduction",
        space: "Say Hello",
        title: "Hi FoF! Excited to discuss SaaS FP&A",
        content: "Leading FP&A at SaaS Dynamics. Passionate about unit economics and sales efficiency modeling.",
        likes: 21,
        comments: 4
      }
    ]
  },
  {
    id: "fof-m-006",
    name: "Sarah Bennett",
    role: "Finance Systems Lead",
    company: "RetailTech Solutions",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
    email: "sbennett@retailtech.com",
    linkedin: "https://linkedin.com/in/sarahbennett-fintech",
    joinedDate: "2026-05-10",
    primarySpace: "Tools & Systems",
    secondarySpaces: ["Finance Workflows"],
    assignedOwner: "Kash G",
    nextAction: "Re-engagement email: Tag in new ERP migration post in Tools & Systems",
    nextActionDueDate: "2026-08-20",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-601",
        date: "2026-07-30T15:20:00Z",
        type: "Post",
        space: "Tools & Systems",
        title: "We thought it was the new system",
        content: "We brought in a new finance system thinking month-end would get easier... first 3 months were actually slower. Turned out the system wasn't really the problem. We'd just never properly documented the process underneath it.",
        likes: 35,
        comments: 16
      },
      {
        id: "act-602",
        date: "2026-07-15T10:00:00Z",
        type: "Comment",
        space: "Tools & Systems",
        title: "RE: BI Dashboard tools for multi-entity reporting",
        content: "PowerBI with direct SQL connectors saved us 20 hours of manual spreadsheet stitching every month.",
        likes: 10,
        comments: 2
      },
      {
        id: "act-603",
        date: "2026-06-20T14:00:00Z",
        type: "Post",
        space: "Finance Workflows",
        title: "Managing master data integrity during corporate ERP mergers",
        content: "Guidelines for chart of accounts mapping when consolidating legacy systems.",
        likes: 21,
        comments: 7
      }
    ]
  },
  {
    id: "fof-m-007",
    name: "Mathew Reynolds",
    role: "Director of Finance",
    company: "Vantage Global",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    email: "m.reynolds@vantageglobal.com",
    linkedin: "https://linkedin.com/in/mathewreynolds-finance",
    joinedDate: "2026-06-18",
    primarySpace: "Interviews & Stories",
    secondarySpaces: ["Career & Compensation", "Curated Jobs"],
    assignedOwner: "Alex T",
    nextAction: "Share candidate feedback for Director level job posting in Curated Jobs",
    nextActionDueDate: "2026-08-24",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-701",
        date: "2026-08-14T09:10:00Z",
        type: "Comment",
        space: "Curated Jobs",
        title: "RE: Director of Finance Business Partnering listing",
        content: "Great role profile. Strong strategic leadership component alongside standard FP&A duties.",
        likes: 5,
        comments: 1
      },
      {
        id: "act-702",
        date: "2026-06-19T12:00:00Z",
        type: "Post",
        space: "Interviews & Stories",
        title: "Faces of Finance: Notes from a conversation with Mathew Reynolds",
        content: "Long-form interview sharing insights on scaling finance teams from 5 to 50 professionals.",
        likes: 42,
        comments: 12
      },
      {
        id: "act-703",
        date: "2026-07-02T16:30:00Z",
        type: "Comment",
        space: "Career & Compensation",
        title: "RE: Finance VP compensation benchmarks 2026",
        content: "Equity component is heavily variable right now; base salaries have stabilized post-tech contraction.",
        likes: 15,
        comments: 4
      },
      {
        id: "act-704",
        date: "2026-07-25T11:20:00Z",
        type: "Comment",
        space: "Ask Finance Peers",
        title: "RE: Managing board deck expectations during down quarters",
        content: "Transparency early with clear sensitivity tables builds far more trust than overly optimistic re-forecasts.",
        likes: 19,
        comments: 5
      }
    ]
  },
  {
    id: "fof-m-008",
    name: "Josh Allen",
    role: "Treasury Analyst",
    company: "Horizon Energy",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
    email: "josh.allen@horizonenergy.com",
    linkedin: "https://linkedin.com/in/joshallen-treasury",
    joinedDate: "2026-04-15",
    primarySpace: "Career & Compensation",
    secondarySpaces: ["Ask Finance Peers"],
    assignedOwner: "Sarah M",
    nextAction: "Send targeted check-in: Re-engage around Treasury career development discussion",
    nextActionDueDate: "2026-08-19",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-801",
        date: "2026-07-12T14:15:00Z",
        type: "Post",
        space: "Career & Compensation",
        title: "How do you show gradual process improvements on your CV?",
        content: "A lot of my treasury improvements haven't been big, named projects. They've been smaller changes over time... better documentation, cleaner workflows, reconciliation that used to take two hours now taking forty minutes. How do you highlight this effectively?",
        likes: 28,
        comments: 13
      },
      {
        id: "act-802",
        date: "2026-05-18T10:00:00Z",
        type: "Comment",
        space: "Ask Finance Peers",
        title: "RE: Cash forecasting spreadsheet errors",
        content: "Double check formula dynamic ranges; offset formulas often break when columns get inserted.",
        likes: 7,
        comments: 1
      }
    ]
  },
  {
    id: "fof-m-009",
    name: "Fenderick D. John",
    role: "Senior Accountant",
    company: "Northstar Corp",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80",
    email: "f.john@northstarcorp.com",
    linkedin: "https://linkedin.com/in/fenderickjohn",
    joinedDate: "2026-07-15",
    primarySpace: "Water Cooler",
    secondarySpaces: ["Ask Finance Peers", "Say Hello"],
    assignedOwner: "Alex T",
    nextAction: "Comment on his recent Water Cooler thread and suggest Ask Finance Peers participation",
    nextActionDueDate: "2026-08-21",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-901",
        date: "2026-08-17T17:00:00Z",
        type: "Post",
        space: "Water Cooler",
        title: "The Small-Town Roots of 'Perfection' monologue",
        content: "A humorous take on how perfectionism in accounting originates from childhood math teachers checking long division by hand!",
        likes: 19,
        comments: 6
      },
      {
        id: "act-902",
        date: "2026-08-01T11:30:00Z",
        type: "Comment",
        space: "Water Cooler",
        title: "RE: When Excel calculates 1 + 1 = 2.000000000000001",
        content: "Floating point precision errors: the bane of audit reconciliations everywhere!",
        likes: 14,
        comments: 3
      },
      {
        id: "act-903",
        date: "2026-07-16T09:00:00Z",
        type: "Introduction",
        space: "Say Hello",
        title: "Hi FoF! Senior Accountant joining the fray",
        content: "Glad to be here. 8 years in general ledger, fixed assets, and month-end reporting.",
        likes: 12,
        comments: 3
      }
    ]
  },
  {
    id: "fof-m-010",
    name: "Jessica Reed",
    role: "Financial Controller",
    company: "BioHealth Systems",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    email: "jessica.reed@biohealth.com",
    linkedin: "https://linkedin.com/in/jessicareed-controller",
    joinedDate: "2026-05-20",
    primarySpace: "Ask Finance Peers",
    secondarySpaces: ["Tools & Systems"],
    assignedOwner: "Kash G",
    nextAction: "Send personalized check-in: Ask for her input on recent controllership Q&A post",
    nextActionDueDate: "2026-08-20",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-1001",
        date: "2026-07-31T14:10:00Z",
        type: "Post",
        space: "Ask Finance Peers",
        title: "Not sure when to stop investigating and just ask",
        content: "I spent most of a morning trying to work out why a nominal account balance didn't match what I expected. I had a theory, kept testing it and kept getting stuck... when is the right threshold to ask a peer for sanity check?",
        likes: 21,
        comments: 9
      },
      {
        id: "act-1002",
        date: "2026-06-14T10:20:00Z",
        type: "Comment",
        space: "Tools & Systems",
        title: "RE: Expense management tool integration with QuickBooks",
        content: "Sync errors usually happen when employee department codes don't match exactly between systems.",
        likes: 6,
        comments: 1
      }
    ]
  },
  {
    id: "fof-m-011",
    name: "Oana Labes",
    role: "Founder, The Finance Gem",
    company: "Former Head Commercial Financing, RBC",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=150&q=80",
    email: "oana@thefinancegem.com",
    linkedin: "https://linkedin.com/in/oanalabes",
    joinedDate: "2026-08-12", // 7 days ago
    primarySpace: "Finance Workflows",
    secondarySpaces: ["Career & Compensation"],
    assignedOwner: "Sarah M",
    nextAction: "Send welcome sequence Touch 2 & invite to share corporate liquidity framework",
    nextActionDueDate: "2026-08-20",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-1101",
        date: "2026-08-13T10:00:00Z",
        type: "Introduction",
        space: "Say Hello",
        title: "Hello Friends of Finance! Excited to connect",
        content: "Hi everyone! I break down financial analysis, cash flow management, and capital structure. Glad to join a community of real practitioners.",
        likes: 45,
        comments: 14
      }
    ]
  },
  {
    id: "fof-m-012",
    name: "Ernie Humphrey",
    role: "CEO & Founder",
    company: "Treasury Webinars",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    email: "ernie@treasurywebinars.com",
    linkedin: "https://linkedin.com/in/erniehumphrey",
    joinedDate: "2026-08-15", // 4 days ago
    primarySpace: "Ask Finance Peers",
    secondarySpaces: ["Finance Workflows"],
    assignedOwner: "Alex T",
    nextAction: "Send onboarding welcome & feature past Treasury Truth or Dare podcast episode",
    nextActionDueDate: "2026-08-21",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-1201",
        date: "2026-08-16T15:30:00Z",
        type: "Introduction",
        space: "Say Hello",
        title: "Empowering Treasury & AP/AR Professionals!",
        content: "Hello FoF! Delighted to be here. I've spent 15+ years creating webinars and podcasts for treasury and finance teams.",
        likes: 33,
        comments: 7
      }
    ]
  },
  {
    id: "fof-m-013",
    name: "Anders Liu-Lindberg",
    role: "Chief Commercial Officer",
    company: "Business Partnering Institute",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80",
    email: "anders@bpi.dk",
    linkedin: "https://linkedin.com/in/andersliulindberg",
    joinedDate: "2026-06-01",
    primarySpace: "Career & Compensation",
    secondarySpaces: ["Finance Workflows", "Ask Finance Peers"],
    assignedOwner: "Kash G",
    nextAction: "Discuss co-hosting a live session on Finance Business Partnering metrics",
    nextActionDueDate: "2026-08-25",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-1301",
        date: "2026-08-15T12:00:00Z",
        type: "Post",
        space: "Career & Compensation",
        title: "What makes a great Finance Business Partner in 2026?",
        content: "Analyzing the key shift from financial reporting to strategic influencing. Soft skills now account for 60% of business partnering success.",
        likes: 39,
        comments: 15
      },
      {
        id: "act-1302",
        date: "2026-08-01T14:20:00Z",
        type: "Comment",
        space: "Finance Workflows",
        title: "RE: Collaborative FP&A forecasting",
        content: "Spot on! If business partners don't feel ownership over the assumptions, they won't feel accountable for the targets.",
        likes: 17,
        comments: 3
      },
      {
        id: "act-1303",
        date: "2026-07-14T09:45:00Z",
        type: "Post",
        space: "Career & Compensation",
        title: "Benchmarking CFO hiring trends: Internal promo vs external hire",
        content: "Data from 200 European tech scaleups showing internal finance promotions yield higher 2-year retention.",
        likes: 28,
        comments: 10
      },
      {
        id: "act-1304",
        date: "2026-06-15T11:00:00Z",
        type: "Introduction",
        space: "Say Hello",
        title: "Hello FoF from Copenhagen!",
        content: "Excited to join the community. Focused on elevating finance business partnering worldwide.",
        likes: 24,
        comments: 6
      }
    ]
  },
  {
    id: "fof-m-014",
    name: "David Chen",
    role: "FP&A Manager",
    company: "FinTech Global",
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=150&q=80",
    email: "david.chen@fintechglobal.io",
    linkedin: "https://linkedin.com/in/davidchen-fpa",
    joinedDate: "2026-03-10",
    primarySpace: "Tools & Systems",
    secondarySpaces: ["Finance Workflows"],
    assignedOwner: "Sarah M",
    nextAction: "Send win-back message with link to new SaaS metric forecasting template",
    nextActionDueDate: "2026-08-19",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-1401",
        date: "2026-06-12T10:00:00Z",
        type: "Comment",
        space: "Tools & Systems",
        title: "RE: Anaplan vs Pigment for SaaS forecasting",
        content: "Pigment was faster for our modeling team to get up to speed without external consultants.",
        likes: 11,
        comments: 2
      },
      {
        id: "act-1402",
        date: "2026-04-20T16:00:00Z",
        type: "Post",
        space: "Tools & Systems",
        title: "Automating rolling monthly forecast reconciliations",
        content: "How we linked Python scripts to our data warehouse for automated variance breakdown.",
        likes: 19,
        comments: 5
      }
    ]
  },
  {
    id: "fof-m-015",
    name: "Elena Rostova",
    role: "VP of Finance",
    company: "Nexus Media",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    email: "e.rostova@nexusmedia.com",
    linkedin: "https://linkedin.com/in/elenarostova",
    joinedDate: "2026-05-01",
    primarySpace: "Curated Jobs",
    secondarySpaces: ["Interviews & Stories", "Career & Compensation"],
    assignedOwner: "Alex T",
    nextAction: "Review candidates for Head of Financial Planning role posted in Curated Jobs",
    nextActionDueDate: "2026-08-22",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-1501",
        date: "2026-08-18T09:00:00Z",
        type: "Post",
        space: "Curated Jobs",
        title: "Hiring: Senior Director of FP&A - Remote (US/Canada)",
        content: "Looking for an experienced FP&A leader to scale our digital media financial operations. Drop a line if interested!",
        likes: 16,
        comments: 8
      },
      {
        id: "act-1502",
        date: "2026-08-10T14:30:00Z",
        type: "Comment",
        space: "Career & Compensation",
        title: "RE: Negotiating equity vs base in VP Finance offers",
        content: "Always ask for current cap table dilution projections before accepting equity heavy packages.",
        likes: 12,
        comments: 3
      },
      {
        id: "act-1503",
        date: "2026-08-02T11:15:00Z",
        type: "Comment",
        space: "Interviews & Stories",
        title: "RE: Faces of Finance feature on Emily Carter",
        content: "Inspiring transition! Great to see operational leaders sharing open stories.",
        likes: 8,
        comments: 1
      },
      {
        id: "act-1504",
        date: "2026-07-26T16:00:00Z",
        type: "Post",
        space: "Finance Workflows",
        title: "Board deck preparation workflow for media companies",
        content: "Sharing our 5-step deck review timeline that eliminated late night edits before board meetings.",
        likes: 27,
        comments: 9
      },
      {
        id: "act-1505",
        date: "2026-07-15T10:00:00Z",
        type: "Comment",
        space: "Ask Finance Peers",
        title: "RE: Ad revenue recognition under ASC 606",
        content: "Pay close attention to gross vs net revenue principal vs agent assessments.",
        likes: 14,
        comments: 4
      },
      {
        id: "act-1506",
        date: "2026-07-01T13:20:00Z",
        type: "Comment",
        space: "Tools & Systems",
        title: "RE: ERP selection for media publishing",
        content: "Workday gave us solid multi-entity reporting but requires dedicated admin support.",
        likes: 9,
        comments: 2
      },
      {
        id: "act-1507",
        date: "2026-06-18T15:00:00Z",
        type: "Post",
        space: "Career & Compensation",
        title: "Building high retention finance cultures",
        content: "Why continuous professional development allowance reduces finance churn.",
        likes: 31,
        comments: 11
      }
    ]
  },
  {
    id: "fof-m-016",
    name: "Marcus Vance",
    role: "Group Treasurer",
    company: "Summit Enterprises",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    email: "m.vance@summitent.com",
    linkedin: "https://linkedin.com/in/marcusvance-treasury",
    joinedDate: "2026-05-15",
    primarySpace: "Ask Finance Peers",
    secondarySpaces: ["Finance Workflows"],
    assignedOwner: "Kash G",
    nextAction: "Reach out via email regarding cash pooling discussion in Ask Finance Peers",
    nextActionDueDate: "2026-08-20",
    commercialSignal: {
      flagged: false,
      notes: null,
      detectedDate: null
    },
    activities: [
      {
        id: "act-1601",
        date: "2026-07-28T11:00:00Z",
        type: "Post",
        space: "Ask Finance Peers",
        title: "Optimizing global cash pooling across Asian operating entities",
        content: "Looking for advice on tax considerations when setting up cross-border zero balance sweeping accounts.",
        likes: 17,
        comments: 6
      },
      {
        id: "act-1602",
        date: "2026-06-10T14:00:00Z",
        type: "Comment",
        space: "Finance Workflows",
        title: "RE: Hedging foreign currency exposure in supply chains",
        content: "Layered hedging strategies over a rolling 12-month window have worked best for our manufacturing units.",
        likes: 12,
        comments: 3
      }
    ]
  }
];

export const FOF_SPACES = [
  "Say Hello",
  "Ask Finance Peers",
  "Finance Workflows",
  "Tools & Systems",
  "Career & Compensation",
  "Water Cooler",
  "Interviews & Stories",
  "Curated Jobs"
];

export const TEAM_OWNERS = [
  "Kash G",
  "Sarah M",
  "Alex T"
];
