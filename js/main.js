/* OptiAstral — interactions (vanilla, zéro dépendance) */
(function () {
  "use strict";

  /* Année du copyright, bornée pour ignorer une horloge cassée */
  var yearNode = document.getElementById("year");
  if (yearNode) {
    var y = new Date().getFullYear();
    if (Number.isFinite(y) && y >= 2024 && y <= 2100) yearNode.textContent = String(y);
  }

  /* Ombre du header au scroll */
  var head = document.getElementById("siteHead");
  if (head) {
    var onScroll = function () {
      head.classList.toggle("scrolled", window.scrollY > 6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Menu mobile */
  var burger = document.getElementById("burger");
  var mobileNav = document.getElementById("mobileNav");
  if (burger && mobileNav) {
    var setMenu = function (open) {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      mobileNav.classList.toggle("open", open);
    };
    burger.addEventListener("click", function (e) {
      e.stopPropagation();
      setMenu(burger.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", function (e) {
      if (!mobileNav.classList.contains("open")) return;
      if (e.target === burger || burger.contains(e.target)) return;
      setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }

  /* Onglets des profils de jeu */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".profile-tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".profile-panel"));

  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(function (panel) {
      var match = panel.id === "panel-" + tab.dataset.profile;
      panel.classList.toggle("active", match);
      if (match) panel.removeAttribute("hidden");
      else panel.setAttribute("hidden", "");
    });
    if (focus) tab.focus();
  }

  if (tabs.length && panels.length) {
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { selectTab(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
        else if (e.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          selectTab(next, true);
        }
      });
    });
  }

  /* FAQ : accordéon accessible */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll(".faq-item"));
  faqItems.forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    if (!btn || !panel) return;
    var timer = null;

    function open() {
      if (timer) { clearTimeout(timer); timer = null; }
      panel.removeAttribute("hidden");
      btn.setAttribute("aria-expanded", "true");
      // Peinture de l'état fermé avant de lancer la transition de grille.
      requestAnimationFrame(function () { item.classList.add("open"); });
    }

    function close() {
      btn.setAttribute("aria-expanded", "false");
      item.classList.remove("open");
      timer = setTimeout(function () {
        if (!item.classList.contains("open")) panel.setAttribute("hidden", "");
        timer = null;
      }, 240);
    }

    btn.addEventListener("click", function () {
      if (item.classList.contains("open")) close();
      else open();
    });
  });
})();
