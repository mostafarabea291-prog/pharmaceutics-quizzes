(function () {
  var safeStore = {
    get: function (key) {
      try {
        return window.localStorage ? window.localStorage.getItem(key) : null;
      } catch (e) {
        return null;
      }
    },
    set: function (key, val) {
      try {
        if (window.localStorage) window.localStorage.setItem(key, val);
      } catch (e) {
        // Ignore storage errors (e.g., private browsing / restricted WebView)
      }
    }
  };

  // Theme handling
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeToggle");
  var savedTheme = safeStore.get("pharma_portal_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  function syncThemeLabel() {
    if (!themeBtn) return;
    var isLight = root.getAttribute("data-theme") === "light";
    themeBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
    themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }
  syncThemeLabel();
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      safeStore.set("pharma_portal_theme", next);
      syncThemeLabel();
    });
  }

  // Track visited quizzes safely
  var visited = {};
  try {
    var raw = safeStore.get("pharma_portal_visited");
    if (raw) visited = JSON.parse(raw) || {};
  } catch (e) {
    visited = {};
  }

  var cards = Array.prototype.slice.call(document.querySelectorAll(".card[data-slug]"));
  cards.forEach(function (card) {
    var slug = card.getAttribute("data-slug");
    if (visited[slug]) {
      card.classList.add("visited");
    }
    var link = card.querySelector(".open-btn");
    if (link) {
      link.addEventListener("click", function () {
        visited[slug] = true;
        try {
          safeStore.set("pharma_portal_visited", JSON.stringify(visited));
        } catch (e) {}
      });
    }
  });

  // Topic filter & live search
  var activeFilter = "all";
  var searchInput = document.getElementById("searchInput");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip[data-filter]"));
  var emptyState = document.getElementById("emptyState");

  function applyFilters() {
    var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
    var visibleCount = 0;

    cards.forEach(function (card) {
      var cat = card.getAttribute("data-cat") || "";
      var text = (card.getAttribute("data-search") || "").toLowerCase();
      var matchesCat = activeFilter === "all" || cat === activeFilter;
      var matchesSearch = !q || text.indexOf(q) !== -1;
      var show = matchesCat && matchesSearch;
      card.classList.toggle("hidden", !show);
      if (show) visibleCount++;
    });

    if (emptyState) {
      emptyState.classList.toggle("show", visibleCount === 0);
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeFilter = chip.getAttribute("data-filter") || "all";
      chips.forEach(function (c) {
        c.classList.toggle("active", c === chip);
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }
})();
