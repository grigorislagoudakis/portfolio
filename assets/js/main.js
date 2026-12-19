/* ==========================================================
   Portfolio – κύριο script
   Το περιεχόμενο έρχεται από assets/js/data.js (window.SITE).
   ========================================================== */
(function () {
  "use strict";

  var S = window.SITE;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------- Κείμενα διεπαφής ---------------- */
  var UI = {
    el: {
      docTitle: "Γρηγόριος Λαγουδάκης | Ηλεκτρολόγος Μηχανικός ΕΜΠ",
      docDesc: "Portfolio και βιογραφικό του Γρηγόρη Λαγουδάκη, φοιτητή ΗΜΜΥ στο ΕΜΠ με κατεύθυνση Ενέργεια & Ηλεκτρομηχανική.",
      skip: "Μετάβαση στο περιεχόμενο",
      "nav.studies": "Σπουδές", "nav.projects": "Projects", "nav.tools": "Εργαλεία", "nav.skills": "Δεξιότητες", "nav.experience": "Εμπειρία", "nav.contact": "Βιογραφικό & επαφή",
      theme: "Αλλαγή θέματος (φωτεινό ή σκοτεινό)",
      "palette.open": "Μενού και γρήγορες ενέργειες",
      "cta.cv": "Δες το βιογραφικό μου", "cta.contact": "Επικοινωνία",
      "scope.title": "Τριφασικό σύστημα 400 V, 50 Hz",
      "scope.pause": "Παύση", "scope.play": "Συνέχεια",
      "scope.wavesAria": "Κυματομορφές τάσεων των τριών φάσεων και ρεύμα της φάσης L1",
      "scope.phasorsAria": "Διάγραμμα φασιθετών τάσεων και ρεύματος",
      "scope.current": "Ρεύμα I₁",
      "scope.pf": "cosφ φορτίου", "scope.load": "Ρεύμα φορτίου", "scope.loadType": "Είδος φορτίου",
      "scope.lag": "Επαγωγικό", "scope.lead": "Χωρητικό",
      "scope.P": "Ενεργός P", "scope.Q": "Άεργος Q", "scope.S": "Φαινόμενη S", "scope.phi": "Γωνία φ",
      photoAlt: "Φωτογραφία του Γρηγόρη Λαγουδάκη",
      "tb.drawn": "Σχεδιάστηκε από", "tb.school": "Σχολή", "tb.track": "Κατεύθυνση", "tb.rev": "Αναθεώρηση",
      "studies.title": "Σπουδές",
      "studies.lede": function (n) { return n.total + " μαθήματα στο πρόγραμμά μου: " + n.core + " κορμού σε δέκα εξάμηνα και " + n.track + " της κατεύθυνσης."; },
      "studies.mixAria": "Κατανομή μαθημάτων ανά περιοχή",
      "studies.hint": "Επίλεξε μια περιοχή για να φωτίσεις τα μαθήματά της.",
      "studies.filterAria": "Φίλτρο περιοχής", "studies.all": "Όλα",
      "studies.search": "Αναζήτηση μαθήματος", "studies.searchPh": "Αναζήτηση μαθήματος, π.χ. μηχανές",
      "studies.core": "Μαθήματα κορμού", "studies.trackTitle": "Κατεύθυνση",
      "studies.courses": function (n) { return n === 1 ? "1 μάθημα" : n + " μαθήματα"; },
      "studies.match": function (m, n) { return m === 0 ? "Κανένα μάθημα δεν ταιριάζει. Δοκίμασε άλλη λέξη ή επίλεξε «Όλα»." : m + " από " + n + " μαθήματα ταιριάζουν."; },
      "projects.title": "Projects & εργασίες",
      "projects.lede": "Εργασίες από τα μαθήματα. Πάτησε σε μία για να δεις τι έκανα.",
      "projects.filterAria": "Φίλτρο projects", "projects.open": "Λεπτομέρειες",
      "projects.did": "Τι έκανα", "projects.skills": "Δεξιότητες", "projects.material": "Υλικό",
      "projects.tryTool": "Δοκίμασε τον υπολογισμό",
      "projects.course": "Μάθημα",
      close: "Κλείσιμο",
      "tools.title": "Εργαλεία μηχανικού",
      "tools.lede": "Μικροί υπολογιστές που χρησιμοποιώ στις εργασίες μου. Δίνουν αποτέλεσμα αμέσως και δείχνουν τον τύπο που εφαρμόζουν.",
      "tools.tabsAria": "Εργαλεία",
      "tools.power": "Τριφασική ισχύς", "tools.pfc": "Διόρθωση συντελεστή ισχύος", "tools.motor": "Ροπή & απόδοση κινητήρα",
      "f.vl": "Πολική τάση V<sub>L</sub>", "f.il": "Ρεύμα γραμμής I<sub>L</sub>", "f.pf": "Συντελεστής ισχύος cosφ",
      "f.p": "Ενεργός ισχύς P", "f.pf1": "Τωρινό cosφ₁", "f.pf2": "Στόχος cosφ₂", "f.f": "Συχνότητα f",
      "f.pout": "Μηχανική ισχύς εξόδου", "f.pin": "Ηλεκτρική ισχύς εισόδου", "f.n": "Ταχύτητα n", "f.poles": "Αριθμός πόλων",
      "r.P": "Ενεργός ισχύς P", "r.Q": "Άεργος ισχύς Q", "r.S": "Φαινόμενη ισχύς S", "r.phi": "Γωνία φ",
      "r.Qc": "Ισχύς πυκνωτών Q<sub>C</sub>", "r.Cd": "Χωρητικότητα ανά φάση, σε τρίγωνο", "r.Cy": "Χωρητικότητα ανά φάση, σε αστέρα", "r.Ired": "Μείωση ρεύματος γραμμής",
      "r.T": "Ροπή T", "r.eta": "Απόδοση η", "r.loss": "Απώλειες", "r.ns": "Σύγχρονη ταχύτητα n<sub>s</sub>", "r.s": "Ολίσθηση s",
      "w.invalid": "Συμπλήρωσε θετικούς αριθμούς σε όλα τα πεδία.",
      "w.pf": "Το cosφ πρέπει να είναι από 0 έως 1.",
      "w.pfc": "Ο στόχος cosφ₂ πρέπει να είναι μεγαλύτερος από το τωρινό cosφ₁.",
      "w.motorP": "Η ισχύς εξόδου δεν μπορεί να ξεπερνά την ισχύ εισόδου.",
      "w.motorN": "Η ταχύτητα είναι πάνω από τη σύγχρονη: η μηχανή λειτουργεί ως γεννήτρια.",
      "skills.title": "Δεξιότητες", "skills.languages": "Γλώσσες",
      "exp.title": "Εμπειρία & εθελοντισμός", "exp.lede": "Πέρα από τις σπουδές: δουλειά, αγωνιστικό μπάσκετ και εθελοντική δράση.",
      "exp.work": "Εμπειρία", "exp.volunteer": "Εθελοντισμός", "kind.work": "Εργασία", "kind.sport": "Αθλητισμός", "kind.volunteer": "Εθελοντισμός",
      "contact.title": "Βιογραφικό & επικοινωνία",
      "contact.lede": "Το βιογραφικό ενημερώνεται μαζί με το site. Άνοιξέ το και αποθήκευσέ το ως PDF σε μία σελίδα Α4.",
      "contact.openCv": "Άνοιγμα βιογραφικού", "contact.vcard": "Αποθήκευση επαφής (vCard)", "contact.share": "Αντιγραφή συνδέσμου site",
      "contact.email": "Email", "contact.phone": "Τηλέφωνο", "contact.linkedin": "LinkedIn", "contact.github": "GitHub", "contact.location": "Τοποθεσία",
      "contact.copy": "Αντιγραφή", "contact.copied": "Αντιγράφηκε στο πρόχειρο",
      "contact.linkCopied": "Ο σύνδεσμος αντιγράφηκε", "contact.vcardSaved": "Η επαφή αποθηκεύτηκε",
      "foot.updated": "Τελευταία ενημέρωση", "foot.top": "Επιστροφή στην αρχή",
      "palette.title": "Γρήγορες ενέργειες",
      "palette.ph": "Πληκτρολόγησε μια ενέργεια ή ενότητα",
      "palette.foot": "↑↓ για επιλογή, Enter για εκτέλεση, Esc για κλείσιμο",
      "palette.none": "Δεν βρέθηκε κάτι. Δοκίμασε «σπουδές» ή «βιογραφικό».",
      "palette.go": "Μετάβαση", "palette.action": "Ενέργεια", "palette.project": "Project", "palette.tool": "Εργαλείο", "palette.link": "Σύνδεσμος",
      "palette.lang": "Switch to English", "palette.theme": "Αλλαγή θέματος", "palette.copyEmail": "Αντιγραφή email",
      "palette.top": "Αρχή σελίδας", "palette.cv": "Άνοιγμα βιογραφικού",
      themeLight: "Φωτεινό θέμα", themeDark: "Σκοτεινό θέμα"
    },
    en: {
      docTitle: "Grigorios Lagoudakis | Electrical Engineering, NTUA",
      docDesc: "Portfolio and CV of Grigorios Lagoudakis, Electrical & Computer Engineering student at NTUA, specialising in Energy & Electromechanics.",
      skip: "Skip to content",
      "nav.studies": "Studies", "nav.projects": "Projects", "nav.tools": "Tools", "nav.skills": "Skills", "nav.experience": "Experience", "nav.contact": "CV & contact",
      theme: "Switch theme (light or dark)",
      "palette.open": "Menu and quick actions",
      "cta.cv": "View my CV", "cta.contact": "Contact",
      "scope.title": "Three-phase system, 400 V, 50 Hz",
      "scope.pause": "Pause", "scope.play": "Resume",
      "scope.wavesAria": "Voltage waveforms of the three phases and the L1 phase current",
      "scope.phasorsAria": "Phasor diagram of voltages and current",
      "scope.current": "Current I₁",
      "scope.pf": "Load cosφ", "scope.load": "Load current", "scope.loadType": "Load type",
      "scope.lag": "Inductive", "scope.lead": "Capacitive",
      "scope.P": "Active P", "scope.Q": "Reactive Q", "scope.S": "Apparent S", "scope.phi": "Angle φ",
      photoAlt: "Photo of Grigorios Lagoudakis",
      "tb.drawn": "Drawn by", "tb.school": "School", "tb.track": "Track", "tb.rev": "Revision",
      "studies.title": "Studies",
      "studies.lede": function (n) { return n.total + " courses in my curriculum: " + n.core + " core courses across ten semesters and " + n.track + " in my specialisation."; },
      "studies.mixAria": "Courses by subject area",
      "studies.hint": "Pick an area to highlight its courses.",
      "studies.filterAria": "Filter by area", "studies.all": "All",
      "studies.search": "Search courses", "studies.searchPh": "Search courses, e.g. machines",
      "studies.core": "Core courses", "studies.trackTitle": "Specialisation",
      "studies.courses": function (n) { return n === 1 ? "1 course" : n + " courses"; },
      "studies.match": function (m, n) { return m === 0 ? "No courses match. Try another word or choose “All”." : m + " of " + n + " courses match."; },
      "projects.title": "Projects & coursework",
      "projects.lede": "Work from my courses. Select one to see what I did.",
      "projects.filterAria": "Filter projects", "projects.open": "Details",
      "projects.did": "What I did", "projects.skills": "Skills", "projects.material": "Material",
      "projects.tryTool": "Try the calculation",
      "projects.course": "Course",
      close: "Close",
      "tools.title": "Engineering tools",
      "tools.lede": "Small calculators I use in my coursework. They update instantly and show the formula they apply.",
      "tools.tabsAria": "Tools",
      "tools.power": "Three-phase power", "tools.pfc": "Power factor correction", "tools.motor": "Motor torque & efficiency",
      "f.vl": "Line voltage V<sub>L</sub>", "f.il": "Line current I<sub>L</sub>", "f.pf": "Power factor cosφ",
      "f.p": "Active power P", "f.pf1": "Current cosφ₁", "f.pf2": "Target cosφ₂", "f.f": "Frequency f",
      "f.pout": "Mechanical output power", "f.pin": "Electrical input power", "f.n": "Speed n", "f.poles": "Number of poles",
      "r.P": "Active power P", "r.Q": "Reactive power Q", "r.S": "Apparent power S", "r.phi": "Angle φ",
      "r.Qc": "Capacitor power Q<sub>C</sub>", "r.Cd": "Capacitance per phase, delta", "r.Cy": "Capacitance per phase, star", "r.Ired": "Line current reduction",
      "r.T": "Torque T", "r.eta": "Efficiency η", "r.loss": "Losses", "r.ns": "Synchronous speed n<sub>s</sub>", "r.s": "Slip s",
      "w.invalid": "Enter positive numbers in every field.",
      "w.pf": "cosφ must be between 0 and 1.",
      "w.pfc": "Target cosφ₂ must be higher than the current cosφ₁.",
      "w.motorP": "Output power can't exceed input power.",
      "w.motorN": "Speed is above synchronous: the machine is running as a generator.",
      "skills.title": "Skills", "skills.languages": "Languages",
      "exp.title": "Experience & volunteering", "exp.lede": "Beyond my studies: work, competitive basketball and volunteering.",
      "exp.work": "Experience", "exp.volunteer": "Volunteering", "kind.work": "Work", "kind.sport": "Sport", "kind.volunteer": "Volunteering",
      "contact.title": "CV & contact",
      "contact.lede": "My CV updates together with this site. Open it and save it as a one-page A4 PDF.",
      "contact.openCv": "Open CV", "contact.vcard": "Save contact (vCard)", "contact.share": "Copy site link",
      "contact.email": "Email", "contact.phone": "Phone", "contact.linkedin": "LinkedIn", "contact.github": "GitHub", "contact.location": "Location",
      "contact.copy": "Copy", "contact.copied": "Copied to clipboard",
      "contact.linkCopied": "Link copied", "contact.vcardSaved": "Contact saved",
      "foot.updated": "Last updated", "foot.top": "Back to top",
      "palette.title": "Quick actions",
      "palette.ph": "Type an action or section",
      "palette.foot": "↑↓ to select, Enter to run, Esc to close",
      "palette.none": "Nothing found. Try “studies” or “CV”.",
      "palette.go": "Go to", "palette.action": "Action", "palette.project": "Project", "palette.tool": "Tool", "palette.link": "Link",
      "palette.lang": "Αλλαγή σε Ελληνικά", "palette.theme": "Switch theme", "palette.copyEmail": "Copy email",
      "palette.top": "Top of page", "palette.cv": "Open CV",
      themeLight: "Light theme", themeDark: "Dark theme"
    }
  };

  /* ---------------- Κατάσταση & βοηθητικά ---------------- */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var params = new URLSearchParams(location.search);
  var lang = params.get("lang") || store.get("lang") || ((navigator.language || "el").toLowerCase().indexOf("el") === 0 ? "el" : "en");
  if (lang !== "el" && lang !== "en") lang = "el";

  function u(key) {
    var v = UI[lang][key];
    if (typeof v === "function") return v.apply(null, Array.prototype.slice.call(arguments, 1));
    return v == null ? key : v;
  }
  function t(x) {
    if (x == null) return "";
    if (typeof x === "string") return x;
    return x[lang] != null ? x[lang] : (x.el || x.en || "");
  }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o ? o[k] : undefined; }, S);
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function nf(n, digits) {
    return new Intl.NumberFormat(lang === "el" ? "el-GR" : "en-GB", {
      minimumFractionDigits: digits, maximumFractionDigits: digits
    }).format(n);
  }
  /* Αφαίρεση τόνων, ένας χαρακτήρας προς έναν (για αναζήτηση με επισήμανση) */
  function fold(str) {
    var out = "";
    for (var i = 0; i < str.length; i++) {
      var c = str[i].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      if (c === "ς") c = "σ";
      out += c.charAt(0) || str[i];
    }
    return out;
  }
  function revLabel() {
    var p = S.updated.split("-");
    var d = new Date(+p[0], (+p[1] || 1) - 1, 1);
    return d.toLocaleDateString(lang === "el" ? "el-GR" : "en-GB", { month: "long", year: "numeric" });
  }
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Toast */
  var toastTimer;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }
  function copy(text, msg) {
    var done = function () { toast(msg || u("contact.copied")); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  /* ---------------- Στατικά κείμενα ---------------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = u("docTitle");
    var md = $('meta[name="description"]'); if (md) md.content = u("docDesc");

    $$("[data-i18n]").forEach(function (el) {
      var v = u(el.getAttribute("data-i18n"));
      if (/<sub>/.test(v)) el.innerHTML = v; else el.textContent = v;
    });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", u(el.getAttribute("data-i18n-aria"))); });
    $$("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", u(el.getAttribute("data-i18n-ph"))); });
    $$("[data-i18n-alt]").forEach(function (el) { el.setAttribute("alt", u(el.getAttribute("data-i18n-alt"))); });
    $$("[data-bind]").forEach(function (el) { el.textContent = t(get(el.getAttribute("data-bind"))); });

    $("#tbRev").textContent = revLabel();
    $("#footRev").textContent = revLabel();
    $$("[data-cv-link]").forEach(function (a) { a.href = "cv.html" + (lang === "en" ? "?lang=en" : ""); });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    $("#scopePause").textContent = u(scope.paused ? "scope.play" : "scope.pause");
    var mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    $("#paletteBtn").title = u("palette.open") + " (" + (mac ? "⌘K" : "Ctrl K") + ")";
  }

  function setLang(l) {
    if (l === lang) return;
    lang = l;
    store.set("lang", l);
    var url = new URL(location.href);
    if (l === "el") url.searchParams.delete("lang"); else url.searchParams.set("lang", l);
    history.replaceState(null, "", url);
    renderAll();
  }

  /* ---------------- Θέμα ---------------- */
  function currentTheme() {
    var t0 = document.documentElement.dataset.theme;
    if (t0) return t0;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function toggleTheme() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    store.set("theme", next);
    toast(u(next === "dark" ? "themeDark" : "themeLight"));
    scope.readColors(); scope.draw();
  }

  /* ==========================================================
     Παλμογράφος τριφασικού συστήματος
     ========================================================== */
  var scope = {
    paused: reduceMotion,
    theta: Math.PI / 2,
    pf: 0.85, I: 40, lead: false,
    visible: true,
    last: 0,
    colors: {},
    init: function () {
      this.wc = $("#waves"); this.pc = $("#phasors");
      if (!this.wc) return;
      this.wx = this.wc.getContext("2d"); this.px = this.pc.getContext("2d");
      this.readColors();
      var self = this;
      var ro = new ResizeObserver(function () { self.size(); self.draw(); });
      ro.observe(this.wc); ro.observe(this.pc);

      $("#pf").addEventListener("input", function (e) { self.pf = +e.target.value; self.update(); });
      $("#iLoad").addEventListener("input", function (e) { self.I = +e.target.value; self.update(); });
      $$("[data-load]").forEach(function (b) {
        b.addEventListener("click", function () {
          self.lead = b.dataset.load === "lead";
          $$("[data-load]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          self.update();
        });
      });
      $("#scopePause").addEventListener("click", function () {
        self.paused = !self.paused;
        this.setAttribute("aria-pressed", String(self.paused));
        this.textContent = u(self.paused ? "scope.play" : "scope.pause");
        if (!self.paused) self.start();
      });
      $("#scopePause").setAttribute("aria-pressed", String(this.paused));

      new IntersectionObserver(function (en) {
        self.visible = en[0].isIntersecting;
        if (self.visible) self.start();
      }).observe(this.wc);
      document.addEventListener("visibilitychange", function () { if (!document.hidden) self.start(); });
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { self.readColors(); self.draw(); });

      this.size(); this.update(); this.start();
    },
    readColors: function () {
      var cs = getComputedStyle(document.documentElement);
      var g = function (n) { return cs.getPropertyValue(n).trim(); };
      this.colors = { l1: g("--l1"), l2: g("--l2"), l3: g("--l3"), cur: g("--current"), hair: g("--hair"), muted: g("--muted"), ink: g("--ink") };
    },
    size: function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      [this.wc, this.pc].forEach(function (c) {
        var r = c.getBoundingClientRect();
        c.width = Math.max(1, Math.round(r.width * dpr));
        c.height = Math.max(1, Math.round(r.height * dpr));
        c._dpr = dpr; c._w = r.width; c._h = r.height;
      });
    },
    phi: function () { var p = Math.acos(Math.min(1, Math.max(0, this.pf))); return this.lead ? -p : p; },
    update: function () {
      var sV = Math.sqrt(3) * 400 * this.I;
      var phi = this.phi();
      $("#pfOut").textContent = nf(this.pf, 2);
      $("#iOut").textContent = nf(this.I, 0) + " A";
      $("#rP").textContent = nf(sV * Math.cos(phi) / 1000, 1) + " kW";
      $("#rQ").textContent = nf(sV * Math.sin(phi) / 1000, 1) + " kvar";
      $("#rS").textContent = nf(sV / 1000, 1) + " kVA";
      $("#rPhi").textContent = nf(Math.abs(phi) * 180 / Math.PI, 1) + "°";
      this.draw();
    },
    start: function () {
      if (this.running || this.paused || !this.visible || document.hidden) return;
      this.running = true;
      var self = this;
      this.last = performance.now();
      requestAnimationFrame(function loop(now) {
        if (self.paused || !self.visible || document.hidden) { self.running = false; return; }
        var dt = Math.min(0.05, (now - self.last) / 1000);
        self.last = now;
        self.theta += dt * 2 * Math.PI * 0.22; /* επιβραδυμένο: 0,22 στροφές/s */
        self.draw();
        requestAnimationFrame(loop);
      });
    },
    draw: function () {
      if (!this.wx || !this.wc._w) return;
      this.drawWaves(); this.drawPhasors();
    },
    drawWaves: function () {
      var c = this.wc, x = this.wx, W = c._w, H = c._h, C = this.colors;
      x.setTransform(c._dpr, 0, 0, c._dpr, 0, 0);
      x.clearRect(0, 0, W, H);
      /* υποδιαιρέσεις οθόνης */
      x.strokeStyle = C.hair; x.lineWidth = 1;
      x.setLineDash([2, 4]);
      for (var i = 1; i < 10; i++) { var gx = Math.round(W * i / 10) + 0.5; x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, H); x.stroke(); }
      for (var j = 1; j < 8; j++) { var gy = Math.round(H * j / 8) + 0.5; x.beginPath(); x.moveTo(0, gy); x.lineTo(W, gy); x.stroke(); }
      x.setLineDash([]);
      x.beginPath(); x.moveTo(0, H / 2 + 0.5); x.lineTo(W, H / 2 + 0.5); x.stroke();

      var mid = H / 2, amp = H * 0.4, th = this.theta, span = 4 * Math.PI; /* δύο περίοδοι */
      var phases = [[C.l1, 0], [C.l2, -2 * Math.PI / 3], [C.l3, 2 * Math.PI / 3]];
      x.lineWidth = 2; x.lineJoin = "round";
      phases.forEach(function (p) {
        x.strokeStyle = p[0]; x.beginPath();
        for (var px = 0; px <= W; px += 2) {
          var a = th - (1 - px / W) * span + p[1];
          var y = mid - amp * Math.sin(a);
          if (px === 0) x.moveTo(px, y); else x.lineTo(px, y);
        }
        x.stroke();
      });
      /* ρεύμα φάσης L1 */
      var iamp = amp * 0.9 * (this.I / 100), phi = this.phi();
      if (iamp > 0.5) {
        x.strokeStyle = C.cur; x.lineWidth = 2; x.setLineDash([6, 4]); x.beginPath();
        for (var qx = 0; qx <= W; qx += 2) {
          var b = th - (1 - qx / W) * span - phi;
          var yy = mid - iamp * Math.sin(b);
          if (qx === 0) x.moveTo(qx, yy); else x.lineTo(qx, yy);
        }
        x.stroke(); x.setLineDash([]);
      }
    },
    drawPhasors: function () {
      var c = this.pc, x = this.px, W = c._w, H = c._h, C = this.colors;
      x.setTransform(c._dpr, 0, 0, c._dpr, 0, 0);
      x.clearRect(0, 0, W, H);
      var cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2 - 22, th = this.theta;
      x.strokeStyle = C.hair; x.lineWidth = 1;
      x.beginPath(); x.arc(cx, cy, R, 0, 2 * Math.PI); x.stroke();
      x.beginPath(); x.moveTo(cx - R - 8, cy); x.lineTo(cx + R + 8, cy); x.moveTo(cx, cy - R - 8); x.lineTo(cx, cy + R + 8); x.stroke();

      function arrow(ang, len, col, w, dash) {
        var ex = cx + len * Math.cos(ang), ey = cy - len * Math.sin(ang);
        x.strokeStyle = col; x.fillStyle = col; x.lineWidth = w;
        x.setLineDash(dash || []);
        x.beginPath(); x.moveTo(cx, cy); x.lineTo(ex, ey); x.stroke();
        x.setLineDash([]);
        var h = 8, a1 = ang + Math.PI - 0.38, a2 = ang + Math.PI + 0.38;
        x.beginPath(); x.moveTo(ex, ey);
        x.lineTo(ex + h * Math.cos(a1), ey - h * Math.sin(a1));
        x.lineTo(ex + h * Math.cos(a2), ey - h * Math.sin(a2));
        x.closePath(); x.fill();
        return [ex, ey];
      }
      x.font = "600 11px Commissioner, system-ui, sans-serif";
      x.textAlign = "center"; x.textBaseline = "middle";
      var self = this;
      [["L1", C.l1, 0], ["L2", C.l2, -2 * Math.PI / 3], ["L3", C.l3, 2 * Math.PI / 3]].forEach(function (p) {
        var ang = th + p[2];
        arrow(ang, R, p[1], 2);
        x.fillStyle = p[1];
        x.fillText(p[0], cx + (R + 12) * Math.cos(ang), cy - (R + 12) * Math.sin(ang));
      });
      var phi = this.phi();
      if (this.I > 0) {
        var ia = th - phi, ilen = R * 0.82 * (this.I / 100);
        if (ilen > 10) arrow(ia, ilen, C.cur, 2, [5, 3]);
        if (Math.abs(phi) > 0.02) {
          var ar = Math.max(16, R * 0.32);
          x.strokeStyle = C.muted; x.lineWidth = 1;
          x.beginPath();
          x.arc(cx, cy, ar, -th, -(th - phi), phi < 0);
          x.stroke();
          var mida = th - phi / 2;
          x.fillStyle = C.ink;
          x.font = "italic 600 12px Commissioner, system-ui, sans-serif";
          x.fillText("φ", cx + (ar + 9) * Math.cos(mida), cy - (ar + 9) * Math.sin(mida));
        }
      }
    }
  };

  /* ==========================================================
     Σπουδές
     ========================================================== */
  var studyState = { area: null, q: "" };
  var semOpen = {};
  /* Στο κινητό τα εξάμηνα ξεκινούν κλειστά, για πιο σύντομη σελίδα */
  if (window.matchMedia("(max-width: 640px)").matches) {
    S.semesters.forEach(function (_, i) { semOpen[i] = false; });
  }

  function allCourses() {
    var list = [];
    S.semesters.forEach(function (s) { s.courses.forEach(function (c) { list.push(c); }); });
    S.trackCourses.forEach(function (c) { list.push(c); });
    return list;
  }
  function isLight(hex) {
    var h = hex.replace("#", "");
    var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150;
  }

  function renderStudies() {
    var core = S.semesters.reduce(function (n, s) { return n + s.courses.length; }, 0);
    var track = S.trackCourses.length;
    $("#studiesLede").textContent = u("studies.lede", { total: core + track, core: core, track: track });

    var counts = {};
    allCourses().forEach(function (c) { counts[c.area] = (counts[c.area] || 0) + 1; });
    var order = Object.keys(S.areas).filter(function (k) { return counts[k]; })
      .sort(function (a, b) { return counts[b] - counts[a]; });

    /* Ράβδος κατανομής */
    var bar = $("#mixBar");
    bar.innerHTML = order.map(function (k) {
      var a = S.areas[k];
      return '<button type="button" class="mix-seg" data-area="' + k + '" style="--c:' + a.color + ';flex-grow:' + counts[k] + '" data-dark="' + !isLight(a.color) + '" aria-pressed="false" aria-label="' + esc(t(a) + ": " + u("studies.courses", counts[k])) + '" title="' + esc(t(a) + ": " + counts[k]) + '">' + counts[k] + "</button>";
    }).join("");

    /* Chips */
    var chips = '<button type="button" class="chip" data-area="" aria-pressed="true">' + esc(u("studies.all")) + "</button>";
    chips += order.map(function (k) {
      var a = S.areas[k];
      return '<button type="button" class="chip" data-area="' + k + '" style="--c:' + a.color + '" aria-pressed="false"><i class="dot"></i>' + esc(t(a)) + ' <span class="n">' + counts[k] + "</span></button>";
    }).join("");
    $("#areaChips").innerHTML = chips;

    /* Χρονολόγιο */
    var chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
    $("#timeline").innerHTML = S.semesters.map(function (s, i) {
      var open = semOpen[i] !== false;
      return '<li class="sem"><button type="button" class="sem-head" aria-expanded="' + open + '" aria-controls="sem-' + i + '">' + chev + "<span>" + esc(t(s.label)) + '</span><span class="count">' + esc(u("studies.courses", s.courses.length)) + "</span></button>" +
        '<div class="sem-body" id="sem-' + i + '"' + (open ? "" : " hidden") + '><ul class="course-list">' + s.courses.map(courseLi).join("") + "</ul></div></li>";
    }).join("");
    $("#trackList").innerHTML = S.trackCourses.map(courseLi).join("");

    applyStudyFilter();
  }
  function courseLi(c) {
    var col = (S.areas[c.area] || {}).color || "#888";
    return '<li class="course" data-area="' + c.area + '" data-name="' + esc(t(c)) + '" style="--c:' + col + '"><span class="cname">' + esc(t(c)) + "</span></li>";
  }

  function applyStudyFilter() {
    var q = fold(studyState.q.trim());
    var area = studyState.area;
    var total = 0, match = 0;
    $$(".course").forEach(function (li) {
      total++;
      var name = li.dataset.name;
      var okArea = !area || li.dataset.area === area;
      var idx = q ? fold(name).indexOf(q) : 0;
      var ok = okArea && idx !== -1;
      if (ok) match++;
      li.classList.toggle("dim", !ok);
      var span = li.firstElementChild;
      if (q && idx !== -1) {
        span.innerHTML = esc(name.slice(0, idx)) + "<mark>" + esc(name.slice(idx, idx + q.length)) + "</mark>" + esc(name.slice(idx + q.length));
      } else span.textContent = name;
    });
    /* Όταν ψάχνεις, άνοιξε τα εξάμηνα */
    if (q || area) {
      $$(".sem-head").forEach(function (b) { b.setAttribute("aria-expanded", "true"); b.nextElementSibling.hidden = false; });
    }
    $("#matchCount").textContent = (q || area) ? u("studies.match", match, total) : "";
    $$("#areaChips .chip").forEach(function (b) { b.setAttribute("aria-pressed", String((b.dataset.area || null) === area)); });
    $$("#mixBar .mix-seg").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.area === area)); });
    $("#mixBar").classList.toggle("has-active", !!area);
  }

  function bindStudies() {
    $("#areaChips").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      studyState.area = b.dataset.area || null; applyStudyFilter();
    });
    $("#mixBar").addEventListener("click", function (e) {
      var b = e.target.closest(".mix-seg"); if (!b) return;
      studyState.area = studyState.area === b.dataset.area ? null : b.dataset.area; applyStudyFilter();
    });
    $("#courseSearch").addEventListener("input", function (e) { studyState.q = e.target.value; applyStudyFilter(); });
    $("#timeline").addEventListener("click", function (e) {
      var b = e.target.closest(".sem-head"); if (!b) return;
      var open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      b.nextElementSibling.hidden = !open;
      semOpen[b.getAttribute("aria-controls").split("-")[1]] = open;
    });
  }

  /* ==========================================================
     Projects
     ========================================================== */
  var projArea = null;

  function renderProjects() {
    var areas = [];
    S.projects.forEach(function (p) { if (areas.indexOf(p.area) === -1) areas.push(p.area); });
    var chips = '<button type="button" class="chip" data-area="" aria-pressed="' + !projArea + '">' + esc(u("studies.all")) + ' <span class="n">' + S.projects.length + "</span></button>";
    chips += areas.map(function (k) {
      var a = S.areas[k];
      var n = S.projects.filter(function (p) { return p.area === k; }).length;
      return '<button type="button" class="chip" data-area="' + k + '" style="--c:' + a.color + '" aria-pressed="' + (projArea === k) + '"><i class="dot"></i>' + esc(t(a)) + ' <span class="n">' + n + "</span></button>";
    }).join("");
    $("#projectChips").innerHTML = chips;

    $("#projectList").innerHTML = S.projects.map(function (p) {
      var a = S.areas[p.area] || {};
      return '<li class="project" data-area="' + p.area + '"' + (projArea && projArea !== p.area ? " hidden" : "") + '><button type="button" class="project-btn" data-project="' + p.id + '" aria-haspopup="dialog">' +
        '<span class="p-meta"><strong>' + esc(t(p.semester)) + "</strong>" + esc(t(p.course)) + "</span>" +
        '<span><span class="p-title">' + esc(t(p.title)) + '</span><span class="p-sum" style="display:block">' + esc(t(p.summary)) + '</span><span class="p-area" style="--c:' + a.color + '"><i></i>' + esc(t(a)) + "</span></span>" +
        '<span class="p-open">' + esc(u("projects.open")) + "</span></button></li>";
    }).join("");
  }

  function openProject(id, push) {
    var p = S.projects.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var html = '<p class="pd-meta">' + esc(u("projects.course")) + ": " + esc(t(p.course)) + ", " + esc(t(p.semester)) + "</p>" +
      '<h2 class="pd-title" id="pdTitle">' + esc(t(p.title)) + "</h2>" +
      '<p class="pd-sum">' + esc(t(p.summary)) + "</p>";
    if (p.did && p.did.length) {
      html += '<h3 class="pd-h">' + esc(u("projects.did")) + '</h3><ul class="pd-list">' + p.did.map(function (d) { return "<li>" + esc(t(d)) + "</li>"; }).join("") + "</ul>";
    }
    if (p.skills && p.skills.length) {
      html += '<h3 class="pd-h">' + esc(u("projects.skills")) + '</h3><div class="pd-tags">' + p.skills.map(function (s) { return '<span class="tag">' + esc(t(s)) + "</span>"; }).join("") + "</div>";
    }
    if ((p.links && p.links.length) || p.tool) {
      html += '<h3 class="pd-h">' + esc(u("projects.material")) + '</h3><div class="pd-actions">';
      (p.links || []).forEach(function (l) {
        html += '<a class="btn" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(t(l.label)) + "</a>";
      });
      if (p.tool) html += '<button type="button" class="btn btn-primary" data-goto-tool="' + p.tool + '">' + esc(u("projects.tryTool")) + "</button>";
      html += "</div>";
    }
    $("#pdBody").innerHTML = html;
    var d = $("#projectDialog");
    if (!d.open) d.showModal();
    if (push !== false) history.replaceState(null, "", "#project/" + id);
  }

  function bindProjects() {
    $("#projectChips").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      projArea = b.dataset.area || null;
      renderProjects();
    });
    $("#projectList").addEventListener("click", function (e) {
      var b = e.target.closest("[data-project]"); if (!b) return;
      openProject(b.dataset.project);
    });
    var d = $("#projectDialog");
    d.addEventListener("click", function (e) {
      if (e.target === d || e.target.closest("[data-close]")) d.close();
      var tb = e.target.closest("[data-goto-tool]");
      if (tb) { d.close(); selectTool(tb.dataset.gotoTool, true); }
    });
    d.addEventListener("close", function () {
      if (/^#project\//.test(location.hash)) history.replaceState(null, "", "#projects");
    });
  }

  /* ==========================================================
     Εργαλεία
     ========================================================== */
  function num(form, name) {
    var el = form.elements[name];
    var v = String(el.value).trim().replace(/\s/g, "").replace(",", ".");
    return v === "" ? NaN : Number(v);
  }
  function row(labelKey, value, unit) {
    return "<div><dt>" + u(labelKey) + "</dt><dd>" + value + (unit ? "<small>" + unit + "</small>" : "") + "</dd></div>";
  }
  function warn(key) { return '<div class="warn">' + esc(u(key)) + "</div>"; }

  var calcs = {
    power: function (f) {
      var v = num(f, "v"), i = num(f, "i"), pf = num(f, "pf");
      if (!(v > 0) || !(i >= 0) || isNaN(pf)) return warn("w.invalid");
      if (pf < 0 || pf > 1) return warn("w.pf");
      var s = Math.sqrt(3) * v * i, phi = Math.acos(pf);
      return row("r.P", nf(s * pf / 1000, 2), "kW") + row("r.Q", nf(s * Math.sin(phi) / 1000, 2), "kvar") +
        row("r.S", nf(s / 1000, 2), "kVA") + row("r.phi", nf(phi * 180 / Math.PI, 1), "°");
    },
    pfc: function (f) {
      var p = num(f, "p"), a = num(f, "pf1"), b = num(f, "pf2"), v = num(f, "v"), fr = num(f, "f");
      if (!(p > 0) || !(v > 0) || !(fr > 0) || isNaN(a) || isNaN(b)) return warn("w.invalid");
      if (a <= 0 || a > 1 || b <= 0 || b > 1) return warn("w.pf");
      if (b <= a) return warn("w.pfc");
      var qc = p * (Math.tan(Math.acos(a)) - Math.tan(Math.acos(b))); /* kvar */
      var w = 2 * Math.PI * fr;
      var cd = qc * 1000 / (3 * w * v * v) * 1e6;
      var cy = qc * 1000 / (w * v * v) * 1e6;
      return row("r.Qc", nf(qc, 2), "kvar") + row("r.Cd", nf(cd, 1), "μF") + row("r.Cy", nf(cy, 1), "μF") +
        row("r.Ired", nf((1 - a / b) * 100, 1), "%");
    },
    motor: function (f) {
      var po = num(f, "pout"), pi = num(f, "pin"), n = num(f, "n"), poles = num(f, "poles"), fr = num(f, "f");
      if (!(po > 0) || !(pi > 0) || !(n > 0) || !(fr > 0)) return warn("w.invalid");
      var out = "";
      if (po > pi) out += warn("w.motorP");
      var T = po * 1000 / (2 * Math.PI * n / 60);
      var ns = 120 * fr / poles;
      var s = (ns - n) / ns;
      if (s < 0) out += warn("w.motorN");
      return out + row("r.T", nf(T, 1), "Nm") + row("r.eta", nf(po / pi * 100, 1), "%") +
        row("r.loss", nf(pi - po, 2), "kW") + row("r.ns", nf(ns, 0), "rpm") + row("r.s", nf(s * 100, 2), "%");
    }
  };

  function runCalc(form) {
    $(".results", form).innerHTML = calcs[form.dataset.calc](form);
  }
  function runAllCalcs() { $$(".calc").forEach(runCalc); }

  function selectTool(name, scroll) {
    $$('[role="tab"]').forEach(function (tab) {
      var on = tab.id === "tab-" + name;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      $("#" + tab.getAttribute("aria-controls")).hidden = !on;
    });
    if (scroll) {
      $("#tools").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      setTimeout(function () { $("#tab-" + name).focus({ preventScroll: true }); }, reduceMotion ? 0 : 450);
    }
  }

  function bindTools() {
    $$(".calc").forEach(function (f) {
      f.addEventListener("input", function () { runCalc(f); });
      f.addEventListener("submit", function (e) { e.preventDefault(); });
    });
    var tabs = $$('[role="tab"]');
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { selectTool(tab.id.replace("tab-", "")); });
      tab.addEventListener("keydown", function (e) {
        var k = e.key, j = null;
        if (k === "ArrowRight") j = (i + 1) % tabs.length;
        if (k === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
        if (k === "Home") j = 0;
        if (k === "End") j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); selectTool(tabs[j].id.replace("tab-", "")); tabs[j].focus(); }
      });
    });
  }

  /* ==========================================================
     Δεξιότητες & επικοινωνία
     ========================================================== */
  function renderSkills() {
    var html = S.skills.map(function (g) {
      return '<div class="skill-group"><h3>' + esc(t(g.group)) + "</h3>" + (g.note ? '<p class="note">' + esc(t(g.note)) + "</p>" : "") +
        "<ul>" + g.items.map(function (it) { return "<li>" + esc(t(it)) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
    html += '<div class="skill-group"><h3>' + esc(u("skills.languages")) + "</h3><ul>" + S.languages.map(function (l) {
      return '<li class="lang-row"><span>' + esc(t(l.name)) + "</span><span>" + esc(t(l.level)) + "</span></li>";
    }).join("") + "</ul></div>";
    $("#skillGroups").innerHTML = html;
  }

  function renderExperience() {
    function item(x, kind) {
      return '<li class="exp-item"><span class="exp-when">' + esc(t(x.period)) + '</span><div><p class="exp-role">' + esc(t(x.role)) +
        '</p><p class="exp-org">' + esc(t(x.org)) + '</p>' + (x.desc ? '<p class="exp-desc">' + esc(t(x.desc)) + '</p>' : '') +
        (kind !== "volunteer" ? '<span class="exp-kind" data-kind="' + kind + '">' + esc(u('kind.' + kind)) + '</span>' : '') + '</div></li>';
    }
    $("#expList").innerHTML = (S.experience || []).map(function (x) { return item(x, x.kind || "work"); }).join("");
    $("#volList").innerHTML = (S.volunteering || []).map(function (x) { return item(x, "volunteer"); }).join("");
  }

  function renderContact() {
    var P = S.person, items = [];
    if (P.email) items.push(["contact.email", '<a href="mailto:' + esc(P.email) + '">' + esc(P.email) + "</a>", P.email]);
    if (P.phone) items.push(["contact.phone", '<a href="tel:' + esc(P.phone.replace(/\s/g, "")) + '">' + esc(P.phone) + "</a>", P.phone]);
    if (P.linkedin) items.push(["contact.linkedin", '<a href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">' + esc(P.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")) + "</a>", null]);
    if (P.github) items.push(["contact.github", '<a href="' + esc(P.github) + '" target="_blank" rel="noopener">' + esc(P.github.replace(/^https?:\/\//, "")) + "</a>", null]);
    if (P.location) items.push(["contact.location", esc(t(P.location)), null]);
    $("#contactList").innerHTML = items.map(function (it) {
      return '<li><span class="k">' + esc(u(it[0])) + '</span><span class="v">' + it[1] + "</span>" +
        (it[2] ? '<button type="button" class="copy-btn" data-copy="' + esc(it[2]) + '">' + esc(u("contact.copy")) + "</button>" : "<span></span>") + "</li>";
    }).join("");
  }

  function vcard() {
    var P = S.person;
    var e = function (s) { return String(s).replace(/([,;\\])/g, "\\$1"); };
    var lines = [
      "BEGIN:VCARD", "VERSION:3.0",
      "N:" + e(t(P.lastName)) + ";" + e(t(P.firstName)) + ";;;",
      "FN:" + e(t(P.name)),
      "ORG:" + e(t(P.school)),
      "TITLE:" + e(t(P.role))
    ];
    if (P.email) lines.push("EMAIL;TYPE=INTERNET:" + P.email);
    if (P.phone) lines.push("TEL;TYPE=CELL:" + P.phone);
    lines.push("URL:" + S.url);
    if (P.linkedin) lines.push("X-SOCIALPROFILE;TYPE=linkedin:" + P.linkedin);
    if (P.github) lines.push("X-SOCIALPROFILE;TYPE=github:" + P.github);
    lines.push("END:VCARD");
    var blob = new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Grigorios_Lagoudakis.vcf";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    toast(u("contact.vcardSaved"));
  }

  function shareSite() {
    var url = S.url + (lang === "en" ? "?lang=en" : "");
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      navigator.share({ title: t(S.person.name), url: url }).catch(function () {});
    } else copy(url, u("contact.linkCopied"));
  }

  function bindContact() {
    $("#contactList").addEventListener("click", function (e) {
      var b = e.target.closest("[data-copy]"); if (b) copy(b.dataset.copy);
    });
    $("#vcardBtn").addEventListener("click", vcard);
    $("#shareBtn").addEventListener("click", shareSite);
  }

  /* ==========================================================
     Πλοήγηση: ενεργή ενότητα
     ========================================================== */
  function bindNav() {
    var links = $$(".bar-nav a");
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          var a = map[en.target.id]; if (a) a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    $$("main > section").forEach(function (s) { io.observe(s); });
  }

  /* ==========================================================
     Γρήγορες ενέργειες (Ctrl+K) — και μενού στο κινητό
     ========================================================== */
  var pal = { items: [], shown: [], sel: 0 };

  function goTo(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    history.replaceState(null, "", "#" + id);
  }

  function buildPalette() {
    var go = u("palette.go"), act = u("palette.action");
    var it = [
      { label: u("palette.top"), grp: go, run: function () { goTo("top"); } },
      { label: u("nav.studies"), grp: go, run: function () { goTo("studies"); } },
      { label: u("nav.projects"), grp: go, run: function () { goTo("projects"); } },
      { label: u("nav.tools"), grp: go, run: function () { goTo("tools"); } },
      { label: u("nav.skills"), grp: go, run: function () { goTo("skills"); } },
      { label: u("nav.experience"), grp: go, run: function () { goTo("experience"); } },
      { label: u("nav.contact"), grp: go, run: function () { goTo("contact"); } },
      { label: u("palette.cv"), grp: act, run: function () { location.href = "cv.html" + (lang === "en" ? "?lang=en" : ""); } },
      { label: u("palette.lang"), grp: act, run: function () { setLang(lang === "el" ? "en" : "el"); } },
      { label: u("palette.theme"), grp: act, run: toggleTheme },
      { label: u("contact.vcard"), grp: act, run: vcard },
      { label: u("contact.share"), grp: act, run: shareSite }
    ];
    if (S.person.email) it.push({ label: u("palette.copyEmail"), grp: act, run: function () { copy(S.person.email); } });
    ["power", "pfc", "motor"].forEach(function (k) {
      it.push({ label: u("tools." + k), grp: u("palette.tool"), run: function () { selectTool(k, true); } });
    });
    S.projects.forEach(function (p) {
      it.push({ label: t(p.title), grp: u("palette.project"), run: function () { openProject(p.id); } });
    });
    if (S.person.github) it.push({ label: "GitHub", grp: u("palette.link"), run: function () { window.open(S.person.github, "_blank", "noopener"); } });
    if (S.person.linkedin) it.push({ label: "LinkedIn", grp: u("palette.link"), run: function () { window.open(S.person.linkedin, "_blank", "noopener"); } });
    pal.items = it;
  }

  function renderPalette() {
    var q = fold($("#paletteInput").value.trim());
    if (!q) pal.shown = pal.items.slice();
    else {
      /* πρώτα όσα ταιριάζουν στον τίτλο, μετά όσα ταιριάζουν μόνο στην ομάδα */
      var byLabel = pal.items.filter(function (i) { return fold(i.label).indexOf(q) !== -1; });
      var byGroup = pal.items.filter(function (i) { return byLabel.indexOf(i) === -1 && fold(i.grp).indexOf(q) === 0; });
      pal.shown = byLabel.concat(byGroup);
    }
    if (pal.sel >= pal.shown.length) pal.sel = 0;
    var ul = $("#paletteList");
    if (!pal.shown.length) {
      ul.innerHTML = '<li class="empty" role="option" aria-disabled="true">' + esc(u("palette.none")) + "</li>";
      $("#paletteInput").removeAttribute("aria-activedescendant");
      return;
    }
    ul.innerHTML = pal.shown.map(function (i, n) {
      return '<li role="option" id="pal-' + n + '" data-i="' + n + '" aria-selected="' + (n === pal.sel) + '"><span>' + esc(i.label) + '</span><span class="grp">' + esc(i.grp) + "</span></li>";
    }).join("");
    $("#paletteInput").setAttribute("aria-activedescendant", "pal-" + pal.sel);
    var cur = $("#pal-" + pal.sel); if (cur) cur.scrollIntoView({ block: "nearest" });
  }

  function openPalette() {
    buildPalette();
    var d = $("#palette");
    $("#paletteInput").value = ""; pal.sel = 0;
    renderPalette();
    if (!d.open) d.showModal();
    $("#paletteInput").focus();
  }
  function runPalette(n) {
    var item = pal.shown[n]; if (!item) return;
    $("#palette").close();
    item.run();
  }

  function bindPalette() {
    $("#paletteBtn").addEventListener("click", openPalette);
    document.addEventListener("keydown", function (e) {
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); openPalette(); }
      else if (e.key === "/" && !typing && !$("#palette").open) { e.preventDefault(); openPalette(); }
    });
    $("#paletteInput").addEventListener("input", function () { pal.sel = 0; renderPalette(); });
    $("#paletteInput").addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); pal.sel = Math.min(pal.shown.length - 1, pal.sel + 1); renderPalette(); }
      if (e.key === "ArrowUp") { e.preventDefault(); pal.sel = Math.max(0, pal.sel - 1); renderPalette(); }
      if (e.key === "Enter") { e.preventDefault(); runPalette(pal.sel); }
    });
    $("#paletteList").addEventListener("click", function (e) {
      var li = e.target.closest("[data-i]"); if (li) runPalette(+li.dataset.i);
    });
    $("#palette").addEventListener("click", function (e) { if (e.target === this) this.close(); });
    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    $(".kbd-label").textContent = isMac ? "⌘K" : "Ctrl K";
  }

  /* ==========================================================
     Εκκίνηση
     ========================================================== */
  function renderAll() {
    applyStatic();
    renderStudies();
    renderProjects();
    renderSkills();
    renderExperience();
    renderContact();
    runAllCalcs();
    scope.update();
  }

  function init() {
    scope.init();
    renderAll();
    bindStudies();
    bindProjects();
    bindTools();
    bindContact();
    bindNav();
    bindPalette();
    $$("[data-lang]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });
    $("#themeBtn").addEventListener("click", toggleTheme);

    /* Βαθύς σύνδεσμος σε project: #project/motor */
    var m = location.hash.match(/^#project\/(.+)$/);
    if (m) openProject(decodeURIComponent(m[1]), false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
