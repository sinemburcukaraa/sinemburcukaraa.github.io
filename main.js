"use strict";

const D = window.PORTFOLIO;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = (n) => String(n).padStart(2, "0");

/* ---------- Save data (browser storage is optional) ---------- */
const SAVE_KEY = "sbk-save-v1";
const save = (() => {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch { return {}; }
})();
save.xp ??= 0; save.ach ??= []; save.cleared ??= []; save.visited ??= []; save.bugs ??= 0; save.browsed ??= []; save.watched ??= [];
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {} };

/* ---------- Sound (off by default) ---------- */
let audio = null, soundOn = false;
function beep(freq = 660, dur = 0.08, type = "square", slide = 0) {
  if (!soundOn) return;
  audio ??= new (window.AudioContext || window.webkitAudioContext)();
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = type; o.frequency.value = freq;
  if (slide) o.frequency.linearRampToValueAtTime(freq + slide, audio.currentTime + dur);
  g.gain.setValueAtTime(0.06, audio.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
  o.connect(g).connect(audio.destination);
  o.start(); o.stop(audio.currentTime + dur);
}
const jingle = () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, 0.12), i * 90));

$("#soundBtn").addEventListener("click", (e) => {
  soundOn = !soundOn;
  e.currentTarget.textContent = soundOn ? "🔊" : "🔇";
  e.currentTarget.setAttribute("aria-pressed", soundOn);
  beep(880, 0.1);
});

/* ---------- XP & levels ---------- */
const XP_PER_LEVEL = 150;
function renderXP() {
  $("#lvl").textContent = Math.floor(save.xp / XP_PER_LEVEL) + 1;
  $("#xpText").textContent = save.xp;
  $("#xpFill").style.width = `${(save.xp % XP_PER_LEVEL) / XP_PER_LEVEL * 100}%`;
}
function addXP(n, x, y) {
  const before = Math.floor(save.xp / XP_PER_LEVEL);
  save.xp += n;
  persist(); renderXP();
  const hud = $(".hud-xp");
  hud.classList.remove("pop"); void hud.offsetWidth; hud.classList.add("pop");
  if (x != null) floater(`+${n} XP`, x, y);
  if (Math.floor(save.xp / XP_PER_LEVEL) > before) {
    toast("⬆️", "Level up!", `You reached level ${before + 2}`);
    jingle();
  }
}
function floater(text, x, y) {
  const f = document.createElement("div");
  f.className = "floater"; f.textContent = text;
  f.style.left = `${x}px`; f.style.top = `${y}px`;
  document.body.append(f);
  setTimeout(() => f.remove(), 1000);
}

/* ---------- Achievements ---------- */
const ACHIEVEMENTS = [
  { id: "start", icon: "🕹️", name: "Press Start", desc: "Start the game." },
  { id: "explorer", icon: "🗺️", name: "Explorer", desc: "Visit every section." },
  { id: "browse", icon: "📚", name: "Window Shopper", desc: "Browse 5 games in the library." },
  { id: "trailer", icon: "🎬", name: "Watch Party", desc: "Watch a game trailer." },
  { id: "binge", icon: "🍿", name: "Binge Watcher", desc: "Watch 5 different trailers." },
  { id: "bug1", icon: "🐞", name: "First Fix", desc: "Fix your first bug." },
  { id: "bug10", icon: "🧯", name: "QA Hero", desc: "Fix 10 bugs." },
  { id: "follow", icon: "📣", name: "Subscriber", desc: "Check out my creator channel." },
  { id: "surfer", icon: "📺", name: "Channel Surfer", desc: "Watch a video on every channel." },
  { id: "lucky", icon: "🎲", name: "Feeling Lucky", desc: "Roll the dice for a random video." },
  { id: "party", icon: "🤝", name: "Party Up", desc: "Grab my email or a social link." },
  { id: "konami", icon: "🌈", name: "Old School", desc: "↑ ↑ ↓ ↓ ← → ← → B A" },
];
$("#achTotal").textContent = ACHIEVEMENTS.length;

function toast(icon, title, text) {
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `<span class="toast-icon">${icon}</span><div><small>${title}</small><b>${text}</b></div>`;
  $("#toasts").append(t);
  setTimeout(() => t.remove(), 4100);
}
function unlock(id) {
  if (save.ach.includes(id)) return;
  const a = ACHIEVEMENTS.find((x) => x.id === id);
  save.ach.push(id);
  persist();
  toast(a.icon, "Achievement unlocked", a.name);
  beep(988, 0.08); setTimeout(() => beep(1318, 0.15), 90);
  addXP(50);
  renderAchievements();
}
function renderAchievements() {
  $("#achCount").textContent = save.ach.filter((id) => ACHIEVEMENTS.some((a) => a.id === id)).length;
  $("#achGrid").innerHTML = ACHIEVEMENTS.map((a) => {
    const got = save.ach.includes(a.id);
    return `<div class="ach ${got ? "got" : "locked"}">
      <div class="ach-icon">${got ? a.icon : "🔒"}</div>
      <div><h4>${got ? a.name : "???"}</h4><p>${a.desc}</p></div></div>`;
  }).join("");
}
$("#trophyBtn").addEventListener("click", () => $("#achievements").scrollIntoView());

