/* Pink Diary Widgets — shared theme + helpers
 * URL params (all optional, every widget):
 *   theme   strawberry | sakura | rose | peach | lilac      (색감 프리셋)
 *   accent  hex color without # (e.g. f29bb4)  — overrides theme
 *   mode    auto | light | dark                             (auto = 기기 설정 따라 자동 전환)
 *   font    gowun | gaegu | himelody | nanumpen | poorstory | jua | batang | noto | dongle
 *   card    1 | 0     (0 = 카드 없이 완전 투명)
 *   tape    1 | 0     (마스킹테이프 장식)
 *   deco    1 | 0     (낙서 장식)
 *   bg      solid     (투명 대신 단색 배경)
 *   radius  모서리 둥글기 px (기본 18)
 *   title   위젯 제목(라벨). 빈 값이면 숨김
 *   edit    1 | 0     (연필 버튼으로 내용 편집 허용)
 *   id      저장 공간 이름 — 같은 위젯을 여러 페이지에 다른 데이터로 쓰고 싶을 때
 */
(function () {
  const P = new URLSearchParams(location.search);
  // 노션 HTML 블록처럼 주소 파라미터를 못 쓰는 곳에서는 window.PD_PARAMS로 설정을 넣어요
  if (window.PD_PARAMS) for (const k in window.PD_PARAMS) if (!P.has(k)) P.set(k, String(window.PD_PARAMS[k]));
  const root = document.documentElement;
  const PD = (window.PD = { P });

  PD.param = (k, d) => {
    const v = P.get(k);
    return v === null || v === '' ? d : v;
  };
  PD.flag = (k, d) => {
    const v = P.get(k);
    if (v === null || v === '') return d;
    return !['0', 'false', 'off', 'no'].includes(v.toLowerCase());
  };
  PD.list = (k, def) => {
    const v = P.get(k);
    const src = v === null || v.trim() === '' ? def : v.split('|');
    return src.map((s) => s.trim()).filter(Boolean);
  };
  PD.title = (def) => (P.has('title') ? P.get('title') : def);

  /* ---------- color ---------- */
  const PRESETS = {
    strawberry: '#f29bb4', // 딸기우유
    sakura: '#f4b2c5',     // 벚꽃
    rose: '#d9819a',       // 로즈
    peach: '#f3a491',      // 피치
    lilac: '#d4a0d0',      // 라일락 핑크
  };
  PD.PRESETS = PRESETS;

  function hexToHsl(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
    const n = parseInt(hex, 16);
    if (isNaN(n) || hex.length !== 6) return hexToHsl(PRESETS.strawberry);
    let r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return [h, s * 100, l * 100];
  }
  const hsl = (h, s, l, a = 1) =>
    `hsla(${h.toFixed(1)}, ${Math.max(0, Math.min(100, s)).toFixed(1)}%, ${Math.max(0, Math.min(100, l)).toFixed(1)}%, ${a})`;

  function palette(hex, dark) {
    let [h, s, l] = hexToHsl(hex);
    s = Math.max(s, 38);
    if (!dark) {
      l = Math.min(Math.max(l, 62), 84);
      return {
        '--accent': hsl(h, s, l),
        '--accent-deep': hsl(h, Math.min(s + 6, 85), Math.max(l - 22, 42)),
        '--accent-soft': hsl(h, Math.min(s, 85), 93),
        '--accent-faint': hsl(h, Math.min(s, 80), 97),
        '--accent-2': hsl(h + 18, Math.min(s, 70), Math.min(l + 6, 88)),
        '--on-accent': hsl(h, 45, 20),
        '--card': hsl(h, 75, 98.6),
        '--line': hsl(h, 55, 88),
        '--dot': hsl(h, 55, 90.5),
        '--ink': hsl(h, 24, 27),
        '--muted': hsl(h, 14, 55),
        '--tape1': hsl(h, s, Math.min(l + 6, 90), 0.72),
        '--tape2': hsl(h, s, Math.min(l + 14, 95), 0.72),
        '--shadow': `0 8px 22px ${hsl(h, 50, 60, 0.16)}, 0 1px 3px ${hsl(h, 40, 50, 0.08)}`,
      };
    }
    return {
      '--accent': hsl(h, Math.min(s, 78), Math.max(l, 74)),
      '--accent-deep': hsl(h, Math.min(s + 10, 85), 84),
      '--accent-soft': hsl(h, 24, 24),
      '--accent-faint': hsl(h, 18, 18.5),
      '--accent-2': hsl(h + 18, Math.min(s, 60), 70),
      '--on-accent': hsl(h, 40, 14),
      '--card': hsl(h, 14, 13.5),
      '--line': hsl(h, 16, 26),
      '--dot': hsl(h, 14, 20),
      '--ink': hsl(h, 30, 92),
      '--muted': hsl(h, 12, 66),
      '--tape1': hsl(h, Math.min(s, 60), 60, 0.55),
      '--tape2': hsl(h, Math.min(s, 60), 72, 0.55),
      '--shadow': '0 8px 24px rgba(0,0,0,.35)',
    };
  }

  const accentParam = P.get('accent');
  const accent = accentParam
    ? '#' + accentParam.replace('#', '')
    : PRESETS[PD.param('theme', 'strawberry')] || PRESETS.strawberry;
  const mode = PD.param('mode', 'auto');
  const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;

  function applyTheme() {
    const dark = mode === 'dark' || (mode === 'auto' && mq && mq.matches);
    const v = palette(accent, dark);
    for (const k in v) root.style.setProperty(k, v[k]);
    root.dataset.mode = dark ? 'dark' : 'light';
    document.dispatchEvent(new CustomEvent('pd:theme'));
  }
  applyTheme();
  if (mq) (mq.addEventListener ? mq.addEventListener('change', applyTheme) : mq.addListener(applyTheme));

  /* ---------- font ---------- */
  const FONTS = {
    gowun: { n: 'Gowun Dodum', q: 'Gowun+Dodum', s: 1 },
    gaegu: { n: 'Gaegu', q: 'Gaegu:wght@400;700', s: 1.14 },
    himelody: { n: 'Hi Melody', q: 'Hi+Melody', s: 1.14 },
    nanumpen: { n: 'Nanum Pen Script', q: 'Nanum+Pen+Script', s: 1.32 },
    poorstory: { n: 'Poor Story', q: 'Poor+Story', s: 1.06 },
    jua: { n: 'Jua', q: 'Jua', s: 1 },
    batang: { n: 'Gowun Batang', q: 'Gowun+Batang:wght@400;700', s: 1 },
    noto: { n: 'Noto Sans KR', q: 'Noto+Sans+KR:wght@400;500;700', s: 0.96 },
    dongle: { n: 'Dongle', q: 'Dongle:wght@400;700', s: 1.6 },
  };
  PD.FONTS = FONTS;
  const font = FONTS[PD.param('font', 'gowun')] || FONTS.gowun;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${font.q}&display=swap`;
  document.head.appendChild(link);
  root.style.setProperty('--font', `'${font.n}'`);
  root.style.setProperty('--fs', font.s);

  /* ---------- layout flags ---------- */
  if (!PD.flag('card', true)) root.classList.add('nocard');
  if (!PD.flag('tape', true)) root.classList.add('notape');
  if (!PD.flag('deco', true)) root.classList.add('nodeco');
  if (PD.param('bg', '') === 'solid') root.classList.add('bg-solid');
  if (P.get('radius')) root.style.setProperty('--radius', parseInt(P.get('radius'), 10) + 'px');
  PD.canEdit = PD.flag('edit', true);

  /* ---------- storage (falls back to memory if blocked) ---------- */
  const widgetName = PD.param('widget', '') || (location.pathname.split('/').pop() || 'index').replace('.html', '') || 'index';
  const ns = `pinkdiary:${widgetName}:${PD.param('id', 'main')}:`;
  const mem = {};
  PD.store = {
    get(k, d) {
      try {
        const v = localStorage.getItem(ns + k);
        if (v !== null) return JSON.parse(v);
      } catch (e) {}
      return k in mem ? mem[k] : d;
    },
    set(k, v) {
      mem[k] = v;
      try { localStorage.setItem(ns + k, JSON.stringify(v)); } catch (e) {}
    },
    del(k) {
      delete mem[k];
      try { localStorage.removeItem(ns + k); } catch (e) {}
    },
  };

  /* ---------- dates ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  PD.pad = pad;
  PD.WD = ['일', '월', '화', '수', '목', '금', '토'];
  PD.WD_EN = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  PD.MONTH_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  PD.ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  PD.sod = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  PD.parseYmd = (s) => {
    const m = /^(\d{4})[-./](\d{1,2})[-./](\d{1,2})$/.exec(String(s).trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  };
  PD.dayDiff = (a, b) => Math.round((PD.sod(b) - PD.sod(a)) / 864e5);
  PD.fmtDot = (d) => `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`;
  PD.hash = (str) => {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  PD.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- icons ---------- */
  PD.icon = {
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.2 5.2l3.6 3.6M4 20l4.2-1 10.6-10.6a2.5 2.5 0 0 0-3.6-3.6L4.6 15.4 4 20z"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 6l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1.6"/><rect x="13.5" y="5" width="4" height="14" rx="1.6"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>',
    skip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l8 6-8 6V6zM18 6v12"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h4v4M4 20L20 4M20 16v4h-4M15 15l5 5M4 4l5 5"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.7 3.8 4.5 7.1 4.5c2 0 3.4 1.1 4.9 3 1.5-1.9 2.9-3 4.9-3 3.3 0 5.5 3.2 4.3 6.6-1.7 4.8-9.2 9.4-9.2 9.4z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 6v12M6 12h12"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 12h12"/></svg>',
  };

  /* ---------- label / edit button / editor ---------- */
  PD.label = (el, text) => {
    if (!el) return;
    if (!text) { el.style.display = 'none'; return; }
    el.innerHTML = `<span class="label-heart">${PD.icon.heart}</span><span></span>`;
    el.lastChild.textContent = text;
  };

  PD.addEditButton = (onClick, tip = '편집') => {
    if (!PD.canEdit) return null;
    const b = document.createElement('button');
    b.className = 'edit-btn';
    b.title = tip;
    b.setAttribute('aria-label', tip);
    b.innerHTML = PD.icon.pencil;
    b.addEventListener('click', onClick);
    document.querySelector('.card').appendChild(b);
    return b;
  };

  PD.editor = ({ title, hint, value, onSave, onReset }) => {
    const card = document.querySelector('.card');
    const ov = document.createElement('div');
    ov.className = 'editor';
    ov.innerHTML = `<div class="editor-title"></div><textarea spellcheck="false"></textarea><div class="editor-hint"></div>
      <div class="editor-row">${onReset ? '<button class="btn ghost sm" data-a="reset">처음 설정으로</button>' : ''}<span class="grow"></span>
      <button class="btn ghost sm" data-a="cancel">취소</button><button class="btn sm" data-a="save">저장</button></div>`;
    ov.querySelector('.editor-title').textContent = title;
    ov.querySelector('.editor-hint').textContent = hint || '';
    const ta = ov.querySelector('textarea');
    ta.value = value;
    const close = () => ov.remove();
    ov.addEventListener('click', (e) => {
      const a = e.target.closest('[data-a]');
      if (!a) return;
      if (a.dataset.a === 'save') { onSave(ta.value.split('\n').map((s) => s.trim()).filter(Boolean)); close(); }
      if (a.dataset.a === 'cancel') close();
      if (a.dataset.a === 'reset' && onReset) { onReset(); close(); }
    });
    card.appendChild(ov);
    setTimeout(() => ta.focus(), 30);
  };

  /* ---------- decorations ---------- */
  const DOODLE = `<svg class="doodle" viewBox="0 0 60 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M44 9c-1.6-3.2-6.4-2.4-6 1.4.3 3 6 6.2 6 6.2s5.7-3.2 6-6.2c.4-3.8-4.4-4.6-6-1.4z" fill="currentColor" fill-opacity=".35"/>
    <path d="M18 22l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/><path d="M54 27l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>
    <circle cx="31" cy="31" r="1.2" fill="currentColor"/></svg>`;
  document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.card');
    if (!card) return;
    const tape = document.createElement('span');
    tape.className = 'tape';
    tape.style.transform = `translateX(-50%) rotate(${(PD.hash(widgetName) % 7) - 3}deg)`;
    card.prepend(tape);
    card.insertAdjacentHTML('beforeend', DOODLE);
  });

  /* ---------- tiny confetti (hearts) ---------- */
  PD.burst = (x, y, n = 10) => {
    const card = document.querySelector('.card');
    const r = card.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'burst';
      s.innerHTML = PD.icon.heart;
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.5;
      const dist = 30 + Math.random() * 40;
      s.style.left = x - r.left + 'px';
      s.style.top = y - r.top + 'px';
      s.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      s.style.setProperty('--dy', Math.sin(ang) * dist - 20 + 'px');
      s.style.setProperty('--sz', 8 + Math.random() * 8 + 'px');
      card.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }
  };
})();
