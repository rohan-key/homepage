// Shared mock data for the Key.ai prototype.

window.KEY = {
  user: {
    name: "Rohan",
    fullName: "Rohan Jain",
    email: "deeprathi@key.ai",
    role: "Founder · Engineering",
    avatar: "RJ",
    plan: "Free",
    kaiTrialDaysLeft: 4,
    profileScore: 72,
    location: "Dubai, UAE",
  },

  greeting: {
    opportunities: 18,
    communities: 4,
    notifications: 2,
  },

  // Single muted style — brand color only on the primary tile, neutral on the rest.
  // No rainbow categorization; the count is the signal, not the color.
  recommendations: [
    { icon: "briefcase", count: 12, label: "New jobs matching you", href: "opportunities.html?tab=jobs", primary: true },
    { icon: "message-square", count: 4, label: "Direct messages",  href: "chat.html" },
    { icon: "hash",          count: 22, label: "Unread in communities", href: "community-channels.html" },
    { icon: "users",         count: 4,  label: "Communities to join", href: "communities.html" },
    { icon: "calendar",      count: 6,  label: "Upcoming events",      href: "events.html" },
  ],

  forYouFeed: [
    {
      kind: "opportunity",
      title: "Senior Backend Engineer — Acme AI",
      meta: "Dubai · $140K-$180K · Remote-friendly",
      reason: "Matches your last 3 Kai messages about Node/AI infra roles",
      match: 96,
      source: "Sourced from #jobs Slack · 2h ago",
      href: "opportunity-detail.html",
    },
    {
      kind: "person",
      title: "Maya Reddy — Founder @ LedgerLoop",
      meta: "Same community · Mutual: 3",
      reason: "Both lead AI infra teams and post in #founders this week",
      match: 89,
      source: "From AI Builders community",
      href: "community-detail.html",
    },
    {
      kind: "event",
      title: "AI Founders Mixer · Dubai",
      meta: "Tue, 18 May · 6:00 PM · 12 going",
      reason: "Topics overlap with your saved 'AI agents' tags",
      match: 84,
      source: "Hosted by AI Builders",
      href: "events.html",
    },
    {
      kind: "opportunity",
      title: "Staff Platform Engineer — Stripe",
      meta: "Remote (EMEA) · Senior",
      reason: "Skill match: NestJS, Postgres, Kafka — 9/10 listed",
      match: 91,
      source: "From Key opportunities feed · 5h ago",
      href: "opportunity-detail.html",
    },
  ],

  opportunities: {
    jobs: [
      { title: "Senior Backend Engineer", company: "Acme AI", loc: "Dubai · Remote-OK", salary: "$140K–$180K", match: 96, tags: ["NestJS", "Postgres", "AI"], posted: "2h ago" },
      { title: "Staff Platform Engineer", company: "Stripe", loc: "Remote · EMEA", salary: "$200K–$260K", match: 91, tags: ["Kafka", "Go", "Distributed Systems"], posted: "5h ago" },
      { title: "AI Product Engineer", company: "Anthropic", loc: "London · Hybrid", salary: "£120K–£160K", match: 88, tags: ["TypeScript", "LLMs", "Python"], posted: "1d ago" },
      { title: "Founding Engineer", company: "LedgerLoop", loc: "Remote", salary: "Equity heavy", match: 86, tags: ["Founding", "Full-stack"], posted: "1d ago" },
      { title: "Senior PM, Developer Platform", company: "Vercel", loc: "Remote", salary: "$170K–$210K", match: 81, tags: ["DX", "Infra", "Product"], posted: "2d ago" },
    ],
    events: [
      { title: "AI Founders Mixer · Dubai", host: "AI Builders", date: "Tue, 18 May · 6 PM", going: 12, tags: ["In-person", "Networking"] },
      { title: "AI Summit 2026 · Abu Dhabi", host: "Summit Group", date: "12–14 Jun", going: 480, tags: ["Conference"] },
      { title: "Building Agents w/ Vertex AI", host: "Tech Builders", date: "Thu, 20 May · 7 PM", going: 86, tags: ["Online"] },
    ],
    grants: [
      { title: "MENA AI Startup Grant", host: "Hub71", amount: "$150K", deadline: "30 May", tags: ["Pre-seed", "AI"] },
      { title: "Founders Fund Open Call", host: "FF", amount: "$500K", deadline: "01 Jul", tags: ["Seed"] },
    ],
    courses: [
      { title: "Production LLM Apps in NestJS", host: "Key Library", date: "Self-paced · 6h", tags: ["NestJS", "LLMs"] },
      { title: "Vector Search Deep Dive (Qdrant)", host: "Key Library", date: "Self-paced · 3h", tags: ["Vector", "AI"] },
      { title: "Designing AI Agent Loops", host: "Key Library", date: "Self-paced · 4h", tags: ["Agents"] },
    ],
    startups: [
      { title: "LedgerLoop — Seed round open", host: "Maya R.", amount: "$3M target", deadline: "Closing 30 Jun", tags: ["FinTech", "AI"] },
      { title: "OpenRouter — Hiring + raising", host: "Alex A.", amount: "Series A", deadline: "Open", tags: ["AI", "API"] },
    ],
  },

  communities: [
    { name: "AI Builders", members: 12480, activity: "Very active", mutual: 6, tags: ["AI", "Engineering"], joined: true, latest: "3 new posts since yesterday" },
    { name: "NestJS Architects", members: 8210, activity: "Active", mutual: 3, tags: ["NestJS", "Backend"], joined: true, latest: "1 open poll" },
    { name: "Jain Entrepreneurs", members: 3120, activity: "Active", mutual: 11, tags: ["Founders", "Community"], joined: false },
    { name: "Cricket Collective", members: 5440, activity: "Casual", mutual: 1, tags: ["Sports"], joined: false },
    { name: "Founders MENA", members: 6210, activity: "Very active", mutual: 4, tags: ["Founders", "MENA"], joined: false },
    { name: "Product Heads", members: 4830, activity: "Active", mutual: 2, tags: ["Product"], joined: false },
  ],

  conversations: [
    { id: "c1", title: "Backend jobs in UAE", snippet: "Here are 4 senior roles that match your stack…", messages: 6, when: "1d ago" },
    { id: "c2", title: "Redis optimization for NestJS", snippet: "Use ioredis with connection pooling and…", messages: 12, when: "3d ago" },
    { id: "c3", title: "Best communities for founders", snippet: "AI Builders and Founders MENA both fit your goals…", messages: 4, when: "5d ago" },
    { id: "c4", title: "Career goals — next 30 days", snippet: "Let's break it into 3 tracks: hiring, fundraising, product…", messages: 9, when: "1w ago" },
  ],

  notifications: [
    { icon: "briefcase", title: "New job matching your profile", body: "Senior Backend Engineer at Acme AI · 96% match", when: "2h ago", unread: true },
    { icon: "users", title: "Community invitation", body: "You've been invited to Founders MENA", when: "5h ago", unread: true },
    { icon: "calendar", title: "Event reminder", body: "AI Founders Mixer · Tue 6 PM", when: "1d ago", unread: false },
    { icon: "message-square", title: "Maya R. replied in #founders", body: "\"Happy to make the intro — let's chat tomorrow.\"", when: "1d ago", unread: false },
    { icon: "sparkles", title: "Kai found 3 new opportunities", body: "Based on your last conversation about AI infra roles", when: "2d ago", unread: false },
  ],

  trending: ["AI Agents", "Dubai Jobs", "NestJS", "Startup Funding", "Vector DBs"],

  insights: [
    { icon: "eye", text: "3 companies viewed your profile this week" },
    { icon: "briefcase", text: "12 jobs added matching your filters since yesterday" },
    { icon: "trending-up", text: "2 communities you're in are trending" },
    { icon: "clock", text: "Best time to apply for AI roles: today, 4–6 PM" },
  ],

  saved: [
    { kind: "job", title: "Founding Engineer — LedgerLoop", meta: "Remote · Equity heavy", savedAt: "Yesterday" },
    { kind: "community", title: "Founders MENA", meta: "6,210 members · 4 mutual", savedAt: "2d ago" },
    { kind: "event", title: "AI Summit 2026 · Abu Dhabi", meta: "12–14 Jun · 480 going", savedAt: "3d ago" },
  ],

  // ── Global DMs (the app's /chat route) ─────────────────────────
  // NOTE: in real Key.ai, /chat is DM-only across communities.
  // Channels live INSIDE a community (Discord-style server) — see communityChannels below.
  dmInbox: {
    tabs: [
      { id: "ALL", label: "All" },
      { id: "DMS", label: "DMs", count: 8 },
      { id: "EVENT", label: "Events" },
      { id: "GROUP", label: "Groups" },
      { id: "REQUESTS", label: "Requests", count: 2 },
    ],
    conversations: [
      { id: "dm-maya", name: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500", presence: "online", lastMsg: "Happy to make the warm intro — let's chat tomorrow.", when: "2m", unread: 2, fromCommunity: "AI Builders" },
      { id: "dm-aarav", name: "Aarav Kapoor", initials: "AK", color: "from-amber-300 to-orange-500", presence: "away", lastMsg: "Sent over the term sheet redlines doc.", when: "1h", unread: 0, fromCommunity: "Founders MENA" },
      { id: "dm-leila", name: "Leila Hassan", initials: "LH", color: "from-emerald-300 to-teal-500", presence: "offline", lastMsg: "Loved your PostHog event taxonomy thread!", when: "3h", unread: 0, fromCommunity: "AI Builders" },
      { id: "grp-eval", name: "AI Evals working group", initials: "AE", color: "from-violet-300 to-indigo-500", presence: "online", lastMsg: "Maya: should we sync this Friday?", when: "5h", unread: 1, group: 6 },
      { id: "evt-summit", name: "AI Summit · Abu Dhabi attendees", initials: "AS", color: "from-cyan-300 to-blue-500", presence: "online", lastMsg: "Sasha shared a hotel block code.", when: "1d", unread: 0, group: 124, eventChat: true },
      { id: "dm-sasha", name: "Sasha Lin", initials: "SL", color: "from-cyan-300 to-blue-500", presence: "offline", lastMsg: "You: thanks, will review tonight!", when: "1d", unread: 0, fromCommunity: "NestJS Architects" },
      { id: "req-kara", name: "Kara N.", initials: "KN", color: "from-rose-300 to-pink-500", presence: "online", lastMsg: "Hi Rohan, found you via AI Builders — quick question on…", when: "2d", unread: 1, request: true },
    ],
    activeMessages: [
      { from: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500", time: "10:42 AM", text: "Quick one — Acme AI is hiring senior backend. Want me to make the intro?" },
      { from: "Rohan Jain", initials: "RJ", color: "from-indigo-500 to-violet-600", time: "10:55 AM", text: "Yes please — that role looked like a strong match.", self: true },
      { from: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500", time: "11:01 AM", text: "Sending now. Their CTO is Emma — they like a short Loom over a CV. Kai can draft you one." },
      { from: "Rohan Jain", initials: "RJ", color: "from-indigo-500 to-violet-600", time: "11:14 AM", text: "On it. Will share a draft tonight.", self: true },
      { from: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500", time: "Just now", text: "Happy to make the warm intro — let's chat tomorrow." },
    ],
  },

  // ── Per-community website (subdomain ServerHome) ───────────────
  communityWebsite: {
    name: "AI Builders",
    handle: "ai-builders.key.ai",
    tagline: "The home for AI infra & founder builders in MENA + EU.",
    description: "We're 12k+ engineers, founders and operators building the next wave of AI products. Weekly threads, monthly mixers, in-depth library, member-only opportunities feed. No fluff.",
    members: 12480,
    online: 1842,
    foundedYear: 2024,
    cover: "linear-gradient(135deg, #6366f1, #ec4899, #f59e0b)",
    sections: [
      { type: "hero", title: "Build AI products with the people who already are.", subtitle: "Weekly playbooks · live mixers · vetted opportunities. Free for first 100 members of every cohort." },
      { type: "stats", items: [["Members","12,480"],["Active this week","3,210"],["Posts in library","147"],["MRR for members","$8,420"]] },
      { type: "perks", title: "What you get inside", items: [
        { icon: "message-square", title: "6 active channels", desc: "From #jobs to #ai-infra. Threaded, searchable, Kai-summarized." },
        { icon: "book-open", title: "Curated library", desc: "147 playbooks, threads & recordings — indexed for semantic search." },
        { icon: "calendar", title: "Members-only events", desc: "Monthly mixers in Dubai + virtual deep-dives." },
        { icon: "users", title: "Warm intros", desc: "Maya, Aarav, Leila and 9 other operators run intros every week." },
        { icon: "rocket", title: "Vetted opportunities", desc: "Kai pulls jobs, grants and angel deals from members' Slack into the feed." },
        { icon: "sparkles", title: "Community Kai", desc: "An assistant trained on this community's library, channels and people." },
      ]},
      { type: "members", title: "Who's inside", count: 12480 },
      { type: "events", title: "Upcoming events" },
      { type: "pricing", title: "Membership", price: "$29 / mo", note: "First 7 days free · cancel anytime" },
      { type: "faq", title: "FAQ", items: [
        ["Who is this for?","Engineers and founders shipping AI products. We're strict on the bar — your application is reviewed."],
        ["Is there a free tier?","First 100 members of each cohort get free Member access; after that it's $29/mo."],
        ["How is Kai different here?","Community Kai is trained on AI Builders' library + channels — answers cite our threads, not the open web."],
      ]},
    ],
  },

  // ── Per-community channels (Discord-style server) ──────────────
  communityChannels: {
    serverName: "AI Builders",
    serverHandle: "ai-builders.key.ai",
    tabs: [
      { id: "ALL", label: "All" },
      { id: "CHANNELS", label: "Channels" },
      { id: "MESSAGES", label: "DMs" },
    ],
    categories: [
      {
        id: "welcome", name: "Welcome",
        channels: [
          { id: "rules", name: "rules", type: "public", unread: 0, locked: false },
          { id: "introductions", name: "introductions", type: "public", unread: 0 },
          { id: "announcements", name: "announcements", type: "public", unread: 1, badge: "📣" },
        ],
      },
      {
        id: "core", name: "Core",
        channels: [
          { id: "general", name: "general", type: "public", unread: 3 },
          { id: "ai-infra", name: "ai-infra", type: "public", unread: 5 },
          { id: "jobs", name: "jobs", type: "public", unread: 12, badge: "Kai" },
          { id: "founders", name: "founders", type: "public", unread: 0 },
          { id: "show-and-tell", name: "show-and-tell", type: "public", unread: 0 },
        ],
      },
      {
        id: "voice", name: "Voice rooms",
        channels: [
          { id: "lounge", name: "lounge", type: "voice", users: 4 },
          { id: "deep-work", name: "deep-work", type: "voice", users: 0 },
        ],
      },
      {
        id: "private", name: "Private",
        channels: [
          { id: "leadership", name: "leadership", type: "public", unread: 0, locked: true },
          { id: "mods", name: "mods", type: "public", unread: 0, locked: true },
        ],
      },
    ],
    members: [
      { name: "Rohan Jain", initials: "RJ", color: "from-indigo-500 to-violet-600", role: "Owner", presence: "online" },
      { name: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500", role: "Admin", presence: "online" },
      { name: "Aarav Kapoor", initials: "AK", color: "from-amber-300 to-orange-500", role: "Moderator", presence: "away" },
      { name: "Leila Hassan", initials: "LH", color: "from-emerald-300 to-teal-500", role: "Creator", presence: "online" },
      { name: "Sasha Lin", initials: "SL", color: "from-cyan-300 to-blue-500", role: "Member", presence: "offline" },
    ],
    messages: {
      jobs: [
        { author: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500", time: "10:42 AM", text: "Acme AI is hiring a senior backend engineer. They're a portfolio company — happy to make a warm intro.", reactions: [{e:"🔥",n:6},{e:"👀",n:3}], threadCount: 4 },
        { author: "Kai", isKai: true, time: "10:43 AM", text: "I extracted this as an opportunity for the feed. It also matches @rohan's profile (96%) — pinging for review.", chip: "Auto-extracted by Kai" },
        { author: "Aarav Kapoor", initials: "AK", color: "from-amber-300 to-orange-500", time: "10:55 AM", text: "If anyone's looking for a founding engineer at LedgerLoop — DM me. Equity-heavy, remote, MENA preferred." },
        { author: "Leila Hassan", initials: "LH", color: "from-emerald-300 to-teal-500", time: "11:14 AM", text: "Question for the room — how are folks structuring AI eval pipelines in production?" },
        { author: "Rohan Jain", initials: "RJ", color: "from-indigo-500 to-violet-600", time: "11:21 AM", text: "We use a golden-set + nightly regression with PostHog as the dashboard. Happy to share our setup." },
      ],
    },
    pinned: [
      { title: "How we use Kai for opportunity ingest", author: "Maya R.", when: "Pinned · 2w ago" },
      { title: "Channel guide & etiquette", author: "Mods", when: "Pinned" },
    ],
  },

  // ── Library / Knowledge ────────────────────────────────────────
  library: {
    categories: [
      { id: "ai-infra", name: "AI Infrastructure", count: 48 },
      { id: "fundraising", name: "Fundraising", count: 22 },
      { id: "hiring", name: "Hiring & Teams", count: 31 },
      { id: "product", name: "Product & Design", count: 27 },
      { id: "go-to-market", name: "Go-to-market", count: 19 },
    ],
    posts: [
      { kind: "thread", title: "From 0 → 1M users: lessons from scaling Postgres", author: "Maya Reddy", initials: "MR", category: "AI Infrastructure", reads: 2310, replies: 24, when: "2d ago", tags: ["postgres","scaling"] },
      { kind: "doc", title: "Founder hiring playbook (Series A)", author: "Aarav Kapoor", initials: "AK", category: "Hiring & Teams", reads: 1840, replies: 12, when: "5d ago", tags: ["hiring","founders"] },
      { kind: "video", title: "Building agents w/ Vertex AI — recording", author: "Tech Builders", initials: "TB", category: "AI Infrastructure", reads: 1290, replies: 8, when: "1w ago", tags: ["agents","vertex"] },
      { kind: "thread", title: "What's working for cold outbound in MENA?", author: "Leila Hassan", initials: "LH", category: "Go-to-market", reads: 940, replies: 31, when: "1w ago", tags: ["sales","mena"] },
      { kind: "doc", title: "Term sheet redlines from 7 founders", author: "Founders MENA", initials: "FM", category: "Fundraising", reads: 3120, replies: 41, when: "2w ago", tags: ["fundraising","legal"] },
      { kind: "thread", title: "Our PostHog event taxonomy", author: "Rohan Jain", initials: "RJ", category: "Product & Design", reads: 612, replies: 9, when: "3w ago", tags: ["analytics","posthog"] },
    ],
  },

  // ── Connectors / Integrations ─────────────────────────────────
  connectors: [
    { id: "slack", name: "Slack", category: "Source", desc: "Ingest channel messages → opportunities, people, library threads.", status: "connected", icon: "S", color: "bg-purple-100 text-purple-700", channels: 3, lastSync: "2 min ago" },
    { id: "notion", name: "Notion", category: "Library", desc: "Sync Notion pages and databases into the community library.", status: "connected", icon: "N", color: "bg-gray-100 text-gray-800", lastSync: "1h ago" },
    { id: "google-drive", name: "Google Drive", category: "Library", desc: "Pull docs and PDFs into the searchable library.", status: "available", icon: "D", color: "bg-blue-100 text-blue-700" },
    { id: "linkedin", name: "LinkedIn", category: "Profile", desc: "Enrich profiles with LinkedIn role, employer, skills.", status: "connected", icon: "L", color: "bg-sky-100 text-sky-700" },
    { id: "google-calendar", name: "Google Calendar", category: "Events", desc: "Auto-sync community events to your calendar.", status: "available", icon: "C", color: "bg-amber-100 text-amber-700" },
    { id: "stripe", name: "Stripe Connect", category: "Payments", desc: "Accept paid memberships, events and content via Stripe.", status: "connected", icon: "$", color: "bg-indigo-100 text-indigo-700" },
    { id: "github", name: "GitHub", category: "Source", desc: "Pull issues and discussions into Kai's context.", status: "available", icon: "G", color: "bg-gray-100 text-gray-800" },
    { id: "discord", name: "Discord", category: "Source", desc: "Bridge Discord channels into Key chat and Kai ingest.", status: "available", icon: "D", color: "bg-indigo-50 text-indigo-700" },
    { id: "zapier", name: "Zapier", category: "Automation", desc: "Trigger 6,000+ apps from Key events.", status: "available", icon: "Z", color: "bg-orange-100 text-orange-700" },
    { id: "crustdata", name: "Crustdata", category: "Profile", desc: "Profile enrichment via Crustdata (AI Builders).", status: "connected", icon: "C", color: "bg-emerald-100 text-emerald-700" },
  ],

  // ── Role-based access control ─────────────────────────────────
  roles: [
    { id: "owner", name: "Owner", count: 1, color: "bg-rose-100 text-rose-700", desc: "Full control of the community — billing, plan, members, deletion." },
    { id: "admin", name: "Admin", count: 4, color: "bg-amber-100 text-amber-700", desc: "Manage members, roles, content, and settings (no billing)." },
    { id: "moderator", name: "Moderator", count: 9, color: "bg-indigo-100 text-indigo-700", desc: "Approve posts, mute users, manage Q&A and polls." },
    { id: "creator", name: "Creator", count: 38, color: "bg-emerald-100 text-emerald-700", desc: "Post, host events, and earn from paid content." },
    { id: "member", name: "Member", count: 12428, color: "bg-gray-100 text-gray-700", desc: "Standard member — chat, react, RSVP, browse library." },
    { id: "guest", name: "Guest", count: 0, color: "bg-gray-50 text-gray-500", desc: "Read-only invite, time-limited." },
  ],
  permissionMatrix: [
    { feature: "Post in chat", roles: { owner: true, admin: true, moderator: true, creator: true, member: true, guest: false } },
    { feature: "Create channel", roles: { owner: true, admin: true, moderator: true, creator: false, member: false, guest: false } },
    { feature: "Publish to library", roles: { owner: true, admin: true, moderator: true, creator: true, member: false, guest: false } },
    { feature: "Host event", roles: { owner: true, admin: true, moderator: true, creator: true, member: false, guest: false } },
    { feature: "Sell paid content", roles: { owner: true, admin: true, moderator: false, creator: true, member: false, guest: false } },
    { feature: "Invite members", roles: { owner: true, admin: true, moderator: true, creator: false, member: false, guest: false } },
    { feature: "Manage roles", roles: { owner: true, admin: true, moderator: false, creator: false, member: false, guest: false } },
    { feature: "Configure connectors", roles: { owner: true, admin: true, moderator: false, creator: false, member: false, guest: false } },
    { feature: "Access billing", roles: { owner: true, admin: false, moderator: false, creator: false, member: false, guest: false } },
    { feature: "Delete community", roles: { owner: true, admin: false, moderator: false, creator: false, member: false, guest: false } },
  ],

  // ── Community payments & subscriptions (admin view) ───────────
  communityBilling: {
    plan: { name: "Growth", price: "$199", interval: "monthly", renews: "Jun 12, 2026", platformFee: "5%" },
    metrics: {
      mrr: "$8,420",
      payingMembers: 142,
      gmvMonth: "$24,180",
      payouts: "$22,971",
      creditsUsed: 47820,
      creditsIncluded: 100000,
    },
    products: [
      { name: "Pro Membership", price: "$29/mo", subscribers: 142, status: "active" },
      { name: "AI Builders Summit ticket", price: "$199", buyers: 86, status: "active" },
      { name: "Vector Search Course", price: "$79", buyers: 64, status: "active" },
      { name: "1:1 Mentor Sessions", price: "$120/session", buyers: 18, status: "draft" },
    ],
    payouts: [
      { date: "12 May", amount: "$5,210", status: "paid", to: "Stripe Connect" },
      { date: "5 May", amount: "$4,830", status: "paid", to: "Stripe Connect" },
      { date: "28 Apr", amount: "$4,124", status: "paid", to: "Stripe Connect" },
      { date: "21 Apr", amount: "$3,910", status: "paid", to: "Stripe Connect" },
    ],
    coupons: [
      { code: "MENA20", discount: "20%", uses: "47/100", expires: "30 Jun" },
      { code: "FOUNDER10", discount: "10%", uses: "12/∞", expires: "—" },
    ],
  },

  // ── Returning-user journey (the motivation hook) ──────────────
  journey: {
    streak: 47,
    rank: { percentile: 5, scope: "AI Builders" }, // top 5% of community
    monthLabel: "May 2026",
    badge: "Builder · 6 months",
    metrics: [
      { label: "Profile",  value: "72%",    delta: "+42 this month",   sparkline: [30,30,32,40,48,55,62,68,70,71,72,72] },
      { label: "Network",  value: "+47",    delta: "mutual intros",     sparkline: [12,14,18,22,28,32,35,40,42,44,46,47] },
      { label: "Library",  value: "23",     delta: "playbooks read",    sparkline: [3,5,8,9,12,14,15,18,19,21,22,23] },
      { label: "Kai chats",value: "124",    delta: "+38 vs last month", sparkline: [60,68,72,74,80,86,92,98,108,114,120,124] },
      { label: "Earnings", value: "$8,420", delta: "+12% MoM",          sparkline: [42,51,48,65,72,70,84,88,92,96,110,142] },
    ],
    nextMilestone: { label: "50-day streak", in: 3, reward: "200 AI credits + Builder badge upgrade" },
  },

  // ── Public profile (what OTHERS see when they visit you) ───────
  publicProfile: {
    handle: "rohan-jain",
    url: "https://key.ai/u/rohan-jain",
    name: "Rohan Jain",
    headline: "Founder & engineer · Key.ai · Building an AI network for builders",
    role: "Founder · Engineering",
    location: "Dubai, UAE",
    avatar: "RJ",
    avatarColor: "from-indigo-500 to-violet-600",
    coverGradient: "linear-gradient(135deg, #1c39bb 0%, #6366f1 50%, #a78bfa 100%)",
    memberSince: "Jan 2024",
    pronouns: "he/him",
    badges: [
      { id: "builder",     label: "Builder · 6 mo",     icon: "hammer",      tone: "brand"   },
      { id: "top-5",       label: "Top 5% · AI Builders",icon: "trophy",      tone: "amber"   },
      { id: "library",     label: "Library contributor",icon: "book-open",   tone: "neutral" },
      { id: "mentor",      label: "5★ mentor · 12 reviews", icon: "star",    tone: "amber"   },
      { id: "founder",     label: "Verified founder",   icon: "badge-check", tone: "brand"   },
      { id: "early",       label: "Early member · #284",icon: "sparkles",    tone: "neutral" },
    ],
    publicStats: [
      { label: "Days active",    value: "47",     sub: "current streak"          },
      { label: "Contributions",  value: "23",     sub: "library threads + Q&A"   },
      { label: "Intros made",    value: "47",     sub: "warm intros via Kai"     },
      { label: "Communities",    value: "2",      sub: "active in"               },
    ],
    skills: ["NestJS", "Postgres", "Kafka", "AI infra", "Founder ops", "Vector search", "Python", "TypeScript"],
    bio: "Founder & engineer building Key.ai — an AI-powered network for professionals to discover opportunities, communities, and mentors. Previously led platform engineering at three startups (acquired/bankrupt mix). MENA + remote.",
    activity: [
      { kind: "library", icon: "book-open", title: "Our PostHog event taxonomy",  meta: "612 reads · 9 replies", when: "3w ago", href: "library.html" },
      { kind: "thread",  icon: "message-square", title: "Why we picked Qdrant over pgvector for 12k members", meta: "in #ai-infra · 24 reactions", when: "1mo ago", href: "community-channels.html" },
      { kind: "event",   icon: "calendar", title: "Hosted: AI Founders Mixer · Dubai (March)", meta: "62 attended", when: "2mo ago", href: "events.html" },
      { kind: "intro",   icon: "handshake", title: "Made an intro: Maya R. ↔ Acme AI's CTO",   meta: "led to a hire",  when: "2mo ago" },
    ],
    endorsements: [
      { from: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500", role: "Founder · LedgerLoop", text: "Rohan made the most useful intro of my fundraising. Reads people fast." },
      { from: "Aarav Kapoor", initials: "AK", color: "from-amber-300 to-orange-500", role: "Eng Lead · Acme AI", text: "Best PostHog event-taxonomy thread on Key. We forked it. Twice." },
      { from: "Leila Hassan", initials: "LH", color: "from-emerald-300 to-teal-500", role: "Creator · Hub71", text: "If you're building in MENA, follow him. Quietly does the boring work right." },
    ],
    communities: [
      { name: "AI Builders",     members: 12480, role: "Member · #284",     since: "Jan 2024", href: "community-website.html" },
      { name: "NestJS Architects", members: 8210, role: "Active contributor", since: "Mar 2024", href: "community-website.html" },
    ],
    contactStrength: "Open to · intros, advisor calls (paid), early-stage angel checks ($2K–$10K)",
    activeStatus: "online", // online | away | offline
    lastSeen: "Active now",
    profileViews: {
      today: 47,
      yesterday: 39,
      last7: [12, 18, 22, 31, 28, 39, 47],
      last7Labels: ["Wed","Thu","Fri","Sat","Sun","Mon","Tue"],
      uniqueWeek: 184,
    },
    viewedBy: [
      { name: "Stripe recruiter", initials: "S", color: "from-violet-300 to-indigo-500", role: "via LinkedIn search", when: "12m ago" },
      { name: "Maya Reddy",       initials: "MR", color: "from-pink-300 to-rose-500", role: "AI Builders · saw your library post", when: "1h ago" },
      { name: "3 anonymous",      initials: "·", color: "from-gray-300 to-gray-500", role: "From #jobs in 2 communities", when: "today" },
    ],
    progressNext: {
      label: "Trusted Advisor",
      description: "3 more endorsements unlocks the Trusted Advisor badge + premium advisor listing.",
      current: 12,
      target: 15,
      reward: "Listed in /advisors directory · paid advisor calls go live",
    },
    shareTexts: {
      linkedin: "Find me on Key — the AI-powered network for builders.",
      twitter: "I'm on Key.ai — AI-powered network for AI infra builders. Connect with me here:",
      whatsapp: "Hey! Here's my Key profile — easiest way to chat or get an intro:",
      email_subject: "My Key profile",
      email_body: "Find my Key profile here — it's a faster way to see what I'm working on than LinkedIn.",
    },
  },

  // ── Community detail (deep) — used to push community-detail.html ──
  communityDetail: {
    handle: "ai-builders",
    name: "AI Builders",
    tagline: "The home for AI infra & founder builders in MENA + EU.",
    description: "12,480 engineers, founders and operators building the next wave of AI products. Weekly playbooks, monthly mixers, vetted opportunities — no fluff.",
    cover: "linear-gradient(135deg, #1c39bb 0%, #6366f1 50%, #a78bfa 100%)",
    foundedYear: 2024,
    founder: { name: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500" },
    you: { joined: true, role: "Member · #284", joinedDate: "Jan 2024" },
    stats: {
      members: 12480,
      onlineNow: 1842,
      postsThisWeek: 87,
      mrr: "$8.4K",
      growthPctMonth: 14,
      retention30d: 91,
      memberGrowth: [4200, 5100, 6300, 7400, 8100, 9200, 10400, 11200, 11800, 12100, 12300, 12480], // 12 months
      memberGrowthLabels: ["Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar","Apr","May"],
    },
    activeNow: [
      { name: "Maya R.", initials: "MR", color: "from-pink-300 to-rose-500" },
      { name: "Aarav K.", initials: "AK", color: "from-amber-300 to-orange-500" },
      { name: "Leila H.", initials: "LH", color: "from-emerald-300 to-teal-500" },
      { name: "Sasha L.", initials: "SL", color: "from-cyan-300 to-blue-500" },
      { name: "Rohan J.", initials: "RJ", color: "from-indigo-500 to-violet-600" },
      { name: "Nadia K.", initials: "NK", color: "from-violet-300 to-purple-500" },
      { name: "Idris A.", initials: "IA", color: "from-rose-300 to-pink-500" },
      { name: "Wen S.",   initials: "WS", color: "from-teal-300 to-cyan-500" },
    ],
    leaderboard: [
      { rank: 1, name: "Maya Reddy",     initials: "MR", color: "from-pink-300 to-rose-500", role: "Founder · LedgerLoop", contributions: 142, change: "+12" },
      { rank: 2, name: "Aarav Kapoor",   initials: "AK", color: "from-amber-300 to-orange-500", role: "Eng Lead · Acme",     contributions: 118, change: "+8" },
      { rank: 3, name: "Leila Hassan",   initials: "LH", color: "from-emerald-300 to-teal-500", role: "Creator · Hub71",    contributions: 96,  change: "+15" },
      { rank: 4, name: "Rohan Jain",     initials: "RJ", color: "from-indigo-500 to-violet-600", role: "Founder · Key.ai · YOU", contributions: 87, change: "+9", isYou: true },
      { rank: 5, name: "Sasha Lin",      initials: "SL", color: "from-cyan-300 to-blue-500", role: "Staff Eng · Stripe",     contributions: 64,  change: "+4" },
    ],
    pinnedPosts: [
      { kind: "doc",    title: "Channel guide & etiquette",                          author: "Mods",     when: "Pinned"      },
      { kind: "thread", title: "How we use Kai for opportunity ingest",              author: "Maya R.",  when: "Pinned · 2w" },
      { kind: "video",  title: "Recording: Building agents w/ Vertex AI",            author: "Tech B.",  when: "Pinned · 1mo"},
    ],
    openRoles: [
      { title: "Senior Backend Engineer", company: "Acme AI",     match: 96, posted: "2h"  },
      { title: "Founding Engineer",       company: "LedgerLoop",  match: 86, posted: "1d"  },
      { title: "Staff Platform Engineer", company: "Stripe",      match: 91, posted: "5h"  },
    ],
    upcomingEvents: [
      { title: "AI Founders Mixer · Dubai",         date: "Tue 18 May · 6 PM",   going: 12,  kind: "in-person" },
      { title: "Building Agents w/ Vertex AI",      date: "Thu 20 May · 7 PM",   going: 86,  kind: "online"   },
      { title: "AI Summit 2026 · Abu Dhabi",        date: "12–14 Jun",           going: 480, kind: "in-person" },
    ],
    recentActivity: [
      { kind: "thread",    icon: "message-square", who: "Maya R.",  what: "posted in #jobs",        excerpt: "Acme AI is hiring a senior backend...",                when: "2h" },
      { kind: "milestone", icon: "trophy",         who: "Community", what: "hit 12,480 members",    excerpt: "+1,200 this month · 14% MoM growth.",                  when: "5h" },
      { kind: "library",   icon: "book-open",      who: "Leila H.", what: "shared a playbook",      excerpt: "Term sheet redlines from 7 founders.",                 when: "1d" },
      { kind: "event",     icon: "calendar",       who: "AI Builders", what: "RSVP'd",              excerpt: "62 members going to AI Founders Mixer Tue.",           when: "1d" },
      { kind: "poll",      icon: "bar-chart-3",    who: "Mods",     what: "ran a poll",              excerpt: "Should we host an in-person dinner? 68% yes.",        when: "2d" },
    ],
    rules: [
      "Be kind. Disagreement is fine, contempt is not.",
      "No DM spam. Use #introductions first.",
      "Cite your sources. Especially in #ai-infra.",
      "If you ship, share. We celebrate launches in #show-and-tell.",
    ],
  },

  // ── Agent workforce — index-agent.html ────────────────────────
  // Personalized agents that run on the user's behalf. Three Key-shipped defaults
  // (Community / Event / Relationship Manager) + visual workflow builder + marketplace.
  agentWorkforce: {
    todayCount: 47,
    timeSaved: "3h 24m",
    activeCount: 3,
    pausedCount: 1,

    // ── Live stream: rich, expandable agent activity (timeline-first UX) ──
    // Each entry is one "thought" or action. Kai-style — visible reasoning + outputs.
    liveStream: [
      {
        id: "s1", agent: "Relationship Mgr", agentIcon: "handshake", agentColor: "from-[#ec4899] to-[#a855f7]",
        status: "streaming",   // streaming | needs-review | done | failed | thinking
        when: "just now",
        title: "Drafting a check-in for Maya R.",
        // Text that "types in" character by character on this item
        streamText: "Maya, it's been about two weeks. I noticed you opened a seed round at LedgerLoop — congrats. Quick one: I'm interviewing at Acme AI next week (the role you flagged). Worth grabbing 20 min before that to compare notes? Free Tue or Thu evening Dubai time.",
        sources: ["last DM 14d ago", "her #founders post 2d ago", "your saved Acme thread"],
        actions: [{ label: "Approve & send", primary: true, icon: "send" }, { label: "Refine tone", icon: "wand-2" }, { label: "Cancel", icon: "x" }],
      },
      {
        id: "s2", agent: "Community Agent", agentIcon: "users", agentColor: "from-[#1c39bb] to-[#142885]",
        status: "done",
        when: "5m ago",
        title: "Summarized #ai-infra · 18 unread → 3 you should read",
        details: [
          "**Aarav K.** posted a benchmark of Qdrant vs pgvector at 12K members — Qdrant wins on p99 latency",
          "**Wen S.** open-sourced their LLM router — 50ms p99 in 1 vCPU. Relevant to your Acme interview prep",
          "**Maya R.** asked: what's everyone using for agent eval? 11 replies, mostly Braintrust + custom golden-set",
        ],
        sources: ["18 messages in #ai-infra · last 24h"],
        actions: [{ label: "Open #ai-infra", icon: "arrow-up-right" }, { label: "Save summary", icon: "bookmark" }],
      },
      {
        id: "s3", agent: "Event Agent", agentIcon: "calendar", agentColor: "from-[#f59e0b] to-[#c54600]",
        status: "done",
        when: "12m ago",
        title: "RSVP'd you to AI Founders Mixer · Tue 6 PM",
        details: ["96% relevance match · 3 of your DMs are going · Maya is co-hosting · 1.2km from your office"],
        sources: ["your calendar (no conflict)", "your interest in 'in-person mixers'"],
        actions: [{ label: "View event", icon: "arrow-up-right" }, { label: "Add Loom intro to brief", icon: "video" }],
        handoff: "rel-mgr-followup", // hands off to Relationship Mgr after the event
      },
      {
        id: "s4", agent: "Community Agent", agentIcon: "users", agentColor: "from-[#1c39bb] to-[#142885]",
        status: "needs-review",
        when: "27m ago",
        title: "Filtered 12 #jobs posts · 1 above your match threshold",
        details: ["**Senior Backend Engineer · Acme AI** — 96% match · Maya R. can intro · posted 2h ago"],
        actions: [{ label: "Open job", primary: true, icon: "briefcase" }, { label: "Skip", icon: "x" }],
      },
      {
        id: "s5", agent: "Relationship Mgr", agentIcon: "handshake", agentColor: "from-[#ec4899] to-[#a855f7]",
        status: "done",
        when: "1h ago",
        title: "Logged your call with Aarav K. · pulled 3 action items",
        details: [
          "Action: send him your PostHog event taxonomy doc · due Friday",
          "Action: intro him to Stripe's Sasha for the platform-eng role · due Monday",
          "Note: he's hiring 2 staff engineers · keep on radar",
        ],
        sources: ["calendar event 'Aarav 1:1'", "your meeting notes (Granola)"],
      },
      {
        id: "s6", agent: "Community Agent", agentIcon: "users", agentColor: "from-[#1c39bb] to-[#142885]",
        status: "failed",
        when: "3h ago",
        title: "Tried to alert you about @rohan in #leadership",
        details: ["Slack source disconnected · re-auth needed"],
        actions: [{ label: "Reconnect Slack", primary: true, icon: "plug" }],
      },
    ],

    // ── Conversational agent builder examples (Lindy / v0 style) ──
    builderExamples: [
      "When Maya posts in any community, ping me with her message",
      "Every Friday at 5pm, draft a recap of what I shipped this week",
      "If a job above 90% match shows up, draft an intro request to my best mutual",
      "When my calendar shows an investor meeting, prep a research brief 24h before",
      "Summarize my entire inbox into 5 bullets every morning at 8am",
    ],

    // Sample agent that Kai builds when user describes something — renders in builder preview
    builderPreview: {
      name: "Maya Watcher",
      icon: "eye",
      gradient: "from-[#ec4899] to-[#a855f7]",
      trigger: "Any post by Maya Reddy in any community I'm in",
      filter: "All posts (no filter)",
      action: "Notify me + draft a reply in your tone",
      autonomy: "suggest",
      sources: ["AI Builders", "Founders MENA"],
      runEvery: "real-time",
    },

    liveTicker: [
      { agent: "Relationship Mgr", icon: "handshake",  action: "Drafted check-in for Maya R. — last contact 2w ago",   when: "2m",  status: "needs-review" },
      { agent: "Community Agent",  icon: "users",       action: "Summarized #ai-infra · 18 unread → 3 you should read",  when: "5m",  status: "done" },
      { agent: "Event Agent",      icon: "calendar",    action: "RSVP'd you to AI Founders Mixer (96% relevance)",       when: "12m", status: "done" },
      { agent: "Community Agent",  icon: "users",       action: "Filtered 12 #jobs posts → 2 above your match threshold", when: "27m", status: "done" },
      { agent: "Relationship Mgr", icon: "handshake",   action: "Logged your call with Aarav K. · pulled 3 action items",when: "1h",  status: "done" },
      { agent: "Event Agent",      icon: "calendar",    action: "Declined 4 low-relevance event invites",                when: "2h",  status: "done" },
    ],

    // The 3 Key-shipped default agents
    agents: [
      {
        id: "community",
        name: "Community Agent",
        icon: "users",
        gradient: "from-[#1c39bb] to-[#142885]",
        status: "active",
        autonomy: "auto",      // auto | suggest | review
        oneLiner: "Watches your communities so you don't have to.",
        triggers: ["New post in joined channels", "@mentions of you", "Milestone events"],
        actions: ["Summarize unread", "Alert on mentions", "Draft replies for review", "Filter low-signal channels"],
        sources: ["AI Builders", "NestJS Architects", "Founders MENA"],
        runsToday: 27,
        runsTotal: 1240,
        lastRun: "5m ago",
        lastResult: "Summarized #ai-infra · 18 unread → 3 you should read",
        insight: "Read 247 posts on your behalf this week",
      },
      {
        id: "event",
        name: "Event Agent",
        icon: "calendar",
        gradient: "from-[#f59e0b] to-[#c54600]",
        status: "active",
        autonomy: "review",
        oneLiner: "Picks the 2 events worth your time. Skips the 12 that aren't.",
        triggers: ["New event invite", "24h before an event", "Day after an event"],
        actions: ["Score relevance", "RSVP if >90% match", "Brief you with attendees + agenda", "Schedule follow-up reminders"],
        sources: ["Calendar (Google)", "Community events", "DM event invites"],
        runsToday: 5,
        runsTotal: 142,
        lastRun: "12m ago",
        lastResult: "RSVP'd you to AI Founders Mixer (96% relevance)",
        insight: "Filtered 14 events this week, you attended 2",
      },
      {
        id: "relationship",
        name: "Relationship Manager",
        icon: "handshake",
        gradient: "from-[#ec4899] to-[#a855f7]",
        status: "active",
        autonomy: "suggest",
        oneLiner: "Remembers everyone you meet. Tells you when to reach out.",
        triggers: ["Time since last contact > threshold", "Conversation context update", "Network signal change"],
        actions: ["Suggest who to reach out to", "Draft warm intros", "Log meetings + action items", "Birthday + milestone reminders"],
        sources: ["Inbox + DMs", "Calendar meetings", "Community interactions"],
        runsToday: 12,
        runsTotal: 387,
        lastRun: "2m ago",
        lastResult: "Drafted check-in for Maya R. — last contact 2w ago",
        insight: "Tracking 47 active relationships · 3 reminders sent today",
      },
      {
        id: "kai-paused",
        name: "Kai Trip Planner",
        icon: "plane",
        gradient: "from-gray-300 to-gray-500",
        status: "paused",
        autonomy: "suggest",
        oneLiner: "When you mention travel, surfaces events + people in that city.",
        triggers: ["Travel mentioned in chat", "Calendar event in another city"],
        actions: ["Find events in destination", "List network in that city", "Suggest meetups"],
        sources: ["Calendar", "Inbox"],
        runsToday: 0,
        runsTotal: 23,
        lastRun: "11d ago · paused",
        lastResult: "Paused — re-enable when planning a trip",
        insight: "Resumes when you mention travel",
      },
    ],

    // Featured workflow — n8n-style visual nodes (positioned via grid coords)
    featuredWorkflow: {
      name: "Job intro pipeline",
      description: "When a job posts in #jobs that matches your stack, draft a warm-intro request to a network connection.",
      runsThisWeek: 4,
      lastRun: "2h ago · success",
      nodes: [
        { id: "trigger",   type: "trigger",   icon: "zap",          label: "When new post in #jobs",     col: 1, row: 1, output: "" },
        { id: "filter",    type: "condition", icon: "filter",       label: "Skill match > 90%",          col: 2, row: 1, output: "passes 1 of 6 today" },
        { id: "lookup",    type: "kai",       icon: "user-search",  label: "Find best intro path",       col: 3, row: 1, output: "Maya R. → Acme CTO" },
        { id: "draft",     type: "kai",       icon: "edit-3",       label: "Draft intro message",        col: 4, row: 1, output: "draft ready" },
        { id: "approve",   type: "approval",  icon: "check-circle", label: "Wait for your approval",     col: 4, row: 2, output: "in your inbox" },
        { id: "notify",    type: "notify",    icon: "bell",         label: "Send via Key DM",            col: 5, row: 1, output: "ready to send" },
      ],
      connections: [
        ["trigger", "filter"], ["filter", "lookup"], ["lookup", "draft"], ["draft", "approve"], ["approve", "notify"],
      ],
    },

    // Recent runs across all agents
    recentRuns: [
      { agent: "Relationship Mgr", task: "Draft check-in to Maya R.",                   status: "needs-review", when: "2m ago",   duration: "1.4s" },
      { agent: "Community Agent",  task: "Summarize #ai-infra unread",                 status: "completed",    when: "5m ago",   duration: "2.1s" },
      { agent: "Event Agent",      task: "RSVP AI Founders Mixer",                      status: "completed",    when: "12m ago",  duration: "0.8s" },
      { agent: "Community Agent",  task: "Filter #jobs · skill match",                  status: "completed",    when: "27m ago",  duration: "3.2s" },
      { agent: "Relationship Mgr", task: "Log call with Aarav K.",                      status: "completed",    when: "1h ago",   duration: "1.9s" },
      { agent: "Event Agent",      task: "Decline low-relevance invites · 4 events",    status: "completed",    when: "2h ago",   duration: "0.6s" },
      { agent: "Community Agent",  task: "Alert · @rohan in #leadership",                status: "failed",       when: "3h ago",   duration: "—",   error: "Slack source disconnected" },
    ],

    // Marketplace — community-made + Key-recommended
    marketplace: [
      { id: "job-hunter",   name: "Job Hunter",        icon: "briefcase",       desc: "Scans every #jobs channel you're in for roles above your match threshold + drafts the intro.", installs: "12.4k", by: "Key official",  hue: "from-indigo-100 to-blue-100" },
      { id: "daily-brief",  name: "Daily Briefing",    icon: "sun",             desc: "Sends you a morning brief: what changed in your communities, your schedule, top 3 priorities.", installs: "8.2k", by: "Key official",  hue: "from-amber-100 to-rose-100" },
      { id: "investor-rec", name: "Investor Research", icon: "search",          desc: "Before any meeting tagged 'investor', pulls their recent investments, thesis, and mutual intros.", installs: "5.6k", by: "Maya R.",       hue: "from-violet-100 to-pink-100" },
      { id: "hiring",       name: "Hiring Pipeline",   icon: "users-round",     desc: "Tracks candidates across stages, drafts follow-ups, schedules interviews from your inbox.", installs: "3.1k", by: "Aarav K.",      hue: "from-emerald-100 to-teal-100" },
      { id: "newsletter",   name: "Newsletter Curator", icon: "newspaper",      desc: "Drafts your weekly newsletter from what you read + posted across communities.", installs: "2.8k", by: "Leila H.",      hue: "from-rose-100 to-amber-100" },
      { id: "founder-ops",  name: "Founder Ops",       icon: "rocket",          desc: "Standing reports: pipeline, fundraising, hiring, runway. Generated from your tools.", installs: "1.9k", by: "Founders MENA", hue: "from-blue-100 to-indigo-100" },
    ],

    // Insights / analytics for the workforce as a whole
    insights: {
      tasksWeek: 247,
      tasksTrend: "+18% vs last week",
      timeSavedWeek: "16h 12m",
      autoActions: 218,         // ran without your input
      reviewActions: 22,        // waiting on you
      acceptanceRate: 91,       // % of suggestions you accepted
    },
  },

  // ── Persona variants — different user states for the home page ──
  // Why: the rich home only shows the "power user" case. Real product needs to look great
  // for the new user, the event-only attendee, and the one-community light user too.
  personas: [
    { id: "rich",        label: "Power user",     sub: "rich data · multi-community",                  href: "index.html" },
    { id: "agent",       label: "Agent home",     sub: "AI workforce · workflow builder",              href: "index-agent.html" },
    { id: "minimalist",  label: "Minimalist",     sub: "least info · calm · Cron / Linear vibe",       href: "index-minimalist.html" },
    { id: "light",       label: "One community",  sub: "joined 1 community · 3 days in",               href: "index-one-community.html" },
    { id: "event",       label: "Event-only",     sub: "RSVP'd a single event · no community yet",     href: "index-event-only.html" },
    { id: "new",         label: "Brand new",      sub: "just signed up · no data yet",                 href: "index-new-user.html" },
  ],

  // EVENT-ONLY persona (Sasha just RSVP'd to AI Summit, no community joined, no Kai chats)
  eventOnly: {
    user: { name: "Sasha", avatar: "SL" },
    event: {
      title: "AI Summit · Abu Dhabi",
      kind: "in-person",
      date: "Friday 12 June · all-day",
      daysUntil: 30,
      city: "Abu Dhabi · Manarat Saadiyat",
      host: "Summit Group",
      going: 480,
      yourNetworkGoing: 0,
      cover: "linear-gradient(135deg, #1c39bb 0%, #6366f1 50%, #ec4899 100%)",
      agenda: [
        { time: "09:00", label: "Doors + breakfast" },
        { time: "10:00", label: "Keynote — \"Agents in 2027\" · Demis Hassabis" },
        { time: "11:30", label: "Builder track · 6 talks" },
        { time: "14:00", label: "Operator track · 4 talks" },
        { time: "16:00", label: "Open mixer · drinks + booths" },
        { time: "19:00", label: "Founders dinner (RSVP separately)" },
      ],
      bring: ["Photo ID matching ticket", "Business cards (booth swap)", "Layered clothing (AC heavy)"],
      kaiPrompts: [
        "What should I prepare before the AI Summit?",
        "Who at AI Summit should I try to meet?",
        "Help me write a lightning talk pitch for AI Summit",
      ],
    },
    similarPeople: [
      { name: "Maya R.",    initials: "MR", color: "from-pink-300 to-rose-500",   role: "Founder · LedgerLoop",       reason: "Going to AI Summit · same Builder track" },
      { name: "Aarav K.",   initials: "AK", color: "from-amber-300 to-orange-500", role: "Eng Lead · Acme",            reason: "Going · founder dinner RSVP" },
      { name: "Idris A.",   initials: "IA", color: "from-rose-300 to-pink-500",    role: "Founder · prev. Careem",     reason: "Going · same city, similar stage" },
    ],
    nearbyEvents: [
      { title: "AI Founders Mixer · Dubai",    when: "Tue 18 May · 6 PM",  going: 62 },
      { title: "Building Agents w/ Vertex AI", when: "Thu 20 May · 7 PM",  going: 86 },
    ],
    suggestedCommunity: { name: "AI Builders", members: 12480, why: "Hosting half the AI Summit speakers · 86 going from there" },
  },

  // ONE-COMMUNITY persona (Idris joined AI Builders 3 days ago, light Kai use)
  oneCommunity: {
    user: { name: "Idris", avatar: "IA", joinedDate: "3 days ago" },
    community: { name: "AI Builders", members: 12480, online: 1842, role: "Member · #12,481", joined: "3 days ago" },
    welcome: { from: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500", role: "Founder & admin", message: "Welcome to AI Builders, Idris! Drop a quick intro in #introductions when you have 30 seconds — it's the fastest way for the community to know you. And if you're hiring or looking, #jobs is the most active channel." },
    firstWeekChecklist: [
      { id: "intro",   icon: "user-check", label: "Post in #introductions",        done: false, reward: "+50 community points" },
      { id: "follow",  icon: "user-plus",   label: "Follow 3 active members",        done: true,  reward: "" },
      { id: "library", icon: "book-open",   label: "Read the community welcome doc", done: false, reward: "" },
      { id: "kai",     icon: "sparkles",    label: "Try Community Kai with one question", done: false, reward: "" },
      { id: "rsvp",    icon: "calendar",    label: "RSVP to your first event",       done: false, reward: "" },
    ],
    introduceYourselfIn: { channel: "#introductions", members: 1240, recent: "Wen, Nadia, +5 others introduced themselves this week" },
    peopleToMeet: [
      { name: "Maya Reddy",    initials: "MR", color: "from-pink-300 to-rose-500",  role: "Founder · LedgerLoop",       why: "Active in #jobs · makes warm intros" },
      { name: "Aarav Kapoor",  initials: "AK", color: "from-amber-300 to-orange-500", role: "Eng Lead · Acme",            why: "Helpful in #ai-infra · responds within an hour" },
      { name: "Leila Hassan",  initials: "LH", color: "from-emerald-300 to-teal-500", role: "Creator · Hub71",            why: "Hosts the monthly mixer · easy to meet" },
      { name: "Wen Shao",      initials: "WS", color: "from-cyan-300 to-blue-500",   role: "Staff Eng · ex-Stripe",      why: "Joined same week as you · say hi" },
    ],
    pulseSingle: {
      author: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500",
      channel: "#announcements", when: "2h",
      title: "AI Founders Mixer · Tuesday 18 May at DIFC",
      excerpt: "Lightning talks open — 3 slots left. Reply in #announcements if you want to talk for 10 min about what you're shipping.",
    },
    discoverCommunities: [
      { name: "Founders MENA",       members: 6210, why: "9 of your AI Builders connections are also here" },
      { name: "NestJS Architects",   members: 8210, why: "Adjacent stack to AI Builders" },
    ],
    kaiPrompts: [
      "Summarize what AI Builders is about",
      "Who in AI Builders should I follow first?",
      "Draft my #introductions message based on my profile",
    ],
  },

  // ── Community home (member-facing landing INSIDE a community) ──
  // Different from:
  //   - communityWebsite.html  → public marketing for outsiders
  //   - communityChannels.html → Discord-style channels app
  //   - communityDetail.html   → admin / preview
  communityMemberHome: {
    name: "AI Builders",
    handle: "ai-builders.key.ai",
    you: { name: "Rohan", role: "Member · #284", since: "Jan 2024", standing: { rank: 4, percentile: 5, streakDays: 47, contributions: 87 } },
    pinnedAnnouncement: {
      author: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500",
      role: "Founder & admin",
      title: "AI Founders Mixer · Tuesday 18 May at DIFC",
      body: "Lightning talks open — 3 slots left. Reply in #announcements if you want to talk for 10 min about what you're shipping. Drinks on the house for the first 50 RSVPs.",
      when: "2h ago",
      reactions: 24,
      replies: 7,
    },
    curatedFeed: [
      {
        author: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500",
        channel: "#jobs", when: "2h",
        title: "Acme AI is hiring a senior backend engineer — and Maya can intro you.",
        excerpt: "Stack: NestJS + Postgres + Kafka. Salary $140K–$180K. They like a 60-sec Loom over a CV. Happy to make warm intros.",
        kind: "opportunity",
        kaiTag: "Kai surfaced this for you",
        match: 96,
        reactions: 9, replies: 4,
        href: "opportunity-detail.html",
      },
      {
        author: "Aarav Kapoor", initials: "AK", color: "from-amber-300 to-orange-500",
        channel: "#ai-infra", when: "5h",
        title: "Hot take: Qdrant + Postgres covers 90% of \"we need a vector DB\" use cases.",
        excerpt: "Don't over-engineer. We tried 4 vector DBs in 2025; settled on Qdrant for self-host + pgvector for transactional. Here's our migration write-up…",
        kind: "thread",
        reactions: 24, replies: 11,
        href: "community-channels.html",
      },
      {
        author: "Leila Hassan", initials: "LH", color: "from-emerald-300 to-teal-500",
        channel: "Library", when: "1d",
        title: "Term sheet redlines from 7 founders — just dropped in the library.",
        excerpt: "Pre-seed to Series A. Pay attention to the liquidation prefs and the option pool refresh language. Names redacted; firms aren't.",
        kind: "library",
        reactions: 41, replies: 18,
        href: "library.html",
      },
      {
        author: "Mods", initials: "M", color: "from-indigo-500 to-violet-600",
        channel: "#announcements", when: "1d",
        title: "We hit 12,480 members — +1,200 this month.",
        excerpt: "Thank you for being here. We're cohorting the next 200 joins to keep the bar high. Existing members can refer 2 people each.",
        kind: "milestone",
        reactions: 86, replies: 12,
      },
      {
        author: "Wen Shao", initials: "WS", color: "from-cyan-300 to-blue-500",
        channel: "#show-and-tell", when: "2d",
        title: "Shipped: a 50ms p99 LLM router that runs in under 1 vCPU.",
        excerpt: "Open-sourcing it next week. Built it because LiteLLM was too heavy for our use case. AMA in the thread.",
        kind: "thread",
        reactions: 67, replies: 22,
      },
    ],
    yourUnreads: [
      { channel: "jobs",          unread: 12, badge: "Kai" },
      { channel: "ai-infra",      unread: 5  },
      { channel: "general",       unread: 3  },
      { channel: "announcements", unread: 1, badge: "📣" },
    ],
    upcoming: [
      { title: "AI Founders Mixer · Dubai",      date: "Tue 18 May · 6 PM", going: 62, kind: "in-person", featured: true },
      { title: "Building Agents w/ Vertex AI",   date: "Thu 20 May · 7 PM", going: 86, kind: "online" },
      { title: "Office hours · Maya R.",         date: "Fri 22 May · 10 AM", going: 4,  kind: "meeting" },
    ],
    newMembers: [
      { name: "Idris Ahmadi",  initials: "IA", color: "from-rose-300 to-pink-500",  role: "Founder · prev. Careem",  joined: "today" },
      { name: "Wen Shao",      initials: "WS", color: "from-cyan-300 to-blue-500",  role: "Staff Eng · ex-Stripe",   joined: "yesterday" },
      { name: "Nadia Karim",   initials: "NK", color: "from-violet-300 to-purple-500", role: "PM · Anthropic",       joined: "2d ago" },
    ],
    openInJobs: [
      { title: "Senior Backend Engineer",  company: "Acme AI",     match: 96, posted: "2h"  },
      { title: "Founding Engineer",        company: "LedgerLoop",  match: 86, posted: "1d"  },
    ],
    quickActions: [
      { icon: "edit-3",     label: "Post to a channel",      href: "community-channels.html" },
      { icon: "help-circle",label: "Ask a question",         href: "community-channels.html" },
      { icon: "calendar-plus", label: "Host an event",       href: "events.html" },
      { icon: "book-open",  label: "Publish to library",     href: "library.html" },
    ],
  },

  // ── Kai chat — agent step visualization ──────────────────────
  kaiAgent: {
    activeThread: {
      title: "Find me senior backend roles in Dubai",
      messages: [
        { role: "user", text: "Find me senior backend roles in Dubai that match my stack and where I have warm intros." },

        { role: "kai-agent", duration: "1.9s", finalSummary: "Found 4 strong matches. The Acme AI role is the standout — 96% match + a warm intro available through Maya.",
          steps: [
            { id: "s1", tool: "lookup_profile",          icon: "user-search",   label: "Pulled your profile",        status: "done", input: "user_id: rohan-jain", output: "Founder · NestJS, Postgres, Kafka, AI infra · Dubai · open to senior backend roles", duration: "120ms" },
            { id: "s2", tool: "search_opportunities",    icon: "search",        label: "Searched 98 open roles",     status: "done", input: "stack: [NestJS, Postgres, Kafka], location: Dubai+Remote, level: senior", output: "98 candidates · 12 strong matches", duration: "340ms" },
            { id: "s3", tool: "graph_walk",              icon: "git-fork",      label: "Walked your network graph",  status: "done", input: "depth: 2 hops, edge: warm-intro", output: "5 of 12 have a warm-intro path · top: Acme AI via Maya R.", duration: "210ms" },
            { id: "s4", tool: "rerank_with_signals",     icon: "sliders-horizontal", label: "Re-ranked using your signals", status: "done", input: "weights: skills 0.4, network 0.3, salary 0.2, recency 0.1", output: "Top 4 picked · Acme AI #1 (96%)", duration: "180ms" },
            { id: "s5", tool: "draft_summary",           icon: "sparkles",      label: "Drafted summary",            status: "done", input: "tone: helpful, length: short", output: "Draft ready", duration: "1050ms" },
          ],
          answer: "Here are the top 4 — ranked by skill match and how easy it is to get a warm intro:",
          cards: ["acme", "stripe", "anthropic", "ledgerloop"],
          citations: [
            { id: 1, label: "AI Builders · #jobs", href: "community-channels.html" },
            { id: 2, label: "Your saved filter", href: "recommendations.html" },
            { id: 3, label: "Your last 3 Kai chats", href: "#" },
          ],
          followups: [
            "Draft an intro for the Acme AI role",
            "Why didn't you pick the Stripe role?",
            "Show me only roles with equity ≥ 0.2%",
          ],
        },

        { role: "user", text: "Why didn't you pick the Stripe role?" },

        { role: "kai-agent", duration: "0.8s", finalSummary: "Stripe is #2 — strong match on stack, weaker on network proximity.",
          steps: [
            { id: "s1", tool: "compare",                 icon: "scale",         label: "Compared Stripe vs Acme AI", status: "done", input: "candidates: [stripe, acme]", output: "Stripe: 91% skill, 0 mutuals to hiring manager. Acme: 96% skill, 5 mutuals.", duration: "280ms" },
            { id: "s2", tool: "explain",                 icon: "message-square-quote", label: "Wrote explanation",   status: "done", input: "lens: warm-intro-strength", output: "Drafted in 0.5s", duration: "520ms" },
          ],
          answer: "Stripe is your **#2 pick** (91% match) — but it's behind Acme AI for two reasons:\n\n1. **Network proximity.** Acme has a direct warm-intro path through Maya R., who personally knows their CTO. Stripe is a cold apply — no mutuals to the hiring manager.\n2. **Velocity.** Acme posted 2h ago, 4 AI Builders members applied. Stripe was posted 5h ago and has 47 applicants visible.\n\nIf you want to consider Stripe, I'd say apply within the next 24h and ping Sasha L. (ex-Stripe) to see if she'll forward your CV.",
          cards: [],
          citations: [],
          followups: [
            "Draft the message to Sasha L.",
            "Apply to Stripe via the public link",
          ],
        },
      ],
    },
  },

  // ── DM chat — rich previews + smart features ─────────────────
  dmRich: {
    activeContact: { name: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500", presence: "online", typing: false, role: "Founder · LedgerLoop", community: "AI Builders" },
    quickActions: [
      { icon: "calendar-plus", label: "Schedule a call",    desc: "Send your Cal.com link" },
      { icon: "qr-code",       label: "Share your profile", desc: "key.ai/u/rohan-jain" },
      { icon: "handshake",     label: "Make an intro",      desc: "Connect Maya with someone" },
      { icon: "send",          label: "Forward an opp",     desc: "Pick from your saved" },
    ],
    smartReplies: [
      "Sounds great — 4pm Dubai time?",
      "Yes, please make the intro 🙏",
      "Can you share Emma's LinkedIn?",
    ],
    pinned: { title: "Acme AI senior backend role", excerpt: "Maya pinned this earlier", href: "opportunity-detail.html" },
    messages: [
      { from: "Maya", initials: "MR", color: "from-pink-300 to-rose-500", time: "10:42 AM", text: "Quick one — Acme AI is hiring senior backend. Want me to make the intro?" },
      // Rich preview: opportunity card
      { from: "Maya", initials: "MR", color: "from-pink-300 to-rose-500", time: "10:42 AM", attach: { kind: "opportunity", title: "Senior Backend Engineer · Acme AI", meta: "Dubai · $140K–$180K · 96% match", tags: ["NestJS","Postgres","Kafka"], href: "opportunity-detail.html" } },
      { from: "Rohan", self: true, time: "10:55 AM", text: "Yes please — that role looked like a strong match." },
      { from: "Maya", initials: "MR", color: "from-pink-300 to-rose-500", time: "11:01 AM", text: "Sending now. Their CTO is Emma — they like a short Loom over a CV. Kai can draft you one." },
      // Rich preview: person card (CTO)
      { from: "Maya", initials: "MR", color: "from-pink-300 to-rose-500", time: "11:01 AM", attach: { kind: "person", title: "Emma Chen · CTO @ Acme AI", meta: "ex-Stripe Developer Platform · Dubai", href: "profile-public.html" } },
      // Rich preview: event card
      { from: "Maya", initials: "MR", color: "from-pink-300 to-rose-500", time: "11:02 AM", text: "Also — she's at the mixer Tuesday. Easiest in-person intro:", attach: { kind: "event", title: "AI Founders Mixer · Dubai", meta: "Tue 18 May · 6 PM · DIFC", href: "events.html" } },
      { from: "Rohan", self: true, time: "11:14 AM", text: "On it. Will share a Loom draft tonight.", read: true },
      // Voice note from Maya
      { from: "Maya", initials: "MR", color: "from-pink-300 to-rose-500", time: "11:18 AM", attach: { kind: "voice", durationSec: 32, transcript: "Also worth knowing — Emma is hiring for the agent runtime team specifically. If you mention your work on Kai's pipeline she'll be very interested." } },
      // File preview
      { from: "Maya", initials: "MR", color: "from-pink-300 to-rose-500", time: "11:22 AM", attach: { kind: "file", filename: "Acme-AI-team-org-may2026.pdf", size: "642 KB", pages: 4 } },
      { from: "Maya", initials: "MR", color: "from-pink-300 to-rose-500", time: "Just now", text: "Happy to make the warm intro — let's chat tomorrow.", reactions: [{ e: "👀", n: 1, byMe: true }] },
    ],
  },
  calendar: {
    monthLabel: "May 2026",
    monthIndex: 4,    // 0-indexed
    year: 2026,
    todayDate: 12,
    // Events keyed by day-of-month
    events: {
      2:  [{ title: "Office hours · Maya R.",        kind: "meeting",  time: "10 AM",   community: "AI Builders" }],
      5:  [{ title: "AI Eval working group",         kind: "online",   time: "5 PM",    community: "AI Builders" }],
      8:  [{ title: "Founders MENA · monthly call",  kind: "online",   time: "8 PM",    community: "Founders MENA" }],
      12: [
        { title: "Founder check-in · Acme AI",       kind: "meeting",  time: "9 AM",    community: "" },
        { title: "AI Founders Mixer · Dubai",        kind: "in-person",time: "6 PM",    community: "AI Builders", featured: true },
      ],
      14: [{ title: "Pitch practice · Hub71",        kind: "in-person",time: "11 AM",   community: "Founders MENA" }],
      18: [{ title: "AI Founders Mixer · Dubai",     kind: "in-person",time: "6 PM",    community: "AI Builders" }],
      20: [{ title: "Building Agents w/ Vertex AI",  kind: "online",   time: "7 PM",    community: "AI Builders" }],
      22: [{ title: "Cap table workshop",            kind: "online",   time: "4 PM",    community: "Founders MENA" }],
      25: [{ title: "Coffee · Sasha L.",             kind: "meeting",  time: "11 AM",   community: "" }],
      28: [{ title: "Demo day · Hub71 cohort 12",    kind: "in-person",time: "5 PM",    community: "Founders MENA", featured: true }],
      31: [{ title: "Eid al-Adha — public holiday",  kind: "holiday",  time: "All day", community: "" }],
    },
    featured: {
      title: "AI Founders Mixer · Dubai",
      subtitle: "Hosted by AI Builders · 62 going · 18 from your network",
      date: "Tuesday 18 May · 6 PM",
      location: "DIFC · Capital Club",
      description: "Monthly meet-up for AI founders, operators, and serious builders. Quick lightning talks (3 × 10 min) + 90 minutes of structured intros. Drinks on the house — first 50 RSVPs.",
      hosts: [
        { name: "Maya R.",  initials: "MR", color: "from-pink-300 to-rose-500" },
        { name: "Aarav K.", initials: "AK", color: "from-amber-300 to-orange-500" },
      ],
      rsvpCount: 62,
      cap: 80,
      youGoing: false,
    },
  },

  // ── Intro drafting flow (opportunity-detail push) ──────────────
  introFlow: {
    role: "Senior Backend Engineer at Acme AI",
    contacts: [
      { id: "maya",  name: "Maya Reddy",  initials: "MR", color: "from-pink-300 to-rose-500", relation: "Knows Emma (Acme CTO) personally", strength: 96, notes: "Made 4 prior intros that landed offers" },
      { id: "aarav", name: "Aarav Kapoor",initials: "AK", color: "from-amber-300 to-orange-500", relation: "Worked at Acme briefly · 2022",       strength: 78, notes: "Knows the engineering culture well" },
      { id: "leila", name: "Leila Hassan",initials: "LH", color: "from-emerald-300 to-teal-500", relation: "Hub71 portfolio overlap",                strength: 64, notes: "Soft connection · less personal" },
    ],
    tones: [
      { id: "warm",   label: "Warm",   desc: "Personal, first-name basis, story-led" },
      { id: "direct", label: "Direct", desc: "Cut to the ask in 3 lines" },
      { id: "formal", label: "Formal", desc: "Polished, business-first" },
    ],
    angles: [
      { id: "skills",  label: "Skills match",      desc: "Lead with NestJS · Postgres · Kafka — direct overlap" },
      { id: "mutual",  label: "Mutual community",  desc: "Anchor on AI Builders shared context" },
      { id: "thread",  label: "Shared thread",     desc: "Reference Maya's #ai-infra Postgres playbook" },
    ],
    draft: {
      subject: "Quick intro: Rohan Jain → Emma (Acme AI)",
      body: "Hey Maya — saw Emma's senior backend posting in #jobs this morning, the stack overlap with Rohan is uncanny (NestJS + Postgres + Kafka, all in production at Key). He's been building in MENA, ships fast, and is the kind of operator-engineer Acme needs at this stage.\n\nWould you make a warm intro? Happy to draft a 60-sec Loom intro from Rohan's side if helpful — Acme seems to prefer those over CVs.\n\nThanks 🙏",
    },
    checklist: [
      { id: "draft",     label: "Draft warm intro",        done: true,  by: "Kai · 2m ago" },
      { id: "loom",      label: "Record 60-sec Loom",      done: false, optional: true },
      { id: "send",      label: "Send intro request",      done: false },
      { id: "followup",  label: "Schedule follow-up",      done: false, optional: true },
    ],
    company: {
      name: "Acme AI",
      logo: "A",
      hq: "Dubai · Series A",
      size: "32 people",
      funding: "$14M Series A · led by Index Ventures",
      website: "acme.ai",
      news: [
        { date: "May 2026", text: "Closed Series A — 14M led by Index Ventures · Sequoia + 2 angels participating" },
        { date: "Mar 2026", text: "Launched Acme Agents v2 — autonomous research workflows, 4× engagement" },
        { date: "Jan 2026", text: "Hired Emma Chen as CTO from Stripe · scaled their developer platform 50×" },
      ],
      stack: ["TypeScript", "NestJS", "Postgres", "Kafka", "Vertex AI", "k8s"],
    },
    network: [
      { name: "Maya Reddy",  initials: "MR", color: "from-pink-300 to-rose-500",  role: "Knows the CTO · 1 hop"        },
      { name: "Aarav Kapoor",initials: "AK", color: "from-amber-300 to-orange-500", role: "Ex-Acme · 2 hops"            },
      { name: "+3 others",   initials: "+3", color: "from-gray-300 to-gray-500",   role: "From AI Builders + Founders MENA" },
    ],
    comp: {
      offered: "$140K–$180K",
      market: "$135K–$175K",
      vsMarket: "+3%",
      equity: "0.10%–0.25%",
      benefits: ["Health · 100% covered", "Visa sponsorship", "$3K/yr learning", "Remote-flex"],
    },
  },

  // ── Recommendations — push the rec page itself ──
  recsByCategory: {
    jobs: [
      { title: "Senior Backend Engineer", sub: "Acme AI · Dubai · $140K–$180K", match: 96, why: "9/10 skills match · posted by Maya R. in #jobs · 5 mutuals", source: "AI Builders" },
      { title: "Staff Platform Engineer", sub: "Stripe · Remote · $200K–$260K", match: 91, why: "Kafka + Postgres + DX role — direct match to your last 3 Kai chats", source: "Public feed" },
      { title: "AI Product Engineer",     sub: "Anthropic · London · £120K–£160K", match: 88, why: "Your saved 'AI agents' tag + their hiring brief overlap by 7/8", source: "Public feed" },
    ],
    people: [
      { title: "Maya Reddy · Founder LedgerLoop", sub: "Same community · 6 mutuals", match: 92, why: "Both lead AI infra teams · she posts intros weekly · already viewed your profile", source: "AI Builders" },
      { title: "Nadia Karim · PM at Anthropic", sub: "Founders MENA · 2 mutuals", match: 84, why: "Topic overlap (agent eval pipelines) · she's hosting next Tuesday's mixer", source: "Founders MENA" },
      { title: "Wen Shao · Staff Eng Stripe", sub: "AI Builders · 1 mutual", match: 79, why: "Worked at the same team you're interviewing for · open to coffee chats", source: "AI Builders" },
    ],
    events: [
      { title: "AI Founders Mixer · Dubai",       sub: "Tue 18 May · 6 PM · 12 going", match: 91, why: "3 people you've DM'd are going · matches your in-person filter", source: "AI Builders" },
      { title: "Building Agents w/ Vertex AI",    sub: "Thu 20 May · 7 PM · online", match: 84, why: "Speaker referenced your PostHog thread · 86 going from your network", source: "AI Builders" },
    ],
    library: [
      { title: "From 0 → 1M users: scaling Postgres",  sub: "Maya R. · 2,310 reads", match: 90, why: "Cited in 3 Kai chats this week · your stack overlap = high", source: "AI Builders" },
      { title: "Founder hiring playbook (Series A)",    sub: "Aarav K. · 1,840 reads", match: 86, why: "You marked 'hiring' as a focus area for next 30 days", source: "AI Builders" },
    ],
    communities: [
      { title: "Founders MENA",         sub: "6,210 members · 4 mutuals", match: 88, why: "Maya R. + Aarav K. are already members · 4 of your saved jobs sourced here", source: "Discover" },
      { title: "Product Heads",          sub: "4,830 members · 2 mutuals", match: 74, why: "Adjacent to your interests · would expose you to product-side ops", source: "Discover" },
    ],
  },

  // ── Top-bar insights summary (still used by the right-rail block) ──
  insightsSummary: {
    badge: 4,
    items: [
      { icon: "trending-up", text: "Your match score went from 72 → 81 this week — Kai re-indexed your skills." },
      { icon: "eye", text: "3 companies viewed your profile (Acme AI, Stripe, Anthropic)." },
      { icon: "users", text: "2 communities you're in are trending — Founders MENA grew 14% this week." },
      { icon: "clock", text: "Best time to reply in #jobs: today, 4–6 PM (when most posters are online)." },
    ],
  },

  // ── New-user onboarding (when there's no data yet) ─────────────
  newUser: {
    name: "Rohan",
    intent: null, // user picks: job | community | mentor | customers | co-founder | learning
    intents: [
      { id: "job",        icon: "briefcase",      label: "Find my next role",          example: "I'm looking for a senior AI/backend role" },
      { id: "community",  icon: "users",           label: "Find my people",             example: "Show me communities for AI founders in MENA" },
      { id: "mentor",     icon: "handshake",       label: "Find a mentor",              example: "I need an advisor for fundraising" },
      { id: "customers",  icon: "rocket",          label: "Find customers / users",     example: "I'm building dev tools — find early adopters" },
      { id: "cofounder",  icon: "user-plus",       label: "Find a co-founder",          example: "Looking for a technical co-founder in Dubai" },
      { id: "learning",   icon: "graduation-cap",  label: "Learn & level up",           example: "Teach me how to build AI agents in production" },
    ],
    setup: [
      { id: "profile",    icon: "user-check",  title: "Complete your profile",         desc: "30 seconds. Unlocks Kai's people recs.",                progress: 25, cta: "Add 3 skills",       href: "profile.html" },
      { id: "interests",  icon: "tag",         title: "Pick 3 interests",               desc: "So your feed isn't a firehose.",                        progress: 0,  cta: "Pick interests",     href: "#" },
      { id: "connect",    icon: "plug",        title: "Connect Slack or LinkedIn",      desc: "Kai surfaces opportunities from where you already work.",progress: 0,  cta: "Connect a source",   href: "connectors.html" },
      { id: "community",  icon: "users",       title: "Join your first community",      desc: "We picked 3 you'll likely love.",                       progress: 0,  cta: "Browse 3 picks",     href: "communities.html" },
      { id: "kai",        icon: "sparkles",    title: "Try Kai",                        desc: "Ask one thing. It learns from how you respond.",        progress: 0,  cta: "Ask Kai",            href: "kai-chat.html" },
    ],
    quickWins: [
      { kind: "library", title: "Read: From 0 → 1M users · scaling Postgres", meta: "8 min · 2,310 reads", href: "library.html" },
      { kind: "event",   title: "RSVP: AI Founders Mixer · Tue 6 PM",          meta: "12 going · in-person · Dubai", href: "events.html" },
      { kind: "kai",     title: "Ask Kai: \"Plan my first 30 days on Key\"",    meta: "Free · counts toward 7-day trial", href: "kai-chat.html?q=Plan+my+first+30+days+on+Key" },
    ],
    socialProof: [
      ["join 2 communities",   "in their first week"],
      ["save 5 opportunities", "before week two"],
      ["send 3 warm intros",   "via Kai in month one"],
    ],
  },

  // ── Wallet & AI credits (per monetization proposal §6) ─────────
  wallet: {
    creditsBalance: 4280,
    creditsIncludedMonthly: 5000,
    creditsUsedThisMonth: 720,
    avgDailyBurn: 31,
    autoTopupAt: 500,
    autoTopupAmount: 5000,
    lastTopup: { date: "08 May", amount: "1,000 credits · $10" },
    cards: [{ brand: "Visa", last4: "4242", default: true }],
    burn14d: [12, 18, 22, 14, 28, 35, 42, 31, 24, 38, 51, 47, 33, 29], // last 14 days credit burn
    burnDays: ["Apr 29","30","May 1","2","3","4","5","6","7","8","9","10","11","12"],
    activeSubscriptions: [
      { name: "Key Pro · personal", price: "$9 / mo", renews: "Jun 12", kind: "platform" },
      { name: "AI Builders · Pro Member", price: "$29 / mo", renews: "May 28", kind: "community" },
      { name: "Founders MENA · membership", price: "$19 / mo", renews: "Jun 03", kind: "community" },
    ],
  },

  // ── Today / calendar timeline (richer than just an events list) ─
  today: {
    weather: { tempF: 84, condition: "Clear", city: "Dubai" },
    schedule: [
      { time: "09:00", kind: "event",   title: "Founder check-in · Acme AI", meta: "30 min · Google Meet", color: "neutral" },
      { time: "10:30", kind: "kai",     title: "Kai: prep notes for Acme intro", meta: "Maya forwarded their hiring brief — open in chat", color: "brand", href: "kai-chat.html" },
      { time: "12:30", kind: "block",   title: "Deep work · LedgerLoop spec",   meta: "2h focus block · DnD on", color: "neutral" },
      { time: "15:00", kind: "deadline",title: "MENA AI Grant — 2 sections left", meta: "Hub71 · auto-saved", color: "warning" },
      { time: "18:00", kind: "event",   title: "AI Founders Mixer · Dubai", meta: "12 going from your communities · in-person", color: "brand" },
      { time: "21:30", kind: "kai",     title: "Kai: 3 jobs added since morning", meta: "1 at 96% match — open feed", color: "brand", href: "opportunities.html" },
    ],
  },

  // ── Spotlight — the one editorial moment Kai picks each day ────
  spotlight: {
    eyebrow: "Today's signal",
    title: "Acme AI is hiring a senior backend engineer — and Maya can intro you.",
    body: "96% skill match. Maya Reddy (AI Builders) personally knows their CTO. Posted 2h ago, 4 other AI Builders members already applied — being early matters here.",
    why: "I picked this over 11 other roles because of mutual-intro strength + perfect stack overlap + fresh posting velocity.",
    cta: { label: "Open & draft outreach", href: "opportunity-detail.html" },
    secondary: { label: "Why this, not the Stripe role?", href: "kai-chat.html?q=Why+did+you+pick+the+Acme+role+over+the+Stripe+one%3F" },
    stats: [["Match", "96%"], ["Posted", "2h ago"], ["Mutual intros", "5"]],
  },

  // ── Pulse — top community activity (richer than counts) ────────
  pulse: [
    { community: "AI Builders", channel: "#jobs", author: "Maya Reddy", initials: "MR", color: "from-pink-300 to-rose-500", excerpt: "Acme AI is hiring a senior backend — happy to make a warm intro. They like a 60-sec Loom over a CV.", reactions: 9, replies: 4, when: "2h", href: "community-channels.html" },
    { community: "AI Builders", channel: "#ai-infra", author: "Aarav Kapoor", initials: "AK", color: "from-amber-300 to-orange-500", excerpt: "Hot take: Qdrant + Postgres covers 90% of 'we need a vector DB' use cases. Don't over-engineer.", reactions: 24, replies: 11, when: "5h", href: "community-channels.html" },
    { community: "Founders MENA", channel: "#fundraising", author: "Leila Hassan", initials: "LH", color: "from-emerald-300 to-teal-500", excerpt: "Term sheet redlines from 7 founders — just dropped in the library. Worth a read if you're closing this quarter.", reactions: 41, replies: 18, when: "1d", href: "library.html" },
  ],

  // ── Creator earnings (since user owns AI Builders) ─────────────
  creatorEarnings: {
    mrr: "$8,420",
    delta: "+12% MoM",
    payoutsThisMonth: "$22,971",
    nextPayout: { date: "19 May", amount: "$4,210" },
    sparkline: [42, 51, 48, 65, 72, 70, 84, 88, 92, 96, 110, 142], // weekly paying members
  },

  // ── Individual / member plans (per monetization proposal — implicit individual tier) ─
  individualPlans: [
    {
      name: "Member",
      price: "$0",
      tagline: "Browse and join",
      features: ["Join free communities", "Browse opportunities feed", "Basic Kai · 7-day trial", "Up to 1 saved community", "50 Kai messages / month"],
      cta: "Current plan",
      current: true,
    },
    {
      name: "Pro",
      price: "$9",
      tagline: "For builders & operators",
      features: ["Unlimited Kai chat", "5,000 AI credits / mo", "Premium DMs & priority intros", "Opportunity alerts (Slack-sourced)", "Unlimited saved · cross-community search"],
      cta: "Upgrade to Pro",
      popular: true,
    },
    {
      name: "Pro Plus",
      price: "$29",
      tagline: "For creators & power users",
      features: ["Everything in Pro", "20,000 AI credits / mo", "Creator earnings dashboard", "Custom inbox filters & rules", "10% off all paid community events", "Early access to new Kai features"],
      cta: "Upgrade to Pro Plus",
    },
  ],

  plans: [
    {
      name: "Free",
      price: "$0",
      tagline: "Get started",
      features: ["Up to 1 community", "Basic Kai (7-day trial)", "Browse opportunities", "Key branding"],
      cta: "Current plan",
      current: true,
    },
    {
      name: "Starter",
      price: "$49",
      tagline: "Solo & small communities",
      features: ["Up to 1,000 members", "Basic Kai (chat only)", "5,000 AI credits / mo", "Email notifications"],
      cta: "Upgrade to Starter",
    },
    {
      name: "Growth",
      price: "$199",
      tagline: "Scale your community",
      features: ["Up to 10,000 members", "Full Kai + Slack ingest", "100,000 AI credits / mo", "Polls AI prefill", "Custom domain"],
      cta: "Upgrade to Growth",
      popular: true,
    },
    {
      name: "Scale",
      price: "$999",
      tagline: "Multi-community & SSO",
      features: ["Unlimited members", "Priority Kai compute", "1M AI credits / mo", "SSO + audit logs", "LiveKit video", "White-label"],
      cta: "Talk to sales",
    },
  ],
};