/* ---------- Boot screen ---------- */
const boot = $("#boot");
function startGame() {
  if (boot.classList.contains("gone")) return;
  boot.classList.add("gone");
  document.body.classList.remove("locked");
  try { sessionStorage.setItem("sbk-booted", "1"); } catch {}
  jingle();
  setTimeout(() => unlock("start"), 500);
  $(".tile.sel")?.focus({ preventScroll: true });
}
let booted = false;
try { booted = sessionStorage.getItem("sbk-booted") === "1"; } catch {}
if (booted) boot.classList.add("gone");
else document.body.classList.add("locked");
$("#bootStart").addEventListener("click", startGame);
boot.addEventListener("click", startGame);

/* ---------- Content rendering ---------- */
$("#charName").textContent = D.name;
$("#emailText").textContent = D.email;
$("#copyEmail").insertAdjacentHTML("afterbegin", ICONS.mail);
// CV buttons appear only once a CV file is set in data.js
if (D.cv) {
  $("#cvBtn").hidden = false;
  $("#cvBtn").href = D.cv;
  $("#cvBtn").innerHTML = `${ICONS.cv} DOWNLOAD CV`;
  D.links.splice(1, 0, { icon: "cv", label: "CV", href: D.cv, download: true });
}
$("#year").textContent = new Date().getFullYear();
$("#stats").innerHTML = D.stats.map((s) => `<div><dt>${s.value}</dt><dd>${s.label}</dd></div>`).join("");
$("#abilities").innerHTML = D.abilities.map((a) => `
  <div class="ability"><div class="ability-icon">${a.icon}</div>
  <div><h4>${a.name}</h4><p>${a.desc}</p></div></div>`).join("");
// Inventory: tool slots, tap or hover shows what I use each one for
// Empty slots fill the last row: 7 per row on desktop, 4 on phones
const invN = D.inventory.length, fill7 = (7 - invN % 7) % 7, fill4 = (4 - invN % 4) % 4;
const emptySlot = (cls) => `<span class="slot empty ${cls}" aria-hidden="true"></span>`;
$("#inventory").innerHTML = D.inventory.map((t) => `
  <button class="slot ${t.main ? "gold" : ""}" style="--c:${t.color || "#fff"}" aria-label="${t.name}: ${t.tip}">
    ${t.img ? `<img class="ico" src="${t.img}" alt="">` : ICONS[t.icon] || ""}<small>${t.name}</small>
    <span class="tip">${t.main ? "<i>★ MAIN GEAR</i>" : ""}<b>${t.name}</b><span>${t.tip}</span></span>
  </button>`).join("") +
  Array.from({ length: Math.max(fill7, fill4) }, (_, k) => emptySlot([k < fill7 && "d", k < fill4 && "m"].filter(Boolean).join(" "))).join("");
$("#inventory").addEventListener("click", (e) => {
  const sl = e.target.closest(".slot:not(.empty)");
  $$("#inventory .slot.open").forEach((o) => o !== sl && o.classList.remove("open"));
  if (sl) { sl.classList.toggle("open"); beep(700, 0.04); }
});
$("#questList").innerHTML = D.quests.map((q, i) => `
  <article class="quest reveal">
    <div class="quest-icon">${q.logo ? `<img src="${q.logo}" alt="${q.title} logo" width="56" height="56">` : q.icon || "📜"}</div>
    <div>
      <h3>${q.title}</h3>
      <p class="quest-sub"><b>${q.subtitle}</b> · ${q.time}</p>
      <ul>${q.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>
    </div>
    <span class="stamp">COMPLETE</span>
  </article>`).join("");
$("#certs").innerHTML = D.certificates.map((c) => `
  <div class="cert"><span class="cert-icon">${c.icon}</span><div><h4>${c.name}</h4><p>${c.by}</p></div></div>`).join("");
$("#links").innerHTML = D.links.map((l) =>
  `<a href="${l.href}" ${l.download ? "download" : l.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${ICONS[l.icon] || ""}${l.label}</a>`).join("");
$$("#links a").forEach((a) => a.addEventListener("click", () => unlock("party")));

