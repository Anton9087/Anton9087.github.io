(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var plural = function (n, one, few, many) {
    var a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return one;
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return few;
    return many;
  };
  var svg = function (d, cls) { return '<svg class="i ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var I = {
    arrow: svg("M4 12h15M13 6l6 6-6 6", "i-arrow"),
    ext: svg("M7 17L17 7M9 7h8v8"),
    doc: svg("M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6"),
    deck: svg("M3 4h18v12H3zM12 16v4M8 20h8"),
    down: svg("M12 4v11M7 10l5 5 5-5M5 20h14"),
    zoom: svg("M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM20 20l-4.8-4.8M10.5 8v5M8 10.5h5"),
    check: svg("M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6zM8.5 12l2.5 2.5 4.5-5"),
    info: svg("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.5"),
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  };
  var goal = function (name) {
    try { if (window.ym && SITE.metrikaId) window.ym(SITE.metrikaId, "reachGoal", name); } catch (e) {}
  };
  var isExt = function (href) { return /^https?:/i.test(href); };
  var pagesWord = function (n) { return n + " " + plural(n, "страница", "страницы", "страниц"); };
  var slidesWord = function (n) { return n + " " + plural(n, "слайд", "слайда", "слайдов"); };
  var hasPages = function (m) { return !!(m && m.view && m.pages > 0); };
  var pageSrc = function (m, k) { return m.view + "/" + pad(k) + ".webp"; };
  var focusables = function (box) {
    return $$('a[href],button:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])', box)
      .filter(function (el) { return el.offsetWidth || el.offsetHeight || el.getClientRects().length; });
  };
  var trapTab = function (e, box) {
    var f = focusables(box); if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !box.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  var swipe = function (el, onLeft, onRight) {
    var x0 = null, y0 = 0;
    el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { if (dx < 0) onLeft(); else onRight(); }
    }, { passive: true });
  };
  var downloadBtn = function (m, label, cls) {
    return '<a class="pill-btn ' + (cls || "") + '" href="' + esc(m.file) + '" download="' + esc(m.download || "") + '" data-goal="download">' + I.down + esc(label) + "</a>";
  };
  var openBtn = function (m, cls) {
    return '<a class="pill-btn ' + (cls || "") + '" href="' + esc(m.file) + '" target="_blank" rel="noopener" data-goal="pdf_open">' + I.ext + "Открыть PDF</a>";
  };

  /* ================= CASES ================= */
  // Abstract illustrations are decorative, not quantitative charts.
  function coverHTML(p) {
    var shapes = "";
    for (var i = 0; i < 13; i++) {
      var angle = i * 14;
      if (p.id === "vtb" || p.id === "fin") {
        shapes += '<rect x="-76" y="-62" width="154" height="108" rx="8" transform="translate(' + (i*5-31) + ' ' + (42-i*6) + ') skewY(-21)"/>';
      } else if (p.id === "vk" || p.id === "ozon") {
        shapes += '<ellipse rx="101" ry="38" transform="rotate(' + angle + ')"/>';
      } else {
        shapes += '<ellipse rx="56" ry="89" transform="translate(' + (i*9-50) + ' ' + (32-i*6) + ') rotate(32)"/>';
      }
    }
    return '<span class="poster art-' + p.id + '" aria-hidden="true"><strong>' + esc(p.brand) +
      '</strong><svg viewBox="0 0 360 172" preserveAspectRatio="xMaxYMid slice"><g transform="translate(280 98)">' +
      shapes + '</g></svg></span>';
  }

  var list = $("#cases-list");
  list.innerHTML = PROJECTS.map(function (p) {
    return '<article class="project" id="case-' + p.id + '">' + coverHTML(p) +
      '<div class="card-copy"><p>' + esc(p.kicker) + '</p><h3><button data-open="' + p.id +
      '" data-tab="info">' + esc(p.title) + I.ext + '</button></h3><div>' + esc(p.summary) + '</div></div></article>';
  }).join("");

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  function reveal(card, delay) {
    if (reduced.matches || !card.animate) return;
    if (card.entrance) card.entrance.cancel();
    card.entrance = card.animate([
      { opacity: 0.25, transform: "translateY(10px)" },
      { opacity: 1, transform: "translateY(0)" }
    ], { duration: 310, delay: delay, easing: "ease-out", fill: "backwards" });
  }
  var cardObserver;
  if ("IntersectionObserver" in window) {
    cardObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          cardObserver.unobserve(entry.target);
          reveal(entry.target, (i % 3) * 55);
        }
      });
    }, { threshold: 0.05 });
    $$(".project", list).forEach(function (item) { cardObserver.observe(item); });
  }

  function selectArea(area, animate) {
    var visible = 0;
    PROJECTS.forEach(function (p) {
      var match = area === "all" || p.areas.includes(area);
      var card = $("#case-" + p.id);
      card.hidden = !match;
      if (animate && match) {
        if (cardObserver) cardObserver.unobserve(card);
        reveal(card, visible * 32);
      }
      if (match) visible++;
    });
    $("#total").textContent = pad(visible);
    $$("[data-filter]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.filter === area));
    });
  }
  $(".filters").addEventListener("click", function (event) {
    var b = event.target.closest("[data-filter]");
    if (b && b.getAttribute("aria-pressed") !== "true") selectArea(b.dataset.filter, true);
  });
  selectArea("all");

  function comparison(rows) {
    if (!rows) return "";
    return '<table class="comparison"><caption>' + esc(rows[0]) + '</caption>' +
      rows.slice(1).map(function (row, index) {
        return '<tr>' + row.map(function (v, col) {
          if (!index) return '<th scope="col">' + esc(v) + '</th>';
          return !col ? '<th scope="row">' + esc(v) + '</th>' : '<td>' + esc(v) + '</td>';
        }).join("") + '</tr>';
      }).join("") + '</table>';
  }


  /* ================= CASE VIEWER ================= */
  var modal = $("#modal"), mBox = $(".modal-box", modal), mScroll = $("#m-scroll"), mTabs = $("#m-tabs"), mActions = $("#m-actions");
  var cur = null, curTab = "info", slide = 1, lastFocus = null, pushed = false;
  var isOpen = function () { return modal.classList.contains("open"); };

  function renderHead(p) {
    $("#m-kicker").textContent = p.kicker + (p.year ? " · " + p.year : "");
    $("#m-title").textContent = p.title;
    var t = [["info", "Описание", ""]];
    if (p.doc) t.push(["doc", p.doc.label || "Документ", hasPages(p.doc) ? pagesWord(p.doc.pages) : "PDF"]);
    if (p.deck) t.push(["deck", "Презентация", hasPages(p.deck) ? slidesWord(p.deck.pages) : "PDF"]);
    mTabs.innerHTML = t.map(function (x) {
      return '<button class="tab" type="button" role="tab" id="tab-' + x[0] + '" data-tab="' + x[0] + '" aria-controls="m-scroll" aria-selected="false">' +
        esc(x[1]) + (x[2] ? "<small>" + esc(x[2]) + "</small>" : "") + "</button>";
    }).join("");
  }

  function panelInfo(p) {
    var mats = "";
    if (p.doc) mats += '<button class="mat-row" type="button" data-goto="doc">' + I.doc + "<span>" + esc(p.doc.label || "Документ кейса") + "<small>" + (hasPages(p.doc) ? pagesWord(p.doc.pages) + ", " : "") + "можно скачать в PDF</small></span>" + I.arrow + "</button>";
    if (p.deck) mats += '<button class="mat-row" type="button" data-goto="deck">' + I.deck + "<span>Презентация<small>" + (hasPages(p.deck) ? slidesWord(p.deck.pages) + ", " : "") + "можно скачать в PDF</small></span>" + I.arrow + "</button>";
    (p.links || []).forEach(function (l) {
      mats += '<a class="mat-row" href="' + esc(l.href) + '" target="_blank" rel="noopener">' + I.ext + "<span>" + esc(l.label) + "<small>" + esc(l.href.replace(/^https?:\/\//, "")) + "</small></span>" + I.ext + "</a>";
    });
    return '<div class="pi">' +
      '<div class="pi-main">' +
        '<p class="pi-sub">' + esc(p.summary) + "</p>" +
        '<div class="m-stats">' + p.stats.map(function (s) { return "<div><b>" + esc(s[0]) + "</b><span>" + esc(s[1]) + "</span></div>"; }).join("") + "</div>" +
        "<h4>Задача</h4><p>" + esc(p.task) + "</p>" +
        "<h4>Мой вклад</h4><ul>" + p.did.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
        comparison(p.table) + '<h4>Вывод</h4><p class="pi-res">' + esc(p.result) + "</p>" +
      "</div>" +
      '<aside class="pi-side">' +
        '<div class="pi-cover">' + coverHTML(p) + "</div>" +
        '<dl class="pi-facts"><div><dt>Роль</dt><dd>' + esc(p.role) + "</dd></div>" +
          (p.year ? "<div><dt>Год</dt><dd>" + esc(p.year) + "</dd></div>" : "") +
          '<div><dt>Инструменты и методы</dt><dd class="pi-tags">' + (p.tags || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</dd></div></dl>" +
        (mats ? '<div class="mat"><p class="mat-title">Материалы</p>' + mats + "</div>" : "") +
      "</aside></div>";
  }

  function panelDoc(p) {
    var d = p.doc;
    if (!hasPages(d)) {
      return '<iframe class="pdf-frame" src="' + esc(d.file) + '" title="' + esc(d.label || "Документ") + '"></iframe>' +
        '<div class="panel-foot">' + downloadBtn(d, "Скачать PDF", "fill sm") + openBtn(d, "sm") + "</div>";
    }
    var h = '<div class="pages">';
    for (var k = 1; k <= d.pages; k++) {
      h += '<figure class="page"><img src="' + esc(pageSrc(d, k)) + '" alt="' + esc(p.title) + ", страница " + k + " из " + d.pages + '" width="1100" height="1556"' + (k > 2 ? ' loading="lazy"' : "") + " decoding=\"async\"><figcaption>" + k + " / " + d.pages + "</figcaption></figure>";
    }
    return h + '</div><div class="panel-foot">' + downloadBtn(d, "Скачать PDF", "fill sm") + openBtn(d, "sm") + "</div>";
  }

  function panelDeck(p) {
    var d = p.deck;
    if (!hasPages(d)) {
      return '<iframe class="pdf-frame" src="' + esc(d.file) + '" title="Презентация"></iframe>' +
        '<div class="panel-foot">' + downloadBtn(d, "Скачать PDF", "fill sm") + openBtn(d, "sm") + "</div>";
    }
    var th = "";
    for (var k = 1; k <= d.pages; k++) {
      th += '<button class="thumb" type="button" data-slide="' + k + '" aria-label="Слайд ' + k + '"><img src="' + esc(pageSrc(d, k)) + '" alt="" loading="lazy" decoding="async"></button>';
    }
    return '<div class="deck"><div class="deck-in">' +
      '<div class="stage" id="stage"><img id="slide-img" alt="" width="1600" height="900">' +
        '<button class="s-nav prev" type="button" data-step="-1" aria-label="Предыдущий слайд">' + I.prev + "</button>" +
        '<button class="s-nav next" type="button" data-step="1" aria-label="Следующий слайд">' + I.next + "</button></div>" +
      '<div class="deck-bar"><p class="counter" id="counter" aria-live="polite"></p><p class="deck-hint">Листай стрелками или свайпом</p></div>' +
      '<div class="thumbs" id="thumbs">' + th + "</div></div></div>" + slideList(p, d);
  }

  // на телефоне слайды идут лентой, как страницы документа
  function slideList(p, d) {
    var h = '<div class="slide-list">';
    for (var k = 1; k <= d.pages; k++) {
      h += '<figure class="slide-item"><img src="' + esc(pageSrc(d, k)) + '" alt="' + esc(p.title) + ", слайд " + k + " из " + d.pages + '" width="1600" height="900" loading="lazy" decoding="async"><figcaption>' + k + " / " + d.pages + "</figcaption></figure>";
    }
    return h + '</div><div class="panel-foot slide-foot">' + downloadBtn(d, "Скачать PDF", "fill sm") + openBtn(d, "sm") + "</div>";
  }

  function showSlide(k) {
    var d = cur && cur.deck; if (!d || !hasPages(d)) return;
    slide = Math.max(1, Math.min(d.pages, k));
    var img = $("#slide-img"); if (!img) return;
    img.src = pageSrc(d, slide);
    img.alt = cur.title + ", слайд " + slide + " из " + d.pages;
    $("#counter").innerHTML = pad(slide) + " <span>/ " + pad(d.pages) + "</span>";
    $(".s-nav.prev", mScroll).disabled = slide === 1;
    $(".s-nav.next", mScroll).disabled = slide === d.pages;
    var thumbs = $("#thumbs"), active = null;
    $$(".thumb", thumbs).forEach(function (t) {
      var on = +t.dataset.slide === slide; t.setAttribute("aria-current", on ? "true" : "false"); if (on) active = t;
    });
    if (active) thumbs.scrollLeft = active.offsetLeft - thumbs.clientWidth / 2 + active.clientWidth / 2;
    [slide - 1, slide + 1].forEach(function (n) { if (n >= 1 && n <= d.pages) { var im = new Image(); im.src = pageSrc(d, n); } });
  }

  function setTab(tab) {
    var p = cur;
    if ((tab === "doc" && !p.doc) || (tab === "deck" && !p.deck)) tab = "info";
    curTab = tab;
    $$(".tab", mTabs).forEach(function (b) {
      var on = b.dataset.tab === tab;
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    mScroll.setAttribute("aria-labelledby", "tab-" + tab);
    mScroll.setAttribute("role", "tabpanel");
    mScroll.innerHTML = tab === "doc" ? panelDoc(p) : tab === "deck" ? panelDeck(p) : panelInfo(p);
    mScroll.scrollTop = 0;
    var m = tab === "doc" ? p.doc : tab === "deck" ? p.deck : null;
    mActions.innerHTML = m ? downloadBtn(m, "Скачать PDF", "fill") + openBtn(m) : "";
    if (tab === "deck" && hasPages(p.deck)) { showSlide(1); swipe($("#stage"), function () { showSlide(slide + 1); }, function () { showSlide(slide - 1); }); }
    if (tab !== "info") goal(tab + "_" + p.id);
  }

  var caseHash = function (id, tab) { return "#case-" + id + (tab && tab !== "info" ? "-" + tab : ""); };
  var parseHash = function () {
    var m = /^#case-([a-z0-9_]+?)(?:-(doc|deck))?$/i.exec(location.hash);
    if (!m) return null;
    var p = PROJECTS.filter(function (x) { return x.id === m[1]; })[0];
    return p ? { id: p.id, tab: m[2] || "info" } : null;
  };
  var setHash = function (h, push) {
    try { history[push ? "pushState" : "replaceState"]({ modal: true }, "", h); } catch (e) {}
  };

  function openCase(id, tab, how) {
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var was = isOpen();
    if (!was) lastFocus = document.activeElement;
    if (cur !== p || !was) { cur = p; renderHead(p); }
    setTab(tab || "info");
    if (!was) {
      modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("locked");
      setTimeout(function () { var t = $('.tab[aria-selected="true"]', mTabs); (t || $(".m-x", modal)).focus({ preventScroll: true }); }, 60);
      goal("case_open_" + p.id);
    }
    if (how === "click") { setHash(caseHash(p.id, curTab), !was); if (!was) pushed = true; }
    else if (how !== "history") setHash(caseHash(p.id, curTab), false);
  }
  function hideModal() {
    if (!isOpen()) return;
    modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
    setTimeout(function () { if (!isOpen()) mScroll.innerHTML = ""; }, 320);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function closeCase() {
    if (pushed) { pushed = false; history.back(); hideModal(); }
    else { hideModal(); setHash(location.pathname + location.search, false); }
  }

  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openCase(o.dataset.open, o.dataset.tab, "click"); return; }
  });
  mTabs.addEventListener("click", function (e) { var b = e.target.closest(".tab"); if (b) { setTab(b.dataset.tab); setHash(caseHash(cur.id, curTab), false); } });
  modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) { closeCase(); return; }
    var g = e.target.closest("[data-goto]"); if (g) { setTab(g.dataset.goto); setHash(caseHash(cur.id, curTab), false); return; }
    var st = e.target.closest("[data-step]"); if (st) { showSlide(slide + +st.dataset.step); return; }
    var th = e.target.closest("[data-slide]"); if (th) { showSlide(+th.dataset.slide); }
  });
  window.addEventListener("popstate", function () {
    var h = parseHash();
    if (h) { pushed = false; openCase(h.id, h.tab, "history"); }
    else { pushed = false; hideModal(); }
  });

  /* ================= CERTIFICATES ================= */
  var groupsEl = $("#cert-groups"), order = [];
  groupsEl.innerHTML = CERT_GROUPS.map(function (g) {
    var items = CERTIFICATES.filter(function (c) { return c.group === g.id; });
    if (!items.length) return "";
    return '<details><summary>' + esc(g.title) + ' (' + items.length + ')</summary>' +
      '<div class="cert-grid">' + items.map(function (c) {
        var i = order.push(c) - 1;
        return '<button class="cert" type="button" data-cert="' + i + '" aria-label="Открыть сертификат: ' + esc(c.issuer + ", " + c.title) + '">' +
          '<span class="cert-img"><img src="' + esc(c.thumb || c.img) + '" alt="" loading="lazy" decoding="async"><span class="cert-zoom">' + I.zoom + "</span></span>" +
          '<span class="cert-body"><span class="cert-issuer"><span>' + esc(c.issuer) + "</span>" + (c.year ? "<span>" + esc(c.year) + "</span>" : "") + "</span>" +
          '<span class="cert-title">' + esc(c.title) + "</span>" +
          (c.verify ? '<span class="cert-ok">' + I.check + "Проверка онлайн</span>" : "") + "</span></button>";
      }).join("") + "</div></details>";
  }).join("");
  var hint = $("#certs-hint");
  if (hint) hint.textContent = order.length + " " + plural(order.length, "сертификат", "сертификата", "сертификатов");

  var lb = $("#lb"), lbBox = $(".lb-box", lb), lbImg = $("#lb-img"), lbIdx = 0, lbFocus = null;
  var lbOpen = function () { return lb.classList.contains("open"); };
  function showCert(i) {
    lbIdx = (i + order.length) % order.length;
    var c = order[lbIdx];
    lbImg.classList.remove("low");
    lbImg.onload = function () { if (lbImg.naturalWidth < 700) lbImg.classList.add("low"); };
    lbImg.src = c.img; lbImg.alt = "Сертификат: " + c.issuer + ", " + c.title;
    $("#lb-issuer").textContent = c.issuer + (c.year ? " · " + c.year : "");
    $("#lb-title").textContent = c.title;
    $("#lb-note").textContent = c.note || "";
    $("#lb-count").textContent = (lbIdx + 1) + " / " + order.length;
    var isPdf = /\.pdf$/i.test(c.file);
    $("#lb-actions").innerHTML =
      (c.verify ? '<a class="pill-btn fill sm" href="' + esc(c.verify) + '" target="_blank" rel="noopener" data-goal="cert_verify">' + I.check + "Проверить подлинность</a>" : "") +
      '<a class="pill-btn sm" href="' + esc(c.file) + '" target="_blank" rel="noopener" data-goal="cert_file">' + I.ext + (c.fileEn ? "PDF на русском" : isPdf ? "Открыть PDF" : "Открыть файл") + "</a>" +
      (c.fileEn ? '<a class="pill-btn sm" href="' + esc(c.fileEn) + '" target="_blank" rel="noopener" data-goal="cert_file" lang="en">' + I.ext + "PDF in English</a>" : "");
    [lbIdx - 1, lbIdx + 1].forEach(function (n) { var im = new Image(); im.src = order[(n + order.length) % order.length].img; });
  }
  function openCert(i) {
    lbFocus = document.activeElement;
    showCert(i);
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("locked");
    setTimeout(function () { $(".lb-x", lb).focus({ preventScroll: true }); }, 60);
    goal("cert_open");
  }
  function closeCert() {
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    if (!isOpen()) document.body.classList.remove("locked");
    if (lbFocus && lbFocus.focus) lbFocus.focus({ preventScroll: true });
  }
  groupsEl.addEventListener("click", function (e) { var b = e.target.closest("[data-cert]"); if (b) openCert(+b.dataset.cert); });
  lb.addEventListener("click", function (e) {
    if (e.target.closest("[data-lb-close]")) { closeCert(); return; }
    var n = e.target.closest("[data-lb]"); if (n) showCert(lbIdx + +n.dataset.lb);
  });
  swipe($(".lb-stage", lb), function () { showCert(lbIdx + 1); }, function () { showCert(lbIdx - 1); });

  /* ================= KEYBOARD ================= */
  document.addEventListener("keydown", function (e) {
    if (lbOpen()) {
      if (e.key === "Escape") { e.preventDefault(); closeCert(); }
      else if (e.key === "ArrowRight") showCert(lbIdx + 1);
      else if (e.key === "ArrowLeft") showCert(lbIdx - 1);
      else if (e.key === "Tab") trapTab(e, lbBox);
      return;
    }
    if (isOpen()) {
      if (e.key === "Escape") { e.preventDefault(); closeCase(); }
      else if (e.key === "Tab") trapTab(e, mBox);
      else if (curTab === "deck" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        e.preventDefault(); showSlide(slide + (e.key === "ArrowRight" ? 1 : -1));
      }
    }
  });

  /* ================= NAV ================= */
  var burger = $("#burger"), menu = $("#menu");
  var setMenu = function (open) {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  };
  burger.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("click", function (e) { if (menu.classList.contains("open") && !e.target.closest("#burger")) setMenu(false); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      burger.focus();
    }
  });
  var nav = $(".nav");
  var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if ("IntersectionObserver" in window) {
    var navLinks = $$("a", menu);
    var secIO = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main > section, footer").forEach(function (s) { secIO.observe(s); });
  }

  /* ================= REVEAL ================= */
  $$(".exp-card,.foot").forEach(function (el) { el.classList.add("rv"); });
  var items = $$(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    items.forEach(function (el, k) { el.style.transitionDelay = (k % 4) * 60 + "ms"; io.observe(el); });
  } else items.forEach(function (el) { el.classList.add("in"); });

  /* ================= GOALS ================= */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-goal]"); if (a) goal(a.dataset.goal);
  });

  /* ================= DEEP LINK ================= */
  var start = parseHash();
  if (start) openCase(start.id, start.tab, "load");

  // Winter decorations are independent of project navigation and document links.
  function setupWinter() {
    var control = $("#winter-toggle");
    var scene = $(".winter-scene");
    var snow = $(".snow");
    var preference = "portfolio.winter";
    var media = window.matchMedia("(prefers-reduced-motion: reduce)");
    var enabled = true;
    try { enabled = localStorage.getItem(preference) !== "off"; } catch (e) {}

    function updateSeason() {
      var month = new Date().getMonth();
      var inSeason = month === 11 || month < 2;
      control.hidden = !inSeason || media.matches;
      scene.hidden = control.hidden || !enabled;
      control.setAttribute("aria-pressed", String(!scene.hidden));
      control.title = enabled ? "Выключить зимние эффекты" : "Включить зимние эффекты";
      if (scene.hidden || snow.childElementCount) return;
      var flakes = document.createDocumentFragment();
      for (var i = 0; i < 38; i++) {
        var flake = document.createElement("i");
        var duration = 16 + Math.random() * 18;
        flake.style.left = ((i * 61.8) % 100) + "%";
        flake.style.width = (4 + Math.random() * 9) + "px";
        flake.style.opacity = 0.15 + Math.random() * 0.21;
        flake.style.animationDuration = duration + "s";
        flake.style.animationDelay = -(duration * Math.random()) + "s";
        flake.style.setProperty("--drift", (Math.random() * 78 - 39) + "px");
        flakes.appendChild(flake);
      }
      snow.appendChild(flakes);
    }
    control.addEventListener("click", function () {
      enabled = !enabled;
      try { localStorage.setItem(preference, enabled ? "on" : "off"); } catch (e) {}
      updateSeason();
    });
    updateSeason();
    if (media.addEventListener) media.addEventListener("change", updateSeason);
    window.addEventListener("pageshow", updateSeason);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) updateSeason();
    });
    window.setInterval(updateSeason, 3600000);
  }
  setupWinter();


  /* ================= ЯНДЕКС.МЕТРИКА ================= */
  // Подключается, только когда в data.js указан номер счётчика (SITE.metrikaId)
  if (SITE.metrikaId) {
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); }; m[i].l = 1 * new Date();
      k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
    window.ym(SITE.metrikaId, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
  }
})();
