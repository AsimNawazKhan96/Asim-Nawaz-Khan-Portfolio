/* Renders js/content.js into the page. You normally do not need to edit this file. */
(function () {
  "use strict";
  var P = window.PORTFOLIO;
  if (!P) return;

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var isTodo = function (v) { return typeof v === "string" && v.indexOf("TODO:") === 0; };
  var todoText = function (v) { return v.replace(/^TODO:\s*/, ""); };
  // Text: real text stays plain, TODO text becomes a dashed placeholder.
  var T = function (v) {
    if (!v) return "";
    return isTodo(v) ? '<span class="todo">' + esc(todoText(v)) + "</span>" : esc(v);
  };
  // Link: real URLs become links, TODO or empty ones become a dashed placeholder.
  var L = function (label, url, cls, ico) {
    ico = ico || "";
    if (!url) return "";
    if (isTodo(url)) return '<span class="todo">' + ico + esc(label) + ": " + esc(todoText(url)) + "</span>";
    var ext = /^https?:/i.test(url);
    return '<a class="' + (cls || "link") + '" href="' + esc(url) + '"' +
      (ext ? ' target="_blank" rel="noopener"' : "") + ">" + ico + esc(label) + "</a>";
  };
  var list = function (arr, fn) { return (arr || []).map(fn).join(""); };
  var ICONS = {
    GitHub: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    LinkedIn: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    Email: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'
  };
  var icon = function (name) { return ICONS[name] || ""; };

  /* ----- Hero ----- */
  var p = P.person;
  $("brandName").textContent = p.name;
  $("heroTitle").textContent = p.headline;
  $("heroIntro").textContent = p.intro;
  var img = $("avatarImg");
  img.src = p.avatar;
  img.alt = p.avatarAlt;

  /* ----- CV links ----- */
  ["heroCv", "cvView", "cvDownload"].forEach(function (id) { $(id).setAttribute("href", P.cvFile); });

  /* ----- Theme toggle (choice is saved for next visits) ----- */
  var themeToggle = $("themeToggle");
  function isDark() { return document.documentElement.getAttribute("data-theme") === "dark"; }
  function setTheme(dark) {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    themeToggle.setAttribute("aria-pressed", String(dark));
    themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", dark ? "#0E1526" : "#F2F4F8");
    try { localStorage.setItem("portfolio-theme", dark ? "dark" : "light"); } catch (e) {}
  }
  setTheme(isDark());
  themeToggle.addEventListener("click", function () { setTheme(!isDark()); });

  /* ----- About ----- */
  $("aboutBody").innerHTML =
    '<div class="prose">' + list(P.about.bio, function (t) { return "<p>" + T(t) + "</p>"; }) + "</div>";

  /* ----- Objective ----- */
  $("objText").textContent = P.objective.text;

  /* ----- Education timeline ----- */
  $("eduBody").innerHTML = '<ol class="timeline">' + list(P.education, function (e) {
    return '<li class="' + (e.current ? "now" : "") + '"><h3>' + T(e.school) + "</h3>" +
      '<p class="meta">' + T(e.program) + "</p>" +
      '<p class="meta">' + T(e.period) + (e.current ? " (current)" : "") + "</p>" +
      (e.highlights && e.highlights.length
        ? '<p class="meta label">Relevant coursework</p><ul class="tags">' + list(e.highlights, function (h) { return "<li>" + esc(h) + "</li>"; }) + "</ul>"
        : "") + "</li>";
  }) + "</ol>";

  /* ----- Skills ----- */
  $("skillsBody").innerHTML = list(P.skills, function (g) {
    return '<div class="skill-row"><div><h3>' + esc(g.group) + '</h3><p class="meta">' + esc(g.note) + "</p></div>" +
      '<ul class="tags">' + list(g.items, function (i) { return "<li>" + T(i) + "</li>"; }) + "</ul></div>";
  });
  $("specBody").innerHTML = '<dl class="spec">' + list(P.specializations, function (s) {
    return "<div><dt>" + esc(s.name) + "</dt><dd>" + esc(s.text) + "</dd></div>";
  }) + "</dl>";

  /* ----- Projects ----- */
  $("projBody").innerHTML = list(P.projects, function (pr, i) {
    var shot = pr.image
      ? '<img src="' + esc(pr.image) + '" alt="' + esc(pr.imageAlt || pr.title + " screenshot") + '" loading="lazy">'
      : '<div class="shot-empty" role="img" aria-label="Screenshot not added yet"><span>Add a screenshot in assets/</span></div>';
    var links = L("Live demo", pr.links && pr.links.demo, "btn btn-small");
    var detail = (pr.problem || pr.solution)
      ? '<dl class="pj">' + (pr.problem ? "<dt>Problem</dt><dd>" + T(pr.problem) + "</dd>" : "") +
        (pr.solution ? "<dt>Solution</dt><dd>" + T(pr.solution) + "</dd>" : "") + "</dl>"
      : "";
    var role = pr.role ? '<p class="meta">' + esc(pr.role) + "</p>" : "";
    var card = pr.links && pr.links.card;
    var body = '<article class="project"><div class="shot">' + shot + "</div><div>" +
      "<h3>" + T(pr.title) + "</h3>" + role + detail +
      '<ul class="tags">' + list(pr.stack, function (s) { return "<li>" + T(s) + "</li>"; }) + "</ul>" +
      (links ? '<div class="pj-links">' + links + "</div>" : "") + "</div></article>";
    return !card ? body : '<a class="project-link" href="' + esc(card) +
      '" target="_blank" rel="noopener" aria-label="Open ' + esc(pr.title) + ' on GitHub">' + body + "</a>";
  });

  /* ----- Case study ----- */
  $("caseTitle").innerHTML = T(P.caseStudy.title);
  $("caseBody").innerHTML = list(P.caseStudy.sections, function (s) {
    return "<div><h3>" + esc(s.label) + "</h3><p>" + (s.url ? L(s.text || s.url, s.url) : T(s.text)) + "</p></div>";
  });

  /* ----- Experience ----- */
  $("expBody").innerHTML = list(P.experience, function (e) {
    return '<article class="exp"><div><h3>' + T(e.role) + '</h3><p class="meta">' + T(e.org) + '</p><p class="meta">' + T(e.period) +
      "</p></div><ul class=\"plain\">" + list(e.points, function (x) { return "<li>" + T(x) + "</li>"; }) + "</ul></article>";
  });

  /* ----- Certifications and process ----- */
  $("certBody").innerHTML = list(P.certifications, function (c) {
    var alt = esc(c.imageAlt || c.title + " certificate");
    var thumb = c.image
      ? '<button class="cert-open" type="button" data-src="' + esc(c.image) + '" data-alt="' + alt +
        '" aria-label="View full ' + esc(c.title) + '"><span class="cert-thumb"><img src="' + esc(c.image) +
        '" alt="' + alt + '" loading="lazy">' +
        '<span class="cert-hint">Click to view full certificate</span></span></button>'
      : "";
    return '<article class="cert-card">' + thumb +
      '<div class="cert-card-body"><h4>' + esc(c.title) + '</h4><p class="meta">' + T(c.issuer) + " · " + esc(c.status) +
      "</p><p>" + esc(c.text) + "</p>" +
      (c.link ? "<p>" + L("Verify certificate", c.link) + "</p>" : "") + "</div></article>";
  });
  [].forEach.call($("certBody").querySelectorAll(".cert-thumb img"), function (im) {
    im.addEventListener("error", function () { im.parentNode.remove(); });
  });

  /* ----- Certificate lightbox ----- */
  var lb = $("certLightbox"), lbImg = $("certFull"), certClose = $("certClose");
  $("certBody").addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest(".cert-open") : null;
    if (!btn) return;
    lbImg.src = btn.getAttribute("data-src");
    lbImg.alt = btn.getAttribute("data-alt") || "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    certClose.focus();
  });
  function closeCert() {
    lb.hidden = true;
    lbImg.src = "";
    document.body.style.overflow = "";
  }
  certClose.addEventListener("click", closeCert);
  lb.addEventListener("click", function (e) { if (e.target === lb) closeCert(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lb.hidden) closeCert();
  });
  $("procBody").innerHTML = '<dl class="spec">' + list(P.process, function (s) {
    return "<div><dt>" + esc(s.name) + "</dt><dd>" + esc(s.text) + "</dd></div>";
  }) + "</dl>";

  /* ----- Profiles, contact, footer ----- */
  $("profiles").innerHTML = list(P.profiles, function (x) { return "<li>" + L(x.name, x.url, "plink", icon(x.name)) + "</li>"; });
  $("availability").textContent = P.availability;
  var emailOk = !isTodo(p.email);
  $("contactInfo").innerHTML = "<h3 class=\"sub first\">Email</h3><p>" +
    (emailOk ? '<a class="link big" href="mailto:' + esc(p.email) + '">' + icon("Email") + esc(p.email) + "</a>" : T(p.email)) +
    "</p>";
  $("footLeft").textContent = "\u00A9 " + P.footer.year + " " + P.footer.name + ".";
  $("footTop").addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, left: 0 });
  });
  $("footLinks").innerHTML = list(P.profiles, function (x) {
    var ico = icon(x.name);
    if (!x.url) return "";
    if (isTodo(x.url)) return '<li><span class="foot-icon" aria-label="' + esc(x.name) + ' link not added yet">' + ico + "</span></li>";
    var ext = /^https?:/i.test(x.url);
    return '<li><a class="foot-icon" href="' + esc(x.url) + '" aria-label="' + esc(x.name) + '"' +
      (ext ? ' target="_blank" rel="noopener"' : "") + ">" + ico + "</a></li>";
  }) + (emailOk ? '<li><a class="foot-icon" href="mailto:' + esc(p.email) + '" aria-label="Email">' + icon("Email") + "</a></li>" : "");

  /* ----- Contact form: opens the visitor's email app (no server needed) ----- */
  $("contactForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = $("cName").value.trim(), msg = $("cMsg").value.trim(), note = $("formNote");
    note.classList.remove("is-error", "is-ok");
    if (!name || !msg) { note.textContent = "Please add your name and a message."; note.classList.add("is-error"); return; }
    if (!emailOk) { note.textContent = "The site owner has not added an email address yet."; note.classList.add("is-error"); return; }
    note.textContent = "Opening your email app\u2026";
    note.classList.add("is-ok");
    location.href = "mailto:" + encodeURIComponent(p.email).replace(/%40/g, "@") +
      "?subject=" + encodeURIComponent("Portfolio message from " + name) +
      "&body=" + encodeURIComponent(msg + "\n\n" + name);
  });

  /* ----- Mobile menu ----- */
  var toggle = $("navToggle"), nav = $("siteNav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
  });

  /* ----- Highlight current section in the menu ----- */
  var links = {};
  [].forEach.call(nav.querySelectorAll("a[href^='#']"), function (a) { links[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
          links[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = $(id); if (s) io.observe(s); });
  }

  /* ----- Tell the owner what is unfinished ----- */
  var left = document.querySelectorAll(".todo").length;
  if (left && window.console) console.info("Portfolio: " + left + " placeholder(s) still to replace in js/content.js");
})();