// Creator channel
const S = D.social;
const compact = (n) => n >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${+(n / 1e3).toFixed(1)}K` : `${n}`;
$("#chLead").textContent = S.lead;
$("#chStats").innerHTML = S.stats.map((st) =>
  `<div><dt data-to="${st.value}" data-suffix="${st.suffix}">0</dt><dd>${st.label}</dd></div>`).join("");
// Count the stats up the first time the section shows
function countUp() {
  $$("#chStats dt").forEach((el) => {
    const to = +el.dataset.to, t0 = performance.now(), dur = reduceMotion ? 0 : 1400;
    const tick = (t) => {
      const k = dur ? Math.min(1, (t - t0) / dur) : 1;
      el.textContent = compact(Math.round(to * (1 - (1 - k) ** 3))) + (k === 1 ? el.dataset.suffix : "");
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
// Platform switcher: each tab shows that platform's videos in the panel below
$("#chSwitch").innerHTML = S.channels.map((c, i) => `
  <button class="ch-tab ${c.cls}" role="tab" aria-selected="${i === 0}" data-i="${i}">
    <span class="ch-logo">${ICONS[c.icon]}</span>
    <span><b>${c.name}</b><small>${c.count}</small></span>
  </button>`).join("");
const tubeCard = (v, i) => `
  <button class="ch-tube" data-i="${i}" data-id="${v.id}" aria-label="Play ${v.title}">
    <img src="covers/yt-${v.id}.jpg" alt="" loading="lazy">
    <span class="ch-views">▶ ${compact(v.views)} views</span>
    <span class="ch-len">${v.length}</span>
    <span class="ch-play" aria-hidden="true">▶</span>
    <span class="ch-cap">${v.title}</span>
  </button>`;
const shortCard = (v, i) => `
  <button class="ch-video" data-i="${i}" aria-label="Play ${v.caption}">
    <img src="${v.cover}" alt="" loading="lazy" ${v.pos ? `style="object-position:${v.pos} center"` : ""}>
    ${v.views ? `<span class="ch-views">▶ ${compact(v.views)}</span>` : ""}
    <span class="ch-play" aria-hidden="true">▶</span>
    <span class="ch-cap">${v.caption}</span>
  </button>`;
let chan = 0, feedItems = [];
function showChannel(i, { fx = true } = {}) {
  const c = S.channels[i], tube = c.cls === "yt";
  stopPlaying();
  chan = i;
  $$(".ch-tab").forEach((t, j) => t.setAttribute("aria-selected", j === i));
  $("#chPanel").className = `tv ${c.cls}`;
  $("#chHandle").textContent = c.handle;
  $("#chCount").textContent = `${c.count} · ${c.extra}`;
  $("#chOpen").href = c.href;
  $("#chOpen").textContent = `${tube ? "SUBSCRIBE" : "FOLLOW"} ON ${c.name.toUpperCase()} ↗`;
  $("#chNo").textContent = $("#chBigNo").textContent = $("#chBtnNo").textContent = pad(i + 1);
  $("#chName").textContent = $("#chBigName").textContent = c.name.toUpperCase();
  $("#chKnob").style.transform = `rotate(${i * 120}deg)`;
  const feed = $("#chFeed");
  feed.classList.toggle("wide", tube);
  feedItems = tube ? S.youtube : S.shorts[c.name];
  feed.innerHTML = feedItems.map(tube ? tubeCard : shortCard).join("");
  clearRoll();
  // Half a second of static between channels, like an old TV
  if (fx && !reduceMotion) {
    const wrap = $("#chWrap");
    wrap.classList.add("switching");
    clearTimeout(showChannel.t);
    showChannel.t = setTimeout(() => wrap.classList.remove("switching"), 520);
    if (soundOn) staticHiss();
  }
}
function staticHiss() {
  audio ??= new (window.AudioContext || window.webkitAudioContext)();
  const len = audio.sampleRate * 0.4, buf = audio.createBuffer(1, len, audio.sampleRate), d = buf.getChannelData(0);
  for (let k = 0; k < len; k++) d[k] = (Math.random() * 2 - 1) * (1 - k / len);
  const src = audio.createBufferSource(), g = audio.createGain();
  g.gain.value = 0.05; src.buffer = buf;
  src.connect(g).connect(audio.destination); src.start();
}
$("#chSwitch").addEventListener("click", (e) => {
  const t = e.target.closest(".ch-tab");
  if (t && +t.dataset.i !== chan) showChannel(+t.dataset.i);
});
const total = S.channels.length;
$("#chUp").addEventListener("click", () => showChannel((chan + 1) % total));
$("#chDown").addEventListener("click", () => showChannel((chan + total - 1) % total));

// Viewer quest runs quietly: watching on every channel is reported with toasts
function watched(e) {
  unlock("follow");
  const name = S.channels[chan].name;
  if (save.watched.includes(name)) return;
  save.watched.push(name); persist();
  addXP(10, e?.clientX, e?.clientY);
  const n = S.channels.filter((c) => save.watched.includes(c.name)).length;
  if (n < total) {
    const left = S.channels.filter((c) => !save.watched.includes(c.name)).map((c) => c.name).join(" & ");
    toast("📺", `Viewer quest · ${n}/${total}`, `Now watch one on ${left}`);
  } else {
    unlock("surfer"); addXP(25); jingle();
  }
}

// Dice: pick a random video on the current channel
const PIPS = { 1: ["2/2"], 2: ["1/1", "3/3"], 3: ["1/1", "2/2", "3/3"], 4: ["1/1", "1/3", "3/1", "3/3"],
  5: ["1/1", "1/3", "2/2", "3/1", "3/3"], 6: ["1/1", "1/3", "2/1", "2/3", "3/1", "3/3"] };
const face = (n) => PIPS[n].map((a) => `<i style="grid-area:${a}"></i>`).join("");
$("#chDiceFace").innerHTML = face(5);
function clearRoll() {
  $("#chPanel").classList.remove("rolled", "numbered");
  $$("#chFeed .win").forEach((w) => w.classList.remove("win"));
  $("#chFx").innerHTML = "";
}
// A 3D die bounces across the TV while the cards light up in turn, slowing down
// like a roulette wheel, and both land together on the picked video
const FACE_ROT = { 1: [0, 0], 2: [-90, 0], 3: [0, -90], 4: [0, 90], 5: [90, 0], 6: [0, 180] };
let rolling = false;
$("#chDice").addEventListener("click", () => {
  if (rolling) return;
  stopPlaying();
  clearRoll();
  const cards = $$("#chFeed > *"), n = cards.length;
  // The die only rolls as high as there are videos, and the number is the card it opens
  const roll = 1 + Math.floor(Math.random() * Math.min(n, 6));
  const pickIdx = roll - 1, pick = cards[pickIdx];
  const fx = $("#chFx"), screen = $("#chPanel .screen"), T = reduceMotion ? 0 : 1500;
  rolling = true;
  $("#chDice").classList.add("rolling");
  $("#chPanel").classList.add("numbered");

  const die = document.createElement("div");
  die.className = "die3d";
  die.innerHTML = `<div class="cube">${[1, 2, 3, 4, 5, 6].map((f) => `<div class="face f${f}">${face(f)}</div>`).join("")}</div><span class="die-shadow"></span>`;
  fx.append(die);
  const cube = die.firstElementChild;
  const [fxr, fyr] = FACE_ROT[roll];
  cube.style.transform = `rotateX(${Math.random() * 360}deg) rotateY(${Math.random() * 360}deg)`;
  void cube.offsetWidth;
  cube.style.transition = `transform ${T}ms cubic-bezier(.15, .75, .25, 1)`;
  cube.style.transform = `rotateX(${fxr + 1080}deg) rotateY(${fyr + 1440}deg)`;

  // Thrown in from the left, bouncing three times before it settles
  const W = fx.clientWidth, H = fx.clientHeight, cx = W / 2 - 42, cy = Math.min(H * 0.4, 220) - 42;
  die.animate([
    { transform: `translate(-140px, ${cy - 170}px)` },
    { transform: `translate(${cx * 0.45}px, ${cy}px)`, offset: 0.33 },
    { transform: `translate(${cx * 0.7}px, ${cy - 80}px)`, offset: 0.5 },
    { transform: `translate(${cx * 0.88}px, ${cy}px)`, offset: 0.66 },
    { transform: `translate(${cx * 0.96}px, ${cy - 28}px)`, offset: 0.78 },
    { transform: `translate(${cx}px, ${cy}px)`, offset: 0.9 },
    { transform: `translate(${cx}px, ${cy}px)` },
  ], { duration: T, fill: "forwards" });
  const bump = (strength) => {
    beep(120 + strength * 40, 0.06, "triangle");
    screen.classList.remove("shake"); void screen.offsetWidth; screen.classList.add("shake");
  };
  [0.33, 0.66, 0.9].forEach((at, k) => setTimeout(() => bump(3 - k), T * at));

  // Roulette: highlights speed through the cards, then slow down onto the pick
  const steps = 13 + ((pickIdx - 12) % n + n) % n;
  for (let k = 0; k <= steps; k++) {
    const u = k / steps;
    setTimeout(() => {
      cards.forEach((c) => c.classList.remove("hot"));
      cards[(pickIdx - steps + k + n * 10) % n].classList.add("hot");
      beep(500 + k * 25, 0.025);
    }, T * u * u);
  }

  setTimeout(() => {
    rolling = false;
    $("#chDice").classList.remove("rolling");
    if (!pick.isConnected) return; // channel changed mid-roll
    cards.forEach((c) => c.classList.remove("hot"));
    $("#chPanel").classList.add("rolled");
    pick.classList.add("win");
    const left = pick.offsetLeft, top = pick.offsetTop, w = pick.offsetWidth, h = pick.offsetHeight;
    // The die hops onto the corner of the winning card
    die.animate([
      { transform: `translate(${cx}px, ${cy}px)` },
      { transform: `translate(${left - 30}px, ${top + h * 0.55 - 42}px) scale(.62) rotate(14deg)` },
    ], { duration: reduceMotion ? 0 : 380, easing: "cubic-bezier(.3, 1.4, .5, 1)", fill: "forwards" });
    fx.insertAdjacentHTML("beforeend", `<span class="ribbon" style="left:${left + w / 2}px;top:${top - 30}px">🎲 YOU ROLLED A ${roll}!</span>`);
    const colors = ["#ffd23f", "#ff3fa4", "#3ef0ff", "#5dff8a", "#ff8a3d"];
    for (let c = 0; c < 32; c++) {
      const a = Math.random() * Math.PI * 2, r = 60 + Math.random() * 130;
      fx.insertAdjacentHTML("beforeend", `<i class="confetti" style="left:${left + w / 2}px;top:${top + h * 0.3}px;background:${colors[c % 5]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r + 60}px;animation-delay:${c * 10}ms"></i>`);
    }
    jingle();
    unlock("lucky");
  }, T + 60);
});
// Videos play right inside their card, one at a time (the Follow button links out)
function stopPlaying() {
  $$("#chFeed > .playing").forEach((el) => {
    // Pause explicitly: some browsers keep a removed video playing in the background
    const vid = el.querySelector("video");
    if (vid) { vid.pause(); vid.removeAttribute("src"); vid.load(); }
    const i = +el.dataset.i;
    el.outerHTML = el.classList.contains("ch-tube") ? tubeCard(feedItems[i], i) : shortCard(feedItems[i], i);
  });
}
$("#chFeed").addEventListener("click", (e) => {
  const card = e.target.closest("button.ch-video, button.ch-tube");
  if (!card) return;
  const i = +card.dataset.i, v = feedItems[i];
  clearRoll();
  stopPlaying();
  const fresh = $(`#chFeed > [data-i="${i}"]`);
  fresh.outerHTML = card.classList.contains("ch-tube")
    ? `<div class="ch-tube playing" data-i="${i}"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0"
        title="YouTube video" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe></div>`
    : `<div class="ch-video playing" data-i="${i}"><video src="${v.video}" poster="${v.cover}" controls autoplay playsinline></video></div>`;
  watched(e);
});
$("#chOpen").addEventListener("click", () => unlock("follow"));
showChannel(0, { fx: false });
let channelSeen = false;

