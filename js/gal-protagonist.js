/* 一段未知的GAL人生 — 引擎（测试版） */
(function () {
  "use strict";

  var DATA = window.GalProtagonistData;
  var SAVE_KEY = "gal-protagonist:save:v1";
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
  /* 种子首字母 = 该段时光的 seedKey，保证已发布的种子永远指向同一段故事 */
  function storyBySeed(seed) {
    var first = String(seed || "").charAt(0).toUpperCase();
    for (var i = 0; i < DATA.stories.length; i++) {
      if (DATA.stories[i].seedKey === first) return DATA.stories[i];
    }
    var srng = mulberry32(hashSeed(seed));
    return DATA.stories[Math.floor(srng() * DATA.stories.length)];
  }
  function clamp(v, max) { return Math.max(0, Math.min(max, v)); }

  function newState(seed) {
    var rng = mulberry32(hashSeed(seed));
    var story = storyBySeed(seed);
    /* 旧版第一次随机数用于选故事，这里同样消耗一次，保证老种子的身份/性格不变 */
    rng();
    var identity = story.identities[Math.floor(rng() * story.identities.length)];
    var trait = story.traits[Math.floor(rng() * story.traits.length)];
    var s = {
      seed: seed, storyId: story.id,
      identity: identity.name, trait: trait.name,
      phase: "intro", idx: -1, pending: null,
      energy: 6,
      p: {}, flags: {}, log: [], endingId: null, revealed: false,
    };
    story.people.forEach(function (pp) { s.p[pp.key] = { a: 2, u: 1 }; });
    applyFx(s, story, identity.fx);
    applyFx(s, story, trait.fx);
    return s;
  }

  var LABEL = {};
  function labelOf(story, key) {
    for (var i = 0; i < story.people.length; i++) if (story.people[i].key === key) return story.people[i].short;
    return key;
  }

  function applyFx(s, story, fx) {
    var deltas = [];
    if (!fx) return deltas;
    Object.keys(fx).forEach(function (k) {
      var v = fx[k];
      if (!v) return;
      if (k === "energy") {
        var before = s.energy;
        s.energy = clamp(s.energy + v, story.energyMax);
        if (s.energy !== before) deltas.push({ text: "体力 " + signed(s.energy - before), up: v > 0 });
        return;
      }
      var parts = k.split(".");
      var person = s.p[parts[0]];
      if (!person) return;
      var field = parts[1] === "u" ? "u" : "a";
      var b = person[field];
      person[field] = clamp(b + v, story.statMax);
      if (person[field] !== b) {
        deltas.push({ text: labelOf(story, parts[0]) + (field === "u" ? " 了解 " : " 亲近 ") + signed(person[field] - b), up: v > 0 });
      }
    });
    return deltas;
  }
  function signed(n) { return (n > 0 ? "+" : "") + n; }

  function isLocked(choice, s) {
    return !!(choice.lock && !choice.lock.need(s));
  }

  function nextEventIndex(s, story, from) {
    for (var i = from; i < story.events.length; i++) {
      var ev = story.events[i];
      if (!ev.require || ev.require(s)) return i;
    }
    return story.events.length;
  }

  function pickEnding(s, story) {
    for (var i = 0; i < story.endings.length; i++) {
      if (story.endings[i].when(s)) return story.endings[i];
    }
    return story.endings[story.endings.length - 1];
  }
  function endingById(story, id) {
    for (var i = 0; i < story.endings.length; i++) if (story.endings[i].id === id) return story.endings[i];
    return pickEnding(state, story);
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
      if (!s || !s.storyId || !s.p) return null;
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

  function renderStatus(story) {
    var html = "";
    html += statHtml("体力", state.energy, story.energyMax, "energy");
    story.people.forEach(function (pp) {
      var v = state.p[pp.key];
      html += statHtml(pp.short || pp.label, v.a, story.statMax, pp.tone, "亲近 " + v.a + (pp.understand ? " · 了解 " + v.u : ""), true, pp);
    });
    el.status.innerHTML = html;
  }
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function statHtml(name, val, max, tone, sub, isPerson) {
    var pct = Math.round((val / max) * 100);
    return '<div class="proto-stat">' +
      '<div class="proto-stat__row"><span class="proto-stat__name">' + esc(name) + '</span>' +
      '<span class="proto-stat__val">' + val + '</span></div>' +
      '<div class="proto-bar proto-bar--' + tone + '"><i style="width:' + pct + '%"></i></div>' +
      (sub ? '<div class="proto-stat__sub">' + esc(sub) + '</div>' : "") +
      '</div>';
  }

  function renderOpening(story) {
    var total = story.events.length;
    el.progressText.textContent = "开场";
    el.progressFill.style.width = "0%";
    renderStatus(story);
    el.time.textContent = story.events[0].time.split(" · ")[0];
    el.kind.textContent = "开场";
    var idObj = findByName(story.identities, state.identity);
    var trObj = findByName(story.traits, state.trait);
    el.text.textContent = story.intro.setting + "\n" + story.intro.role + "\n" + story.intro.cast +
      "\n\n你的身份：" + state.identity + (idObj ? "。" + idObj.desc : "") +
      "\n你的性格：" + state.trait + (trObj ? "。" + trObj.desc : "");
    el.result.hidden = true;
    el.choices.innerHTML = "";
    el.nextWrap.hidden = false;
    el.next.textContent = "开始";
    void total;
  }
  function findByName(arr, name) {
    for (var i = 0; i < arr.length; i++) if (arr[i].name === name) return arr[i];
    return null;
  }

  function renderEvent(story) {
    var ev = story.events[state.idx];
    var total = story.events.length;
    el.progressText.textContent = (state.idx + 1) + " / " + total;
    el.progressFill.style.width = Math.round((state.idx / total) * 100) + "%";
    renderStatus(story);
    el.time.textContent = ev.time;
    el.kind.textContent = ev.kind || "日常";
    el.text.textContent = ev.text;
    el.next.textContent = "继续";

    if (state.pending) {
      renderPending(story, ev);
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

  function renderPending(story, ev) {
    var p = state.pending;
    el.choices.innerHTML = "";
    el.result.hidden = false;
    var chips = (p.deltas || []).map(function (d) {
      return '<span class="proto-chip ' + (d.up ? "proto-chip--up" : "proto-chip--down") + '">' + esc(d.text) + '</span>';
    }).join("");
    el.result.innerHTML = esc(p.note || "") + (chips ? '<span class="proto-card__delta">' + chips + '</span>' : "");
    el.nextWrap.hidden = false;
    var isLast = nextEventIndex(state, story, state.idx + 1) >= story.events.length;
    el.next.textContent = isLast ? "看看结局" : "继续";
  }

  function renderEnding(story) {
    var end = endingById(story, state.endingId);
    el.progressFill.style.width = "100%";
    el.endKind.textContent = end.kind || "结局";
    el.endTitle.textContent = end.title;
    el.endText.textContent = end.text;
    el.endEpitaph.textContent = end.epitaph || "";
    var html = endStat("体力", state.energy, story.energyMax, "energy");
    story.people.forEach(function (pp) {
      var v = state.p[pp.key];
      html += endStat(pp.label + " · 亲近", v.a, story.statMax, pp.tone);
      if (pp.understand) html += endStat(pp.label + " · 了解", v.u, story.statMax, pp.tone);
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

  function render() {
    if (!state) return renderIntro();
    var story = storyById(state.storyId);
    if (state.phase === "opening") { show("play"); renderOpening(story); }
    else if (state.phase === "event") { show("play"); renderEvent(story); }
    else if (state.phase === "ending") { renderEnding(story); }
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
    var story = storyById(state.storyId);
    var ev = story.events[state.idx];
    var c = ev.choices[i];
    if (!c || isLocked(c, state) || state.pending) return;
    var deltas = applyFx(state, story, c.fx);
    if (c.set) Object.keys(c.set).forEach(function (k) { state.flags[k] = c.set[k]; });
    state.log.push({ time: ev.time, choice: c.text });
    state.pending = { note: c.note, deltas: deltas };
    save();
    renderEvent(story);
  }

  function advance() {
    var story = storyById(state.storyId);
    if (state.phase === "opening") {
      state.idx = nextEventIndex(state, story, 0);
      state.phase = "event";
    } else if (state.phase === "event") {
      if (!state.pending) return;
      state.pending = null;
      var n = nextEventIndex(state, story, state.idx + 1);
      if (n >= story.events.length) {
        state.endingId = pickEnding(state, story).id;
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
    renderEnding(storyById(state.storyId));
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
    /* 事件缩短后，旧存档可能停在已经不存在的事件上，直接进入结局，避免页面出错 */
    if (story && state.phase === "event" && (typeof state.idx !== "number" || state.idx < 0 || state.idx >= story.events.length)) {
      state.pending = null;
      if (!state.endingId) state.endingId = pickEnding(state, story).id;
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
  };

  var saved = load();
  if (saved && saved.phase !== "intro") {
    state = null;
  }
  renderIntro();
})();
