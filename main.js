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
    return $$('a[href],button:not([disabled]):not([tabindex="-1"]),select,iframe,[tabindex]:not([tabindex="-1"])', box)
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
  // Inline artwork is decorative. Unique paint IDs allow a second copy in the dialog.
  var artId = 0;
  function coverHTML(p) {
    var uid = "gloss-" + (++artId);
    var paints = '<defs><linearGradient id="face" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="white"/><stop offset=".38" class="tint"/><stop offset="1" class="base"/></linearGradient>' +
      '<linearGradient id="side" x1=".2" y1="1" x2="1" y2=".1"><stop class="base"/><stop offset=".48" class="shade"/><stop offset=".83" class="base"/><stop offset="1" class="tint"/></linearGradient>' +
      '<linearGradient id="white" x2=".7" y2="1"><stop stop-color="white"/><stop offset=".72" stop-color="white"/><stop offset="1" class="tint"/></linearGradient></defs>';
    var shape = '';
    if (p.id === "kept") {
      shape = '<g stroke-linejoin="round"><path class="side" d="M37 106h129l-6 10H41Z"/>' +
        '<path fill="none" stroke="url(#face)" stroke-width="8" d="M55 114v36m24-36v38m48-38v38m23-38v36"/>' +
        '<path fill="none" stroke="#d7ddff" stroke-width="3" d="m55 116 24 30m0-30-24 30m72-30 23 30m0-30-23 30"/>' +
        '<path class="side" d="M103 18h10l20 78h-13Z"/><path fill="none" stroke="url(#white)" stroke-width="5" d="m76 98 21-81h7l17 81M94 41h15M88 64h26"/>' +
        '<path fill="none" stroke="#ecf1ff" stroke-width="2.5" d="m95 41 18 23-28 25m24-48L88 64l31 25"/>' +
        '<path fill="none" stroke="#ffe2a1" stroke-width="4" d="M99 18V8m33 87V59l40-23 6 8-46 26"/>' +
        '<path stroke="#ffd681" stroke-width="2" d="M173 44v31m-3 0h6"/><path d="M43 69h36v29H43Z"/><path d="M79 69h6v25h-6Z" class="side"/>' +
        '<path d="M48 75h25v6H48Z" fill="#613992"/><path d="M26 92h151v15H26Z"/><path d="M32 98h136" stroke="#ffe59e" stroke-width="5" stroke-dasharray="8 5"/>' +
        '<path d="M6 144q23-9 49-2t55 1 77 2q-34 0-60 8t-62 0-59-9" opacity=".94"/><path d="M37 156q29 8 64 1t62-1q-36 0-58 6t-68-6" fill="#d0edff"/></g>';
    } else if (p.id === "ais") {
      shape = '<g transform="rotate(-11 100 80)" stroke-linejoin="round">' +
        '<path class="side" d="M46 70v49q58 43 110 0V70Z"/><path d="M46 69v44q55 38 110 0V69Z"/>' +
        '<path class="side" d="m8 63 94-37 90 37v11l-91 39L8 74Z"/><path d="m8 63 94-40 90 40-91 39Z"/>' +
        '<path d="M100 62 39 76v36" fill="none" stroke="#ffd070" stroke-width="5" stroke-linecap="round"/>' +
        '<ellipse cx="101" cy="61" rx="10" ry="5" fill="#ffdfa1"/><path d="M39 110q-8 9-10 33 10 5 20 0-2-24-10-33" fill="#ffc756"/><circle cx="39" cy="110" r="6" fill="#ffe89c"/></g>';
    } else if (p.id === 'vtb') {

      shape = '<g transform="rotate(-16 98 82)"><rect x="10" y="23" width="145" height="96" rx="15" class="side"/><rect x="10" y="18" width="145" height="96" rx="15"/><path d="M11 40h143v18H11z" class="side"/><path d="M25 92h36m8 0h17" stroke="white" stroke-width="5" stroke-linecap="round"/></g>' +
        '<g transform="rotate(13 140 107)"><circle cx="145" cy="111" r="44" class="side"/><circle cx="139" cy="107" r="44"/><circle cx="139" cy="107" r="36" fill="none" stroke-width="2"/><path d="M132 127V86h13a11 11 0 0 1 0 22h-20m0 9h23" stroke="white" stroke-width="7" stroke-linecap="round" fill="none"/></g>';
    } else if (p.id === "vk") {
      shape = '<g transform="rotate(-13 92 83)"><path class="side" d="M47 29h90q29 0 29 28v49q0 26-28 26h-41L64 153q-6 3-10-4l-3-17q-33 0-33-30V59q0-30 29-30"/><path d="M40 21h90q29 0 29 28v49q0 26-28 26H90l-32 24q-6 4-6-4v-20H40q-29 0-29-30V51q0-30 29-30"/>' +
        '<path class="pearl" d="M86 104C11 63 65 30 86 55C107 30 161 63 86 104Z"/></g><g transform="rotate(13 154 42)"><circle cx="159" cy="47" r="25" class="side"/><circle cx="156" cy="43" r="25" class="pearl"/><path stroke="var(--base)" stroke-width="5" fill="none" stroke-linecap="round" d="M156 33v20m-10-10h20"/></g>';
    } else if (p.id === "x5") {
      shape = '<g transform="rotate(12 100 80)"><path class="side" d="M64 44h80l30 92-26 10H36Z"/><path d="M31 143 43 46H144l5 97q0 6-7 6H39q-9 0-8-6"/><path fill="none" stroke="url(#side)" stroke-width="11" stroke-linecap="round" d="M68 57V38a25 25 0 0 1 50 0v19"/><path fill="none" stroke="white" stroke-width="2" d="M65 55V37a27 27 0 0 1 48-18"/><path class="pearl" d="M73 115Q62 75 119 73Q123 122 82 119L105 91Z"/></g>';
    } else if (p.id === "ozon") {
      shape = '<g transform="rotate(-15 100 80)"><path class="side" d="M15 115Q23 29 58 38h74q42-12 54 88q-7 54-57-4H76q-60 61-61-7Z"/><path d="M9 104Q18 19 52 28h74q42-12 54 88q-7 54-57-4H70q-60 61-61-8Z"/><path stroke="white" stroke-width="10" stroke-linecap="round" d="M56 52v32M40 68h32"/><g class="pearl"><circle cx="129" cy="56" r="9"/><circle cx="142" cy="78" r="9"/></g></g>';
    } else if (p.id === 'fin') {
      shape = '<g transform="rotate(12 100 80)"><rect class="side" x="48" y="15" width="114" height="143" rx="24"/><rect x="40" y="9" width="114" height="143" rx="24"/><rect class="pearl" x="56" y="26" width="83" height="30" rx="7"/><path stroke="white" stroke-width="15" stroke-linecap="round" stroke-dasharray=".1 30" d="M66 74h68M66 98h68M66 123h50"/><path d="M126 96v28" stroke="white" stroke-width="16" stroke-linecap="round"/></g>';
    } else {
      for (var i = 0; i < 3; i++) {
        shape += '<g transform="translate(0 ' + (121 - 40 * i) + ')"><path class="side" d="M30-8h136v20a68 21 0 1 1-136 0Z"/><ellipse cx="98" cy="-8" rx="68" ry="21"/><circle class="pearl" cx="139" cy="12" r="4"/></g>';
      }
    }
    var art = (paints + '<g fill="url(#face)" stroke="#ffffff99" stroke-width="1.2">' + shape + '</g>').replace(/(id="|url\(#)(face|side|white)/g, "$1" + uid + "-$2");
    return '<span class="poster art-' + p.id + '" aria-hidden="true"><strong>' + esc(p.brand) +
      '</strong><svg style="--side:url(#' + uid + '-side);--white:url(#' + uid + '-white)" viewBox="0 0 200 170">' + art + '</svg></span>';
  }

  var list = $("#cases-list");
  function demoLink(p) {
    return '<a class="try-demo" href="' + esc(p.demo) + '" target="_blank" rel="noopener" data-goal="demo_open">Открыть прототип' + I.ext + '</a>';
  }
  function cardActions(p) {
    function quick(tab, icon, title) {
      return '<button type="button" data-open="' + p.id + '" data-tab="' + tab +
        '" aria-label="' + esc(title + " · " + p.brand) + '">' + icon + esc(title) + '</button>';
    }
    var actions = p.demo ? demoLink(p) : "";
    if (p.deck) actions += quick("deck", I.deck, "Презентация");
    if (p.doc) actions += quick("doc", I.doc, p.doc.label || "Документ");
    if (!actions) actions = quick("info", I.arrow, "Разбор кейса");
    return '<div class="card-actions">' + actions + '</div>';
  }
  list.innerHTML = PROJECTS.map(function (p) {
    return '<article class="project" id="case-' + p.id + '">' + coverHTML(p) +
      '<div class="card-copy"><p>' + esc(p.kicker) + '</p><h3><button data-open="' + p.id +
      '" data-tab="info">' + esc(p.title) + I.ext + '</button></h3><div>' + esc(p.summary) + '</div></div>' + cardActions(p) + '</article>';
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
    list.classList.toggle("showcase", area === "all");
    $("#total").textContent = visible;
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
  var cur = null, curTab = "info", slide = 1, lastFocus = null;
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

  function caseActions(p) {
    var proof = CERTIFICATES.find(function (item) { return item.id === (p.certificate || p.id); });
    var actions = p.demo ? demoLink(p) : "";
    if (proof) actions += '<a class="pill-btn sm proof-link" href="' + esc(proof.file) +
      '" target="_blank" rel="noopener" data-goal="cert_file">' +
      (p.id === "vk" ? "Диплом участника" : "Сертификат") + I.ext + '</a>';
    return actions;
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
        "<h4>" + esc(p.workLabel || "Мой вклад") + "</h4><ul>" + p.did.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
        comparison(p.table) + '<h4>' + esc(p.resultLabel || 'Вывод') + '</h4><p class="pi-res">' + esc(p.result) + "</p>" +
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
    if (d.appendix) h += '<div class="doc-index"><span>Слайды и пояснения · 1–19</span><button type="button" data-jump="' + d.appendix + '">К таблицам · 20–26 ↓</button></div>';
    for (var k = 1; k <= d.pages; k++) {
      h += '<figure class="page" id="doc-page-' + k + '"><a href="' + esc(d.file) + '#page=' + k + '" target="_blank" rel="noopener" title="Открыть страницу в PDF"><img src="' + esc(pageSrc(d, k)) + '" alt="' + esc(p.title) + ", страница " + k + " из " + d.pages + '" width="1100" height="1556"' + (k > 2 ? ' loading="lazy"' : "") + " decoding=\"async\"></a><figcaption>" + k + " / " + d.pages + "</figcaption></figure>";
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
      '<div class="stage" id="stage"><a id="slide-original" target="_blank" rel="noopener" title="Открыть слайд в PDF"><img id="slide-img" alt="" width="1600" height="900"></a>' +
        '<button class="s-nav prev" type="button" data-step="-1" aria-label="Предыдущий слайд">' + I.prev + "</button>" +
        '<button class="s-nav next" type="button" data-step="1" aria-label="Следующий слайд">' + I.next + "</button></div>" +
      '<div class="deck-bar"><p class="counter" id="counter" aria-live="polite"></p><p class="deck-hint">Нажмите на слайд, чтобы открыть PDF</p></div>' +
      '<div class="thumbs" id="thumbs">' + th + "</div></div></div>" + slideList(p, d);
  }

  // на телефоне слайды идут лентой, как страницы документа
  function slideList(p, d) {
    var h = '<div class="slide-list">';
    for (var k = 1; k <= d.pages; k++) {
      h += '<figure class="slide-item"><a href="' + esc(d.file) + '#page=' + k + '" target="_blank" rel="noopener"><img src="' + esc(pageSrc(d, k)) + '" alt="' + esc(p.title) + ", слайд " + k + " из " + d.pages + '" width="1600" height="900" loading="lazy" decoding="async"></a><figcaption>' + k + " / " + d.pages + "</figcaption></figure>";
    }
    return h + '</div><div class="panel-foot slide-foot">' + downloadBtn(d, "Скачать PDF", "fill sm") + openBtn(d, "sm") + "</div>";
  }

  function showSlide(k) {
    var d = cur && cur.deck; if (!d || !hasPages(d)) return;
    slide = Math.max(1, Math.min(d.pages, k));
    var img = $("#slide-img"); if (!img) return;
    img.src = pageSrc(d, slide);
    $("#slide-original").href = d.file + "#page=" + slide;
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

  // Preserve the reader's place while switching tabs and projects in one visit.
  var places = {}, sequence = [], pages = [], currentPage = 1, scrollMark = 0;
  var phone = window.matchMedia("(max-width:760px)");
  var caseHash = function () {
    return "#case-" + cur.id + (curTab === "info" ? "" : "-" + curTab) +
      (currentPage > 1 ? "-" + currentPage : "");
  };
  function parseHash() {
    var m = /^#case-([a-z0-9_]+)(?:-(doc|deck)(?:-(\d+))?)?$/i.exec(location.hash);
    if (!m) return null;
    var p = PROJECTS.find(function (x) { return x.id === m[1].toLowerCase(); });
    return p && { id: p.id, tab: (m[2] || "info").toLowerCase(), page: Number(m[3]) || 1 };
  }
  function setHash(hash, push) {
    if (!push && location.hash === hash) return;
    try {
      if (push) history.pushState({ fromPortfolio: true }, "", hash);
      else history.replaceState(history.state, "", hash);
    } catch (e) {}
  }
  function remember() {
    if (!cur) return;
    places[cur.id + curTab] = { top: mScroll.scrollTop, page: currentPage, width: mScroll.clientWidth };
  }
  function pageMenu(d) {
    if (!hasPages(d)) return "";
    var label = curTab === "doc" ? "Страница" : "Слайд";
    var options = "";
    for (var n = 1; n <= d.pages; n++) options += '<option value="' + n + '">' + n + ' / ' + d.pages + '</option>';
    return '<select class="page-menu ' + curTab + '-menu" aria-label="' + label +
      '" title="Перейти по номеру">' + options + '</select>';
  }
  function markPage(n) {
    currentPage = n;
    var picker = $(".page-menu", mActions);
    if (picker) picker.value = String(n);
    var file = cur[curTab];
    if (file) $$('[data-goal="pdf_open"]', modal).forEach(function (pdf) {
      pdf.href = file.file + "#page=" + n;
    });
    if (pages.length) {
      var active = $(".page[aria-current],.slide-item[aria-current]", mScroll);
      if (active) active.removeAttribute("aria-current");
      pages[n - 1].setAttribute("aria-current", "page");
    }
    if (isOpen()) setHash(caseHash());
  }
  function goToPage(n, restore) {
    var file = cur[curTab];
    n = hasPages(file) ? Math.min(file.pages, Math.max(n, 1)) : 1;
    if (curTab === "deck" && !phone.matches && hasPages(file)) showSlide(n);
    if (restore && restore.width === mScroll.clientWidth) {
      mScroll.scrollTop = restore.top;
    } else if (pages.length) {
      var target = pages[n - 1];
      // Use layout coordinates even while the dialog is scaling into view.
      mScroll.scrollTop = n === 1 ? 0 : target.offsetTop - 10;
    }
    scrollMark = mScroll.scrollTop;
    markPage(n);
  }
  function trackPage() {
    if (!isOpen() || !pages.length || Math.abs(mScroll.scrollTop - scrollMark) < 1) return;
    scrollMark = mScroll.scrollTop;
    var line = scrollMark + Math.min(115, mScroll.clientHeight * .3);
    var n = pages.findIndex(function (p) { return p.offsetTop + p.offsetHeight > line; }) + 1;
    if (!n || scrollMark + mScroll.clientHeight >= mScroll.scrollHeight - 2) n = pages.length;
    if (n !== currentPage) markPage(n);
  }
  mScroll.addEventListener("scroll", trackPage, { passive: true });
  mActions.addEventListener("change", function (e) {
    if (e.target.matches(".page-menu")) goToPage(+e.target.value);
  });
  function setTab(tab, page) {
    var p = cur;
    if (tab !== "info" && !p[tab]) tab = "info";
    curTab = tab;
    $$(".tab", mTabs).forEach(function (b) {
      var on = b.dataset.tab === tab;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    mScroll.setAttribute("aria-labelledby", "tab-" + tab);
    mScroll.setAttribute("role", "tabpanel");
    mScroll.innerHTML = tab === "doc" ? panelDoc(p) : tab === "deck" ? panelDeck(p) : panelInfo(p);
    mScroll.scrollTop = 0;
    var m = tab === "info" ? null : p[tab];
    mActions.innerHTML = m ? pageMenu(m) + downloadBtn(m, "Скачать PDF", "fill") + openBtn(m) : caseActions(p);
    var copy = $('[data-copy="case"]', modal);
    copy.title = tab === "info" ? "Скопировать ссылку на кейс" :
      tab === "deck" ? "Скопировать ссылку на слайд" : "Скопировать ссылку на страницу";
    copy.setAttribute("aria-label", copy.title);
    pages = $$(tab === "doc" ? ".page" : ".slide-item", mScroll);
    if (tab === "deck" && hasPages(m)) {
      if (!phone.matches) pages = [];
      swipe($("#stage"), function () { goToPage(slide + 1); }, function () { goToPage(slide - 1); });
    }
    var restore = !page && places[p.id + tab];
    goToPage(page || (restore && restore.page) || 1, restore);
    if (m) goal(tab + "_" + p.id);
  }
  function switchTab(tab) {
    if (tab === curTab) return;
    remember();
    setTab(tab);
    $("#tab-" + curTab).focus({ preventScroll: true });
  }
  if (phone.addEventListener) phone.addEventListener("change", function () {
    if (isOpen() && curTab === "deck") setTab("deck", currentPage);
  });
  function openCase(id, tab, how, page) {
    var p = PROJECTS.find(function (x) { return x.id === id; });
    if (!p) return;
    var was = isOpen();
    if (!was) {
      lastFocus = document.activeElement;
      places = {};
      sequence = PROJECTS.filter(function (item) { return !$("#case-" + item.id).hidden; });
      if (how === "search" || !sequence.includes(p)) sequence = PROJECTS;
    } else {
      remember();
      if (!sequence.includes(p)) sequence = PROJECTS;
    }
    cur = p;
    var pos = sequence.indexOf(p);
    $("#case-number").textContent = (pos + 1) + " / " + sequence.length;
    $(".case-pager").hidden = sequence.length < 2;
    $$("[data-case-step]", modal).forEach(function (button) {
      var step = +button.dataset.caseStep;
      var next = sequence[(pos + step + sequence.length) % sequence.length];
      button.title = (step > 0 ? "Следующий кейс" : "Предыдущий кейс") + " · " + next.brand;
      button.setAttribute("aria-label", button.title);
    });
    renderHead(p);
    setTab(tab || "info", page);
    if (!was) {
      modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("locked");
      setHash(caseHash(), how === "click" || how === "search");
      $(".m-x", modal).focus({ preventScroll: true });
    }
    goal("case_open_" + p.id);
  }
  function hideModal() {
    if (!isOpen()) return;
    modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
    setTimeout(function () { if (!isOpen()) mScroll.innerHTML = ""; }, 320);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function leaveViewer(anchor) {
    if (history.state && history.state.fromPortfolio) history.back();
    else {
      setHash(anchor);
      $(anchor).scrollIntoView({ behavior: "instant", block: "start" });
    }
  }
  function closeCase() {
    hideModal();
    leaveViewer("#works");
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openCase(o.dataset.open, o.dataset.tab, "click"); return; }
  });
  mTabs.addEventListener("keydown", function (e) {
    var tabs = $$(".tab", mTabs), pos = tabs.indexOf(e.target);
    if (pos < 0 || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    var next = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 :
      (pos + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus();
    tabs[next].click();
  });
  mTabs.addEventListener("click", function (e) { var b = e.target.closest(".tab"); if (b) switchTab(b.dataset.tab); });
  modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) { closeCase(); return; }
    var change = e.target.closest("[data-case-step]");
    if (change) {
      var next = (sequence.indexOf(cur) + +change.dataset.caseStep + sequence.length) % sequence.length;
      openCase(sequence[next].id, "info", "step");
      return;
    }
    var jump = e.target.closest("[data-jump]");
    if (jump) {
      var page = $("#doc-page-" + jump.dataset.jump, mScroll);
      if (page) { page.tabIndex = -1; page.focus({preventScroll:true}); goToPage(+jump.dataset.jump); }
      return;
    }
    var g = e.target.closest("[data-goto]"); if (g) { switchTab(g.dataset.goto); return; }
    var st = e.target.closest("[data-step]"); if (st) { goToPage(slide + +st.dataset.step); return; }
    var th = e.target.closest("[data-slide]"); if (th) { goToPage(+th.dataset.slide); }
  });
  /* ================= CERTIFICATES ================= */
  var groupsEl = $("#cert-groups"), order = [];
  groupsEl.innerHTML = CERT_GROUPS.map(function (g) {
    var items = CERTIFICATES.filter(function (c) { return c.group === g.id; });
    if (!items.length) return "";
    return '<details' + (g.id === "events" ? ' open' : '') + '><summary>' + esc(g.title) + ' (' + items.length + ')</summary>' +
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

  var lookup = $("#cert-search"), clearSearch = $("#clear-search");
  var groups = $$("details", groupsEl);
  var wasOpen = null;
  var certButtons = $$("[data-cert]", groupsEl);
  var searchText = function (value) { return value.toLowerCase().replace(/(^|\s)вк(?=\s|$)/g, "$1vk").replace(/ё/g, "е").replace(/к[еэ]пт/g, "kept").replace(/шсп/g, "школа социальных проектов").replace(/цср/g, "центр стратегических разработок"); };
  var searchable = order.map(function (c) { return searchText([c.issuer, c.title, c.year, c.note].join(" ")); });
  function filterCerts() {
    var query = searchText(lookup.value.trim()), words = query.split(/\s+/);
    if (query && !wasOpen) wasOpen = groups.map(function (el) { return el.open; });
    var count = 0;
    certButtons.forEach(function (b, i) {
      b.hidden = !words.every(function (word) { return searchable[i].includes(word); });
      if (!b.hidden) count++;
    });
    groups.forEach(function (el, i) {
      var n = $$(".cert:not([hidden])", el).length;
      el.hidden = !n;
      el.open = query ? n > 0 : (wasOpen ? wasOpen[i] : el.open);
      $("summary", el).textContent = CERT_GROUPS[i].title + " (" + n + ")";
    });
    if (!query) wasOpen = null;
    $("#no-results").hidden = !!count;
    clearSearch.hidden = !lookup.value;
    hint.textContent = count + " " + plural(count, "сертификат", "сертификата", "сертификатов");
  }
  lookup.addEventListener("input", filterCerts);
  clearSearch.addEventListener("click", function () { lookup.value = ""; filterCerts(); lookup.focus(); });
  var lb = $("#lb"), lbBox = $(".lb-box", lb), lbImg = $("#lb-img"), lbIdx = 0, lbFocus = null;
  var allCerts = false;
  var lbOpen = function () { return lb.classList.contains("open"); };
  function showCert(i) {
    var direction = i < lbIdx ? -1 : 1;
    lbIdx = (i + order.length) % order.length;
    var visible = certButtons.filter(function (btn) { return allCerts || !btn.hidden; });
    if (!visible.length) return;
    if (!allCerts && certButtons[lbIdx].hidden) {
      var last = visible.indexOf(certButtons[(i - direction + order.length) % order.length]);
      lbIdx = +visible[(last + direction + visible.length) % visible.length].dataset.cert;
    }
    var c = order[lbIdx];
    lbImg.classList.remove("low");
    lbImg.onload = function () { if (lbImg.naturalWidth < 700) lbImg.classList.add("low"); };
    lbImg.src = c.img; lbImg.alt = "Сертификат: " + c.issuer + ", " + c.title;
    $("#lb-issuer").textContent = c.issuer + (c.year ? " · " + c.year : "");
    $("#lb-title").textContent = c.title;
    $("#lb-note").textContent = c.note || "";
    $("#lb-count").textContent = (visible.indexOf(certButtons[lbIdx]) + 1) + " / " + visible.length;
    $$(".lb-nav").forEach(function (btn) { btn.hidden = visible.length < 2; });
    var isPdf = /\.pdf$/i.test(c.file);
    $("#lb-actions").innerHTML =
      (c.verify ? '<a class="pill-btn fill sm" href="' + esc(c.verify) + '" target="_blank" rel="noopener" data-goal="cert_verify">' + I.check + "Проверить подлинность</a>" : "") +
      '<a class="pill-btn sm" href="' + esc(c.file) + '" target="_blank" rel="noopener" data-goal="cert_file">' + I.ext + (c.fileEn ? "PDF на русском" : isPdf ? "Открыть PDF" : "Открыть файл") + "</a>" +
      (c.fileEn ? '<a class="pill-btn sm" href="' + esc(c.fileEn) + '" target="_blank" rel="noopener" data-goal="cert_file" lang="en">' + I.ext + "PDF in English</a>" : "");
    if (lbOpen()) setHash(certHash(c));
    if (visible.length > 1) [-1, 1].forEach(function (step) {
      var pos = visible.indexOf(certButtons[lbIdx]);
      var next = visible[(pos + step + visible.length) % visible.length];
      var im = new Image(); im.src = order[+next.dataset.cert].img;
    });
  }
  function certHash(c) {
    return "#cert-" + (c.id || c.img.split("/").pop().split(".")[0]);
  }
  function openCert(i, how) {
    allCerts = how === "search" || certButtons[i].hidden;
    if (!lbOpen()) lbFocus = document.activeElement;
    showCert(i);
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("locked");
    setHash(certHash(order[lbIdx]), how !== "history");
    $(".lb-x", lb).focus({ preventScroll: true });
    goal("cert_open");
  }
  function closeCert(historyChange) {
    if (!lbOpen()) return;
    if (!historyChange) leaveViewer("#certs");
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
      else if (curTab === "deck" && !e.target.matches("select") && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        e.preventDefault(); goToPage(currentPage + (e.key === "ArrowRight" ? 1 : -1));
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

  /* ================= SITE SEARCH ================= */
  // Search only the content already shipped with the portfolio.
  var finder = $("#finder"), query = $("#find-query"), results = $("#find-results");
  var itemsIndex = [], hits = [], selected = 0;
  function normalize(value) {
    return searchText(value).replace(/втб/g, "vtb").replace(/озон/g, "ozon")
      .replace(/х5/g, "x5").replace(/эксель/g, "excel").replace(/скл/g, "sql")
      .replace(/[^a-zа-я0-9]+/g, " ").trim();
  }
  function addItem(group, title, caption, extra, action, icon, direct) {
    itemsIndex.push({ group: group, title: title, caption: caption, action: action, icon: icon,
      match: normalize([group, title, caption, extra].join(" ")), direct: direct });
  }
  PROJECTS.forEach(function (p) {
    var tags = p.tags.concat(p.areas.map(function (area) {
      return $('[data-filter="' + area + '"]').textContent;
    })).join(" ");
    addItem("Кейсы", p.title, p.brand, tags + " " + p.role + " " + p.summary,
      function () { openCase(p.id, "info", "search"); }, I.info);
  });
  PROJECTS.forEach(function (p) {
    ["doc", "deck"].forEach(function (tab) {
      var m = p[tab];
      if (!m) return;
      var title = tab === "deck" ? "Презентация" : m.label || "Документ";
      addItem("Материалы", p.brand + " · " + title, hasPages(m) ?
        (tab === "deck" ? slidesWord(m.pages) : pagesWord(m.pages)) : "PDF",
        p.title + " PDF", function () { openCase(p.id, tab, "search"); }, I[tab]);
    });
  });
  $$(".downloads a").forEach(function (link) {
    addItem("Резюме", link.firstChild.textContent.trim(), "PDF", "CV скачать",
      function () { link.click(); }, I.doc, true);
  });
  order.forEach(function (c, i) {
    addItem("Сертификаты", c.title, c.issuer, c.year + " " + c.note,
      function () { openCert(i, "search"); }, I.check);
  });
  $$("#menu a").concat([$(".nav-cv")]).forEach(function (link) {
    var target = $(link.hash);
    var text = link.hash === "#skills" || link.hash === "#experience" || link.hash === "#contacts" ?
      target.textContent : "";
    if (link.hash === "#contacts") text += " связаться телефон почта email телеграм";
    addItem("Разделы", link.firstChild.textContent.trim(), "", text,
      function () { link.click(); target.scrollIntoView({ block: "start" }); }, I.arrow);
  });
  function markHit(n) {
    if (!hits.length) return;
    selected = (n + hits.length) % hits.length;
    var active = $("#hit-" + selected);
    var old = $('[aria-selected="true"]', results);
    if (old) old.setAttribute("aria-selected", "false");
    query.setAttribute("aria-activedescendant", active.id);
    active.setAttribute("aria-selected", "true");
    active.scrollIntoView({block: "nearest"});
  }
  function findItems() {
    var term = normalize(query.value);
    var words = term.split(" ");
    hits = itemsIndex.filter(function (item) {
      if (!term) return ["Кейсы", "Резюме", "Разделы"].includes(item.group);
      return words.every(function (word) { return item.match.includes(word); });
    });
    var group = "";
    results.innerHTML = hits.map(function (item, i) {
      var section = group === item.group ? "" : '<div role="presentation" class="find-group">' + esc(item.group) + '</div>';
      group = item.group;
      return section + '<div role="option" aria-selected="false" class="find-option" id="hit-' + i +
        '" data-hit="' + i + '">' + item.icon + '<div>' +
        (item.caption ? '<small>' + esc(item.caption) + '</small>' : "") +
        '<span>' + esc(item.title) + '</span></div>' + (item.direct ? I.ext : I.arrow) + '</div>';
    }).join("") || '<p class="find-empty">Ничего не найдено. Попробуйте название компании или навык.</p>';
    $("#find-status").textContent = "Результатов " + hits.length;
    query.removeAttribute("aria-activedescendant");
    results.scrollTop = 0;
    markHit(0);
  }
  function chooseItem(n) {
    var item = hits[n];
    if (!item) return;
    finder.close();
    item.action();
  }
  function startSearch() {
    setMenu(false);
    finder.showModal();
    findItems();
    query.focus({preventScroll: true});
    query.select();
  }
  if (window.visualViewport) {
    var fitSearch = function () {
      finder.style.setProperty("--screen-height", window.visualViewport.height + "px");
    };
    fitSearch();
    window.visualViewport.addEventListener("resize", fitSearch);
  }
  $(".find-open").addEventListener("click", startSearch);
  $(".find-close").addEventListener("click", function () { finder.close(); });
  finder.addEventListener("click", function (e) {
    if (e.target === finder) finder.close();
    var hit = e.target.closest("[data-hit]");
    if (hit) chooseItem(+hit.dataset.hit);
  });
  query.addEventListener("input", findItems);
  query.addEventListener("keydown", function (e) {
    if (e.isComposing) return;
    if (e.key === "Escape") { e.preventDefault(); finder.close(); }
    else if (e.key === "Enter") { e.preventDefault(); chooseItem(selected); }
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      markHit(selected + (e.key === "ArrowUp" ? -1 : 1));
    }
  });
  document.addEventListener("keydown", function (e) {
    if (isOpen() || lbOpen() || finder.open || e.altKey || e.isComposing ||
        e.target.closest("input,textarea,select,[contenteditable]")) return;
    if (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.code === "KeyK")) {
      e.preventDefault();
      startSearch();
    }
  });

  /* ================= COPYING ================= */
  var notice = $("#feedback"), noticeTimer;
  var linkIcon = svg("M9 15l6-6M10 6l1-1a5 5 0 0 1 7 7l-2 2M14 18l-1 1a5 5 0 0 1-7-7l2-2");
  var copyIcon = svg("M9 9h11v12H9zM15 6V3H4v12h2");
  $$(".copy-link").forEach(function (el) { el.innerHTML = linkIcon; });
  $$('.foot-contacts a[href^="mailto:"],.foot-contacts a[href^="tel:"]').forEach(function (link) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-contact";
    btn.dataset.copy = "contact";
    btn.title = link.protocol === "tel:" ? "Скопировать номер телефона" : "Скопировать адрес почты";
    btn.setAttribute("aria-label", btn.title);
    btn.innerHTML = copyIcon;
    link.after(btn);
  });
  function copyText(value, message) {
    function fallback() {
      var previous = document.activeElement;
      var field = document.createElement("textarea");
      field.value = value;
      field.readOnly = true;
      field.style.cssText = "position:fixed;left:0;top:0;opacity:0";
      document.body.appendChild(field);
      field.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      field.remove();
      previous.focus({preventScroll:true});
      if (ok) done();
      else window.prompt("Скопируйте текст", value);
    }
    function done() {
      clearTimeout(noticeTimer);
      notice.textContent = message;
      noticeTimer = setTimeout(function () { notice.textContent = ""; }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(value).then(done, fallback);
    else fallback();
  }
  document.addEventListener("click", function (e) {
    var button = e.target.closest("[data-copy]");
    if (!button) return;
    if (button.dataset.copy === "contact") {
      var link = button.previousElementSibling;
      copyText(link.getAttribute("href").split(":")[1], link.protocol === "tel:" ? "Номер скопирован" : "Почта скопирована");
    } else {
      var hash = button.dataset.copy === "case" ? caseHash() : certHash(order[lbIdx]);
      copyText(SITE.url + "/" + hash, "Ссылка скопирована");
    }
  });

  /* ================= DEEP LINK ================= */
  function followLink() {
    if (finder.open) finder.close();
    var route = parseHash();
    var cert = order.findIndex(function (c) { return certHash(c) === location.hash; });
    if (!route) hideModal();
    if (cert < 0) closeCert(true);
    if (route) openCase(route.id, route.tab, "history", route.page);
    else if (cert >= 0) openCert(cert, "history");
  }
  window.addEventListener("popstate", followLink);
  followLink();

  // Winter decorations are independent of project navigation and document links.
  function setupWinter() {
    var control = $("#winter-toggle");
    var scene = $(".winter-scene");
    var snow = $(".snow");
    var preference = "portfolio.winter";
    var media = reduced;
    var enabled = null;
    try { enabled = localStorage.getItem(preference); } catch (e) {}

    var star = $(".tree-star");
    var canvas = $(".fireworks");
    var frame, timer;

    // Draw only while the visitor is playing the firework sequence.
    function clearShow() {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      canvas.hidden = true;
    }
    function celebrate() {
      if (!canvas.hidden || scene.hidden) return;
      var ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvas.hidden = false;
      var w = canvas.clientWidth, h = canvas.clientHeight;
      var scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * scale; canvas.height = h * scale;
      ctx.scale(scale, scale);

      // The canvas covers only the sky. Stagger the bursts around the moon.
      var narrow = window.matchMedia("(max-width:760px)").matches;
      var shells = [
        { x: narrow ? .17 : .15, y: .49, size: .30, color: "#ffd26e", delay: 0 },
        { x: narrow ? .79 : .82, y: .34, size: .23, color: "#83fbed", delay: .49 },
        { x: narrow ? .36 : .48, y: .32, size: .27, color: "#ff9b80", delay: 1.08 }
      ];
      var start = performance.now();
      function draw(now) {
        var time = (now - start) / 1000;
        ctx.clearRect(0, 0, w, h);
        ctx.lineCap = "round";
        ctx.globalCompositeOperation = "lighter";
        shells.forEach(function (shell) {
          var t = media.matches ? .55 : time - shell.delay;
          if (t <= 0 || t >= 1.95) return;
          var x = shell.x * w, y = shell.y * h;
          var reach = shell.size * Math.min(h, w * .51);
          var radius = reach * (1 - Math.exp(-3.3 * t));
          var fall = t * t * reach * .29;
          var fade = Math.min(1, (1.95 - t) * .79);
          var glow = ctx.createRadialGradient(x, y, 0, x, y, reach);
          glow.addColorStop(0, shell.color);
          glow.addColorStop(1, "transparent");
          ctx.globalAlpha = .5 * Math.exp(-2.8 * t);
          ctx.fillStyle = glow;
          ctx.fillRect(x - reach, y - reach, reach * 2, reach * 2);
          for (var ray = 0; ray < 52; ray++) {
            var angle = ray * Math.PI * 2 / 52 + .027 * Math.sin(ray * 7);
            var length = (ray % 2 ? .64 : 1) * (.93 + .14 * Math.cos(ray * 4.3));
            var dx = Math.cos(angle) * radius * length;
            var dy = Math.sin(angle) * radius * length;
            var tail = .16 + .8 * (1 - Math.exp(-1.6 * t));
            ctx.globalAlpha = fade * .88;
            ctx.beginPath();
            ctx.moveTo(x + dx * tail, y + dy * tail + fall * tail);
            ctx.quadraticCurveTo(x + dx * (.5 + tail / 2), y + dy * (.5 + tail / 2) + fall * tail, x + dx, y + dy + fall);
            ctx.strokeStyle = ray % 2 ? "#ffeac1" : shell.color;
            ctx.lineWidth = h > 180 ? 1.4 : .95;
            ctx.stroke();
            ctx.globalAlpha = fade * (.74 + .26 * Math.cos(ray * 5 + t * 9));
            ctx.fillStyle = "#fffee8";
            ctx.beginPath();
            ctx.arc(x + dx, y + dy + fall, h > 180 ? 1.55 : 1.1, 0, 2 * Math.PI);
            ctx.fill();
            ctx.fillStyle = shell.color;
            ctx.fillRect(x + dx * .65, y + dy * .65 + fall * .85, 1.5, 1.5);
          }
        });
        if (media.matches) timer = setTimeout(clearShow, 3000);
        else if (time < 3.1) frame = requestAnimationFrame(draw);
        else clearShow();
      }
      draw(start);
    }
    star.addEventListener("click", celebrate);

    var onScreen = true;
    function syncMotion() {
      var paused = !onScreen || document.hidden;
      scene.classList.toggle("paused", paused);
      if (paused || scene.hidden || media.matches) clearShow();
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
        syncMotion();
      }).observe($(".night"));
    }

    function updateSeason() {
      var month = new Date().getMonth();
      var inSeason = month === 11 || month < 2;
      var winter = enabled === "on" || (inSeason && enabled !== "off");
      control.hidden = false;
      scene.hidden = !winter;
      document.body.classList.toggle("festive", winter);
      syncMotion();
      $(".night").classList.toggle("winter", winter);
      control.setAttribute("aria-pressed", String(winter));
      control.title = winter ? "Выключить зимнее оформление" : "Включить зимнее оформление";
      $("#year").textContent = new Date().getFullYear();
      if (!winter || media.matches || snow.childElementCount) return;
      var flakes = document.createDocumentFragment();
      for (var i = 0; i < 78; i++) {
        var flake = document.createElement("i");
        var crystal = i % 9 === 1;
        var size = 1.3 + Math.random() * 4.2;
        var duration = crystal ? 19 + Math.random() * 6 : 21 - size * 2.3;
        if (crystal) flake.className = "crystal";
        flake.style.left = ((i * 61.8) % 100) + "%";
        flake.style.width = (crystal ? 10 + size * 1.35 : size) + "px";
        flake.style.opacity = 0.28 + Math.random() * 0.57;
        flake.style.animationDuration = duration + "s";
        flake.style.animationDelay = -(duration * Math.random()) + "s";
        flake.style.setProperty("--drift", (Math.random() * 78 - 39) + "px");
        flakes.appendChild(flake);
      }
      snow.appendChild(flakes);
    }
    control.addEventListener("click", function () {
      enabled = scene.hidden ? "on" : "off";
      try { localStorage.setItem(preference, enabled); } catch (e) {}
      updateSeason();
    });
    updateSeason();
    if (media.addEventListener) media.addEventListener("change", updateSeason);
    window.addEventListener("pageshow", updateSeason);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) syncMotion();
      else updateSeason();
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
