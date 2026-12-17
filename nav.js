/* Shared navigation for GovtJobMine Free Notes: Menu (drawer), Home and Back. */
(() => {
  "use strict";
  const me = document.currentScript;
  const ROOT = new URL(".", me.src).href;
  const here = location.href.split("#")[0];
  const S = window.GJM_SUBJECTS || [];
  const css = `
.pcn{display:flex;align-items:center;gap:6px;flex:none}
.pcn button{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:6px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.22);
 background:rgba(255,255,255,.08);color:#fff;font:600 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer}
.pcn button:hover{background:rgba(255,255,255,.18)}.pcn svg{width:18px;height:18px;flex:none}
.pcn-ov{position:fixed;inset:0;background:rgba(10,18,40,.45);z-index:100;opacity:0;pointer-events:none;transition:opacity .18s}
.pcn-ov.on{opacity:1;pointer-events:auto}
.pcn-dr{position:fixed;top:0;left:0;bottom:0;width:min(330px,88vw);background:light-dark(#fff,#121a2b);color:light-dark(#16202f,#e5e9f2);z-index:101;transform:translateX(-102%);
 transition:transform .2s ease;display:flex;flex-direction:column;box-shadow:8px 0 30px rgba(10,18,40,.25);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.pcn-dr.on{transform:none}
.pcn-dh{background:#0f2350;color:#fff;padding:16px 16px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.pcn-dh img{width:40px;height:40px;border-radius:50%;background:#fff}
.pcn-dh div{flex:1}.pcn-dh b{display:block;font-size:16.5px}.pcn-dh span{font-size:12.5px;opacity:.8}
.pcn-dh button{background:rgba(255,255,255,.12);border:0;color:#fff;border-radius:8px;width:36px;height:36px;font-size:20px;cursor:pointer}
.pcn-dl{overflow:auto;padding:8px 10px 20px}
.pcn-dl h4{margin:14px 10px 4px;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:light-dark(#64748b,#97a3b8)}
.pcn-dl a{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:10px;color:inherit;text-decoration:none}
.pcn-dl a:hover{background:light-dark(#eef2f9,#18223a)}
.pcn-dl a.cur{background:light-dark(#e6edfb,#1b2a4d);color:light-dark(#1e40af,#a9c1ff);font-weight:600}
.pcn-row{display:flex;align-items:center;gap:4px}.pcn-row>a:first-child{flex:1}
.pcn-dl a.pcn-pdf{flex:none;padding:5px 9px;border-radius:8px;font-size:12px;font-weight:700;background:#1e40af;color:#fff}
.pcn-dl a i{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;font:700 10.5px/1 system-ui;color:#fff;flex:none;font-style:normal}
.pcn-dl a.pcn-or{background:#f28c1b;color:#16202f;font-weight:700;margin:6px 2px}
@media(max-width:560px){.pcn button span{display:none}.pcn button{padding:6px 10px}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const ico = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>'
  };
  const bar = document.querySelector(".bar");
  if (!bar) return;
  const g = document.createElement("div"); g.className = "pcn";
  g.innerHTML = `<button type="button" data-a="menu" aria-label="Menu">${ico.menu}<span>Menu</span></button>`+
    `<button type="button" data-a="home" aria-label="Home">${ico.home}<span>Home</span></button>`+
    `<button type="button" data-a="back" aria-label="Back">${ico.back}<span>Back</span></button>`;
  bar.prepend(g);
  const ov = document.createElement("div"); ov.className = "pcn-ov";
  const dr = document.createElement("nav"); dr.className = "pcn-dr"; dr.setAttribute("aria-label", "Site menu");
  const cur = u => (new URL(u, ROOT).href === here ? ' class="cur"' : "");
  let h = `<div class="pcn-dh"><img src="${ROOT}assets/logo-192.png" alt=""><div><b>Govt Job Mine</b><span>Free Notes - SSC, RRB & govt exams</span></div><button type="button" aria-label="Close menu">&times;</button></div><div class="pcn-dl">`;
  h += `<a href="${ROOT}index.html"${cur("index.html")}>Home</a>`;
  h += `<h4>Free notes</h4>`;
  for (const s of S) {
    h += `<div class="pcn-row"><a href="${ROOT}${s.slug}.html"${cur(s.slug + ".html")}><i style="background:${s.color}">${s.icon}</i>${s.title}</a><a class="pcn-pdf" href="${ROOT}pdf/${s.pdf}" download>PDF</a></div>`;
  }
  h += `<h4>Full notes</h4><a class="pcn-or" href="${ROOT}index.html#offer">Get full notes + Online CBT</a>`;
  h += `<h4>About</h4><a href="${ROOT}contact.html"${cur("contact.html")}>Contact us</a><a href="${ROOT}privacy.html"${cur("privacy.html")}>Privacy policy</a>`+
       `<a href="${ROOT}terms.html"${cur("terms.html")}>Terms of use</a><a href="${ROOT}refund.html"${cur("refund.html")}>Refund policy</a></div>`;
  dr.innerHTML = h;
  document.body.append(ov, dr);
  const open = () => { ov.classList.add("on"); dr.classList.add("on"); };
  const close = () => { ov.classList.remove("on"); dr.classList.remove("on"); };
  ov.onclick = close; dr.querySelector(".pcn-dh button").onclick = close;
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  g.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    const a = b.dataset.a;
    if (a === "menu") open();
    else if (a === "home") location.href = ROOT + "index.html";
    else if (a === "back") { if (history.length > 1 && document.referrer) history.back(); else location.href = ROOT + "index.html"; }
  };
})();