// Typewriter bio
const bioEl = $("#bio");
const bioText = D.bio;
let typed = false;
function typeBio() {
  if (typed) return;
  typed = true;
  if (reduceMotion) { bioEl.innerHTML = bioText.map((p) => `<p>${p}</p>`).join(""); return; }
  let pi = 0, ci = 0;
  const p = () => bioEl.querySelectorAll("p")[pi];
  bioEl.innerHTML = `<p></p>`;
  const tick = () => {
    if (pi >= bioText.length) return;
    p().textContent = bioText[pi].slice(0, ++ci);
    p().insertAdjacentHTML("beforeend", '<span class="caret"></span>');
    if (ci % 3 === 0) beep(1200 + Math.random() * 200, 0.02);
    if (ci >= bioText[pi].length) {
      p().textContent = bioText[pi];
      pi++; ci = 0;
      if (pi < bioText.length) bioEl.insertAdjacentHTML("beforeend", "<p></p>");
      setTimeout(tick, 250);
    } else setTimeout(tick, 14);
  };
  tick();
}
// Reserve the bio's height before it gets typed out
bioEl.innerHTML = bioText.map((p) => `<p style="visibility:hidden">${p}</p>`).join("");

/* ---------- Launcher ---------- */
const games = D.projects;
// Local frames/clips (made from the Drive videos) first, Drive thumbnails as a fallback
const thumb = (p, w = 1600) => p.media ? `shots/${p.media}${w <= 480 ? "-sm" : ""}.jpg`
  : p.drive ? `https://drive.google.com/thumbnail?id=${p.drive}&sz=w${w}` : "";
