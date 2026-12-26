'use strict';

// Nature Heuristics — minimal mineral-paper specimen deck with full-cycle Fisher-Yates shuffle,
// local bookmarks, #id deep linking, optional soft river-stone tap sound, and 18-language shell.
const STORAGE_KEY = 'nature-heuristics:state:v1';
const SCHEMA_VERSION = 1;
const MAX_HISTORY = 20;
const ID_ALIASES = {
  'ant-solar-polar-rain-drop': 'mosquito-raindrop-momentum'
};
const ITEMS = typeof NATURE_HEURISTICS !== 'undefined' ? NATURE_HEURISTICS : [];
const ITEM_BY_ID = new Map(ITEMS.map(item => [item.id, item]));

function resolveItemId(id) {
  if (typeof id !== 'string') return '';
  if (ITEM_BY_ID.has(id)) return id;
  const alias = ID_ALIASES[id];
  return alias && ITEM_BY_ID.has(alias) ? alias : '';
}

let state = {
  schemaVersion: SCHEMA_VERSION,
  lang: '',
  sound: true,
  bilingual: false,
  deck: [],
  cursor: 0,
  bookmarks: []
};

let currentLang = 'en';
let activeItemId = '';
let historyStack = [];
let viewingExternal = false;
let audioCtx = null;
let toastTimer = null;
let turnTimer = null;
let undoAction = null;

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted private browsing failures.
  }
}

function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}

function shuffledIds(avoidFirstId) {
  const arr = ITEMS.map(item => item.id);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirstId && arr.length > 1 && arr[0] === avoidFirstId) {
    const swap = 1 + Math.floor(Math.random() * (arr.length - 1));
    [arr[0], arr[swap]] = [arr[swap], arr[0]];
  }
  return arr;
}

function sanitizeDeck(deck) {
  if (!Array.isArray(deck) || deck.length !== ITEMS.length) return null;
  const seen = new Set();
  for (const id of deck) {
    if (!ITEM_BY_ID.has(id) || seen.has(id)) return null;
    seen.add(id);
  }
  return deck.slice();
}

function loadState() {
  const saved = readStorage();
  if (saved) {
    if (typeof saved.lang === 'string' && (!saved.lang || Object.hasOwn(messages, saved.lang))) {
      state.lang = saved.lang;
    }
    if (typeof saved.sound === 'boolean') state.sound = saved.sound;
    if (typeof saved.bilingual === 'boolean') state.bilingual = saved.bilingual;
    if (Array.isArray(saved.bookmarks)) {
      const unique = [];
      const seen = new Set();
      for (const id of saved.bookmarks) {
        const resolved = resolveItemId(id);
        if (resolved && !seen.has(resolved)) {
          seen.add(resolved);
          unique.push(resolved);
        }
      }
      state.bookmarks = unique;
    }
    const cleanDeck = sanitizeDeck(saved.deck);
    if (cleanDeck) {
      state.deck = cleanDeck;
      if (Number.isInteger(saved.cursor) && saved.cursor >= 0 && saved.cursor < cleanDeck.length) {
        state.cursor = saved.cursor;
      }
    }
  }
  if (!state.deck.length && ITEMS.length) {
    state.deck = shuffledIds();
    state.cursor = 0;
    if (saved) writeStorage();
  }
}

function resolveLanguage() {
  const params = new URLSearchParams(location.search);
  const urlLang = matchLanguage(params.get('lang'));
  if (urlLang) return urlLang;
  if (state.lang && Object.hasOwn(messages, state.lang)) return state.lang;
  return detectLanguage(navigator.languages, navigator.language);
}

function glossKey(lang) {
  return lang === 'zh-TW' ? 'zh' : 'en';
}

function padIndex(n) {
  const width = Math.max(3, String(ITEMS.length).length);
  return String(n).padStart(width, '0');
}

function showToast(text, onUndo) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const undoBtn = document.getElementById('toastUndo');
  if (!toast || !toastText) return;
  if (toastTimer) clearTimeout(toastTimer);
  toastText.textContent = text;
  undoAction = typeof onUndo === 'function' ? onUndo : null;
  if (undoBtn) {
    undoBtn.hidden = !undoAction;
    undoBtn.textContent = messages[currentLang].bookmarkUndo;
  }
  toast.hidden = false;
  try { toast.showPopover?.(); } catch {}
  toastTimer = setTimeout(() => {
    try { toast.hidePopover?.(); } catch {}
    toast.hidden = true;
    undoAction = null;
  }, undoAction ? 3600 : 1900);
}

