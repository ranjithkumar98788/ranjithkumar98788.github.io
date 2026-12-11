/* Builds the page from data.js and adds the animations.
   You normally never need to edit this file. */
{
  const P = window.PORTFOLIO || {};
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = u => /^(https?:|mailto:|tel:|assets\/|\.\/)/i.test(u || "") ? u : "#";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const icon = {
    mail: '<svg viewBox="0 0 24 24"><path d="M2 5h20v14H2zm2 2v.5l8 5 8-5V7zm16 2.8-8 5-8-5V17h16z"/></svg>',
    in: '<svg viewBox="0 0 24 24"><path d="M4 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM2 9h4v12H2zm7 0h4v1.7c.6-1 1.9-2 4-2 4 0 5 2.6 5 6V21h-4v-5.6c0-1.6-.1-3.4-2.2-3.4S13 13.6 13 15.3V21H9z"/></svg>',
    gh: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M6 2h8l6 6v14H6zm7 1.5V9h5.5zM9 13h8v2H9zm0 4h8v2H9z"/></svg>',
    tel: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>'
  };
  const pill = (href, label, ic, main, ext) =>
    `<a class="pill${main ? " main" : ""}" href="${esc(url(href))}"${ext ? ' target="_blank" rel="noopener"' : ""}>${icon[ic]}${esc(label)}</a>`;
  const buttons = () => [
    P.email && pill("mailto:" + P.email, "Email me", "mail", true),
    P.resumeFile && pill(P.resumeFile, "Resume", "doc", false, true),
    P.linkedin && pill(P.linkedin, "LinkedIn", "in", false, true),
    P.github && pill(P.github, "GitHub", "gh", false, true),
    P.phone && pill("tel:" + P.phone.replace(/[^+\d]/g, ""), P.phone, "tel")
  ].filter(Boolean).join("");
  const text = (id, v) => { const el = $(id); if (el) { if (v) el.textContent = v; else el.hidden = true; } };
  const tags = a => (a || []).map(t => `<span class="tag">${esc(t)}</span>`).join("");

  /* ---------- hero ---------- */
  document.title = `${P.name} · ${P.role}`;
  const hl = esc(P.headline || "");
  const words = hl.split(" ");
  $("headline").innerHTML = words.length > 2
    ? words.slice(0, -2).join(" ") + " <em>" + words.slice(-2).join(" ") + "</em>" : hl;
  text("name", P.name); text("role", P.role); text("tagline", P.tagline);
  text("avail", P.availability);
  text("loc", P.location ? "Based in " + P.location + ", USA" : "");
  $("logo").textContent = (P.name || "").split(/\s+/).map(w => w[0]).join("").slice(0, 3).toUpperCase();
  if (P.photo) $("photo").src = P.photo; else $("portrait").hidden = true;
  if (P.resumeFile) $("bar-resume").href = P.resumeFile; else $("bar-resume").hidden = true;
  $("cta").innerHTML = buttons();
  $("cta2").innerHTML = buttons();
  $("addr").textContent = [P.email, P.phone].filter(Boolean).join("  ·  ");

  const loop = (arr, el) => { const s = (arr || []).map(t => `<span>${esc(t)}</span>`).join(""); $(el).innerHTML = s + s; };
  loop(P.marquee, "marquee");
  const allTech = (P.skills || []).flatMap(s => s.items);
  loop(allTech.slice(0, Math.ceil(allTech.length / 2)), "tech1");
  loop(allTech.slice(Math.ceil(allTech.length / 2)), "tech2");

  /* ---------- statement ---------- */
  $("statement").innerHTML = (P.statement || "").split(/\s+/).map(w => `<span class="w">${esc(w)}</span>`).join(" ");

  /* ---------- stats ---------- */
  $("stats").innerHTML = (P.stats || []).map(s =>
    `<div class="stat rv"><b><span class="num" data-v="${Number(s.value) || 0}">${reduce ? esc(s.value) : 0}</span><i>${esc(s.suffix)}</i></b><span>${esc(s.label)}</span></div>`).join("");

  /* ---------- why ---------- */
  $("why-list").innerHTML = (P.why || []).map((w, i) =>
    `<div class="card rv"><div class="n">0${i + 1}</div><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div>`).join("");

  /* ---------- experience ---------- */
  $("jobs").innerHTML = (P.experience || []).map(j => `
    <article class="job rv">
      <div>
        <h3>${esc(j.company)}</h3>
        <p class="t">${esc(j.title)}</p>
        <p class="d">${esc(j.dates)}</p>
        ${j.domain ? `<span class="dom">${esc(j.domain)}</span>` : ""}
      </div>
      <div>
        <ul>${(j.points || []).map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        <div class="tags">${tags(j.tech)}</div>
      </div>
    </article>`).join("");

  /* ---------- skills ---------- */
  $("skill-list").innerHTML = (P.skills || []).map(s =>
    `<div class="card rv"><h3>${esc(s.group)}</h3><div class="tags">${tags(s.items)}</div></div>`).join("");

  /* ---------- certifications & badges ---------- */
  const certs = P.certifications || [], badges = P.badges || [];
  $("cert-list").innerHTML = certs.map(c => `
    <div class="card cert rv">
      ${c.image ? `<img class="bimg" src="${esc(url(c.image))}" alt="${esc(c.name)} badge" loading="lazy">` : "<span></span>"}
      <div><h3>${esc(c.name)}</h3><p>${esc(c.issuer)}${c.date ? " · " + esc(c.date) : ""}</p>${c.id ? `<p class="id">${esc(c.id)}</p>` : ""}</div>
      ${c.link ? `<a class="ok" href="${esc(url(c.link))}" target="_blank" rel="noopener">${icon.check} Verify</a>` : `<span class="ok">${icon.check} Verified</span>`}
    </div>`).join("");
  $("badge-list").innerHTML = badges.map(b => `
    <div class="card badge rv">
      ${b.image ? `<img src="${esc(url(b.image))}" alt="${esc(b.name)} badge" loading="lazy">` : ""}
      <h3>${esc(b.name)}</h3><p>${esc(b.issuer)}${b.date ? "<br>" + esc(b.date) : ""}</p>
    </div>`).join("");
  if (P.credly) $("credly").innerHTML = `<a href="${esc(url(P.credly))}" target="_blank" rel="noopener">See all badges on Credly →</a>`;
  else $("credly").hidden = true;
  if (!certs.length && !badges.length) { $("certs").hidden = true; document.querySelector('a[href="#certs"]').hidden = true; }

  /* ---------- education ---------- */
  const edu = P.education || [];
  $("edu").innerHTML = edu.map(e =>
    `<div class="card edu rv"><div><h3>${esc(e.degree)}</h3><p>${esc(e.school)}</p></div><p class="yr">${esc(e.dates)}</p></div>`).join("");
  if (!edu.length) $("education").hidden = true;

  $("foot").textContent = `© ${new Date().getFullYear()} ${P.name}`;

  /* ================= Motion ================= */
  const bar = $("bar");
  const countUp = el => {
    const v = parseFloat(el.dataset.v), dec = v % 1 ? 1 : 0, t0 = performance.now(), dur = 1600;
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3;
      el.textContent = (v * e).toFixed(dec); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    const n = e.target.querySelector(".num"); if (n && !reduce) countUp(n);
    io.unobserve(e.target);
  }), { threshold: .15 });
  document.querySelectorAll(".rv").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });

  const ws = [...document.querySelectorAll(".statement .w")];
  const onScroll = () => {
    bar.classList.toggle("solid", scrollY > 30);
    if (reduce || !ws.length) return;
    const r = $("statement").getBoundingClientRect(), vh = innerHeight;
    const k = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
    const lit = Math.round(k * ws.length);
    ws.forEach((w, i) => w.classList.toggle("on", i < lit));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if (!reduce && matchMedia("(pointer:fine)").matches) {
    const glow = $("glow"), por = $("portrait");
    document.querySelector(".hero").addEventListener("mousemove", e => {
      glow.style.left = e.clientX + "px"; glow.style.top = (e.clientY + scrollY) + "px";
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      por.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    document.querySelectorAll(".card").forEach(c => c.addEventListener("mousemove", e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
    }));
  }
}