const clip = (p) => p.clip || (p.media ? `clips/${p.media}.mp4` : "");
// Drive throttles thumbnails, so retry a few times before giving up
const img = (src, cls = "") => src ? `<img src="${src}" class="${cls}" alt="" loading="lazy" onerror="retryImg(this)">` : "";
window.retryImg = (el) => {
  const n = +(el.dataset.r || 0);
  if (n >= 3) return (el.closest(".phone") || el).remove();
  el.dataset.r = n + 1;
  setTimeout(() => { el.src = el.src.replace(/&r=\d+$/, "") + `&r=${n + 1}`; }, 800 + n * 1200);
};

const isMobile = (p) => p.platform === "Mobile";
const platIcon = (p) => isMobile(p) ? ICONS.smartphone : p.platform === "PC" ? ICONS.monitor : "";
// Remember which videos are landscape so the phone frame can turn sideways
const landscape = {};
window.fitPhone = (el) => {
  const land = (el.videoWidth || el.naturalWidth) > (el.videoHeight || el.naturalHeight);
  landscape[el.dataset.drive] = land;
  el.parentElement.classList.toggle("land", land);
  // Phone screen is 1:2; crop near-matching videos to fill it, letterbox the rest
  const w = el.videoWidth || el.naturalWidth, h = el.videoHeight || el.naturalHeight;
  const ratio = (land ? h / w : w / h) / 0.5;
  el.parentElement.classList.toggle("contain", ratio > 1.2 || ratio < 0.83);
  el.parentElement.classList.add("ready");
};