// Gentle natural wood/stone index-card tap combined with soft dry-leaf brush
function playSpecimenSound() {
  if (!state.sound) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const now = audioCtx.currentTime;

    // Warm hollow wood/pebble pulse (~60ms decay)
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(165, now + 0.055);
    const oscGain = audioCtx.createGain();
    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.linearRampToValueAtTime(0.075, now + 0.004);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.068);
    osc.connect(oscGain);
    oscGain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.075);

    // Faint archival card brush (high-passed gentle noise)
    const duration = 0.055;
    const frameCount = Math.max(1, Math.floor(audioCtx.sampleRate * duration));
    const buffer = audioCtx.createBuffer(1, frameCount, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      const env = Math.sin(Math.PI * (i / frameCount));
      data[i] = (Math.random() * 2 - 1) * env * 0.14;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400;
    filter.Q.value = 1.2;
    const noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.linearRampToValueAtTime(0.08, now + 0.01);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(audioCtx.destination);
    noise.start(now);
    noise.stop(now + duration + 0.01);
  } catch {
    // Softly ignore autoplay or audio hardware errors.
  }
}

function closeAudioQuietly() {
  if (!audioCtx) return;
  try {
    if (audioCtx.state !== 'closed') audioCtx.close().catch(() => {});
  } catch {}
  audioCtx = null;
}

function updateFeedbackLink() {
  const feedback = document.getElementById('feedback');
  if (!feedback) return;
  const rel = typeof RELEASE === 'string' ? RELEASE : 'v003';
  feedback.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?app=nature-heuristics&v=' +
    encodeURIComponent(rel) + '&lang=' + encodeURIComponent(currentLang));
}

function pushHistory(id) {
  if (!id || !ITEM_BY_ID.has(id)) return;
  if (historyStack[historyStack.length - 1] === id) return;
  historyStack.push(id);
  if (historyStack.length > MAX_HISTORY) historyStack.shift();
}

function updatePrevButton() {
  const prevBtn = document.getElementById('prevBtn');
  if (!prevBtn) return;
  prevBtn.disabled = historyStack.length === 0;
}

function renderCard(item, animate) {
  if (!item) return;
  const card = document.getElementById('card');
  const apply = () => {
    activeItemId = item.id;
    const t = messages[currentLang];
    const gk = glossKey(currentLang);
    const altKey = gk === 'zh' ? 'en' : 'zh';
    const deckPos = state.deck.indexOf(item.id);
    const idxNum = deckPos >= 0 ? deckPos + 1 : 1;

    document.getElementById('cardIndex').textContent = padIndex(idxNum) + ' / ' + padIndex(ITEMS.length);
    document.getElementById('cardField').textContent = item.field[gk];
    document.getElementById('cardTag').textContent = t['tag_' + item.tag] || '';
    document.getElementById('itemTitle').textContent = item.title[gk];
    document.getElementById('itemSci').textContent = item.sci || '';
    document.getElementById('itemSub').textContent = state.bilingual ? item.title[altKey] : '';
    document.getElementById('itemBody').textContent = item.body[gk];

    const altEl = document.getElementById('itemBodyAlt');
    if (state.bilingual) {
      altEl.textContent = item.body[altKey];
      altEl.hidden = false;
    } else {
      altEl.hidden = true;
      altEl.textContent = '';
    }

    document.getElementById('itemNote').textContent = item.note[gk] || '';
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
      searchBtn.setAttribute('href', 'https://www.google.com/search?q=' + encodeURIComponent(item.query));
    }

    const isSaved = state.bookmarks.includes(item.id);
    const bmBtn = document.getElementById('bookmarkBtn');
    if (bmBtn) {
      bmBtn.setAttribute('aria-pressed', String(isSaved));
      bmBtn.setAttribute('aria-label', isSaved ? t.bookmarkRemove : t.bookmarkAdd);
    }
    updatePrevButton();
  };

  const reduceMotion = typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!animate || !card || reduceMotion) {
    apply();
    return;
  }
  if (turnTimer) clearTimeout(turnTimer);
  card.classList.add('is-turning');
  turnTimer = setTimeout(() => {
    apply();
    card.classList.remove('is-turning');
  }, 115);
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  const empty = document.getElementById('bookmarkEmpty');
  const count = document.getElementById('bookmarkCount');
  if (!list || !empty || !count) return;

  const t = messages[currentLang];
  const gk = glossKey(currentLang);
  count.textContent = String(state.bookmarks.length);
  empty.hidden = state.bookmarks.length > 0;
  list.replaceChildren();

  for (const id of state.bookmarks) {
    const item = ITEM_BY_ID.get(id);
    if (!item) continue;
    const li = document.createElement('li');
    li.className = 'bookmark-item';

    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'bookmark-jump';
    const title = document.createElement('strong');
    title.textContent = item.title[gk];
    const sub = document.createElement('span');
    sub.textContent = (item.sci ? item.sci + ' — ' : '') + item.body[gk];
    jump.append(title, sub);
    jump.addEventListener('click', () => {
      if (activeItemId && activeItemId !== id) pushHistory(activeItemId);
      viewingExternal = false;
      const idx = state.deck.indexOf(id);
      if (idx >= 0) {
        state.cursor = idx;
        writeStorage();
      }
      renderCard(item, true);
      updateHash(id);
      const dlg = document.getElementById('helpDialog');
      if (dlg?.open) dlg.close();
    });

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'bookmark-del';
    del.textContent = '×';
    del.setAttribute('aria-label', t.bookmarkRemoveLabel + ' ' + item.title[gk]);
    del.addEventListener('click', () => removeBookmark(id));

    li.append(jump, del);
    list.append(li);
  }
}

