/* Βιογραφικό: δημιουργείται από το ίδιο assets/js/data.js */
(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (s) { return document.querySelector(s); };

  var L = {
    el: {
      title: "Βιογραφικό | Γρηγόριος Λαγουδάκης",
      back: "Επιστροφή στο site", print: "Αποθήκευση ως PDF",
      hint: "Στο παράθυρο εκτύπωσης διάλεξε «Αποθήκευση ως PDF», μέγεθος Α4 και απενεργοποίησε τις κεφαλίδες.",
      contact: "Επικοινωνία", profile: "Προφίλ", education: "Σπουδές", projects: "Projects & εργασίες",
      skills: "Δεξιότητες", languages: "Γλώσσες", experience: "Εμπειρία", volunteering: "Εθελοντισμός", courses: "Μαθήματα κατεύθυνσης", web: "Portfolio",
      inProgress: "σε εξέλιξη", track: "Κατεύθυνση"
    },
    en: {
      title: "CV | Grigorios Lagoudakis",
      back: "Back to site", print: "Save as PDF",
      hint: "In the print dialog choose “Save as PDF”, A4 paper, and turn off headers and footers.",
      contact: "Contact", profile: "Profile", education: "Education", projects: "Projects & coursework",
      skills: "Skills", languages: "Languages", experience: "Experience", volunteering: "Volunteering", courses: "Specialisation courses", web: "Portfolio",
      inProgress: "in progress", track: "Specialisation"
    }
  };

  var params = new URLSearchParams(location.search);
  var lang = params.get("lang") === "en" ? "en" : (params.get("lang") === "el" ? "el" : null);
  if (!lang) { try { lang = localStorage.getItem("lang"); } catch (e) {} }
  if (lang !== "en") lang = "el";

  function t(x) { if (x == null) return ""; if (typeof x === "string") return x; return x[lang] || x.el || ""; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function strip(url) { return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""); }

  function render() {
    var l = L[lang], P = S.person;
    document.documentElement.lang = lang;
    document.title = l.title;
    $("#backLink").textContent = l.back;
    $("#backLink").href = "index.html" + (lang === "en" ? "?lang=en" : "");
    $("#printBtn").textContent = l.print;
    $("#hint").textContent = l.hint;
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });

    var contact = [];
    if (P.email) contact.push('<li><a href="mailto:' + esc(P.email) + '">' + esc(P.email) + "</a></li>");
    if (P.phone) contact.push("<li>" + esc(P.phone) + "</li>");
    if (P.location) contact.push("<li>" + esc(t(P.location)) + "</li>");
    if (P.linkedin) contact.push('<li><a href="' + esc(P.linkedin) + '">' + esc(strip(P.linkedin)) + "</a></li>");
    if (P.github) contact.push('<li><a href="' + esc(P.github) + '">' + esc(strip(P.github)) + "</a></li>");
    contact.push('<li><a href="' + esc(S.url) + '">' + esc(strip(S.url)) + "</a></li>");

    var skills = S.skills.filter(function (g) { return g.cv !== false; }).map(function (g) {
      return '<div class="side-block"><h3>' + esc(t(g.group)) + (g.note ? ' <span class="note">(' + esc(t(g.note)) + ")</span>" : "") + "</h3><ul>" +
        g.items.map(function (i) { return "<li>" + esc(t(i)) + "</li>"; }).join("") + "</ul></div>";
    }).join("");

    var langs = S.languages.map(function (x) {
      return '<li><span>' + esc(t(x.name)) + '</span><span class="lvl">' + esc(t(x.level)) + "</span></li>";
    }).join("");

    var trackEnergy = (S.cvCourses && S.cvCourses.length ? S.cvCourses : S.trackCourses.filter(function (c) { return c.area === "energy"; })).map(t);
    var vols = (S.volunteering || []).map(function (x) {
      return '<li><span class="v-role">' + esc(t(x.role)) + '</span><span class="lvl">' + esc(t(x.org)) + ", " + esc(t(x.period)) + "</span></li>";
    }).join("");

    var projects = S.projects.map(function (p) {
      return '<li class="proj"><div class="proj-head"><h3>' + esc(t(p.title)) + '</h3><span class="when">' + esc(t(p.semester)) + "</span></div>" +
        '<p class="course">' + esc(t(p.course)) + "</p><p>" + esc(t(p.summary)) + "</p></li>";
    }).join("");

    var period = t(P.studyPeriod) || l.inProgress;

    function entries(list) {
      return (list || []).map(function (x) {
        return '<li class="proj"><div class="proj-head"><h3>' + esc(t(x.role)) + '</h3><span class="when">' + esc(t(x.period)) + "</span></div>" +
          '<p class="course">' + esc(t(x.org)) + "</p></li>";
      }).join("");
    }

    $("#cv").innerHTML =
      '<header class="cv-head">' +
        '<div><h1>' + esc(t(P.name)) + '</h1><p class="role">' + esc(t(P.role)) + "</p>" +
        '<p class="track">' + esc(l.track) + ": " + esc(t(P.track)) + "</p></div>" +
        ((P.cvPhoto || P.photo) ? '<img class="photo" src="' + esc(P.cvPhoto || P.photo) + '" alt="" width="120" height="120">' : "") +
      "</header>" +
      '<div class="cv-body">' +
        '<aside class="side">' +
          '<section><h2>' + l.contact + '</h2><ul class="contact">' + contact.join("") + "</ul></section>" +
          '<section><h2>' + l.skills + "</h2>" + skills + "</section>" +
          '<section><h2>' + l.languages + '</h2><ul class="langs">' + langs + "</ul></section>" +
          (vols ? '<section><h2>' + l.volunteering + '</h2><ul class="langs vols">' + vols + "</ul></section>" : "") +
        "</aside>" +
        '<div class="main">' +
          '<section><h2>' + l.profile + '</h2><p class="profile">' + esc(t(P.profile)) + "</p></section>" +
          '<section><h2>' + l.education + "</h2>" +
            '<div class="edu"><div class="proj-head"><h3>' + esc(t(P.degree)) + '</h3><span class="when">' + esc(period) + "</span></div>" +
            '<p class="course">' + esc(t(P.school)) + "</p>" +
            '<p><strong>' + esc(l.courses) + ":</strong> " + esc(trackEnergy.join(", ")) + ".</p></div>" +
          "</section>" +
          '<section><h2>' + l.projects + '</h2><ul class="projs">' + projects + "</ul></section>" +
          ((S.experience || []).length ? '<section><h2>' + l.experience + '</h2><ul class="projs exp">' + entries(S.experience) + "</ul></section>" : "") +
        "</div>" +
      "</div>";
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      var url = new URL(location.href);
      if (lang === "el") url.searchParams.delete("lang"); else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
      render();
    });
  });
  $("#printBtn").addEventListener("click", function () { window.print(); });

  render();
})();
