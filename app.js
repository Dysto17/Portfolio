const S = window.SITE;
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const ext = f => f.split(".").pop().toLowerCase();
const nice = f => f.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
const url = (dir, f) => `work/${encodeURIComponent(dir)}/${encodeURIComponent(f)}`;
const isImg = f => ["png","jpg","jpeg","webp","gif","svg","avif"].includes(ext(f));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("name").append(...S.name.split(" ").map(w => el("span", { textContent: w + " " })));
for (const c of S.channels) {
  $("menu").append(el("a", { href: "#" + c.id }, el("b", { textContent: S.channels.indexOf(c) + 1 }), c.title));
  $("nav").append(el("a", { href: "#" + c.id, textContent: c.title }));
  $("views").append(el("article", { id: "view-" + c.id, hidden: true }, el("h2", { textContent: c.title, tabIndex: -1 })));
}
const about = $("view-about");
if (about) {
  const contacts = [
    S.email && ["mailto:" + S.email, S.email],
    S.linkedin && [S.linkedin, "LinkedIn"],
    S.phone && ["tel:" + S.phone.replace(/\s/g, ""), S.phone]
  ].filter(Boolean);
  about.append(...S.about.map(([heading, paras]) => el("section", {}, el("h3", { textContent: heading }),
      ...paras.map(t => el("p", { className: "story", textContent: t })))),
    el("div", { className: "contact" }, ...contacts.map(([href, t]) => el("a", { href, textContent: t }))));
}

if (about && S.resume) about.querySelector("h2").after(el("a", { className: "resume", href: S.resume, download: "Raaid-Azzam-resume.pdf", textContent: "Download resume" }));
for (const k of S.cases || []) {
  const parts = [["The problem", k.problem], ["What I did", k.did], ["What I concluded", k.found]].filter(x => x[1]);
  $("view-" + k.channel)?.append(el("details", { className: "case" }, el("summary", { textContent: k.title }),
    ...parts.flatMap(([h, t]) => [el("h4", { textContent: h }), el("p", { textContent: t })])));
}

/* scripts loaded only when a preview needs them */
const loaded = {};
const script = src => loaded[src] ||= new Promise((ok, no) => document.head.append(el("script", { src, onload: ok, onerror: no })));
const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
async function openPdf(src) {
  await script(PDFJS + "pdf.min.js");
  pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.js";
  return pdfjsLib.getDocument(src).promise;
}
async function drawPage(doc, n, width) {
  const page = await doc.getPage(n);
  const view = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width });
  const c = el("canvas", { className: "page", width: view.width, height: view.height });
  await page.render({ canvasContext: c.getContext("2d"), viewport: view }).promise;
  return c;
}

function thumb(dir, f) {
  const b = el("button", { className: "thumb", onclick: () => show(dir, f), ariaLabel: "Open " + nice(f) });
  if (isImg(f)) b.append(el("img", { src: url(dir, f), alt: nice(f), loading: "lazy" }));
  else {
    b.textContent = nice(f);
    if (ext(f) === "pdf") openPdf(url(dir, f)).then(d => drawPage(d, 1, 600)).then(c => { c.className = ""; b.replaceChildren(c); }).catch(() => {});
  }
  return b;
}