function updatePrefsUI() {
  const t = messages[currentLang];
  const soundBtn = document.getElementById('soundToggle');
  if (soundBtn) {
    soundBtn.setAttribute('aria-pressed', String(state.sound));
    soundBtn.textContent = state.sound ? t.soundOn : t.soundOff;
  }
  const biBtn = document.getElementById('bilingualToggle');
  if (biBtn) {
    biBtn.setAttribute('aria-pressed', String(state.bilingual));
    biBtn.textContent = state.bilingual ? t.bilingualBoth : t.bilingualSingle;
  }
}

function applyLanguage(lang) {
  currentLang = Object.hasOwn(messages, lang) ? lang : 'en';
  const t = messages[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appName;

  const titleEl = document.getElementById('appTitle');
  if (titleEl) titleEl.textContent = t.appName;

  const versionEl = document.getElementById('version');
  if (versionEl && typeof RELEASE === 'string') {
    versionEl.textContent = RELEASE + ' · Beta';
  }

  for (const el of document.querySelectorAll('[data-text]')) {
    const key = el.dataset.text;
    if (key && Object.hasOwn(t, key)) {
      el.textContent = t[key];
    }
  }

  const langSelect = document.getElementById('language');
  if (langSelect) {
    langSelect.setAttribute('aria-label', t.language);
    langSelect.value = state.lang;
  }
  const helpBtn = document.getElementById('help');
  if (helpBtn) helpBtn.setAttribute('aria-label', t.help);
  const closeBtn = document.getElementById('close');
  if (closeBtn) closeBtn.setAttribute('aria-label', t.close);
  const prevBtn = document.getElementById('prevBtn');
  if (prevBtn) {
    prevBtn.setAttribute('aria-label', t.prevCard);
    prevBtn.setAttribute('title', t.prevCard);
  }
  const otherApps = document.getElementById('otherApps');
  if (otherApps) otherApps.setAttribute('aria-label', t.otherAppsAria);

  updateFeedbackLink();
  updatePrefsUI();
  renderBookmarks();

  const currentItem = ITEM_BY_ID.get(activeItemId) || ITEM_BY_ID.get(state.deck[state.cursor]) || ITEMS[0];
  renderCard(currentItem, false);
}

function populateLanguageSelect() {
  const select = document.getElementById('language');
  if (!select) return;
  select.replaceChildren();
  const autoOpt = document.createElement('option');
  autoOpt.value = '';
  autoOpt.dataset.text = 'auto';
  autoOpt.textContent = messages[currentLang].auto;
  select.append(autoOpt);
  for (const [code, dict] of Object.entries(messages)) {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = dict.name;
    select.append(opt);
  }
}

function updateHash(id) {
  if (!id || !ITEM_BY_ID.has(id)) return;
  try {
    if (location.protocol !== 'file:') {
      history.replaceState(history.state, '', '#' + encodeURIComponent(id));
    } else {
      location.hash = encodeURIComponent(id);
    }
  } catch {
    // Ignore history restrictions.
  }
}

function drawNext() {
  if (!ITEMS.length) return;
  const lastId = activeItemId || state.deck[state.cursor];
  pushHistory(lastId);

  if (viewingExternal) {
    viewingExternal = false;
    const resumeId = state.deck[state.cursor];
    if (resumeId && resumeId !== lastId && ITEM_BY_ID.has(resumeId)) {
      const resumeItem = ITEM_BY_ID.get(resumeId);
      playSpecimenSound();
      renderCard(resumeItem, true);
      updateHash(resumeItem.id);
      return;
    }
  }

  let nextCursor = state.cursor + 1;
  if (nextCursor >= state.deck.length) {
    state.deck = shuffledIds(lastId);
    nextCursor = 0;
    showToast(messages[currentLang].cycleDone);
  }
  state.cursor = nextCursor;
  const nextItem = ITEM_BY_ID.get(state.deck[state.cursor]) || ITEMS[0];
  writeStorage();
  playSpecimenSound();
  renderCard(nextItem, true);
  updateHash(nextItem.id);
}

function drawPrev() {
  if (!historyStack.length) return;
  const prevId = historyStack.pop();
  const prevItem = ITEM_BY_ID.get(prevId);
  if (!prevItem) {
    updatePrevButton();
    return;
  }
  if (!viewingExternal && state.cursor > 0 && state.deck[state.cursor - 1] === prevId) {
    state.cursor -= 1;
    writeStorage();
  }
  playSpecimenSound();
  renderCard(prevItem, true);
  updateHash(prevItem.id);
  updatePrevButton();
}

function toggleBookmark() {
  if (!activeItemId || !ITEM_BY_ID.has(activeItemId)) return;
  const idx = state.bookmarks.indexOf(activeItemId);
  if (idx >= 0) {
    removeBookmark(activeItemId);
  } else {
    state.bookmarks.unshift(activeItemId);
    writeStorage();
    renderBookmarks();
    renderCard(ITEM_BY_ID.get(activeItemId), false);
    showToast(messages[currentLang].savedBookmark);
  }
}

function removeBookmark(id) {
  const idx = state.bookmarks.indexOf(id);
  if (idx < 0) return;
  state.bookmarks.splice(idx, 1);
  writeStorage();
  renderBookmarks();
  if (activeItemId === id) {
    renderCard(ITEM_BY_ID.get(activeItemId), false);
  }
  showToast(messages[currentLang].removedBookmark, () => {
    if (!state.bookmarks.includes(id) && ITEM_BY_ID.has(id)) {
      state.bookmarks.splice(Math.min(idx, state.bookmarks.length), 0, id);
      writeStorage();
      renderBookmarks();
      if (activeItemId === id) {
        renderCard(ITEM_BY_ID.get(activeItemId), false);
      }
    }
  });
}

function copyFallback(text) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function buildShareURL(item) {
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    const url = new URL(location.href);
    url.hash = encodeURIComponent(item.id);
    return url.href;
  }
  return 'https://peterkuo.github.io/nature-heuristics/#' + encodeURIComponent(item.id);
}

