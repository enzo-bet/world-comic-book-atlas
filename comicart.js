/* World Comic Book Atlas: drawings for entries with no free picture, picked from what the entry is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const star = (cx, cy, r1, r2, n) => Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? r2 : r1, a = Math.PI * i / n - Math.PI / 2; return (cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1); }).join(" ");
  const E = {
    burst: h => `<polygon points="${star(110, 72, 56, 34, 12)}" fill="#ffcf2e" stroke="#1a1205" stroke-width="3" stroke-linejoin="round"/><text x="110" y="82" text-anchor="middle" font-size="28" font-weight="900" fill="#ff3b5c" font-family="Arial Black, Arial, sans-serif" stroke="#1a1205" stroke-width="1.5">POW!</text>`,
    mask: h => `<path d="M58 62q52-30 104 0q-6 26-28 26q-14 0-24-12q-10 12-24 12q-22 0-28-26z" fill="hsl(${h} 70% 50%)" stroke="#1a1205" stroke-width="3"/><ellipse cx="86" cy="68" rx="12" ry="7" fill="#fbf6ff"/><ellipse cx="134" cy="68" rx="12" ry="7" fill="#fbf6ff"/>`,
    shield: h => `<path d="M110 28l40 14v30q0 34-40 50q-40-16-40-50V42z" fill="hsl(${h} 65% 45%)" stroke="#1a1205" stroke-width="3"/><polygon points="${star(110, 74, 20, 9, 5)}" fill="#fbf6ff"/>`,
    book: h => `<rect x="70" y="30" width="80" height="96" rx="4" fill="hsl(${h} 60% 50%)" stroke="#1a1205" stroke-width="3"/><rect x="78" y="40" width="64" height="30" fill="#fbf6ff" stroke="#1a1205" stroke-width="2"/><rect x="78" y="76" width="30" height="40" fill="#fbf6ff" stroke="#1a1205" stroke-width="2"/><rect x="112" y="76" width="30" height="40" fill="#fbf6ff" stroke="#1a1205" stroke-width="2"/>`,
    bubble: h => `<path d="M62 40h96q10 0 10 10v40q0 10-10 10h-56l-20 18 4-18H62q-10 0-10-10V50q0-10 10-10z" fill="#fbf6ff" stroke="#1a1205" stroke-width="3"/><text x="110" y="78" text-anchor="middle" font-size="22" font-weight="900" fill="hsl(${h} 70% 45%)" font-family="Arial Black, Arial, sans-serif">!?</text>`,
    planet: h => `<circle cx="110" cy="72" r="34" fill="hsl(${h} 60% 50%)" stroke="#1a1205" stroke-width="3"/><ellipse cx="110" cy="72" rx="58" ry="14" fill="none" stroke="#ffcf2e" stroke-width="5" transform="rotate(-18 110 72)"/>`,
    trophy: h => `<path d="M84 30h52v24q0 26-26 30q-26-4-26-30z" fill="#ffcf2e" stroke="#1a1205" stroke-width="3"/><rect x="104" y="84" width="12" height="18" fill="#b8891f"/><rect x="88" y="102" width="44" height="14" rx="3" fill="hsl(${h} 50% 40%)"/>`,
    pen: h => `<path d="M80 120l8-30 50-50 22 22-50 50z" fill="hsl(${h} 60% 55%)" stroke="#1a1205" stroke-width="3" stroke-linejoin="round"/><path d="M80 120l8-30 22 22z" fill="#fbf6ff" stroke="#1a1205" stroke-width="3" stroke-linejoin="round"/>`
  };
  function pick(k, x) {
    if (k === "character") return /villain|supervillain/i.test(String(x[9] || "")) ? "mask" : "burst";
    if (k === "team") return "shield";
    if (k === "universe") return "planet";
    if (k === "strip" || k === "web") return "bubble";
    if (k === "award") return "trophy";
    if (k === "artist" || k === "writer") return "pen";
    return "book";
  }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k, x)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#fbf6ff" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.ComicArt = { draw, E };
})();