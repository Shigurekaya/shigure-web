/* 一段未知的GAL人生 — 引擎（女主视角·测试版）
 * 与正篇引擎的差别：每部作品有 1–3 位“她”（story.heroines），
 * 每位“她”有独立的人物表、事件与结局；种子先定作品，再定“她”与性格。
 */
(function () {
  "use strict";

  var DATA = window.GalProtagonistData;
  var SAVE_KEY = "gal-protagonist:save:v2";
  var SEED_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  /* 把作品级的数值上限挂到每位“她”身上，后续一律按 route 取内容 */
  DATA.stories.forEach(function (story) {
    story.heroines.forEach(function (h) {
      h.energyMax = story.energyMax;
      h.statMax = story.statMax;
    });
  });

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

  /* ---------- 随机与种子 ---------- */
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

  /* ---------- 状态 ---------- */
  function storyById(id) {
    for (var i = 0; i < DATA.stories.length; i++) if (DATA.stories[i].id === id) return DATA.stories[i];
    return DATA.stories[0];
  }
  /* 种子首字母 = 作品 seedKey；余下部分决定成为哪位“她”与性格 */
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
    return null;
  }
  function clamp(v, max) { return Math.max(0, Math.min(max, v)); }

  function newState(seed) {
    var rng = mulberry32(hashSeed(seed));
    var story = storyBySeed(seed);
    /* 第一次随机数沿用正篇的消耗顺序，保持“同种子同结果”的约定 */
    rng();
    var heroine = story.heroines[Math.floor(rng() * story.heroines.length)];
    var trait = story.traits[Math.floor(rng() * story.traits.length)];
    var s = {
      seed: seed, storyId: story.id, heroineId: heroine.id,
      identity: heroine.name, trait: trait.name,
      phase: "intro", idx: -1, pending: null,
      energy: 6,
      p: {}, flags: {}, log: [], endingId: null, revealed: false,
    };
    heroine.people.forEach(function (pp) { s.p[pp.key] = { a: 2, u: 1 }; });
    applyFx(s, heroine, heroine.fx);
    applyFx(s, heroine, trait.fx);
    return s;
  }

  function labelOf(route, key) {
    for (var i = 0; i < route.people.length; i++) if (route.people[i].key === key) return route.people[i].short;
    return key;
  }

  function applyFx(s, route, fx) {
    var deltas = [];
    if (!fx) return deltas;
    Object.keys(fx).forEach(function (k) {
      var v = fx[k];
      if (!v) return;
      if (k === "energy") {
        var before = s.energy;
        s.energy = clamp(s.energy + v, route.energyMax);
        if (s.energy !== before) deltas.push({ text: "体力 " + signed(s.energy - before), up: v > 0 });
        return;
      }
      var parts = k.split(".");
      var person = s.p[parts[0]];
      if (!person) return;
      var field = parts[1] === "u" ? "u" : "a";
      var b = person[field];
      person[field] = clamp(b + v, route.statMax);
      if (person[field] !== b) {
        deltas.push({ text: labelOf(route, parts[0]) + (field === "u" ? " 了解 " : " 亲近 ") + signed(person[field] - b), up: v > 0 });
      }
    });
    return deltas;
  }
  function signed(n) { return (n > 0 ? "+" : "") + n; }

  function isLocked(choice, s) {
    return !!(choice.lock && !choice.lock.need(s));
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

  /* ---------- 存档 ---------- */
  function save() {
    try { if (state) localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function load() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || !s.storyId || !s.heroineId || !s.p) return null;
      return s;
    } catch (e) { return null; }
  }
  function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }

  /* ---------- 渲染 ---------- */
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

  function statHtml(name, val, max, tone, sub) {
    var pct = Math.round((val / max) * 100);
    return '<div class="proto-stat">' +
      '<div class="proto-stat__row"><span class="proto-stat__name">' + esc(name) + '</span>' +
      '<span class="proto-stat__val">' + val + '</span></div>' +
      '<div class="proto-bar proto-bar--' + tone + '"><i style="width:' + pct + '%"></i></div>' +
      (sub ? '<div class="proto-stat__sub">' + esc(sub) + '</div>' : "") +
      '</div>';
  }

  function renderStatus(route) {
    var html = "";
    html += statHtml("体力", state.energy, route.energyMax, "energy");
    route.people.forEach(function (pp) {
      var v = state.p[pp.key];
      html += statHtml(pp.short || pp.label, v.a, route.statMax, pp.tone, "亲近 " + v.a + (pp.understand ? " · 了解 " + v.u : ""), true);
    });
    el.status.innerHTML = html;
  }

  function renderOpening(story, route) {
    el.progressText.textContent = "开场";
    el.progressFill.style.width = "0%";
    renderStatus(route);
    el.time.textContent = route.events[0].time.split(" · ")[0];
    el.kind.textContent = "开场";
    var trObj = traitByName(story, state.trait);
    el.text.textContent = "本次的你：" + state.identity +
      "\n\n" + route.intro.setting + "\n" + route.intro.role + "\n" + route.intro.cast +
      "\n\n你的性格：" + state.trait + (trObj ? "。" + trObj.desc : "");
    el.result.hidden = true;
    el.choices.innerHTML = "";
    el.nextWrap.hidden = false;
    el.next.textContent = "开始";
  }

  function renderEvent(story, route) {
    var ev = route.events[state.idx];
    var total = route.events.length;
    el.progressText.textContent = (state.idx + 1) + " / " + total;
    el.progressFill.style.width = Math.round((state.idx / total) * 100) + "%";
    renderStatus(route);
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
    var p = state.pending;
    el.choices.innerHTML = "";
    el.result.hidden = false;
    var chips = (p.deltas || []).map(function (d) {
      return '<span class="proto-chip ' + (d.up ? "proto-chip--up" : "proto-chip--down") + '">' + esc(d.text) + '</span>';
    }).join("");
    el.result.innerHTML = esc(p.note || "") + (chips ? '<span class="proto-card__delta">' + chips + '</span>' : "");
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
    var html = endStat("体力", state.energy, route.energyMax, "energy");
    route.people.forEach(function (pp) {
      var v = state.p[pp.key];
      html += endStat(pp.short + " · 亲近", v.a, route.statMax, pp.tone);
      if (pp.understand) html += endStat(pp.short + " · 了解", v.u, route.statMax, pp.tone);
    });
    el.endStats.innerHTML = html;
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
  function endStat(name, val, max, tone) {
    return '<div class="proto-endstat"><span>' + esc(name) + '</span>' +
      '<div class="proto-bar proto-bar--' + tone + '"><i style="width:' + Math.round(val / max * 100) + '%"></i></div>' +
      '<span>' + val + '</span></div>';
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

  /* ---------- 流程 ---------- */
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
    var deltas = applyFx(state, ctx.route, c.fx);
    if (c.set) Object.keys(c.set).forEach(function (k) { state.flags[k] = c.set[k]; });
    state.log.push({ time: ev.time, choice: c.text });
    state.pending = { note: c.note, deltas: deltas };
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

  function reveal() {
    if (!state || state.phase !== "ending") return;
    state.revealed = true;
    save();
    var ctx = currentRoute();
    renderEnding(ctx.story, ctx.route);
  }

  function quit() {
    if (!window.confirm("要结束这段人生，回到开头吗？")) return;
    clearSave();
    renderIntro();
  }

  function copySeed() {
    if (!state) return;
    var text = state.seed;
    var done = function () { el.toast.textContent = "已复制种子：" + text; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { el.toast.textContent = "本段人生的种子：" + text; });
    } else {
      el.toast.textContent = "本段人生的种子：" + text;
    }
  }

  /* 直接以文件方式打开时，返回链接指向同目录的首页 */
  if (location.protocol === "file:") {
    el.home.setAttribute("href", "index.html");
    el.home2.setAttribute("href", "index.html");
  }

  el.start.addEventListener("click", function () { startGame(); });
  el.again.addEventListener("click", function () { clearSave(); startGame(); });
  el.resume.addEventListener("click", function () {
    var saved = load();
    if (!saved) return;
    state = saved;
    var story = storyById(state.storyId);
    var route = routeOf(story, state.heroineId);
    /* 事件数变化后，旧存档若停在不存在的事件上，直接进入结局 */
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

  /* 试做说明里的示例种子：点一下直接代入 */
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

  /* 供本地验证使用 */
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