async function shareCurrentCard() {
  const item = ITEM_BY_ID.get(activeItemId);
  if (!item) return;
  updateHash(item.id);
  const url = buildShareURL(item);
  const t = messages[currentLang];
  const gk = glossKey(currentLang);
  const headline = gk === 'zh'
    ? '「' + item.title[gk] + '」' + (item.sci ? '（' + item.sci + '）' : '')
    : item.title[gk] + (item.sci ? ' (' + item.sci + ')' : '');
  const text = headline + ' — ' + item.body[gk];
  const clipText = headline + '\n' + item.body[gk] + '\n— ' + t.appName + ' ' + url;

  if (navigator.share) {
    try {
      await navigator.share({ title: t.appName, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(clipText);
      showToast(t.copied);
      return;
    } catch {
      // Fall through to execCommand fallback.
    }
  }
  if (copyFallback(clipText)) {
    showToast(t.copied);
  } else {
    showToast(t.shareFailed);
  }
}

function readHashItem() {
  try {
    const raw = decodeURIComponent((location.hash || '').replace(/^#/, '')).trim();
    const resolved = resolveItemId(raw);
    if (resolved) return ITEM_BY_ID.get(resolved);
  } catch {
    // Ignore malformed hash.
  }
  return null;
}

function showErrorEscape() {
  const banner = document.getElementById('errorBanner');
  if (banner) banner.hidden = false;
}

function bindEvents() {
  document.getElementById('nextBtn')?.addEventListener('click', drawNext);
  document.getElementById('prevBtn')?.addEventListener('click', drawPrev);
  document.getElementById('shareBtn')?.addEventListener('click', shareCurrentCard);
  document.getElementById('bookmarkBtn')?.addEventListener('click', toggleBookmark);

  document.getElementById('help')?.addEventListener('click', () => {
    renderBookmarks();
    const dlg = document.getElementById('helpDialog');
    if (dlg && !dlg.open) dlg.showModal();
  });

  document.getElementById('helpDialog')?.addEventListener('click', event => {
    const dlg = event.currentTarget;
    if (event.target === dlg) dlg.close();
  });

  document.getElementById('language')?.addEventListener('change', event => {
    const chosen = event.currentTarget.value;
    state.lang = chosen && Object.hasOwn(messages, chosen) ? chosen : '';
    writeStorage();
    applyLanguage(resolveLanguage());
  });

  document.getElementById('soundToggle')?.addEventListener('click', () => {
    state.sound = !state.sound;
    writeStorage();
    updatePrefsUI();
    if (state.sound) playSpecimenSound();
  });

  document.getElementById('bilingualToggle')?.addEventListener('click', () => {
    state.bilingual = !state.bilingual;
    writeStorage();
    updatePrefsUI();
    const item = ITEM_BY_ID.get(activeItemId);
    if (item) renderCard(item, false);
  });

  document.getElementById('toastUndo')?.addEventListener('click', () => {
    if (typeof undoAction === 'function') {
      const fn = undoAction;
      undoAction = null;
      if (toastTimer) clearTimeout(toastTimer);
      const toast = document.getElementById('toast');
      if (toast) {
        try { toast.hidePopover?.(); } catch {}
        toast.hidden = true;
      }
      fn();
    }
  });

  document.getElementById('errorReload')?.addEventListener('click', () => location.assign(location.href));
  document.getElementById('errorReset')?.addEventListener('click', () => {
    clearStorage();
    location.assign(location.href);
  });

  window.addEventListener('hashchange', () => {
    const target = readHashItem();
    if (target && target.id !== activeItemId) {
      pushHistory(activeItemId);
      viewingExternal = state.deck[state.cursor] !== target.id;
      renderCard(target, true);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  });

  window.addEventListener('pagehide', closeAudioQuietly);

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const dlg = document.getElementById('helpDialog');

    if (event.key === '?' || (event.shiftKey && event.key === '/')) {
      event.preventDefault();
      if (dlg?.open) dlg.close();
      else { renderBookmarks(); dlg?.showModal(); }
      return;
    }
    if (dlg?.open) return;

    if (event.key === 'ArrowRight' || event.key === ' ') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      drawNext();
    } else if (event.key === 'ArrowLeft') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      drawPrev();
    } else if (event.key === 'n' || event.key === 'N') {
      event.preventDefault();
      drawNext();
    } else if (event.key === 'p' || event.key === 'P') {
      event.preventDefault();
      drawPrev();
    } else if (event.key === 'b' || event.key === 'B') {
      event.preventDefault();
      toggleBookmark();
    } else if (event.key === 's' || event.key === 'S') {
      event.preventDefault();
      shareCurrentCard();
    }
  });

  window.addEventListener('error', showErrorEscape);
  window.addEventListener('unhandledrejection', showErrorEscape);
}

function init() {
  loadState();
  currentLang = resolveLanguage();
  populateLanguageSelect();

  const hashed = readHashItem();
  if (hashed) {
    activeItemId = hashed.id;
    viewingExternal = state.deck[state.cursor] !== hashed.id;
  } else {
    activeItemId = state.deck[state.cursor] || ITEMS[0]?.id || '';
  }

  applyLanguage(currentLang);
  bindEvents();
}

init();