$("#gameCount").textContent = games.length;
const rail = $("#rail");
rail.innerHTML = games.map((p, i) => `
  <button class="tile ${save.cleared.includes(p.drive) ? "cleared" : ""}" role="option" data-i="${i}" data-genre="${p.genre}"
    aria-label="${p.title}">
    ${img(thumb(p, 480))}
    <span class="tile-no">LV ${pad(i + 1)}</span>
    <span class="tile-done">★</span>
    ${p.badge ? `<span class="tile-badge">${p.badge}</span>` : ""}
    <span class="tile-name">${p.title}</span>
    <span class="tile-plat" title="${p.platform || ""}">${platIcon(p)}</span>
  </button>`).join("");
const tiles = $$(".tile", rail);

let sel = -1;
function select(i, { scroll = true } = {}) {
  if (i === sel || !games[i]) return;
  sel = i;
  stopTrailer();
  const p = games[i];
  tiles.forEach((t, j) => { t.classList.toggle("sel", j === i); t.setAttribute("aria-selected", j === i); });
  // Scroll only the rail sideways; scrollIntoView would also move the page
  if (scroll) {
    const t = tiles[i];
    rail.scrollTo({ left: t.offsetLeft - rail.offsetLeft - (rail.clientWidth - 240) / 2, behavior: reduceMotion ? "auto" : "smooth" });
  }

  // Background: real clip if there is one, otherwise a frame from the game's video
  const bg = $("#stageBg");
  const c = clip(p);
  const media = c
    ? `<video src="${c}" poster="${thumb(p)}" data-drive="${p.drive}" autoplay muted loop playsinline onloadedmetadata="fitPhone(this)"></video>`
    : `<img src="${thumb(p, 1280)}" alt="" data-drive="${p.drive}" onload="fitPhone(this)" onerror="retryImg(this)">`;
  bg.innerHTML = isMobile(p)
    ? img(thumb(p, 1280), "blur") + `<div class="phone ${landscape[p.drive] ? "land" : ""}">${media}</div>`
    : c ? media : img(thumb(p, 1920));
  $("#liveTag").classList.toggle("off", !c);

  const hero = $("#gameHero");
  hero.classList.remove("swap"); void hero.offsetWidth; hero.classList.add("swap");
  $("#gKicker").textContent = ["Level " + pad(i + 1), "Unity", p.year].filter(Boolean).join(" · ");
  $("#gTitle").textContent = p.title;
  $("#gTitle").classList.toggle("long", p.title.split(" ").some((w) => w.length > 9) || p.title.length > 18);
  $("#gTags").innerHTML = (p.platform ? `<span class="tag plat">${platIcon(p)}${p.platform}</span>` : "") +
    [p.genre, ...(p.tags || [])].map((t, j) => `<span class="tag ${j ? "alt" : ""}">${t}</span>`).join("");
  $("#gDesc").textContent = p.desc || "";
  const store = $("#gStore");
  store.hidden = !p.store;
  if (p.store) store.href = p.store;
  const code = $("#gCode");
  code.hidden = !p.code;
  if (p.code) code.href = p.code;

  const rows = [["Studio", p.studio], ["Team", p.team], ["My role", p.role], ["Engine", p.engine || "Unity · C#"], ["Platform", p.platform], ["Year", p.year]].filter((r) => r[1]);
  $("#gRows").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("#gFeats").innerHTML = (p.features || []).map((f) => `<li>${f}</li>`).join("");

  if (!save.browsed.includes(i)) {
    save.browsed.push(i); persist();
    if (save.browsed.length >= 5) unlock("browse");
  }
  beep(340 + i * 12, 0.04);
}

