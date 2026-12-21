/* 一段未知的GAL人生 — 引擎（女主视角·测试版）
 * 无数值：结局与选项锁只看 flags / 选择记录。
 * 种子先定作品，再定“她”与性格（性格仅影响种子结果，不显示、不改数值）。
 */
(function () {
  "use strict";

  var DATA = window.GalProtagonistData;
  var SAVE_KEY = "gal-protagonist:save:v3";
  var SEED_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  var $ = function (id) { return document.getElementById(id); };
  var el = {
    home: $("proto-home"), home2: $("proto-home2"),
    seedTag: $("proto-seed"),
    intro: $("proto-intro"), play: $("proto-play"), ending: $("proto-ending"),
    start: $("proto-start"), resume: $("proto-resume"),
    seedForm: $("proto-seedform"), seedInput: $("proto-seed-input"),
    progressText: $("proto-progress-text"), progressFill: $("proto-progress-fill"),
    status: $("proto-status"),
    time: $("proto-time"), kind: $("proto-kind"), text: $("proto-text"),
    result: $("proto-result"), choices: $("proto-choices"),
    nextWrap: $("proto-next-wrap"), next: $("proto-next"), quit: $("proto-quit"),
    endKind: $("proto-ending-kind"), endTitle: $("proto-ending-title"),
    endText: $("proto-ending-text"), endEpitaph: $("proto-ending-epitaph"),
    endStats: $("proto-ending-stats"), logList: $("proto-log-list"),
    revealBtn: $("proto-reveal-btn"), revealCard: $("proto-reveal-card"),
    revealTitle: $("proto-reveal-title"), revealNote: $("proto-reveal-note"),
    again: $("proto-again"), copySeed: $("proto-copy-seed"), toast: $("proto-toast"),
  };

  var state = null;

  function hashSeed(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function randomSeed() {
    var keys = [];
    DATA.stories.forEach(function (s) { if (s.seedKey) keys.push(s.seedKey); });
    var buf = new Uint32Array(5);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(buf);
    else for (var k = 0; k < 5; k++) buf[k] = Math.floor(Math.random() * 4294967296);
    var out = keys.length ? keys[buf[0] % keys.length] : SEED_CHARS[buf[0] % SEED_CHARS.length];
    for (var i = 1; i < 5; i++) out += SEED_CHARS[buf[i] % SEED_CHARS.length];
    return out;
  }
  function normalizeSeed(s) {
    return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
  }

  function storyById(id) {
    for (var i = 0; i < DATA.stories.length; i++) if (DATA.stories[i].id === id) return DATA.stories[i];
    return DATA.stories[0];
  }
  function storyBySeed(seed) {
    var first = String(seed || "").charAt(0).toUpperCase();
    for (var i = 0; i < DATA.stories.length; i++) {
      if (DATA.stories[i].seedKey === first) return DATA.stories[i];
    }
    var srng = mulberry32(hashSeed(seed));
    return DATA.stories[Math.floor(srng() * DATA.stories.length)];
  }
  function routeOf(story, heroineId) {
    for (var i = 0; i < story.heroines.length; i++) if (story.heroines[i].id === heroineId) return story.heroines[i];
    return story.heroines[0];
  }
  function traitByName(story, name) {
    for (var i = 0; i < story.traits.length; i++) if (story.traits[i].name === name) return story.traits[i];
    return story.traits[0] || { name: "" };
  }

  function newState(seed) {
    var rng = mulberry32(hashSeed(seed));
    var story = storyBySeed(seed);
    rng();
    var heroine = story.heroines[Math.floor(rng() * story.heroines.length)];
    var trait = story.traits[Math.floor(rng() * story.traits.length)];
    return {
      seed: seed, storyId: story.id, heroineId: heroine.id,
      identity: heroine.name, trait: trait.name,
      phase: "intro", idx: -1, pending: null,
      flags: {}, log: [], endingId: null, revealed: false,
      v: 3
    };
  }

  function isLocked(choice, s) {
    return !!(choice.lock && typeof choice.lock.need === "function" && !choice.lock.need(s));
  }

  function nextEventIndex(s, route, from) {
    for (var i = from; i < route.events.length; i++) {
      var ev = route.events[i];
      if (!ev.require || ev.require(s)) return i;
    }
    return route.events.length;
  }

  function pickEnding(s, route) {
    for (var i = 0; i < route.endings.length; i++) {
      if (route.endings[i].when(s)) return route.endings[i];
    }
    return route.endings[route.endings.length - 1];
  }
  function endingById(route, id) {
    for (var i = 0; i < route.endings.length; i++) if (route.endings[i].id === id) return route.endings[i];
    return route.endings[route.endings.length - 1];
  }

  function save() {
    try { if (state) localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function load() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || !s.storyId || !s.heroineId || s.v !== 3) return null;
      return s;
    } catch (e) { return null; }
  }
  function clearSave() {
    try {
      localStorage.removeItem(SAVE_KEY);
      localStorage.removeItem("gal-protagonist:save:v2");
    } catch (e) {}
  }

  function show(which) {
    el.intro.hidden = which !== "intro";
    el.play.hidden = which !== "play";
    el.ending.hidden = which !== "ending";
    if (state && which !== "intro") {
      el.seedTag.hidden = false;
      el.seedTag.textContent = "种子 " + state.seed;
    } else {
      el.seedTag.hidden = true;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderIntro() {
    state = null;
    var saved = load();
    el.resume.hidden = !(saved && saved.phase !== "intro");
    show("intro");
  }

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderOpening(story, route) {
    el.progressText.textContent = "开场";
    el.progressFill.style.width = "0%";
    if (el.status) el.status.innerHTML = "";
    el.time.textContent = (route.events[0] && route.events[0].time) ? route.events[0].time.split(" · ")[0] : "";
    el.kind.textContent = "开场";
    el.text.textContent = route.intro.setting + "\n" + route.intro.role;
    el.result.hidden = true;
    el.choices.innerHTML = "";
    el.nextWrap.hidden = false;
    el.next.textContent = "开始";
  }

  function renderEvent(story, route) {
    var ev = route.events[state.idx];
    var total = route.events.length;
    el.progressText.textContent = (state.idx + 1) + " / " + total;
    el.progressFill.style.width = Math.round(((state.idx + 1) / total) * 100) + "%";
    if (el.status) el.status.innerHTML = "";
    el.time.textContent = ev.time;
    el.kind.textContent = ev.kind || "日常";
    el.text.textContent = ev.text;
    el.next.textContent = "继续";

    if (state.pending) {
      renderPending(route, ev);
      return;
    }
    el.result.hidden = true;
    el.nextWrap.hidden = true;
    el.choices.innerHTML = "";
    ev.choices.forEach(function (c, i) {
      var locked = isLocked(c, state);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "proto-choice";
      btn.disabled = locked;
      btn.innerHTML = '<span class="proto-choice__key" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="proto-choice__body">' + esc(c.text) +
        (locked ? '<span class="proto-choice__lock">🔒 ' + esc(c.lock.why) + '</span>' : "") +
        '</span>';
      btn.addEventListener("click", function () { choose(i); });
      el.choices.appendChild(btn);
    });
  }

  function renderPending(route, ev) {
    el.choices.innerHTML = "";
    el.result.hidden = false;
    el.result.textContent = state.pending.note || "";
    el.nextWrap.hidden = false;
    var isLast = nextEventIndex(state, route, state.idx + 1) >= route.events.length;
    el.next.textContent = isLast ? "看看结局" : "继续";
  }

  function renderEnding(story, route) {
    var end = endingById(route, state.endingId);
    el.progressFill.style.width = "100%";
    el.endKind.textContent = end.kind || "结局";
    el.endTitle.textContent = end.title;
    el.endText.textContent = end.text;
    el.endEpitaph.textContent = end.epitaph || "";
    if (el.endStats) el.endStats.innerHTML = "";
    el.logList.innerHTML = state.log.map(function (l) {
      return "<li><span>" + esc(l.time) + "</span>" + esc(l.choice) + "</li>";
    }).join("");

    if (state.revealed) {
      el.revealBtn.hidden = true;
      el.revealCard.hidden = false;
      el.revealTitle.textContent = story.reveal.title;
      el.revealNote.textContent = story.reveal.note;
    } else {
      el.revealBtn.hidden = false;
      el.revealCard.hidden = true;
      el.revealTitle.textContent = "";
      el.revealNote.textContent = "";
    }
    el.toast.textContent = "";
    show("ending");
  }

  function currentRoute() {
    var story = storyById(state.storyId);
    return { story: story, route: routeOf(story, state.heroineId) };
  }

  function render() {
    if (!state) return renderIntro();
    var ctx = currentRoute();
    if (state.phase === "opening") { show("play"); renderOpening(ctx.story, ctx.route); }
    else if (state.phase === "event") { show("play"); renderEvent(ctx.story, ctx.route); }
    else if (state.phase === "ending") { renderEnding(ctx.story, ctx.route); }
    else renderIntro();
  }

  function startGame(seed) {
    seed = normalizeSeed(seed) || randomSeed();
    state = newState(seed);
    state.phase = "opening";
    save();
    render();
  }

  function choose(i) {
    var ctx = currentRoute();
    var ev = ctx.route.events[state.idx];
    var c = ev.choices[i];
    if (!c || isLocked(c, state) || state.pending) return;
    if (c.set) Object.keys(c.set).forEach(function (k) { state.flags[k] = c.set[k]; });
    state.log.push({ time: ev.time, choice: c.text });
    state.pending = { note: c.note };
    save();
    renderEvent(ctx.story, ctx.route);
  }

  function advance() {
    var ctx = currentRoute();
    if (state.phase === "opening") {
      state.idx = nextEventIndex(state, ctx.route, 0);
      state.phase = "event";
    } else if (state.phase === "event") {
      if (!state.pending) return;
      state.pending = null;
      var n = nextEventIndex(state, ctx.route, state.idx + 1);
      if (n >= ctx.route.events.length) {
        state.endingId = pickEnding(state, ctx.route).id;
        state.phase = "ending";
      } else {
        state.idx = n;
      }
    }
    save();
    render();
  }

  function quit() {
    clearSave();
    state = null;
    renderIntro();
  }

  function reveal() {
    if (!state || state.phase !== "ending") return;
    state.revealed = true;
    save();
    render();
  }

  function copySeed() {
    if (!state) return;
    var t = state.seed;
    function ok() {
      el.toast.textContent = "已复制种子 " + t;
      setTimeout(function () { el.toast.textContent = ""; }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(ok).catch(function () {
        el.seedInput.value = t; el.seedInput.select(); ok();
      });
    } else {
      el.seedInput.value = t; el.seedInput.select(); ok();
    }
  }

  el.start.addEventListener("click", function () { startGame(randomSeed()); });
  el.resume.addEventListener("click", function () {
    var s = load();
    if (!s) return;
    state = s;
    var ctx = currentRoute();
    var route = ctx.route;
    if (route && state.phase === "event" && (typeof state.idx !== "number" || state.idx < 0 || state.idx >= route.events.length)) {
      state.pending = null;
      if (!state.endingId) state.endingId = pickEnding(state, route).id;
      state.phase = "ending";
      save();
    }
    render();
  });
  el.seedForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var s = normalizeSeed(el.seedInput.value);
    if (!s) { el.seedInput.focus(); return; }
    startGame(s);
  });
  el.next.addEventListener("click", advance);
  el.quit.addEventListener("click", quit);
  el.revealBtn.addEventListener("click", reveal);
  el.copySeed.addEventListener("click", copySeed);
  el.again.addEventListener("click", function () {
    clearSave();
    startGame(randomSeed());
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-trial-seed]"), function (btn) {
    btn.addEventListener("click", function () {
      el.seedInput.value = btn.getAttribute("data-trial-seed");
      startGame(el.seedInput.value);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (!state || state.phase !== "event" || el.play.hidden) return;
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    if (state.pending) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); advance(); }
      return;
    }
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= 9) {
      var btns = el.choices.querySelectorAll(".proto-choice");
      if (btns[n - 1] && !btns[n - 1].disabled) btns[n - 1].click();
    }
  });

  window.GalProtagonist = {
    getState: function () { return state ? JSON.parse(JSON.stringify(state)) : null; },
    start: startGame,
    setState: function (s) { state = s; save(); render(); },
    endingTitles: function () {
      if (!state) return [];
      var ctx = currentRoute();
      return ctx.route.endings.map(function (e) { return { id: e.id, title: e.title }; });
    },
  };

  renderIntro();
})();
