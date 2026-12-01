/**
 * Ambiance Creative site script: mobile menu, header hide-on-scroll, headline word rise, one-shot reveals,
 * gentle photo parallax, and the single shop / gift-box links.
 * Set SHOP_URL (checkout provider link) once payments are chosen; every .js-shop button picks it up.
 * Motion is transform + opacity only and is skipped with prefers-reduced-motion.
 */
(function () {
  var SHOP_URL = ""; // e.g. a Square / Shopify store link. Empty = the shop page, and Order buttons open an email.
  var GIFT_URL = ""; // e.g. a quote-request form link. Empty = go to the contact section.
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("js");
  var HOME = document.getElementById("shop") ? "" : "./index.html"; // other pages link back to the home sections

  var ON_SHOP = document.body.getAttribute("data-page") === "shop";
  Array.prototype.forEach.call(document.querySelectorAll(".js-shop"), function (a) {
    var f = a.getAttribute("data-shop-filter");
    a.setAttribute("href", SHOP_URL || "./shop.html" + (f ? "#" + f : ""));
    if (SHOP_URL) { a.setAttribute("rel", "noopener"); }
  });
  // Order buttons: the checkout link when one is set, until then an email that already names the product
  var ORDER_EMAIL = "orders@ambianceinspired.com";
  Array.prototype.forEach.call(document.querySelectorAll(".js-order"), function (a) {
    var product = a.getAttribute("data-product") || "my order";
    var subject = "Order: " + product;
    var body = "Hello Ambiance,\n\nI would like to order: " + product + "\nQuantity:\nScent or design:\n\nThank you!";
    a.setAttribute("href", SHOP_URL || "mailto:" + ORDER_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body));
    if (SHOP_URL) { a.setAttribute("rel", "noopener"); }
  });
  Array.prototype.forEach.call(document.querySelectorAll(".js-gift"), function (a) {
    a.setAttribute("href", GIFT_URL || "./gifts.html#request");
    if (GIFT_URL) { a.setAttribute("rel", "noopener"); }
  });


  // ---- Shop filter: the chips show or hide products by category; the URL hash (#candles) opens a filter directly ----
  var bar = document.querySelector("[data-filter-bar]");
  var grid = document.querySelector("[data-filter-grid]");
  if (bar && grid) {
    var chips = bar.querySelectorAll("[data-filter]");
    var cards = grid.querySelectorAll("[data-cat]");
    var countEl = document.querySelector("[data-filter-count]");
    var known = {};
    Array.prototype.forEach.call(chips, function (c) { known[c.getAttribute("data-filter")] = true; });
    var applyFilter = function (f) {
      if (!known[f]) { f = "all"; }
      var shown = 0;
      Array.prototype.forEach.call(cards, function (card) {
        var match = f === "all" || card.getAttribute("data-cat") === f;
        card.hidden = !match;
        if (match) { shown += 1; }
      });
      Array.prototype.forEach.call(chips, function (c) {
        var on = c.getAttribute("data-filter") === f;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      if (countEl) { countEl.textContent = shown + (shown === 1 ? " item" : " items"); }
    };
    Array.prototype.forEach.call(chips, function (c) {
      c.addEventListener("click", function () {
        var f = c.getAttribute("data-filter");
        applyFilter(f);
        if (window.history && history.replaceState) { history.replaceState(null, "", location.href.split("#")[0] + (f === "all" ? "" : "#" + f)); }
      });
    });
    var fromHash = function () { applyFilter(location.hash.replace("#", "") || "all"); };
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }


  // ---- Product photos that rotate: each card keeps its own random rhythm, so they never change together ----
  var rotators = document.querySelectorAll("[data-rotate]");
  if (rotators.length && !reduce) {
    var randomBetween = function (min, max) { return min + Math.random() * (max - min); };
    Array.prototype.forEach.call(rotators, function (box) {
      var imgs = box.querySelectorAll("img");
      if (imgs.length < 2) { return; }
      var index = 0;
      var visible = false;
      var timer = 0;
      var pace = randomBetween(3600, 7200); // this card's own base pace
      var step = function () {
        timer = 0;
        if (!visible || document.hidden) { return; }
        imgs[index].classList.remove("is-on");
        index = (index + 1) % imgs.length;
        imgs[index].classList.add("is-on");
        timer = window.setTimeout(step, pace + randomBetween(-700, 900));
      };
      var begin = function () { if (!timer) { timer = window.setTimeout(step, randomBetween(900, pace)); } };
      var stop = function () { window.clearTimeout(timer); timer = 0; };
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
          if (visible) { begin(); } else { stop(); }
        }, { rootMargin: "80px 0px" }).observe(box);
      }
      document.addEventListener("visibilitychange", function () { if (document.hidden) { stop(); } else if (visible) { begin(); } });
    });
  }

  // ---- Request / contact forms: build an email to the family from whatever the form holds (no server needed) ----
  var mailForms = document.querySelectorAll("[data-mailto-form]");
  Array.prototype.forEach.call(mailForms, function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lines = [];
      var message = "";
      var who = "";
      Array.prototype.forEach.call(form.querySelectorAll("input, select, textarea"), function (el) {
        var value = (el.value || "").trim();
        if (!el.name || !value) { return; }
        if (el.name === "message") { message = value; return; }
        var label = form.querySelector('label[for="' + el.id + '"]');
        var text = label ? label.firstChild.textContent.trim() : el.name;
        lines.push(text + ": " + value);
        if (el.name === "company" || (el.name === "name" && !who)) { who = value; }
      });
      if (message) { lines.push("", message); }
      var subject = (form.getAttribute("data-subject") || "Message") + (who ? " from " + who : "");
      var note = form.querySelector("[data-form-note]");
      if (note) { note.hidden = false; }
      window.location.href = "mailto:" + ORDER_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    });
  });
  // "Request" buttons on the gift page pre-select the box in the form
  Array.prototype.forEach.call(document.querySelectorAll("[data-box]"), function (b) {
    b.addEventListener("click", function () {
      var sel = document.querySelector("[data-mailto-form] select[name=box]");
      if (sel) { sel.value = b.getAttribute("data-box"); }
    });
  });

  // ---- Headline word rise ----
  function splitWords(el) {
    var index = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/([ \t\n\r]+)/).forEach(function (part) {
            if (!part) { return; }
            if (/^[ \t\n\r]+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            var w = document.createElement("span"); w.className = "w";
            var wi = document.createElement("span"); wi.className = "wi";
            wi.style.setProperty("--wi", index++);
            wi.textContent = part; w.appendChild(wi); frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) { walk(child); }
      });
    })(el);
    el.classList.add("is-split");
  }
  var splits = document.querySelectorAll("[data-split]");
  Array.prototype.forEach.call(splits, splitWords);

  // ---- One-shot reveals + headline start ----
  var items = document.querySelectorAll("[data-reveal], [data-split]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(items, function (el) { el.classList.add("is-in"); });
  }

  // ---- Header: hide on scroll down, show on scroll up ----
  var header = document.querySelector(".site-header");
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".menu-toggle");
  var lastY = window.scrollY;
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) { return; }
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY;
      var menuOpen = nav && nav.classList.contains("is-open");
      if (header && !menuOpen) {
        if (y > lastY + 4 && y > 160) { header.classList.add("is-hidden"); }
        else if (y < lastY - 4 || y < 80) { header.classList.remove("is-hidden"); }
      }
      lastY = y;
      ticking = false;
    });
  }, { passive: true });

  // ---- Mobile menu ----
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      if (open && header) { header.classList.remove("is-hidden"); }
    };
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) { setOpen(false); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setOpen(false); } });
  }

  if (reduce) { return; }

  // ---- Photo parallax inside frames (desktop only, only while near the screen) ----
  var wide = window.matchMedia("(min-width: 900px)");
  var targets = Array.prototype.map.call(document.querySelectorAll("[data-parallax]"), function (el) {
    return { el: el, frame: el.parentElement, near: false };
  });
  if ("IntersectionObserver" in window) {
    var near = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { targets.forEach(function (t) { if (t.frame === e.target) { t.near = e.isIntersecting; } }); });
    }, { rootMargin: "20% 0px" });
    targets.forEach(function (t) { near.observe(t.frame); });
  }
  var pending = false;
  function frame() {
    pending = false;
    if (!wide.matches) { return; }
    var vh = window.innerHeight;
    targets.forEach(function (t) {
      if (!t.near) { return; }
      var r = t.frame.getBoundingClientRect();
      var prog = Math.max(-1, Math.min(1, ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2)));
      t.el.style.translate = "0 " + (-prog * r.height * 0.05).toFixed(1) + "px";
    });
  }
  function request() { if (!pending) { pending = true; window.requestAnimationFrame(frame); } }
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  request();
})();
