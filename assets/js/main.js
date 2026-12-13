/* Renders content.js into the page and runs the interactions.
   Plain JavaScript, no dependencies. */
(function () {
  "use strict";

  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICON = {
    github: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  };

  /* Tech labels that have a logo in assets/img/icons.svg: [icon id, brand colour shown on hover]. */
  const TECH = {"Python":["python","#3776AB"],"PyTorch":["pytorch","#EE4C2C"],"C":["c","#A8B9CC"],"C++":["cplusplus","#00599C"],"C++ toolchain":["cplusplus","#00599C"],"PostgreSQL":["postgresql","#4169E1"],"pgvector":["postgresql","#4169E1"],"Docker":["docker","#6172FF"],"Kubernetes":["kubernetes","#326CE5"],"Helm":["helm",""],"Cloud Run":["googlecloud","#4285F4"],"Google Cloud Run":["googlecloud","#4285F4"],"Vertex AI Search":["googlecloud","#4285F4"],"Google ADK":["googlecloud","#4285F4"],"Firestore":["firebase","#DD2C00"],"FastAPI":["fastapi","#009688"],"Flask":["flask","#3BABC3"],"Redis":["redis","#FF4438"],"SQLite":["sqlite",""],"Grafana":["grafana","#F46800"],"Prometheus":["prometheus","#E6522C"],"GitHub Actions":["githubactions","#2088FF"],"Linux":["linux","#FCC624"],"Bash":["gnubash","#4EAA25"],"JavaScript":["javascript","#F7DF1E"],"OCaml":["ocaml","#EC6813"],"Claude":["claude","#D97757"],"Claude API":["claude","#D97757"],"Gemini":["googlegemini","#8E75B2"],"Gemini Live API":["googlegemini","#8E75B2"],"Gemini TTS":["googlegemini","#8E75B2"],"Next.js":["nextdotjs",""],"DuckDB":["duckdb",""],"Splunk":["splunk",""],"Ansible AWX":["ansible","#EE0000"],"scikit-learn":["scikitlearn","#F7931E"],"LaTeX":["latex","#008080"],"FFmpeg":["ffmpeg","#007808"],"Java":["openjdk",""],"AWS":["amazonwebservices","#FF9900"],"Azure":["microsoftazure","#0078D4"],"Optuna":["optuna",""],"TimescaleDB":["timescale","#FDB515"],"Stripe":["stripe","#635BFF"],"CUDA":["nvidia","#76B900"],"MLX":["apple",""]};
  const techItem = (label, tag = "li") => {
    const t = TECH[label];
    if (!t) return `<${tag}>${esc(label)}</${tag}>`;
    const brand = t[1] ? ` style="--brand:${t[1]}"` : "";
    return `<${tag} class="has-ico"${brand}><svg class="ti" aria-hidden="true"><use href="assets/img/icons.svg#i-${t[0]}"></use></svg>${esc(label)}</${tag}>`;
  };

  const isGitHub = (url) => /github\.com/.test(url);
  const linkBtn = (l, solid) =>
    `<a class="link-btn${solid ? " solid" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener">${isGitHub(l.url) ? ICON.github : ""}${esc(l.label)} <span class="arrow" aria-hidden="true">↗</span></a>`;
  const privateBadge = () => `<span class="badge">${ICON.lock}Private repo</span>`;

  /* ---------- media helpers ---------- */
  function coverHTML(p, { eager = false, inCard = false } = {}) {
    const c = p.cover || { type: "none" };
    if (c.type === "video") {
      return `<video muted loop playsinline preload="${eager ? "metadata" : "none"}" poster="${esc(c.poster)}" aria-label="${esc(c.alt)}" data-autoplay><source src="${esc(c.src)}" type="video/mp4"></video>`;
    }
    if (c.type === "image") {
      return `<img src="${esc(c.src)}" alt="${esc(c.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${c.contain ? ' class="contain"' : ""}${c.position ? ` style="object-position:${esc(c.position)}"` : ""}>`;
    }
    const glyph = c.glyph || p.title.slice(0, 2);
    return `<div class="gen" style="--a:${esc(c.accent || "#7aa2ff")}" ${inCard ? 'aria-hidden="true"' : ""}><span>${esc(glyph)}</span></div>`;
  }

  /* ---------- hero ---------- */
  function renderHero() {
    $('[data-hero="kicker"]').textContent = S.hero.kicker;
    $('[data-hero="intro"]').textContent = S.hero.intro;
    $('[data-hero="stats"]').innerHTML = S.hero.stats
      .map((s) => `<li><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`)
      .join("");

    const line = $('[data-hero="line"]');
    const full = S.hero.tokens.join("");
    line.setAttribute("aria-label", full);
    line.innerHTML =
      S.hero.tokens
        .map((t) => {
          const cls = S.hero.longShot.includes(t) ? " long" : S.hero.unsure.includes(t) ? " unsure" : "";
          return `<span class="tok${cls}" aria-hidden="true">${esc(t)}</span>`;
        })
        .join("") + '<span class="caret" aria-hidden="true"></span>';

    const toks = $$(".tok", line);
    if (reduceMotion) { toks.forEach((t) => t.classList.add("on")); return; }
    let i = 0;
    const step = () => {
      if (i >= toks.length) { setTimeout(() => $(".caret", line)?.remove(), 4000); return; }
      toks[i++].classList.add("on");
      // A pause that feels like sampling: longer before an unsure word.
      const next = toks[i];
      const wait = next && (next.classList.contains("unsure") || next.classList.contains("long")) ? 340 : 70 + Math.random() * 110;
      setTimeout(step, wait);
    };
    setTimeout(step, 700);
  }

  /* ---------- projects ---------- */
  function renderFeatured() {
    const list = S.projects.filter((p) => p.featured);
    $('[data-list="featured"]').innerHTML = list
      .map((p, i) => {
        const links = (p.links || []).map((l, j) => linkBtn(l, j === 0)).join("");
        const stats = (p.highlights || []).slice(0, 3)
          .map((h) => `<div><strong>${esc(h.value)}</strong><span>${esc(h.label)}</span></div>`).join("");
        return `
        <article class="feature reveal" aria-labelledby="f-${esc(p.id)}">
          <button class="feature-media" type="button" data-open="${esc(p.id)}" aria-label="Open details for ${esc(p.title)}" data-tilt>
            ${coverHTML(p, { eager: i === 0 })}
            <span class="media-hint" aria-hidden="true">↗</span>
          </button>
          <div class="feature-text">
            <p class="feature-num"><span>${String(i + 1).padStart(2, "0")}</span><span class="kind">${esc(p.kind)} · ${esc(p.year)}</span></p>
            <h3 id="f-${esc(p.id)}">${esc(p.title)}</h3>
            <p class="tagline">${esc(p.tagline)}</p>
            <p class="summary">${esc(p.summary)}</p>
            <div class="mini-stats">${stats}</div>
            <ul class="stack" aria-label="Built with">${p.stack.slice(0, 6).map((s) => techItem(s)).join("")}</ul>
            <div class="row-links">
              <button class="link-btn${links ? "" : " solid"}" type="button" data-open="${esc(p.id)}">Read the full story</button>
              ${links}
              ${p.private ? privateBadge() : ""}
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderGrid() {
    const list = S.projects.filter((p) => !p.featured);
    $('[data-list="projects"]').innerHTML = list
      .map((p, i) => {
        const gh = (p.links || []).find((l) => isGitHub(l.url));
        const live = (p.links || []).find((l) => !isGitHub(l.url));
        return `
        <li class="card reveal" style="--d:${(i % 3) * 0.08}s" data-filters="${esc((p.filters || []).join(" "))}">
          <div class="card-cover">${coverHTML(p, { inCard: true })}</div>
          <div class="card-body">
            <p class="card-meta mono"><span>${esc(p.kind)}</span><span>${esc(p.year)}</span></p>
            <h4><button type="button" data-open="${esc(p.id)}">${esc(p.title)}</button></h4>
            <p>${esc(p.summary)}</p>
            <ul class="stack" aria-label="Built with">${p.stack.slice(0, 4).map((s) => techItem(s)).join("")}</ul>
            <div class="card-foot">
              <span class="open">Details <i>→</i></span>
              <span style="display:flex;gap:.4rem;align-items:center">
                ${p.private ? privateBadge() : ""}
                ${live ? `<a class="icon-link" href="${esc(live.url)}" target="_blank" rel="noopener" aria-label="${esc(live.label)} for ${esc(p.title)}">↗</a>` : ""}
                ${gh ? `<a class="icon-link" href="${esc(gh.url)}" target="_blank" rel="noopener" aria-label="${esc(p.title)} on GitHub">${ICON.github}</a>` : ""}
              </span>
            </div>
          </div>
        </li>`;
      })
      .join("");
  }

  function renderFilters() {
    const wrap = $('[data-list="filters"]');
    wrap.innerHTML = S.filters
      .map((f, i) => `<button type="button" data-filter="${esc(f.id)}" aria-pressed="${i === 0}">${esc(f.label)}</button>`)
      .join("");
    wrap.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-filter]");
      if (!b) return;
      const id = b.dataset.filter;
      $$("button", wrap).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      $$(".grid .card").forEach((card) => {
        const show = id === "all" || card.dataset.filters.split(" ").includes(id);
        card.classList.toggle("is-hidden", !show);
        if (show && !reduceMotion) {
          card.animate([{ opacity: 0, transform: "translateY(12px) scale(.98)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "cubic-bezier(.2,.7,.2,1)" });
        }
      });
    });
  }

  /* ---------- other sections ---------- */
  function renderAbout() {
    $('[data-list="about"]').innerHTML = S.about.map((p, i) => `<p class="reveal" style="--d:${i * 0.08}s">${esc(p)}</p>`).join("");
    $('[data-list="facts"]').innerHTML = S.aboutFacts
      .map((f) => `<div${f.logo ? ' class="has-logo"' : ""}>${f.logo ? `<img class="fact-logo" src="${esc(f.logo)}" alt="${esc(f.logoAlt || "")}" width="56" height="56" loading="lazy">` : ""}<dt>${esc(f.label)}</dt><dd>${esc(f.value)}${f.sub ? `<span class="fact-sub">${esc(f.sub)}</span>` : ""}</dd></div>`)
      .join("");
  }

  function renderExperience() {
    $('[data-list="experience"]').innerHTML = S.experience
      .map((j) => `
      <li class="job reveal">
        <div class="job-card">
          <div class="job-top">${j.logo ? `<img class="job-logo" src="${esc(j.logo)}" alt="" width="52" height="52" loading="lazy">` : ""}<h3>${esc(j.title)}</h3><span class="when mono">${esc(j.when)}</span></div>
          <p class="org">${esc(j.org)}${j.where ? ` · <span style="color:var(--muted)">${esc(j.where)}</span>` : ""}</p>
          ${j.summary ? `<p class="summary">${esc(j.summary)}</p>` : ""}
          ${j.points.length ? `<ul class="points">${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${j.learned ? `<p class="learned"><b>What I learned</b>${esc(j.learned)}</p>` : ""}
          ${j.tools.length ? `<ul class="stack" aria-label="Tools">${j.tools.map((t) => techItem(t)).join("")}</ul>` : ""}
        </div>
      </li>`)
      .join("");
  }

  function renderSkills() {
    const all = S.skills.flatMap((g) => g.items);
    const row = all.map((s) => `<span>${esc(s)}</span>`).join("");
    $('[data-list="skills"]').innerHTML = `
      <div class="marquee reveal" aria-hidden="true"><div class="marquee-track">${row}${row}</div></div>
      <div class="skill-groups">
        ${S.skills.map((g, i) => `
          <div class="skill-group reveal" style="--d:${(i % 3) * 0.08}s">
            <h3>${esc(g.group)}</h3>
            <ul class="chips">${g.items.map((s) => techItem(s)).join("")}</ul>
          </div>`).join("")}
      </div>`;
  }

  function renderAchievements() {
    $('[data-list="achievements"]').innerHTML = S.achievements
      .map((a, i) => `<li class="ach reveal" style="--d:${(i % 4) * 0.07}s"><strong>${esc(a.value)}</strong><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></li>`)
      .join("");
  }

  function renderContact() {
    $('[data-contact="heading"]').textContent = S.contact.heading;
    $('[data-contact="text"]').textContent = S.contact.text;
    const email = $('[data-contact="email"]');
    email.href = "mailto:" + S.email;
    email.textContent = S.email;
    $('[data-contact="socials"]').innerHTML = [
      `<li><a class="link-btn solid" href="mailto:${esc(S.email)}">${ICON.mail} Email</a></li>`,
      `<li><a class="link-btn" href="${esc(S.links.github)}" target="_blank" rel="noopener">${ICON.github} GitHub <span class="arrow" aria-hidden="true">↗</span></a></li>`,
      `<li><a class="link-btn" href="${esc(S.links.linkedin)}" target="_blank" rel="noopener">${ICON.linkedin} LinkedIn <span class="arrow" aria-hidden="true">↗</span></a></li>`,
    ].join("");
    const out = $(".copied");
    $("[data-copy]").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(S.email); out.textContent = "Copied"; }
      catch { out.textContent = "Press Ctrl+C"; }
      setTimeout(() => (out.textContent = ""), 2200);
    });
    $("[data-year]").textContent = new Date().getFullYear();
  }

  /* ---------- project detail dialog ---------- */
  const dialog = $("#detail");
  const article = $("[data-detail]", dialog);
  let lastFocus = null;
  let pushedHash = false;

  function slidesFor(p) {
    const slides = [];
    if (p.intro) slides.push(p.intro);
    if (p.cover && p.cover.type === "video") slides.push({ type: "video", src: p.cover.src, poster: p.cover.poster, alt: p.cover.alt, caption: p.tagline });
    (p.gallery || []).forEach((g) => slides.push({ type: "image", ...g }));
    return slides;
  }

  function slideHTML(s) {
    if (s.type === "video") return `<video src="${esc(s.src)}" poster="${esc(s.poster)}" muted loop playsinline ${reduceMotion ? "controls" : "autoplay"} aria-label="${esc(s.alt)}"></video>`;
    return `<img src="${esc(s.src)}" alt="${esc(s.alt)}" decoding="async">`;
  }

  function renderDetail(p) {
    const slides = slidesFor(p);
    const thumbs = slides.length > 1
      ? `<div class="d-thumbs" role="group" aria-label="Choose an image">${slides
          .map((s, i) => `<button type="button" data-slide="${i}" aria-label="Show image ${i + 1} of ${slides.length}" aria-current="${i === 0}"><img src="${esc(s.type === "video" ? s.poster : s.src)}" alt="" loading="lazy"></button>`)
          .join("")}</div>`
      : "";
    const stage = slides.length
      ? `<div class="d-stage"><div class="d-main">${slideHTML(slides[0])}</div><p class="d-caption">${esc(slides[0].caption || "")}</p>${thumbs}</div>`
      : `<div class="d-stage"><div class="d-main">${coverHTML(p)}</div></div>`;
    const highlights = (p.highlights || []).length
      ? `<h3>In numbers</h3><div class="d-highlights">${p.highlights.map((h) => `<div><strong>${esc(h.value)}</strong><span>${esc(h.label)}</span></div>`).join("")}</div>`
      : "";
    const links = (p.links || []).map((l, i) => linkBtn(l, i === 0)).join("");

    article.innerHTML = `
      <header class="d-head">
        <p class="feature-num"><span>${esc(p.kind)}</span><span class="kind">${esc(p.year)}</span>${p.private ? privateBadge() : ""}</p>
        <h2 id="detail-title">${esc(p.title)}</h2>
        <p class="tagline">${esc(p.tagline)}</p>
      </header>
      ${stage}
      <div class="d-body">
        <div>
          ${(p.body || []).map((t) => `<p>${esc(t)}</p>`).join("")}
          ${(p.points || []).length ? `<h3>Details</h3><ul class="d-points">${p.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        </div>
        <aside>
          ${highlights}
          <h3>Built with</h3>
          <ul class="stack">${p.stack.map((s) => techItem(s)).join("")}</ul>
          ${links ? `<h3>Links</h3><div class="d-links">${links}</div>` : p.private ? `<h3>Code</h3><p>The code lives in a private repository. Walkthroughs are available on request.</p>` : ""}
        </aside>
      </div>`;

    const main = $(".d-main", article);
    const cap = $(".d-caption", article);
    $$(".d-thumbs button", article).forEach((b) =>
      b.addEventListener("click", () => {
        const s = slides[+b.dataset.slide];
        main.innerHTML = slideHTML(s);
        cap.textContent = s.caption || "";
        $$(".d-thumbs button", article).forEach((x) => x.setAttribute("aria-current", String(x === b)));
      })
    );
  }

  function openProject(id, { fromClick = false } = {}) {
    const p = S.projects.find((x) => x.id === id);
    if (!p) return;
    if (!dialog.open) lastFocus = document.activeElement;
    renderDetail(p);
    if (!dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    $(".detail-inner", dialog).scrollTop = 0;
    $(".detail-close", dialog).focus();
    if (fromClick) { history.pushState({ project: id }, "", "#/project/" + id); pushedHash = true; }
    document.title = p.title + " · Harsha Vardhan Somisetty";
  }

  function closeDialog({ fromHistory = false } = {}) {
    if (!dialog.open) return;
    const finish = () => {
      dialog.classList.remove("closing");
      dialog.close();
      document.documentElement.style.overflow = "";
      article.innerHTML = "";
      document.title = "Harsha Vardhan Somisetty · Software Engineer";
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    };
    if (!fromHistory) {
      if (pushedHash) { pushedHash = false; history.back(); }
      else history.replaceState(null, "", location.pathname + location.search);
    }
    if (reduceMotion) return finish();
    dialog.classList.add("closing");
    setTimeout(finish, 230);
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (b) { e.preventDefault(); openProject(b.dataset.open, { fromClick: true }); }
  });
  $(".detail-close").addEventListener("click", () => closeDialog());
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); closeDialog(); });
  dialog.addEventListener("click", (e) => { if (e.target === dialog) closeDialog(); });
  window.addEventListener("popstate", () => {
    const m = location.hash.match(/^#\/project\/([\w-]+)/);
    if (m) openProject(m[1]);
    else if (dialog.open) { pushedHash = false; closeDialog({ fromHistory: true }); }
  });

  /* ---------- scroll effects ---------- */
  function setupReveal() {
    const items = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) { items.forEach((x) => x.classList.add("in")); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((x) => io.observe(x));
  }

  function setupHeaderAndProgress() {
    const top = $(".top");
    const bar = $(".progress span");
    let lastY = scrollY, ticking = false;
    const update = () => {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      top.classList.toggle("scrolled", y > 20);
      const menuOpen = $("#nav-list").classList.contains("open");
      top.classList.toggle("hide", !menuOpen && y > 600 && y > lastY + 4);
      if (y < lastY - 4) top.classList.remove("hide");
      lastY = y;
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();

    // Highlight the section in view.
    const links = $$("[data-nav]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    $$("main section[id]").forEach((s) => io.observe(s));
  }

  function setupMenu() {
    const btn = $(".menu-btn");
    const list = $("#nav-list");
    const set = (open) => { btn.setAttribute("aria-expanded", String(open)); list.classList.toggle("open", open); };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    list.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
    document.addEventListener("click", (e) => { if (!e.target.closest(".top nav")) set(false); });
  }

  function setupTheme() {
    const btn = $(".theme-btn");
    const label = () => btn.setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    label();
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch {}
      label();
      field.recolor();
    });
  }

  /* ---------- pointer effects ---------- */
  function setupPointer() {
    if (!finePointer) return;
    let raf = 0, mx = 0, my = 0;
    addEventListener("pointermove", (e) => {
      mx = e.clientX; my = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => {
        document.body.style.setProperty("--mx", mx + "px");
        document.body.style.setProperty("--my", my + "px");
        field.pointer(mx, my);
        raf = 0;
      });
    }, { passive: true });
    document.addEventListener("pointerleave", () => field.pointer(-9999, -9999));

    // Glow that follows the cursor on cards, and a gentle tilt on featured media.
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".card, .feature-media");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--px", x + "px");
      card.style.setProperty("--py", y + "px");
      if (!reduceMotion && card.hasAttribute("data-tilt")) {
        card.style.setProperty("--ry", ((x / r.width - 0.5) * 6).toFixed(2) + "deg");
        card.style.setProperty("--rx", ((0.5 - y / r.height) * 5).toFixed(2) + "deg");
      }
    }, { passive: true });
    document.addEventListener("pointerout", (e) => {
      const card = e.target.closest("[data-tilt]");
      if (card && !card.contains(e.relatedTarget)) { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); }
    });
  }

  /* ---------- videos play only while visible ---------- */
  function setupVideos() {
    const vids = $$("video[data-autoplay]");
    if (reduceMotion) { vids.forEach((v) => v.setAttribute("controls", "")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting) { v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.25 });
    vids.forEach((v) => io.observe(v));
  }

  /* ---------- animated background: a quiet field of dots ---------- */
  const field = (function () {
    const canvas = $("#field");
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = 1, gap = 28, cols = 0, rows = 0;
    let px = -9999, py = -9999, sx = -9999, sy = -9999;
    let rgb = "160,170,200", running = true, last = 0, t = 0;

    function recolor() {
      rgb = getComputedStyle(document.documentElement).getPropertyValue("--dot").trim() || rgb;
      if (reduceMotion) draw(0);
    }
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      gap = w < 700 ? 32 : 28;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / gap) + 1; rows = Math.ceil(h / gap) + 1;
      if (reduceMotion) draw(0);
    }
    function draw(time) {
      ctx.clearRect(0, 0, w, h);
      // Ease the glow toward the pointer so it trails a little.
      sx += (px - sx) * 0.12; sy += (py - sy) * 0.12;
      const R = 170, R2 = R * R;
      const off = (scrollY * 0.15) % gap;
      for (let j = 0; j < rows; j++) {
        const y0 = j * gap - off;
        for (let i = 0; i < cols; i++) {
          const x0 = i * gap;
          const wave = Math.sin(time * 0.0006 + i * 0.35 + j * 0.22) * Math.cos(time * 0.0004 + j * 0.3);
          let a = 0.09 + wave * 0.05;
          let x = x0, y = y0, s = 1.3;
          const dx = x0 - sx, dy = y0 - sy, d2 = dx * dx + dy * dy;
          if (d2 < R2) {
            const k = 1 - Math.sqrt(d2) / R;
            a += k * 0.45; s += k * 1.1;
            x += dx * k * 0.18; y += dy * k * 0.18;
          }
          ctx.fillStyle = `rgba(${rgb},${a.toFixed(3)})`;
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
    }
    function loop(now) {
      if (!running) return;
      if (now - last > 33) { t = now; draw(t); last = now; }   // about 30 fps is plenty
      requestAnimationFrame(loop);
    }
    addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden && !reduceMotion;
      if (running) requestAnimationFrame(loop);
    });
    if (reduceMotion) addEventListener("scroll", () => draw(0), { passive: true });

    resize();
    recolor();
    if (reduceMotion) { running = false; draw(0); } else requestAnimationFrame(loop);

    return { recolor, pointer: (x, y) => { px = x; py = y; if (sx < -9000) { sx = x; sy = y; } } };
  })();

  /* ---------- start ---------- */
  renderHero();
  renderFeatured();
  renderGrid();
  renderFilters();
  renderAbout();
  renderExperience();
  renderSkills();
  renderAchievements();
  renderContact();

  setupReveal();
  setupHeaderAndProgress();
  setupMenu();
  setupTheme();
  setupPointer();
  setupVideos();

  requestAnimationFrame(() => document.documentElement.classList.add("loaded"));

  const m = location.hash.match(/^#\/project\/([\w-]+)/);
  if (m) openProject(m[1]);
})();
