(function () {
  "use strict";

  var form = document.getElementById("birth-form");
  var birthInput = document.getElementById("birth-year");
  var regionSelect = document.getElementById("region");
  var startAgeSelect = document.getElementById("start-age");
  var gradAgeSelect = document.getElementById("grad-age");
  var errorEl = document.getElementById("form-error");
  var results = document.getElementById("results");
  var bornOut = document.getElementById("born-out");
  var startOut = document.getElementById("start-out");
  var gradYearOut = document.getElementById("grad-year-out");
  var eraLabel = document.getElementById("era-label");
  var yearsSinceEl = document.getElementById("years-since");
  var afterCountEl = document.getElementById("after-count");
  var totalCountEl = document.getElementById("total-count");
  var tabsEl = document.getElementById("tabs");
  var cardsEl = document.getElementById("cards");
  var onlyAfterToggle = document.getElementById("only-after");

  var currentYear = new Date().getFullYear();
  var state = { birthYear: null, startYear: null, gradYear: null, activeSubject: SUBJECTS[0].id };

  function fillSelect(sel, from, to, selected) {
    sel.innerHTML = "";
    for (var v = from; v <= to; v++) {
      var opt = document.createElement("option");
      opt.value = v;
      opt.textContent = v;
      if (v === selected) opt.selected = true;
      sel.appendChild(opt);
    }
  }

  function initForm() {
    regionSelect.innerHTML = "";
    REGIONS.forEach(function (r) {
      var opt = document.createElement("option");
      opt.value = r.id;
      opt.textContent = r.name;
      regionSelect.appendChild(opt);
    });
    applyRegionDefaults();
    regionSelect.addEventListener("change", applyRegionDefaults);
  }

  function applyRegionDefaults() {
    var region = REGIONS.find(function (r) { return r.id === regionSelect.value; }) || REGIONS[0];
    fillSelect(startAgeSelect, 4, 8, region.startAge);
    fillSelect(gradAgeSelect, 15, 21, region.gradAge);
  }

  function allFacts() {
    var list = [];
    SUBJECTS.forEach(function (s) {
      s.facts.forEach(function (f) {
        list.push({ subject: s, myth: f.myth, reality: f.reality, since: f.since });
      });
    });
    return list;
  }

  function badgeFor(fact, gradYear) {
    if (fact.since > gradYear) {
      var delta = fact.since - gradYear;
      return {
        cls: "after",
        text: "Disproven " + fact.since + " — " + delta + (delta === 1 ? " year" : " years") + " after you graduated"
      };
    }
    return {
      cls: "before",
      text: "Debunked " + fact.since + " — yet still taught in " + gradYear
    };
  }

  function renderTabs() {
    tabsEl.innerHTML = "";
    SUBJECTS.forEach(function (s) {
      var btn = document.createElement("button");
      btn.className = "tab" + (s.id === state.activeSubject ? " active" : "");
      btn.style.setProperty("--subject-color", s.color);
      btn.setAttribute("role", "tab");
      btn.textContent = s.icon + " " + s.name + " (" + s.facts.length + ")";
      btn.addEventListener("click", function () {
        state.activeSubject = s.id;
        renderTabs();
        renderCards();
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderCards() {
    var subject = SUBJECTS.find(function (s) { return s.id === state.activeSubject; });
    var onlyAfter = onlyAfterToggle.checked;
    var facts = subject.facts
      .filter(function (f) { return !onlyAfter || f.since > state.gradYear; })
      .slice()
      .sort(function (a, b) { return b.since - a.since; });

    cardsEl.innerHTML = "";
    if (facts.length === 0) {
      var empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "Every fact in this subject was debunked before " + state.gradYear + " — nothing left to surprise you here.";
      cardsEl.appendChild(empty);
      return;
    }

    facts.forEach(function (f) {
      var badge = badgeFor(f, state.gradYear);
      var card = document.createElement("article");
      card.className = "card";
      card.style.setProperty("--subject-color", subject.color);
      card.innerHTML =
        '<p class="school"><strong>Taught in school</strong>' + escapeHtml(f.myth) + "</p>" +
        '<p class="reality"><strong>What we know now</strong>' + escapeHtml(f.reality) + "</p>" +
        '<span class="badge ' + badge.cls + '">' + badge.text + "</span>";
      if (Array.isArray(f.sources) && f.sources.length > 0) {
        var src = document.createElement("div");
        src.className = "sources";
        var srcLabel = document.createElement("strong");
        srcLabel.textContent = "Sources";
        src.appendChild(srcLabel);
        f.sources.forEach(function (s) {
          var a = document.createElement("a");
          a.href = s.url;
          a.textContent = s.label;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          src.appendChild(a);
        });
        card.appendChild(src);
      }
      cardsEl.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function eraFor(gradYear) {
    for (var i = 0; i < ERAS.length; i++) {
      if (gradYear >= ERAS[i].from && gradYear <= ERAS[i].to) return ERAS[i];
    }
    return null;
  }

  function applyEraTheme(gradYear) {
    var era = eraFor(gradYear);
    if (era) {
      document.body.setAttribute("data-era", era.id);
      eraLabel.hidden = false;
      eraLabel.textContent = "Theme: " + era.name + " — popularised c. " + era.breakYear + " (" + era.note + ")";
    } else {
      document.body.removeAttribute("data-era");
      eraLabel.hidden = false;
      eraLabel.textContent = "Graduated before the 1920s — keeping the neutral theme";
    }
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    var birthYear = parseInt(birthInput.value, 10);
    var startAge = parseInt(startAgeSelect.value, 10);
    var gradAge = parseInt(gradAgeSelect.value, 10);

    if (!Number.isInteger(birthYear) || birthYear < 1900 || birthYear > currentYear - 15) {
      errorEl.textContent = "Please enter a birth year between 1900 and " + (currentYear - 15) + ".";
      errorEl.hidden = false;
      return;
    }
    if (gradAge <= startAge) {
      errorEl.textContent = "Graduation age must be higher than the school start age.";
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;

    state.birthYear = birthYear;
    state.startYear = birthYear + startAge;
    state.gradYear = birthYear + gradAge;
    applyEraTheme(state.gradYear);

    bornOut.textContent = birthYear;
    startOut.textContent = state.startYear;
    gradYearOut.textContent = state.gradYear;
    yearsSinceEl.textContent = Math.max(currentYear - state.gradYear, 0);

    var facts = allFacts();
    totalCountEl.textContent = facts.length;
    afterCountEl.textContent = facts.filter(function (f) { return f.since > state.gradYear; }).length;

    results.hidden = false;
    renderTabs();
    renderCards();
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  form.addEventListener("submit", handleSubmit);
  onlyAfterToggle.addEventListener("change", renderCards);
  initForm();
})();