// Hover previews a game (desktop), click selects / opens the trailer
let hoverTimer;
rail.addEventListener("pointerover", (e) => {
  const t = e.target.closest(".tile");
  if (!t || e.pointerType !== "mouse" || launcher.classList.contains("playing")) return;
  clearTimeout(hoverTimer);
  hoverTimer = setTimeout(() => select(+t.dataset.i, { scroll: false }), 140);
});
rail.addEventListener("pointerleave", () => clearTimeout(hoverTimer));
rail.addEventListener("click", (e) => {
  const t = e.target.closest(".tile");
  if (!t) return;
  clearTimeout(hoverTimer);
  const i = +t.dataset.i;
  select(i);
  if (e.detail !== 0) playTrailer(i, e);
});
$("#gTrailer").addEventListener("click", (e) => playTrailer(sel, e));

const genres = ["All", ...new Set(games.map((p) => p.genre))];
$("#filters").innerHTML = genres.map((g, i) =>
  `<button class="chip" role="tab" aria-selected="${i === 0}" data-g="${g}">${g}</button>`).join("");
$("#filters").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  $$(".chip").forEach((c) => c.setAttribute("aria-selected", c === chip));
  const g = chip.dataset.g;
  tiles.forEach((t) => t.classList.toggle("hide", g !== "All" && t.dataset.genre !== g));
  const first = tiles.find((t) => !t.classList.contains("hide"));
  if (tiles[sel]?.classList.contains("hide") && first) select(+first.dataset.i);
  beep(520, 0.05);
});

function step(dir) {
  const visible = tiles.filter((t) => !t.classList.contains("hide"));
  const at = visible.indexOf(tiles[sel]);
  const next = visible[(at + dir + visible.length) % visible.length];
  select(+next.dataset.i);
  if (rail.contains(document.activeElement)) next.focus({ preventScroll: true });
}

/* ---------- Trailer plays on the big stage ---------- */
const launcher = $("#library"), playerVideo = $("#playerVideo");
function playTrailer(i, e) {
  const p = games[i];
  if (!p?.media) return;
  // Full trailers are hosted with the site (trailers/), so they fit the phone frame exactly
  playerVideo.poster = thumb(p);
  playerVideo.src = `trailers/${p.media}.mp4`;
  playerVideo.parentElement.classList.toggle("phone", isMobile(p));
  playerVideo.parentElement.classList.toggle("land", !!landscape[p.drive]);
  playerVideo.play().catch(() => {});
  launcher.classList.add("playing");
  if (innerWidth <= 960) stage.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  jingle();
  if (!save.cleared.includes(p.drive)) {
    save.cleared.push(p.drive);
    tiles[i].classList.add("cleared");
    addXP(25, e?.clientX, e?.clientY);
  }
  unlock("trailer");
  if (save.cleared.length >= 5) unlock("binge");
}
function stopTrailer() {
  if (!launcher.classList.contains("playing")) return;
  launcher.classList.remove("playing");
  playerVideo.pause();
  playerVideo.removeAttribute("src");
  playerVideo.load();
}
$("#playerClose").addEventListener("click", () => { stopTrailer(); tiles[sel].focus({ preventScroll: true }); });

select(0, { scroll: false });

/* ---------- Copy email ---------- */
$("#copyEmail").addEventListener("click", async (e) => {
  const small = e.currentTarget.querySelector("small");
  try { await navigator.clipboard.writeText(D.email); small.textContent = "copied! ✔"; }
  catch { location.href = `mailto:${D.email}`; }
  setTimeout(() => { small.textContent = "click to copy"; }, 2000);
  jingle();
  unlock("party");
});

/* ---------- Keyboard: library browsing, Esc, Konami ---------- */
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let kIdx = 0, libraryVisible = true;
// Keys belong to the video while one is fullscreen (arrows seek, Esc exits)
const inFullscreen = () => !!(document.fullscreenElement || document.webkitFullscreenElement || playerVideo.webkitDisplayingFullscreen);
document.addEventListener("keydown", (e) => {
  if (inFullscreen()) return;
  if (!boot.classList.contains("gone") && ["Enter", " "].includes(e.key)) { e.preventDefault(); startGame(); return; }
  if (e.key === "Escape") stopTrailer();

  const typing = e.target.closest?.("input, textarea, video");
  // While a trailer plays, ←/→ and Enter are left to the video player
  if (!typing && libraryVisible && !launcher.classList.contains("playing")) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); step(e.key === "ArrowRight" ? 1 : -1); }
    if (e.key === "Enter" && (e.target === document.body || rail.contains(e.target))) { e.preventDefault(); playTrailer(sel); }
  }

  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  kIdx = key === KONAMI[kIdx] ? kIdx + 1 : key === KONAMI[0] ? 1 : 0;
  if (kIdx === KONAMI.length) {
    kIdx = 0;
    document.body.classList.toggle("turbo");
    toast("🌈", "Cheat code", "Rainbow mode toggled");
    unlock("konami");
  }
});

