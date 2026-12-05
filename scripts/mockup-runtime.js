/*
 * Laufzeit für die eigenständige Mockup-HTML-Datei.
 * Bildet Seitenwechsel und Interaktionen der Next.js-Website ohne Server nach.
 * Wird von build-mockup-html.cjs eingebettet.
 */
(function () {
  "use strict";

  var FILTER = __FILTER_CLASSES__;
  var main = document.getElementById("inhalt");
  var routes = {};
  document.querySelectorAll("template[data-route]").forEach(function (t) {
    routes[t.dataset.route] = t;
  });
  var currentKey = null;

  // ---------------------------------------------------------------- Routing
  // Hash-Format: #/pfad?query@anker
  function parse(hash) {
    var s = (hash || "").replace(/^#/, "");
    if (s.charAt(0) !== "/") return null;
    var anchor = null;
    var at = s.indexOf("@");
    if (at !== -1) {
      anchor = s.slice(at + 1);
      s = s.slice(0, at);
    }
    var q = s.indexOf("?");
    return {
      path: q === -1 ? s : s.slice(0, q),
      query: q === -1 ? "" : s.slice(q + 1),
      anchor: anchor,
    };
  }

  function render(sameLink) {
    var r = parse(location.hash || "#/");
    if (!r) {
      if (currentKey) return; // normaler Sprunganker, z. B. #inhalt
      r = parse("#/");
    }
    closeNav();
    closeSheet();

    var key = r.path + "?" + r.query;
    if (key !== currentKey) {
      var tpl = routes[r.path] || routes["/404"];
      main.replaceChildren(tpl.content.cloneNode(true));
      document.title = tpl.dataset.title;
      currentKey = key;
      initPage(new URLSearchParams(r.query));
      if (!r.anchor) window.scrollTo({ top: 0, behavior: "instant" });
    } else if (sameLink && !r.anchor) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (r.anchor) {
      var el = document.getElementById(r.anchor);
      if (el) {
        requestAnimationFrame(function () {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  }

  window.addEventListener("hashchange", function () {
    render(false);
  });

  // Erneuter Klick auf denselben Link (kein hashchange) → trotzdem scrollen
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#/"]');
    if (a && a.getAttribute("href") === location.hash) {
      e.preventDefault();
      render(true);
    }
  });

  // ---------------------------------------------------------- Seiten-Logik
  function initPage(params) {
    initTabs();
    initAccordions();
    initFilter();
    main.querySelectorAll("#formular").forEach(function (box) {
      initForm(box, params);
    });
  }

  function initTabs() {
    main.querySelectorAll("[data-slot=tabs]").forEach(function (root) {
      var triggers = root.querySelectorAll("[data-slot=tabs-trigger]");
      triggers.forEach(function (t) {
        t.addEventListener("click", function () {
          triggers.forEach(function (o) {
            var on = o === t;
            o.dataset.state = on ? "active" : "inactive";
            o.setAttribute("aria-selected", String(on));
            o.tabIndex = on ? 0 : -1;
            var panel = document.getElementById(o.getAttribute("aria-controls"));
            if (panel) {
              panel.dataset.state = on ? "active" : "inactive";
              panel.hidden = !on;
            }
          });
        });
      });
    });
  }

  function setAccordionItem(item, open) {
    var state = open ? "open" : "closed";
    var trigger = item.querySelector("[data-slot=accordion-trigger]");
    var content = item.querySelector("[data-slot=accordion-content]");
    [item, trigger, trigger && trigger.parentElement, content].forEach(function (el) {
      if (el) el.dataset.state = state;
    });
    if (trigger) trigger.setAttribute("aria-expanded", String(open));
    if (content) {
      content.hidden = !open;
      if (open) {
        content.style.setProperty(
          "--radix-accordion-content-height",
          content.scrollHeight + "px",
        );
      }
    }
  }

  function initAccordions() {
    main.querySelectorAll("[data-slot=accordion]").forEach(function (acc) {
      var items = Array.prototype.slice.call(
        acc.querySelectorAll("[data-slot=accordion-item]"),
      );
      items.forEach(function (item) {
        var trigger = item.querySelector("[data-slot=accordion-trigger]");
        trigger.addEventListener("click", function () {
          var willOpen = item.dataset.state !== "open";
          items.forEach(function (o) {
            setAccordionItem(o, o === item && willOpen);
          });
        });
      });
    });
  }

  function initFilter() {
    var buttons = main.querySelectorAll("[data-filter]");
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.dataset.filter;
        buttons.forEach(function (o) {
          var on = o === b;
          o.className = on ? FILTER.btnOn : FILTER.btnOff;
          o.setAttribute("aria-selected", String(on));
          o.lastElementChild.className = on ? FILTER.cntOn : FILTER.cntOff;
        });
        main.querySelectorAll("article[data-category]").forEach(function (a) {
          a.hidden = !(f === "alle" || a.dataset.category === f);
        });
      });
    });
  }

  function initForm(box, params) {
    var original = box.innerHTML;

    function bind(p) {
      var form = box.querySelector("form");
      if (!form) return;
      var topics = p.getAll("thema");
      var type = p.get("kundentyp");
      form.querySelectorAll("input[name=themen]").forEach(function (i) {
        i.checked = topics.indexOf(i.value) !== -1;
      });
      form.querySelectorAll("input[name=kundentyp]").forEach(function (i) {
        i.checked = i.value === type;
      });

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var btn = form.querySelector("button[type=submit]");
        if (btn) {
          btn.disabled = true;
          btn.textContent = "Wird gesendet …";
        }
        setTimeout(function () {
          box.replaceChildren(
            document.getElementById("tpl-success").content.cloneNode(true),
          );
          var reset = box.querySelector("[data-action=reset]");
          if (reset) {
            reset.addEventListener("click", function () {
              box.innerHTML = original;
              bind(new URLSearchParams());
            });
          }
          box.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 650);
      });
    }

    bind(params);
  }

  // -------------------------------------------------- Leistungen-Dropdown
  var navRoot = document.querySelector("header [data-slot=navigation-menu]");
  var navTrigger = navRoot && navRoot.querySelector("[data-slot=navigation-menu-trigger]");
  var navWrap = navRoot && navRoot.lastElementChild;
  var navTimer = null;

  function openNav() {
    if (!navTrigger) return;
    clearTimeout(navTimer);
    if (navTrigger.dataset.state === "open") return;
    navWrap.replaceChildren(document.getElementById("tpl-nav").content.cloneNode(true));
    navTrigger.dataset.state = "open";
    navTrigger.setAttribute("aria-expanded", "true");
  }

  function closeNav() {
    if (!navTrigger) return;
    clearTimeout(navTimer);
    navWrap.replaceChildren();
    navTrigger.dataset.state = "closed";
    navTrigger.setAttribute("aria-expanded", "false");
  }

  if (navTrigger) {
    navTrigger.addEventListener("mouseenter", openNav);
    navTrigger.addEventListener("click", function () {
      if (navTrigger.dataset.state === "open") closeNav();
      else openNav();
    });
    [navTrigger, navWrap].forEach(function (el) {
      el.addEventListener("mouseleave", function () {
        navTimer = setTimeout(closeNav, 200);
      });
    });
    navWrap.addEventListener("mouseenter", function () {
      clearTimeout(navTimer);
    });
  }

  // --------------------------------------------------------- Mobiles Menü
  var sheetNodes = null;
  var menuButton = document.querySelector('header button[aria-label="Menü öffnen"]');

  function openSheet() {
    if (sheetNodes) return;
    var frag = document.getElementById("tpl-sheet").content.cloneNode(true);
    sheetNodes = Array.prototype.slice.call(frag.children);
    document.body.appendChild(frag);
    document.body.style.overflow = "hidden";
    sheetNodes[0].addEventListener("click", closeSheet);
    sheetNodes[1].querySelectorAll("button").forEach(function (b) {
      if (b.textContent.indexOf("Schließen") !== -1) b.addEventListener("click", closeSheet);
    });
  }

  function closeSheet() {
    if (!sheetNodes) return;
    var nodes = sheetNodes;
    sheetNodes = null;
    nodes.forEach(function (n) {
      n.dataset.state = "closed";
    });
    document.body.style.overflow = "";
    setTimeout(function () {
      nodes.forEach(function (n) {
        n.remove();
      });
    }, 300);
  }

  if (menuButton) menuButton.addEventListener("click", openSheet);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeNav();
      closeSheet();
    }
  });

  // ------------------------------------------------------- Entwurfs-Hinweis
  var badge = document.getElementById("mockup-badge");
  if (badge) {
    badge.querySelector("button").addEventListener("click", function () {
      badge.remove();
    });
  }

  render(false);
})();
