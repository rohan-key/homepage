// Renders the shared shell: top nav + left sidebar + right sidebar (optional).

(function () {
  // Top-level nav for the GLOBAL Key.ai app (not per-community).
  // Channels live inside a community — opening a community boots into community-channels.html
  // which uses its own dark Discord-style shell, not this sidebar.
  const NAV_GROUPS = [
    {
      label: "For you",
      items: [
        { id: "home", icon: "home", label: "Home", href: "index.html" },
        { id: "kai", icon: "sparkles", label: "Kai", href: "kai-chat.html" },
        { id: "chat", icon: "message-square", label: "Direct messages", href: "chat.html", badge: 4 },
        { id: "opportunities", icon: "rocket", label: "Opportunities", href: "opportunities.html" },
        { id: "events", icon: "calendar", label: "Events", href: "events.html" },
        { id: "recommendations", icon: "target", label: "Recommendations", href: "recommendations.html" },
        { id: "saved", icon: "bookmark", label: "Saved", href: "saved.html" },
      ],
    },
    {
      label: "Communities",
      items: [
        { id: "communities", icon: "users", label: "Browse all", href: "communities.html" },
        { id: "communities-aib", icon: "circle-dot", label: "AI Builders", href: "community-home.html", badge: 22 },
        { id: "communities-nestjs", icon: "circle", label: "NestJS Architects", href: "community-home.html" },
      ],
    },
    {
      label: "Admin · AI Builders",
      items: [
        { id: "library", icon: "book-open", label: "Library", href: "library.html" },
        { id: "roles", icon: "shield", label: "Roles & access", href: "roles.html" },
        { id: "connectors", icon: "plug", label: "Connectors", href: "connectors.html" },
        { id: "community-billing", icon: "credit-card", label: "Community billing", href: "community-billing.html" },
      ],
    },
    {
      label: "Account",
      items: [
        { id: "profile-public", icon: "globe", label: "Public profile", href: "profile-public.html" },
        { id: "premium", icon: "gem", label: "Premium", href: "premium.html" },
        { id: "settings", icon: "settings", label: "Settings", href: "settings.html" },
      ],
    },
  ];

  function topNav() {
    const u = window.KEY.user;
    return `
      <header class="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-[#e1e1e1]">
        <div class="max-w-[1500px] mx-auto px-3 sm:px-5 h-[56px] flex items-center gap-3">
          <button id="left-toggle" class="mobile-only w-9 h-9 rounded-[10px] hover:bg-[#f5f6f9] items-center justify-center" title="Menu">
            <i data-lucide="menu" class="w-[18px] h-[18px]"></i>
          </button>
          <a href="index.html" class="flex items-center gap-2 shrink-0">
            <div class="kai-orb" style="width:24px;height:24px"></div>
            <span class="font-sans text-[18px] font-extrabold tracking-tight hidden sm:inline">Key</span>
          </a>
          <button id="search-open" class="flex-1 max-w-[480px] mx-auto flex items-center gap-2 px-3 h-9 rounded-[10px] bg-[#f5f6f9] hover:bg-[#eef0f3] text-[13px] text-[#707070] transition">
            <i data-lucide="search" class="w-4 h-4"></i>
            <span class="flex-1 text-left">Search…</span>
            <kbd class="text-[10px] bg-white border border-[#e1e1e1] rounded px-1.5 py-0.5 font-medium">⌘K</kbd>
          </button>
          <div class="flex items-center gap-1 shrink-0">
            <a href="notifications.html" class="relative w-9 h-9 rounded-[10px] hover:bg-[#f5f6f9] flex items-center justify-center" title="Notifications">
              <i data-lucide="bell" class="w-[18px] h-[18px]"></i>
              <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-[#1c39bb] rounded-full ring-2 ring-white"></span>
            </a>
            <button id="share-open" class="w-9 h-9 rounded-[10px] hover:bg-[#f5f6f9] flex items-center justify-center" title="Share your profile · QR">
              <i data-lucide="qr-code" class="w-[18px] h-[18px]"></i>
            </button>
            <button id="right-toggle" class="tablet-only w-9 h-9 rounded-[10px] hover:bg-[#f5f6f9] items-center justify-center" title="Insights & details">
              <i data-lucide="panel-right" class="w-[18px] h-[18px]"></i>
            </button>
            <a href="profile-public.html" class="ml-1 w-8 h-8 rounded-full bg-[#19191b] text-white flex items-center justify-center text-[12px] font-bold" title="${u.fullName} · public profile">${u.avatar}</a>
          </div>
        </div>
        <!-- Quick QR-share popover -->
        <div id="share-pop" class="hidden absolute right-6 top-[58px] w-[320px] card p-5 z-50 text-center" style="box-shadow:var(--shadow-blur-md)">
          <p class="text-[11px] uppercase tracking-wider text-[#707070] font-bold">Share your profile</p>
          <p class="text-[14px] font-bold mt-1">key.ai/u/rohan-jain</p>
          <div class="relative inline-block mt-3 p-2 rounded-[14px] bg-white border border-[#e1e1e1]">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https%3A%2F%2Fkey.ai%2Fu%2Frohan-jain&margin=0&color=19191b" alt="QR" class="w-[180px] h-[180px] block"/>
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div class="w-9 h-9 rounded-full bg-[#19191b] text-white flex items-center justify-center font-bold ring-4 ring-white">${u.avatar}</div>
            </div>
          </div>
          <div class="flex gap-2 mt-3">
            <button class="btn btn-ghost flex-1 justify-center !py-1.5 !text-[12px]"><i data-lucide="copy" class="w-3.5 h-3.5"></i>Copy link</button>
            <a href="profile-public.html" class="btn btn-primary flex-1 justify-center !py-1.5 !text-[12px]">Open profile</a>
          </div>
        </div>
      </header>`;
  }

  function leftSidebar(active) {
    const groups = NAV_GROUPS.map((g) => `
      <div class="flex flex-col gap-0.5">
        <div class="text-[11px] uppercase tracking-wide text-[#a3a3a3] font-semibold px-3 mt-3 mb-1">${g.label}</div>
        ${g.items.map((n) => `
          <a href="${n.href}" class="nav-link ${active === n.id ? "active" : ""}">
            <i data-lucide="${n.icon}" class="w-[18px] h-[18px]"></i>
            <span class="flex-1">${n.label}</span>
            ${n.badge ? `<span class="text-[11px] font-semibold px-1.5 py-0.5 rounded-full bg-indigo-500 text-white">${n.badge}</span>` : ""}
          </a>`).join("")}
      </div>`).join("");
    return `
      <aside id="left-sidebar" class="w-[244px] shrink-0 sticky top-[60px] self-start h-[calc(100vh-60px)] border-r border-[#E5E5E5] bg-white overflow-y-auto">
        <div class="p-3 flex flex-col h-full">
          <nav class="flex flex-col">${groups}</nav>
          <div class="mt-auto pt-4 border-t border-[#E5E5E5]">
            <div class="text-[11px] uppercase tracking-wide text-[#737373] mb-2 px-3">Quick stats</div>
            <div class="px-3 space-y-1.5 text-[13px]">
              <div class="flex justify-between"><span class="text-[#737373]">AI chats this month</span><span class="font-semibold">24</span></div>
              <div class="flex justify-between"><span class="text-[#737373]">Saved items</span><span class="font-semibold">${window.KEY.saved.length}</span></div>
              <div class="flex justify-between"><span class="text-[#737373]">Communities joined</span><span class="font-semibold">${window.KEY.communities.filter(c=>c.joined).length}</span></div>
            </div>
          </div>
        </div>
      </aside>`;
  }

  function rightSidebar() {
    const u = window.KEY.user;
    const insights = (window.KEY.insightsSummary?.items || []).map((i, idx) => `
      <a href="kai-chat.html?q=${encodeURIComponent('Tell me more: '+i.text)}" class="flex gap-3 items-start p-2.5 -mx-2 rounded-lg hover:bg-[#fafbff] transition group">
        <div class="w-8 h-8 rounded-[8px] bg-[#f5f6f9] flex items-center justify-center shrink-0 group-hover:bg-[#e8ebf8] transition">
          <i data-lucide="${i.icon}" class="w-4 h-4 text-[#1c39bb]"></i>
        </div>
        <p class="text-[12.5px] leading-[18px] text-[#19191b] flex-1">${i.text}</p>
      </a>`).join("");

    const trending = window.KEY.trending.map(t => `<a href="opportunities.html" class="chip hover:bg-[#eef0f3]"># ${t}</a>`).join("");
    const suggested = window.KEY.communities.filter(c=>!c.joined).slice(0, 3).map(c => `
      <a href="community-detail.html" class="flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-[#fafbff]">
        <div class="w-9 h-9 rounded-[8px] bg-[#e8ebf8] text-[#142885] flex items-center justify-center font-extrabold">${c.name[0]}</div>
        <div class="flex-1 min-w-0">
          <p class="text-[13px] font-bold truncate">${c.name}</p>
          <p class="text-[11px] text-[#707070]">${c.members.toLocaleString()} members</p>
        </div>
        <button class="btn btn-ghost !px-2 !py-1 !text-[11px]">Join</button>
      </a>`).join("");

    return `
      <aside id="right-sidebar" class="w-[320px] shrink-0 sticky top-[56px] self-start h-[calc(100vh-56px)] overflow-y-auto border-l border-[#e1e1e1] bg-white">
        <div class="p-5 flex flex-col gap-5">

          <!-- TODAY'S INSIGHTS — moved here from top bar per the swap -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <div class="flex items-center gap-2">
                <span class="kai-orb" style="width:14px;height:14px"></span>
                <h3 class="text-[12px] uppercase tracking-wider font-bold text-[#707070]">Today's insights</h3>
                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#1c39bb] text-white tabular-nums">${window.KEY.insightsSummary?.badge ?? 0}</span>
              </div>
              <a href="kai-chat.html?q=What+should+I+focus+on+today%3F" class="text-[11px] text-[#1c39bb] font-semibold hover:underline">Plan day</a>
            </div>
            <div class="space-y-0.5 mt-1">${insights}</div>
          </div>

          <div class="divider"></div>

          <!-- PUBLIC PROFILE QR — Telegram-style share-with-anyone moment -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-[12px] uppercase tracking-wider font-bold text-[#707070]">Your public profile</h3>
              <a href="profile-public.html" class="text-[11px] text-[#1c39bb] font-semibold hover:underline">Open</a>
            </div>
            <div class="flex items-center gap-3 p-3 rounded-[12px] bg-[#fafbff] border border-[#e1e1e1]">
              <div class="relative shrink-0">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=84x84&data=https%3A%2F%2Fkey.ai%2Fu%2Frohan-jain&margin=0&color=19191b" alt="QR" class="w-[64px] h-[64px] rounded-[8px] block"/>
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div class="w-5 h-5 rounded-full bg-[#19191b] text-white text-[8px] font-bold flex items-center justify-center ring-2 ring-white">${u.avatar}</div>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-[12px] font-bold leading-tight truncate">key.ai/u/rohan-jain</p>
                <p class="text-[11px] text-[#707070] mt-0.5">Scan to follow you</p>
                <div class="flex gap-1 mt-1.5">
                  <button class="text-[10px] font-bold text-[#1c39bb] hover:underline">Copy</button>
                  <span class="text-[#a3a3a3]">·</span>
                  <button class="text-[10px] font-bold text-[#1c39bb] hover:underline">Share</button>
                </div>
              </div>
            </div>
          </div>

          <div class="divider"></div>

          <!-- Profile completion -->
          <div>
            <h3 class="text-[12px] uppercase tracking-wider font-bold text-[#707070] mb-2">Profile completion</h3>
            <div class="flex items-center gap-3">
              <div class="relative w-12 h-12">
                <svg viewBox="0 0 36 36" class="w-12 h-12 -rotate-90">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="#f2f2f2" stroke-width="3"/>
                  <circle cx="18" cy="18" r="15" fill="none" stroke="#1c39bb" stroke-width="3" stroke-dasharray="${u.profileScore} 100" stroke-linecap="round"/>
                </svg>
                <span class="absolute inset-0 flex items-center justify-center text-[11px] font-extrabold tabular-nums">${u.profileScore}%</span>
              </div>
              <div class="flex-1">
                <p class="text-[13px] font-bold">Almost there</p>
                <p class="text-[11px] text-[#707070]">Enrich profile to unlock people recs.</p>
              </div>
            </div>
            <a href="profile.html" class="btn btn-primary w-full mt-3 justify-center !py-1.5 !text-[12px]">Enrich profile</a>
          </div>

          <div class="divider"></div>

          <div>
            <h3 class="text-[12px] uppercase tracking-wider font-bold text-[#707070] mb-2">Trending</h3>
            <div class="flex flex-wrap gap-1.5">${trending}</div>
          </div>

          <div class="divider"></div>

          <div>
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-[12px] uppercase tracking-wider font-bold text-[#707070]">Suggested communities</h3>
              <a href="communities.html" class="text-[11px] text-[#1c39bb] font-semibold hover:underline">See all</a>
            </div>
            <div class="space-y-1">${suggested}</div>
          </div>
        </div>
      </aside>`;
  }

  function searchModal() {
    const items = [
      ...window.KEY.opportunities.jobs.slice(0,3).map(j => ({ icon: "briefcase", label: j.title, sub: j.company + " · " + j.loc, href: "opportunity-detail.html" })),
      ...window.KEY.communities.slice(0,3).map(c => ({ icon: "users", label: c.name, sub: c.members.toLocaleString() + " members", href: "community-detail.html" })),
      ...window.KEY.opportunities.events.slice(0,2).map(e => ({ icon: "calendar", label: e.title, sub: e.date, href: "events.html" })),
    ];
    const rows = items.map(i => `
      <a href="${i.href}" class="flex items-center gap-3 px-4 py-3 hover:bg-[#F8F8F8]">
        <div class="w-9 h-9 rounded-lg bg-[#F2F2F2] flex items-center justify-center"><i data-lucide="${i.icon}" class="w-4 h-4"></i></div>
        <div class="flex-1 min-w-0">
          <p class="text-[14px] font-semibold truncate">${i.label}</p>
          <p class="text-[12px] text-[#737373] truncate">${i.sub}</p>
        </div>
        <i data-lucide="arrow-up-right" class="w-4 h-4 text-[#737373]"></i>
      </a>`).join("");
    return `
      <div id="search-modal" class="modal-backdrop">
        <div class="bg-white rounded-[16px] w-[560px] max-w-[92vw] shadow-2xl overflow-hidden">
          <div class="flex items-center gap-2 px-4 h-12 border-b border-[#E5E5E5]">
            <i data-lucide="search" class="w-4 h-4 text-[#737373]"></i>
            <input autofocus placeholder="Search jobs, communities, events, people…" class="flex-1 outline-none text-[14px] bg-transparent" />
            <kbd class="text-[11px] bg-[#F2F2F2] border border-[#E5E5E5] rounded px-1.5 py-0.5">ESC</kbd>
          </div>
          <div class="max-h-[420px] overflow-y-auto">
            <div class="px-4 py-2 text-[11px] uppercase tracking-wide text-[#737373]">Top results</div>
            ${rows}
          </div>
          <div class="px-4 py-2 border-t border-[#E5E5E5] text-[12px] text-[#737373] flex justify-between">
            <span>↵ to open · ⌘K to toggle</span>
            <a href="kai-chat.html" class="text-[#6366f1] font-semibold">Ask Kai instead →</a>
          </div>
        </div>
      </div>`;
  }

  function bottomNav(active) {
    const items = [
      { id: "home",         icon: "home",            label: "Home",         href: "index.html" },
      { id: "kai",          icon: "sparkles",        label: "Kai",          href: "kai-chat.html" },
      { id: "chat",         icon: "message-square",  label: "Inbox",        href: "chat.html",      badge: 4 },
      { id: "communities",  icon: "users",           label: "Communities",  href: "communities.html" },
      { id: "profile-public", icon: "user",          label: "Me",           href: "profile-public.html" },
    ];
    // Match nav highlight to many active states ("kai" maps to kai-chat, etc.)
    const isActive = (id) => active === id || (id === "home" && active === "home") || (id === "communities" && active.startsWith("communities"));
    return `
      <nav class="bottom-nav">
        ${items.map(i => `
          <a href="${i.href}" class="${isActive(i.id) ? 'active' : ''}">
            <i data-lucide="${i.icon}" class="w-5 h-5"></i>
            <span>${i.label}</span>
            ${i.badge ? `<span class="badge">${i.badge}</span>` : ''}
          </a>`).join("")}
      </nav>`;
  }

  window.Layout = {
    mount(opts = {}) {
      const active = opts.active || document.body.dataset.page || "home";
      const showRight = opts.right !== false;
      document.body.insertAdjacentHTML("afterbegin", topNav());
      const main = document.getElementById("page");
      const wrapper = document.createElement("div");
      wrapper.className = "flex max-w-[1500px] mx-auto";
      wrapper.innerHTML = leftSidebar(active);
      const center = document.createElement("div");
      center.className = "flex-1 min-w-0";
      center.appendChild(main);
      wrapper.appendChild(center);
      if (showRight) wrapper.insertAdjacentHTML("beforeend", rightSidebar());
      document.body.appendChild(wrapper);
      document.body.insertAdjacentHTML("beforeend", searchModal());
      // Mobile bottom-nav
      document.body.insertAdjacentHTML("beforeend", bottomNav(active));
      // Drawer backdrop
      document.body.insertAdjacentHTML("beforeend", `<div id="drawer-backdrop" class="drawer-backdrop"></div>`);
      // Floating Kai FAB — ambient AI presence
      document.body.insertAdjacentHTML("beforeend", `
        <div class="kai-fab-wrap">
          <div id="kai-fab-pop" class="kai-fab-pop">
            <div class="flex items-center gap-2 mb-2">
              <div class="kai-orb" style="width:18px;height:18px"></div>
              <p class="text-[12px] font-bold">Ask Kai</p>
              <span class="ml-auto text-[10px] text-[#a3a3a3]">⌘J</span>
            </div>
            <form data-ask-kai>
              <textarea autofocus placeholder="What do you need?"></textarea>
              <div class="flex flex-wrap gap-1.5 mt-2">
                <button type="button" data-prompt="Plan my next 30 days" class="pchip">Plan my 30 days</button>
                <button type="button" data-prompt="Find me a warm intro to a senior backend role" class="pchip">Warm intros</button>
                <button type="button" data-prompt="Summarize today in my communities" class="pchip">Summarize today</button>
              </div>
              <div class="flex justify-between items-center mt-3 pt-2 border-t border-[#f2f2f2]">
                <a href="kai-chat.html" class="text-[11px] text-[#1c39bb] font-bold hover:underline">Open full Kai →</a>
                <button type="submit" class="btn btn-primary !py-1.5 !text-[12px]">Send</button>
              </div>
            </form>
          </div>
          <button id="kai-fab" class="kai-fab" title="Ask Kai · ⌘J" aria-label="Ask Kai">
            <div class="kai-orb" style="width:22px;height:22px;box-shadow:none"></div>
          </button>
        </div>`);

      // Search modal toggle
      const modal = document.getElementById("search-modal");
      document.getElementById("search-open")?.addEventListener("click", () => modal.classList.add("open"));
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
      document.addEventListener("keydown", (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); modal.classList.toggle("open"); }
        if (e.key === "Escape") { modal.classList.remove("open"); document.getElementById("insights-pop")?.classList.add("hidden"); }
      });

      // QR-share popover (top-bar QR icon)
      const sharePop = document.getElementById("share-pop");
      const shareBtn = document.getElementById("share-open");
      shareBtn?.addEventListener("click", (e) => { e.stopPropagation(); sharePop?.classList.toggle("hidden"); if (window.lucide) lucide.createIcons(); });
      document.addEventListener("click", (e) => {
        if (sharePop && !sharePop.classList.contains("hidden") && !sharePop.contains(e.target) && !shareBtn.contains(e.target)) sharePop.classList.add("hidden");
      });

      // ── Mobile drawers: left sidebar + right sidebar ──
      const ls = document.getElementById("left-sidebar");
      const rs = document.getElementById("right-sidebar");
      const bd = document.getElementById("drawer-backdrop");
      const closeDrawers = () => {
        ls?.classList.remove("is-open");
        rs?.classList.remove("is-open");
        bd?.classList.remove("is-open");
      };
      document.getElementById("left-toggle")?.addEventListener("click", () => {
        closeDrawers();
        ls?.classList.add("is-open");
        bd?.classList.add("is-open");
      });
      document.getElementById("right-toggle")?.addEventListener("click", () => {
        if (!rs) return;
        closeDrawers();
        rs.classList.add("is-open");
        bd?.classList.add("is-open");
      });
      bd?.addEventListener("click", closeDrawers);
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawers(); });

      // ── Kai FAB popover ──
      const fab = document.getElementById("kai-fab");
      const fabPop = document.getElementById("kai-fab-pop");
      const closeFab = () => fabPop?.classList.remove("is-open");
      fab?.addEventListener("click", (e) => { e.stopPropagation(); fabPop?.classList.toggle("is-open"); if (window.lucide) lucide.createIcons(); });
      document.addEventListener("click", (e) => {
        if (fabPop && fabPop.classList.contains("is-open") && !fabPop.contains(e.target) && !fab.contains(e.target)) closeFab();
      });
      document.addEventListener("keydown", (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") { e.preventDefault(); fabPop?.classList.toggle("is-open"); if (window.lucide) lucide.createIcons(); }
        if (e.key === "Escape") closeFab();
      });

      if (window.lucide) lucide.createIcons();
    },
  };
})();
