/* ETZOLD GmbH — site script: layout, i18n, animations, gallery, form */
(() => {
  "use strict";
  const LANGS = ["de", "en", "ru", "zh"];
  const OFFER_END = new Date("2026-12-25T23:59:59+01:00");
  const MAX_FILE = 10 * 1024 * 1024;
  const page = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------------- icons ---------------- */
  const ICONS = {
    factory: '<svg viewBox="0 0 48 48"><path d="M8 40V18l10-6v8l10-6v8l10-6v24z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 32h4M24 32h4M34 32h4" stroke="currentColor" stroke-width="2.5"/></svg>',
    cube: '<svg viewBox="0 0 48 48"><path d="M24 6l16 9v18l-16 9-16-9V15z M8 15l16 9 16-9 M24 24v18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    frame: '<svg viewBox="0 0 48 48"><rect x="7" y="9" width="34" height="30" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M7 9l34 30M41 9L7 39M24 9v30" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    stairs: '<svg viewBox="0 0 48 48"><path d="M6 42h8v-7h8v-7h8v-7h8v-7h4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M10 32L40 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>'
  };

  /* ---------------- layout ---------------- */
  const NAV = [
    ["home", "index.html", "nav.home"],
    ["services", "services.html", "nav.services"],
    ["projects", "projects.html", "nav.projects"],
    ["company", "company.html", "nav.company"],
    ["contact", "contact.html", "nav.contact"]
  ];
  const navLinks = NAV.map(([id, href, key]) => `<a href="${href}" data-i18n="${key}"${id === page ? ' class="active" aria-current="page"' : ""}></a>`).join("");

  const header = `
  <div class="scroll-progress" aria-hidden="true"></div>
  <header class="header" id="top">
    <div class="container header__inner">
      <a href="index.html" class="logo" aria-label="ETZOLD GmbH"><img src="img/logo.png" alt="ETZOLD GmbH" width="180" height="50" /></a>
      <nav class="nav" id="nav">${navLinks}</nav>
      <div class="header__actions">
        <div class="lang" role="group" aria-label="Language">${LANGS.map(l => `<button data-lang="${l}">${l === "zh" ? "中文" : l.toUpperCase()}</button>`).join("")}</div>
        <a href="contact.html" class="btn btn--orange btn--sm hide-sm" data-i18n="nav.cta"></a>
        <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
      </div>
    </div>
  </header>`;

  const footer = `
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand">
          <a href="index.html" class="logo logo--light"><img src="img/logo.png" alt="ETZOLD GmbH" /></a>
        </div>
        <div>
          <h4 data-i18n="footer.nav"></h4>
          <ul>${NAV.map(([, h, k]) => `<li><a href="${h}" data-i18n="${k}"></a></li>`).join("")}</ul>
        </div>
        <div>
          <h4 data-i18n="footer.contact"></h4>
          <address>Etzold GmbH<br />Industriring 14<br />04626 Schmölln<br /><span data-i18n="ct.country"></span></address>
          <p><a href="tel:+493449157216">+49 34491 57216</a><br /><a href="mailto:info@etzold-gmbh.de">info@etzold-gmbh.de</a></p>
        </div>
        <div class="footer__cta">
          <h4 data-i18n="footer.ctaT"></h4>
          <a href="contact.html" class="btn btn--orange"><span data-i18n="btn.quote"></span><i class="arrow">→</i></a>
        </div>
      </div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} Etzold GmbH</span>
        <span class="footer__links"><a href="imprint.html" data-i18n="footer.imprint"></a><a href="privacy.html" data-i18n="footer.privacy"></a></span>
      </div>
    </div>
  </footer>
  <div class="toast" id="toast" role="status"></div>`;

  const PARTIALS = {
    process: `
    <section class="section process">
      <div class="process__bg" data-parallax="0.15" style="background-image:url(img/stair-greiz.jpg)" aria-hidden="true"></div>
      <div class="container">
        <div class="section__head reveal">
          <span class="tag tag--light" data-i18n="proc.tag"></span>
          <h2 class="h2" data-i18n="proc.title"></h2>
          <p class="sub" data-i18n="proc.sub"></p>
        </div>
        <ol class="steps">${[1, 2, 3, 4, 5].map(n => `<li class="step reveal"><span class="step__n">0${n}</span><h3 data-i18n="p${n}.t"></h3><p data-i18n="p${n}.p"></p></li>`).join("")}</ol>
      </div>
    </section>`,
    offer: `
    <section class="section offer-wrap">
      <div class="container">
        <div class="offer reveal">
          <div class="offer__bg" style="background-image:url(img/ramp.jpg)" aria-hidden="true"></div>
          <div class="offer__glow" data-parallax="0.1" aria-hidden="true"></div>
          <div class="offer__content">
            <span class="tag tag--orange" data-i18n="offer.tag"></span>
            <h2 class="offer__title" data-i18n="offer.title"></h2>
            <p data-i18n="offer.p1"></p><p data-i18n="offer.p2"></p><p data-i18n="offer.p3"></p>
            <a href="contact.html" class="btn btn--orange btn--lg"><span data-i18n="btn.book"></span><i class="arrow">→</i></a>
            <p class="offer__note" data-i18n="offer.note"></p>
          </div>
          <div class="offer__side">
            <div class="offer__pct">−15<small>%</small></div>
            <p class="offer__until" data-i18n="offer.until"></p>
            <div class="countdown">
              <div><b data-cd="d">00</b><span data-i18n="cd.d"></span></div>
              <div><b data-cd="h">00</b><span data-i18n="cd.h"></span></div>
              <div><b data-cd="m">00</b><span data-i18n="cd.m"></span></div>
              <div><b data-cd="s">00</b><span data-i18n="cd.s"></span></div>
            </div>
          </div>
        </div>
      </div>
    </section>`,
    cta: `
    <section class="section cta-band-wrap">
      <div class="container">
        <div class="cta-band reveal">
          <div class="cta-band__text">
            <h2 class="h2" data-i18n="cta.title"></h2>
            <p class="big" data-i18n="cta.p1"></p>
            <p data-i18n="cta.p3"></p>
          </div>
          <div class="cta-band__btns">
            <a href="contact.html" class="btn btn--orange btn--lg"><span data-i18n="btn.discuss"></span><i class="arrow">→</i></a>
            <a href="contact.html" class="btn btn--dark btn--lg"><span data-i18n="btn.book"></span><i class="arrow">→</i></a>
            <a href="contact.html" class="btn btn--ghost btn--lg"><span data-i18n="btn.quote"></span><i class="arrow">→</i></a>
            <small data-i18n="cta.micro"></small>
          </div>
        </div>
      </div>
    </section>`
  };

  $("#site-header").outerHTML = header;
  $("#site-footer").outerHTML = footer;
  $$("[data-include]").forEach(el => (el.outerHTML = PARTIALS[el.dataset.include] || ""));
  $$("[data-icon]").forEach(el => (el.innerHTML = ICONS[el.dataset.icon] || ""));

  /* ---------------- gallery (projects page) ---------------- */
  const GALLERY = [
    ["plant-hopper.jpg", "industry", "g.hopper", "wide"],
    ["spiral-stair.jpg", "stairs", "g.spiral", "tall"],
    ["bus-side.jpg", "vehicle", "g.busside"],
    ["tank.jpg", "industry", "g.tank"],
    ["railing.jpg", "stairs", "g.railing", "wide"],
    ["bus-frame.jpg", "vehicle", "g.busframe"],
    ["gate.jpg", "gates", "g.gate", "wide"],
    ["pump-frame.jpg", "industry", "g.pump"],
    ["stair-leipzig.jpg", "stairs", "g.leipzig"],
    ["bending.jpg", "vehicle", "g.bending"],
    ["stair-zwenkau.jpg", "stairs", "g.zwenkau", "wide"],
    ["pump-frame-2.jpg", "industry", "g.beam"],
    ["stair-greiz.jpg", "stairs", "g.greiz"],
    ["ramp.jpg", "stairs", "g.ramp"]
  ];
  const gallery = $("#gallery");
  if (gallery) {
    gallery.innerHTML = GALLERY.map(([img, cat, key, size], i) => `
      <button class="g-item reveal ${size ? "g-item--" + size : ""}" data-cat="${cat}" data-idx="${i}">
        <img src="img/${img}" alt="" loading="lazy" />
        <span class="g-item__cap"><b data-i18n="flt.${cat}"></b><span data-i18n="${key}"></span></span>
        <span class="g-item__zoom">＋</span>
      </button>`).join("");
  }

  /* ---------------- i18n ---------------- */
  const dict = window.I18N;
  let lang = (() => {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    try { const s = localStorage.getItem("etzold-lang"); if (LANGS.includes(s)) return s; } catch (e) {}
    const n = (navigator.language || "de").slice(0, 2).toLowerCase();
    return LANGS.includes(n) ? n : "de";
  })();
  const t = k => (dict[lang] && dict[lang][k] !== undefined ? dict[lang][k] : dict.de[k] ?? "");

  function applyLang(l) {
    lang = l;
    try { localStorage.setItem("etzold-lang", l); } catch (e) {}
    document.documentElement.lang = l;
    $$("[data-i18n]").forEach(el => {
      const v = t(el.dataset.i18n);
      if (el.tagName === "OPTION") { el.textContent = v; if (el.value !== "" || !el.hasAttribute("value")) el.value = v; }
      else el.innerHTML = v;
    });
    $$("[data-i18n-list]").forEach(el => {
      const arr = t(el.dataset.i18nList) || [];
      el.innerHTML = arr.map(x => `<li>${x}</li>`).join("");
      observeList(el);
    });
    $$("[data-marquee]").forEach(el => {
      const items = (t("marquee") || []).map(x => `<span>${x}</span>`).join("");
      el.innerHTML = items + items;
    });
    const b = document.body;
    if (b.dataset.title) document.title = t(b.dataset.title);
    if (b.dataset.desc) { const m = $('meta[name="description"]'); if (m) m.content = t(b.dataset.desc); }
    $$(".lang button").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === l));
    const fl = $("#fLang"); if (fl) fl.value = l.toUpperCase();
    updateCountdown();
  }
  document.addEventListener("click", e => {
    const btn = e.target.closest(".lang button");
    if (btn) applyLang(btn.dataset.lang);
  });

  /* ---------------- header / menu ---------------- */
  const headerEl = $(".header"), burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.classList.remove("open"); } });

  /* ---------------- reveal ---------------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  function stagger(els) {
    const groups = new Map();
    els.forEach(el => { const p = el.parentElement; groups.set(p, (groups.get(p) || 0) + 1); el.style.setProperty("--d", ((groups.get(p) - 1) % 6) * 0.09 + "s"); });
  }
  const reveals = $$(".reveal"); stagger(reveals); reveals.forEach(el => io.observe(el));
  function observeList(ul) {
    [...ul.children].forEach((li, i) => { li.style.transitionDelay = i * 0.06 + "s"; io.observe(li); });
  }

  /* ---------------- counters ---------------- */
  const cio = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, t0 = performance.now();
      const tick = now => { const p = Math.min((now - t0) / 1600, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick); cio.unobserve(el);
    });
  });
  $$("[data-count]").forEach(el => cio.observe(el));

  /* ---------------- scroll effects: parallax, progress, timeline ---------------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const par = $$("[data-parallax]"), parImg = $$("[data-parallax-img]");
  const progress = $(".scroll-progress"), tlEl = $("#timeline"), tlFill = $("#timelineFill");
  let ticking = false;
  function onScroll() {
    const y = scrollY, vh = innerHeight;
    headerEl.classList.toggle("is-scrolled", y > 30);
    const max = document.documentElement.scrollHeight - vh;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (!reduce) {
      par.forEach(el => { el.style.transform = `translate3d(0, ${y * +el.dataset.parallax}px, 0)`; });
      parImg.forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const c = (r.top + r.height / 2 - vh / 2) * +el.dataset.parallaxImg;
        el.style.transform = `translate3d(0, ${c - r.height * 0.07}px, 0) scale(1.02)`;
      });
    }
    if (tlEl && tlFill) {
      const r = tlEl.getBoundingClientRect();
      const p = Math.min(Math.max((vh * 0.6 - r.top) / r.height, 0), 1);
      tlFill.style.height = p * 100 + "%";
    }
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  addEventListener("resize", onScroll);

  /* ---------------- hover glow on cards ---------------- */
  document.addEventListener("pointermove", e => {
    const c = e.target.closest(".card, .ch, .svc__body");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  });

  /* ---------------- countdown ---------------- */
  let cdTimer;
  function updateCountdown() {
    const els = $$("[data-cd]");
    if (!els.length) return;
    const diff = OFFER_END - new Date();
    if (diff <= 0) {
      $$(".countdown").forEach(c => (c.outerHTML = `<p class="offer__until">${t("offer.over")}</p>`));
      clearInterval(cdTimer); return;
    }
    const v = { d: Math.floor(diff / 864e5), h: Math.floor(diff / 36e5) % 24, m: Math.floor(diff / 6e4) % 60, s: Math.floor(diff / 1e3) % 60 };
    els.forEach(el => (el.textContent = String(v[el.dataset.cd]).padStart(2, "0")));
  }
  cdTimer = setInterval(updateCountdown, 1000);

  /* ---------------- gallery filter + lightbox ---------------- */
  if (gallery) {
    const items = $$(".g-item", gallery);
    const setFilter = f => {
      $$("#filters button").forEach(b => b.classList.toggle("active", b.dataset.filter === f));
      items.forEach(it => it.classList.toggle("is-hidden", f !== "all" && it.dataset.cat !== f));
    };
    $("#filters").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      setFilter(b.dataset.filter);
      history.replaceState(null, "", b.dataset.filter === "all" ? location.pathname : "#" + b.dataset.filter);
    });
    const h = location.hash.slice(1);
    if (["industry", "vehicle", "stairs", "gates"].includes(h)) setFilter(h);

    const lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
    let cur = 0;
    const visible = () => items.filter(i => !i.classList.contains("is-hidden"));
    const show = idx => {
      const v = visible(); cur = (idx + v.length) % v.length;
      const [img, , key] = GALLERY[+v[cur].dataset.idx];
      lbImg.src = "img/" + img; lbCap.textContent = t(key);
    };
    gallery.addEventListener("click", e => {
      const it = e.target.closest(".g-item"); if (!it) return;
      show(visible().indexOf(it)); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    });
    const close = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
    $(".lightbox__close", lb).onclick = close;
    $(".lightbox__prev", lb).onclick = () => show(cur - 1);
    $(".lightbox__next", lb).onclick = () => show(cur + 1);
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    addEventListener("keydown", e => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  /* ---------------- toast ---------------- */
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 6000);
  }

  /* ---------------- form (FormSubmit → i.korchagin@me.com) ---------------- */
  const form = $("#leadForm");
  if (form) {
    const file = $("#fFile"), drop = $("#fileDrop"), fname = $("#fileName"), msg = $("#formMsg");
    file.addEventListener("change", () => {
      const f = file.files[0];
      drop.classList.toggle("has-file", !!f);
      fname.textContent = f ? `${f.name} · ${(f.size / 1048576).toFixed(1)} MB` : t("f.fileHint");
    });
    ["dragenter", "dragover"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("drag"); }));
    ["dragleave", "drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("drag"); }));
    drop.addEventListener("drop", e => { if (e.dataTransfer.files.length) { file.files = e.dataTransfer.files; file.dispatchEvent(new Event("change")); } });

    form.addEventListener("submit", e => {
      let ok = true;
      $$("[required]", form).forEach(el => {
        const wrap = el.closest(".field, .consent");
        const valid = el.type === "checkbox" ? el.checked : el.checkValidity() && el.value.trim() !== "";
        wrap && wrap.classList.toggle("invalid", !valid);
        if (!valid) ok = false;
      });
      msg.className = "form__msg"; msg.textContent = "";
      if (file.files[0] && file.files[0].size > MAX_FILE) { ok = false; msg.textContent = t("f.big"); msg.classList.add("err"); }
      else if (!ok) { msg.textContent = t("f.invalid"); msg.classList.add("err"); }
      if (!ok) { e.preventDefault(); return; }
      if (/^https?:$/.test(location.protocol)) {
        const u = new URL(location.href); u.search = "?sent=1"; u.hash = "form";
        $("#fNext").value = u.href;
      } else $("#fNext").remove();
      const type = $("#fType").value;
      $("#fSubject").value = `Anfrage (${lang.toUpperCase()}): ${type} — Etzold GmbH`;
      const btn = $("#fBtn"); btn.classList.add("loading"); btn.querySelector("span").textContent = t("f.sending");
    });
    form.addEventListener("input", e => { const w = e.target.closest(".field, .consent"); if (w) w.classList.remove("invalid"); });
  }

  /* ---------------- init ---------------- */
  applyLang(lang);
  onScroll();
  if (new URLSearchParams(location.search).get("sent") === "1") {
    setTimeout(() => toast(t("f.success")), 400);
    history.replaceState(null, "", location.pathname + location.hash);
  }
})();
