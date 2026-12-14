/* World Comic Book Atlas: shared helpers for the powers, compare, Marvel and DC pages. */
(() => {
  const esc = MA.esc;
  const KS = ["character", "team", "universe", "story", "series"];
  const byQ = {}, byName = {};
  function index() { KS.forEach(k => ((window.EDU || {})[k] || []).forEach(x => { byQ[x[1]] = [k, x]; const n = String(x[0]).toLowerCase(); if (!byName[n]) byName[n] = [k, x]; if (x[4]) { const w = String(x[4]).toLowerCase(); if (!byName[w]) byName[w] = [k, x]; } })); }
  const ready = Promise.all(KS.map(k => MA.loadKind(k))).then(index);
  // [[name]] or [[name|label]] become buttons that open the atlas entry
  function links(root) { root.querySelectorAll("[data-name]").forEach(el => { const h = byName[el.dataset.name.toLowerCase()]; if (h) { el.dataset.k = h[0]; el.dataset.q = h[1][1]; el.classList.add("elink"); el.tabIndex = 0; el.setAttribute("role", "button"); } }); }
  const rich = s => esc(s).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, n, l) => `<span data-name="${n}">${l || n}</span>`);
  const MARVEL = /Marvel Comics|Marvel Universe|Marvel Cinematic|Marvel Entertainment|Earth-616|Timely|Atlas Comics|Earth-1610|Ultimate Marvel/i, DC = /\bDC\b|National Allied|All-American Publications|Prime Earth|New Earth|Earth-One|Earth-Two|Detective Comics|Fawcett/i;
  const pub = x => { const s = x.slice(9).join(" "); return MARVEL.test(s) && !DC.test(s) ? "M" : DC.test(s) && !MARVEL.test(s) ? "D" : MARVEL.test(s) ? "M" : ""; };
  window.CB = { ready, byQ, byName, links, rich, pub, esc };
})();

(() => {
  const main = document.querySelector("main[data-pub]"); if (!main) return;
  const P = main.dataset.pub, esc = CB.esc, $ = s => document.querySelector(s);
  const AGES = [["Platinum Age", 1897, 1937, "Newspaper strips and the first comic books."], ["Golden Age", 1938, 1955, "Superheroes are born, starting with Superman in 1938."], ["Silver Age", 1956, 1969, "Science-fiction heroes return, and Marvel's flawed heroes arrive."], ["Bronze Age", 1970, 1984, "Darker, more realistic stories and more diverse heroes."], ["Modern Age", 1985, 2100, "Big crossovers, grim heroes, reboots, the multiverse and the movie era."]];
  let age = -1;
  function draw() {
    const rows = []; ["character", "team", "story"].forEach(k => ((window.EDU || {})[k] || []).forEach(x => { if (x[2] > 1890 && CB.pub(x) === P) rows.push([k, x]); }));
    rows.sort((a, b) => a[1][2] - b[1][2] || (b[1][5] || 0) - (a[1][5] || 0));
    $("#ages").innerHTML = `<button data-a="-1"${age < 0 ? ' class="on"' : ""}><b>All</b><small>${rows.length} entries</small></button>` + AGES.map((a, i) => { const n = rows.filter(r => r[1][2] >= a[1] && r[1][2] <= a[2]).length; return n ? `<button data-a="${i}"${age === i ? ' class="on"' : ""}><b>${a[0]}</b><small>${a[1]}–${a[2] > 2050 ? "today" : a[2]} · ${n}</small></button>` : ""; }).join("");
    $("#tl").innerHTML = AGES.map((a, i) => { if (age >= 0 && age !== i) return ""; const rs = rows.filter(r => r[1][2] >= a[1] && r[1][2] <= a[2]); if (!rs.length) return "";
      const decs = {}; rs.forEach(r => (decs[Math.floor(r[1][2] / 10) * 10] = decs[Math.floor(r[1][2] / 10) * 10] || []).push(r));
      return `<h2 class="age-h">${a[0]} <small class="muted">${a[1]}–${a[2] > 2050 ? "today" : a[2]}</small></h2><p class="age-p">${a[3]}</p>` + Object.keys(decs).map(d => `<h3 class="dec-h">${d}s</h3><div class="grid">${decs[d].map(([k, x]) => MA.card(k, x)).join("")}</div>`).join(""); }).join("");
  }
  $("#ages").onclick = e => { const b = e.target.closest("button"); if (b) { age = +b.dataset.a; draw(); } };
  function tab(t) { if (!document.getElementById("t-" + t)) t = "timeline"; document.querySelectorAll("main > .cb-panel[id^=t-]").forEach(p => p.hidden = p.id !== "t-" + t); document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.t === t)); }
  $("#tabs").onclick = e => { const b = e.target.closest("button"); if (b) { history.replaceState(null, "", "#" + b.dataset.t); tab(b.dataset.t); } };
  window.addEventListener("hashchange", () => tab(location.hash.slice(1)));
  tab(location.hash.slice(1));
  CB.ready.then(() => { draw(); CB.links(main); });
})();