function river(dir, files) {
  const r = el("div", { className: "river" }, ...files.map(f => thumb(dir, f)));
  const wave = () => [...r.children].forEach(c => {
    const phase = (c.offsetLeft - r.scrollLeft) / 260;
    c.style.setProperty("--y", still ? "0px" : Math.sin(phase) * 36 + "px");
    c.style.setProperty("--r", still ? "0deg" : Math.cos(phase) * 4 + "deg");
  });
  let paused = still, held = false, dir_ = 1, pos = 0;
  const btn = el("button", { className: "pause", textContent: "Pause movement", hidden: true });
  btn.onclick = () => { paused = !paused; btn.textContent = paused ? "Resume movement" : "Pause movement"; };
  for (const e of ["pointerenter", "focusin", "touchstart"]) r.addEventListener(e, () => held = true, { passive: true });
  for (const e of ["pointerleave", "focusout", "touchend"]) r.addEventListener(e, () => held = false);
  r.addEventListener("scroll", wave, { passive: true });
  const tick = () => {
    const max = r.scrollWidth - r.clientWidth;
    btn.hidden = still || max < 2;
    if (!paused && !held && !$("viewer").open && max > 1) {
      pos += .5 * dir_;
      if (pos >= max) dir_ = -1; else if (pos <= 0) dir_ = 1;
      r.scrollLeft = pos;
    } else pos = r.scrollLeft;
    wave(); requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return [r, btn];
}

function shelf(dir, files) {
  return el("ul", { className: "files" }, ...files.map(f =>
    el("li", {}, el("button", { onclick: () => show(dir, f) }, nice(f), el("span", { textContent: "Preview " + ext(f).toUpperCase() })))));
}

fetch("files.json", { cache: "no-store" }).then(r => r.json()).then(all => {
  const used = S.channels.flatMap(c => c.folders);
  const extra = Object.keys(all).filter(d => !used.includes(d));
  for (const c of S.channels) {
    // folders you add later appear under Other documents
    const dirs = [...c.folders, ...(c.id === "documents" ? extra : [])].filter(d => all[d]);
    for (const dir of dirs) {
      const files = all[dir], sec = el("section", {});
      if (dirs.length > 1) sec.append(el("h3", { textContent: S.folders[dir] || nice(dir) }));
      if (!files.length) sec.append(el("p", { className: "empty", textContent: "Nothing here yet." }));
      else if (dir === "posters") sec.append(...river(dir, files));
      else if (files.every(isImg)) sec.append(el("div", { className: "wall" }, ...files.map(f => thumb(dir, f))));
      else sec.append(shelf(dir, files));
      $("view-" + c.id).append(sec);
    }
  }
}).catch(() => $("views").append(el("p", { textContent: "The file list is missing. Run: node build.mjs" })));

/* preview window */
const viewer = $("viewer"), stage = $("stage");
let turn = 0;
$("close").onclick = () => viewer.close();
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
viewer.onclose = () => { turn++; stage.replaceChildren(); };
const note = t => stage.replaceChildren(el("p", { className: "note", textContent: t }));

async function show(dir, f) {
  const src = url(dir, f), kind = ext(f), mine = ++turn;
  $("vtitle").textContent = nice(f);
  $("dl").href = src;
  note("Loading preview…");
  viewer.showModal();
  try {
    if (isImg(f)) stage.replaceChildren(el("img", { src, alt: nice(f) }));
    else if (kind === "pdf") {
      const doc = await openPdf(src);
      if (mine !== turn) return;
      stage.replaceChildren();
      for (let n = 1; n <= doc.numPages; n++) {
        const c = await drawPage(doc, n, 1400);
        if (mine !== turn) return;
        stage.append(c);
      }
    } else if (["xlsx","xls","xlsm","csv"].includes(kind)) {
      await script("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js");
      const res = await fetch(src);
      if (!res.ok) throw new Error();
      const book = XLSX.read(await res.arrayBuffer());
      if (mine !== turn) return;
      const tabs = el("div", { className: "tabs" }), body = el("div");
      const open = name => {
        const rows = XLSX.utils.sheet_to_json(book.Sheets[name], { header: 1, raw: false, defval: "" });
        body.replaceChildren(el("table", {}, ...rows.slice(0, 500).map(r => el("tr", {}, ...r.map(v => el("td", { textContent: v }))))));
        if (rows.length > 500) body.append(el("p", { className: "note", textContent: "Showing the first 500 rows. Download for the rest." }));
        [...tabs.children].forEach(t => t.ariaPressed = String(t.textContent === name));
      };
      tabs.append(...book.SheetNames.map(n => el("button", { textContent: n, onclick: () => open(n) })));
      stage.replaceChildren(tabs, body);
      open(book.SheetNames[0]);
    } else if (["ppt","pptx","doc","docx"].includes(kind)) {
      if (location.protocol !== "https:") return note("This preview works once the site is live on Vercel.");
      const full = new URL(src, location.href).href;
      stage.replaceChildren(el("iframe", { title: nice(f), src: "https://view.officeapps.live.com/op/embed.aspx?src=" + encodeURIComponent(full) }));
    } else note("No preview for this file type. Use Download.");
  } catch { if (mine === turn) note("The preview did not load. Use Download to open the file."); }
}

/* sound: a click and a burst of static, made in the browser */
let audio, muted = false;
try { muted = localStorage.getItem("muted") === "1"; } catch {}
const label = () => { $("mute").textContent = muted ? "Sound off" : "Sound on"; $("mute").ariaPressed = String(muted); };
$("mute").onclick = () => { muted = !muted; try { localStorage.setItem("muted", muted ? "1" : "0"); } catch {} label(); };
label();
function zap() {
  if (muted || !navigator.userActivation?.hasBeenActive) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    const len = audio.sampleRate * .22 | 0, buf = audio.createBuffer(1, len, audio.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (i < 300 ? .5 : .09 * (1 - i / len));
    const src = audio.createBufferSource(); src.buffer = buf; src.connect(audio.destination); src.start();
  } catch {}
}
addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey || $("viewer").open) return;
  const c = S.channels[Number(e.key) - 1];
  if (c) location.hash = c.id;
});

/* what the screen shows while you point at a channel */
let listing = {};
fetch("files.json", { cache: "no-store" }).then(r => r.json()).then(all => listing = all).catch(() => {});
S.channels.forEach((c, i) => {
  const a = $("menu").children[i];
  const on = () => {
    $("osd").textContent = "CH " + (i + 1);
    const dir = c.folders.find(d => (listing[d] || []).some(isImg));
    $("preview").style.backgroundImage = dir ? `url("${url(dir, listing[dir].find(isImg)).replace(/"/g, "%22")}")` : "none";
  };
  const off = () => { $("osd").textContent = ""; $("preview").style.backgroundImage = "none"; };
  a.addEventListener("pointerenter", on); a.addEventListener("focus", on);
  a.addEventListener("pointerleave", off); a.addEventListener("blur", off);
});

/* channels */
let current = "";
function tune() {
  const id = location.hash.slice(1);
  const found = S.channels.find(c => c.id === id);
  const next = found ? id : "";
  if (next !== current) zap();
  if (next !== current && !still) {
    const s = $("static"); s.classList.remove("on"); void s.offsetWidth; s.classList.add("on");
  }
  current = next;
  $("viewer").open && $("viewer").close();
  $("home").hidden = !!found;
  $("page").hidden = !found;
  for (const c of S.channels) $("view-" + c.id).hidden = c.id !== next;
  for (const a of $("nav").children) a.ariaCurrent = a.hash === "#" + next ? "page" : null;
  document.title = (found ? found.title + " | " : "") + S.name;
  scrollTo({ top: 0, behavior: "instant" });
  if (found) $("view-" + next).querySelector("h2").focus({ preventScroll: true });
}
const flip = step => {
  const n = S.channels.length;
  location.hash = S.channels[step > 0 ? 0 : n - 1].id;
};
$("next").onclick = () => flip(1);
$("prev").onclick = () => flip(-1);
addEventListener("hashchange", tune);
tune();