/* ---------- Section visits, nav highlight, reveal ---------- */
const sections = $$("[data-section]");
const navLinks = $$(".hud-nav a");
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const id = en.target.id;
    navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === `#${id}`));
    if (id === "profile") typeBio();
    if (id === "channel" && !channelSeen) { channelSeen = true; countUp(); }
    if (!save.visited.includes(id)) {
      save.visited.push(id);
      if (id !== "library") addXP(20);
      if (sections.every((s) => save.visited.includes(s.id))) unlock("explorer");
      persist();
    }
  });
}, { rootMargin: "-40% 0px -40% 0px" });
sections.forEach((s) => io.observe(s));

const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); revealIO.unobserve(en.target); }
  });
}, { threshold: 0.1 });
$$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; revealIO.observe(el); });

/* ---------- Bug hunt over the gameplay stage ---------- */
const stage = $("#stage"), canvas = $("#world"), ctx = canvas.getContext("2d");
let W = 0, H = 0;
const bugs = [], particles = [];
$("#bugCount").textContent = save.bugs;

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = canvas.clientWidth; H = canvas.clientHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener("resize", resize);
resize();

function spawnBug() {
  const side = Math.random() < 0.5;
  bugs.push({
    x: side ? -20 : W + 20,
    y: H * (0.2 + Math.random() * 0.5),
    a: side ? Math.random() * 0.6 - 0.3 : Math.PI + Math.random() * 0.6 - 0.3,
    v: 0.6 + Math.random() * 0.9,
    leg: Math.random() * 6,
    hue: [150, 330, 50][Math.floor(Math.random() * 3)],
  });
}

function drawBug(b) {
  ctx.save();
  ctx.translate(b.x, b.y); ctx.rotate(b.a);
  ctx.strokeStyle = `hsl(${b.hue} 100% 70%)`; ctx.lineWidth = 2;
  for (let i = -1; i <= 1; i++) {
    const w = Math.sin(b.leg + i) * 4;
    ctx.beginPath(); ctx.moveTo(i * 5, 0); ctx.lineTo(i * 5 + w, -11); ctx.moveTo(i * 5, 0); ctx.lineTo(i * 5 - w, 11); ctx.stroke();
  }
  ctx.fillStyle = `hsl(${b.hue} 100% 60%)`;
  ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.ellipse(0, 0, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(11, 0, 5, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(0,0,0,.5)"; ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(8, 0); ctx.stroke();
  ctx.restore();
}

new IntersectionObserver(([en]) => { libraryVisible = en.isIntersecting; }, { threshold: 0.3 }).observe($("#library"));

function loop() {
  if (libraryVisible && !launcher.classList.contains("playing")) {
    ctx.clearRect(0, 0, W, H);
    if (bugs.length < (W < 600 ? 2 : 4) && Math.random() < 0.012) spawnBug();
    for (let i = bugs.length - 1; i >= 0; i--) {
      const b = bugs[i];
      b.a += (Math.random() - 0.5) * 0.08;
      b.x += Math.cos(b.a) * b.v; b.y += Math.sin(b.a) * b.v;
      b.leg += b.v * 0.4;
      if (b.y < H * 0.12 || b.y > H * 0.8) b.a = -b.a;
      if (b.x < -40 || b.x > W + 40) bugs.splice(i, 1);
      else drawBug(b);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.15; p.life--;
      ctx.globalAlpha = p.life / 40; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 4, 4);
      if (p.life <= 0) particles.splice(i, 1);
    }
    ctx.globalAlpha = 1;
  }
  requestAnimationFrame(loop);
}
if (!reduceMotion) requestAnimationFrame(loop);

// The hero text lets clicks through to the canvas underneath
stage.addEventListener("pointerdown", (e) => {
  if (launcher.classList.contains("playing")) return;
  const r = canvas.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  const hit = bugs.findIndex((b) => Math.hypot(b.x - x, b.y - y) < 24);
  if (hit < 0) return;
  const b = bugs.splice(hit, 1)[0];
  for (let i = 0; i < 18; i++) {
    particles.push({ x: b.x, y: b.y, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.8) * 6, life: 40, c: `hsl(${b.hue} 100% 65%)` });
  }
  beep(200, 0.15, "sawtooth", -150);
  save.bugs++;
  $("#bugCount").textContent = save.bugs;
  addXP(10, e.clientX, e.clientY);
  unlock("bug1");
  if (save.bugs >= 10) unlock("bug10");
});

renderXP();
renderAchievements();
