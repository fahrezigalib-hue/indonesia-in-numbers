// Indonesia in Numbers — app logic. Renders the cards, the switchable
// indicator chart, and the five-year table from data.js. No network, no libs.

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function renderCards() {
  const host = document.getElementById("headline-cards");
  for (const h of HEADLINES) {
    host.appendChild(el(
      `<div class="card"><div class="k">${h.k}</div><div class="v">${h.v}</div><div class="s">${h.s}</div></div>`
    ));
  }
  const facts = document.getElementById("fact-cards");
  for (const f of FACTS) {
    facts.appendChild(el(
      `<div class="card"><div class="k">${f.k}</div><div class="v">${f.v}</div><div class="s">${f.s}</div></div>`
    ));
  }
}

// A clean bar chart on a canvas: value labels on top, year labels below,
// a soft gridline at the max. Values are formatted by the caller's fmt().
function barChart(canvas, years, values, fmt, color) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const padL = 18, padR = 18, padT = 34, padB = 34;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const max = Math.max(...values) * 1.15;
  const slot = plotW / values.length;
  const barW = Math.min(92, slot * 0.58);
  ctx.strokeStyle = "#ddd6c6"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(padL, padT + plotH); ctx.lineTo(W - padR, padT + plotH); ctx.stroke();
  ctx.font = "700 15px 'Segoe UI', Arial, sans-serif";
  ctx.textAlign = "center";
  values.forEach((v, i) => {
    const cx = padL + slot * i + slot / 2;
    const bh = (v / max) * plotH;
    const y = padT + plotH - bh;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(cx - barW / 2, y, barW, bh, [7, 7, 0, 0]);
    ctx.fill();
    ctx.fillStyle = "#17233b";
    ctx.fillText(fmt(v), cx, y - 9);
    ctx.fillStyle = "#5b6a84";
    ctx.font = "600 14px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(String(years[i]), cx, padT + plotH + 22);
    ctx.font = "700 15px 'Segoe UI', Arial, sans-serif";
  });
}

let econKey = "growth";
function renderEcon() {
  const s = SERIES[econKey];
  barChart(document.getElementById("econ-chart"), YEARS, s.values,
    (v) => (econKey === "pop" ? String(v) : v.toFixed(2).replace(/\.?0+$/, "") + (econKey === "pop" ? "" : "%")),
    "#b31942");
  document.getElementById("econ-note").textContent = `${s.label} — ${s.unit}. ${s.note}`;
  document.querySelectorAll("#econ-chips .chip").forEach((c) =>
    c.classList.toggle("active", c.dataset.key === econKey));
}

function renderEconChipsAndTable() {
  const chips = document.getElementById("econ-chips");
  for (const key of Object.keys(SERIES)) {
    const c = el(`<button class="chip" data-key="${key}">${SERIES[key].label}</button>`);
    c.addEventListener("click", () => { econKey = key; renderEcon(); });
    chips.appendChild(c);
  }
  const t = document.getElementById("econ-table");
  const head = `<thead><tr><th>Indicator</th>${YEARS.map((y) => `<th>${y}</th>`).join("")}<th>Unit</th></tr></thead>`;
  const rows = Object.values(SERIES).map((s) =>
    `<tr><td>${s.label}</td>${s.values.map((v) => `<td>${v}</td>`).join("")}<td>${s.unit}</td></tr>`).join("");
  t.innerHTML = head + `<tbody>${rows}</tbody>`;
}

let hdiKey = "life";
function renderHdi() {
  const s = HDI_SERIES[hdiKey];
  barChart(document.getElementById("hdi-chart"), HDI_YEARS, s.values,
    (v) => v.toFixed(2), "#c9920e");
  document.getElementById("hdi-note").textContent =
    `${s.label}, 2020–2025 (BPS). Every HDI component rose in 2025: life expectancy +0.32 years, ` +
    `mean schooling +0.22 years, expected schooling +0.09 years, real spending +Rp 461 thousand.`;
  document.querySelectorAll("#hdi-chips .chip").forEach((c) =>
    c.classList.toggle("active", c.dataset.key === hdiKey));
}

function renderHdiChips() {
  const chips = document.getElementById("hdi-chips");
  for (const key of Object.keys(HDI_SERIES)) {
    const c = el(`<button class="chip" data-key="${key}">${HDI_SERIES[key].label}</button>`);
    c.addEventListener("click", () => { hdiKey = key; renderHdi(); });
    chips.appendChild(c);
  }
}

function renderRegions() {
  const fill = (hostId, rows) => {
    const host = document.getElementById(hostId);
    for (const r of rows) {
      host.appendChild(el(
        `<div class="region"><span class="name">${r.name}</span><span class="hdi">${r.hdi}</span><span class="note">${r.note}</span></div>`
      ));
    }
  };
  fill("region-high", REGIONS.highest);
  fill("region-low", REGIONS.lowest);
  const bands = document.getElementById("region-bands");
  const max = Math.max(...REGIONS.bands.map((b) => b.count));
  for (const b of REGIONS.bands) {
    bands.appendChild(el(
      `<div class="band"><span>${b.band}</span><span class="track"><span class="fill" style="display:block;width:${(b.count / max) * 100}%"></span></span><span class="n">${b.count}</span></div>`
    ));
  }
}

function wireNav() {
  const links = [...document.querySelectorAll(".navlink")];
  const setActive = () => {
    const h = location.hash || "#overview";
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === h));
  };
  window.addEventListener("hashchange", setActive);
  setActive();
  // No scripted scrolling: the browser's own anchor jump (with the sections'
  // scroll-margin) lands a #section arrival correctly on its own.
}

function applyView() {
  // A ?view=<section> link opens the site focused on that one section —
  // handy for sharing a direct link to the economy or regions page.
  const view = new URLSearchParams(location.search).get("view");
  if (!view) return;
  const ids = ["overview", "economy", "people", "regions", "about"];
  if (!ids.includes(view)) return;
  for (const id of ids) {
    if (id !== view) document.getElementById(id).style.display = "none";
  }
  document.querySelectorAll(".navlink").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === `#${view}`));
}

renderCards();
renderEconChipsAndTable();
renderEcon();
renderHdiChips();
renderHdi();
renderRegions();
wireNav();
applyView();
