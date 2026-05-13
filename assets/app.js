// Page-level interactions: tab switching, save toggle, ask-Kai submit, etc.

window.App = {
  // Switch between tab panels inside a [data-tabs] container.
  tabs(root) {
    const container = typeof root === "string" ? document.querySelector(root) : root;
    if (!container) return;
    const tabs = container.querySelectorAll("[data-tab]");
    const panels = container.querySelectorAll("[data-panel]");
    tabs.forEach((t) => {
      t.addEventListener("click", () => {
        const id = t.dataset.tab;
        tabs.forEach((x) => x.classList.toggle("active", x === t));
        panels.forEach((p) => p.classList.toggle("hidden", p.dataset.panel !== id));
      });
    });
  },

  // Toggle save state on a button with [data-save].
  bindSaveButtons() {
    document.querySelectorAll("[data-save]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.toggle("saved");
        const icon = btn.querySelector("i");
        if (icon) {
          const saved = btn.classList.contains("saved");
          icon.setAttribute("data-lucide", saved ? "bookmark-check" : "bookmark");
          if (window.lucide) lucide.createIcons();
        }
      });
    });
  },

  // Ask Kai input bar → navigate to kai-chat with prefilled prompt.
  bindAskKai() {
    document.querySelectorAll("[data-ask-kai]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector("input, textarea");
        const q = (input?.value || "").trim();
        const url = "kai-chat.html" + (q ? `?q=${encodeURIComponent(q)}` : "");
        window.location.href = url;
      });
    });
    // Suggested prompt chips
    document.querySelectorAll("[data-prompt]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const q = chip.dataset.prompt;
        window.location.href = `kai-chat.html?q=${encodeURIComponent(q)}`;
      });
    });
  },

  init() {
    this.bindSaveButtons();
    this.bindAskKai();
    document.querySelectorAll("[data-tabs]").forEach((c) => this.tabs(c));
    if (window.lucide) lucide.createIcons();
  },
};

document.addEventListener("DOMContentLoaded", () => window.App.init());
