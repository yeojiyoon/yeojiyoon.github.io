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
 *   skin    diary | mac  (mac = Apple 웹페이지 스타일 · theme: pink | mono | sky | mint | lavender | peach)
 *   dots    1 | 0     (mac 스킨의 신호등 버튼)
 *   bar     1 | 0     (mac 스킨의 주소창 줄 · 0이면 탭만)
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
        '--accent-deep': hsl(h, Math.min(s + 6, 85), Math.max(l - 28, 36)),
        '--accent-soft': hsl(h, Math.min(s, 85), 93),
        '--accent-faint': hsl(h, Math.min(s, 80), 97),
        '--accent-2': hsl(h + 18, Math.min(s, 70), Math.min(l + 6, 88)),
        '--on-accent': hsl(h, 45, 20),
        '--card': hsl(h, 75, 98.6),
        '--line': hsl(h, 55, 88),
        '--dot': hsl(h, 55, 90.5),
        '--ink': hsl(h, 26, 20),
        '--muted': hsl(h, 16, 42),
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
      '--ink': hsl(h, 30, 95),
      '--muted': hsl(h, 12, 74),
      '--tape1': hsl(h, Math.min(s, 60), 60, 0.55),
      '--tape2': hsl(h, Math.min(s, 60), 72, 0.55),
      '--shadow': '0 8px 24px rgba(0,0,0,.35)',
    };
  }

  /* ---------- Mac skin (skin=mac) : Apple 웹페이지 스타일 ---------- */
  const SKIN = PD.param('skin', 'diary');
  PD.skin = SKIN;
  const Y2K = SKIN === 'y2k';
  if (SKIN === 'mac' || Y2K) root.classList.add('skin-mac');
  if (Y2K) root.classList.add('skin-y2k');
  if (SKIN === 'mac' && PD.param('theme', '') === 'mono' && PD.param('lights', 'gray') !== 'color') root.classList.add('mc-graylights');
  const MAC = {
    //        light: accent, deep           dark: accent, deep
    pink:     ['#ff6b9d', '#d6336c', '#ff85b0', '#ffadc9'],
    mono:     ['#1d1d1f', '#1d1d1f', '#f5f5f7', '#f5f5f7'],
    sky:      ['#3fa9f5', '#0071e3', '#64bfff', '#9ad5ff'],
    mint:     ['#2fc8a4', '#0f8f70', '#4fe0bd', '#8ff0d8'],
    lavender: ['#a78bfa', '#6d4fd6', '#b9a2ff', '#d3c5ff'],
    peach:    ['#ff9466', '#d4571f', '#ffa983', '#ffc8ae'],
  };
  PD.MAC = MAC;
  const DIARY2MAC = { strawberry: 'pink', sakura: 'pink', rose: 'pink', peach: 'peach', lilac: 'lavender' };
  function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, ${a})`; }
  function macPalette(name, custom, dark) {
    let a, d;
    if (custom) { const [h, s, l] = hexToHsl(custom); a = custom; d = dark ? hsl(h, s, Math.max(l + 14, 78)) : hsl(h, Math.max(s, 50), Math.min(l - 16, 42)); if (dark) a = hsl(h, s, Math.max(l, 66)); }
    else { const t = MAC[name] || MAC.pink; a = dark ? t[2] : t[0]; d = dark ? t[3] : t[1]; }
    const mono = !custom && name === 'mono';
    const tint = (al) => (a.startsWith('#') ? hexA(a, al) : a.replace(/, 1\)$/, `, ${al})`));
    return {
      '--accent': a, '--accent-deep': d,
      '--accent-soft': mono ? (dark ? 'rgba(255,255,255,.13)' : 'rgba(0,0,0,.07)') : tint(dark ? 0.22 : 0.14),
      '--accent-faint': mono ? (dark ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.035)') : tint(dark ? 0.1 : 0.065),
      '--accent-2': mono ? '#8e8e93' : tint(0.55),
      '--on-accent': mono && dark ? '#1d1d1f' : '#ffffff',
      '--card': dark ? '#232325' : '#f6f6f6',
      '--card-solid': dark ? '#232325' : '#f6f6f6',
      '--page': dark ? '#232325' : '#f6f6f6',
      // 탭 줄 · 주소창 줄: 테마색을 따라가요 (모노톤은 기본 회색)
      '--strip': mono ? (dark ? '#19191b' : 'linear-gradient(#e4e4e4, #d9d9d9)') : `linear-gradient(${tint(dark ? 0.3 : 0.34)}, ${tint(dark ? 0.24 : 0.42)}), ${dark ? '#19191b' : '#f4f4f4'}`,
      '--bar': mono ? (dark ? '#303032' : '#f6f6f6') : `linear-gradient(${tint(dark ? 0.2 : 0.13)}, ${tint(dark ? 0.2 : 0.13)}), ${dark ? '#2a2a2c' : '#fbfbfb'}`,
      '--ghost': mono ? (dark ? '#262628' : '#e9e9e9') : `linear-gradient(${tint(dark ? 0.16 : 0.2)}, ${tint(dark ? 0.16 : 0.2)}), ${dark ? '#222224' : '#f8f8f8'}`,
      '--addr': dark ? '#1c1c1e' : '#ffffff',
      '--win-edge': dark ? 'rgba(255,255,255,.13)' : 'rgba(0,0,0,.17)',
      '--win-shadow': dark ? '0 18px 40px rgba(0,0,0,.6)' : '0 16px 36px rgba(0,0,0,.22), 0 2px 6px rgba(0,0,0,.08)',
      '--line': dark ? 'rgba(255,255,255,.11)' : 'rgba(0,0,0,.09)',
      '--dot': dark ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.05)',
      '--fill': dark ? 'rgba(118,118,128,.26)' : 'rgba(118,118,128,.12)',
      '--ink': dark ? '#f5f5f7' : '#1d1d1f',
      '--muted': dark ? '#a1a1a6' : '#6e6e73',
      '--tape1': 'transparent', '--tape2': 'transparent',
      '--shadow': dark ? '0 0 0 .5px rgba(255,255,255,.06), 0 10px 30px rgba(0,0,0,.45)' : '0 1px 2px rgba(0,0,0,.04), 0 10px 30px rgba(0,0,0,.07)',
    };
  }

  /* ---------- Y2K skin (skin=y2k) : 2000년대 파일 탐색기 창 ---------- */
  const Y2KT = {
    bubblegum: ['#ff7eb9', '#ffd1e8', '#fff4fa', '#5a2a46'], cherry: ['#ff5c8a', '#ffc2d4', '#fff0f4', '#5c1f33'],
    lavender: ['#b48cff', '#e6d9ff', '#f8f4ff', '#3f2d63'], sky: ['#5fb8f5', '#cfeaff', '#f3faff', '#1f3e5c'],
    mint: ['#4fcca8', '#c9f3e7', '#f2fffa', '#1d4a3e'], peach: ['#ff9a70', '#ffe0cf', '#fff7f1', '#5a3324'],
    lemon: ['#eab930', '#fff0b8', '#fffbea', '#5a4612'], chrome: ['#8c8c9a', '#e4e4ea', '#f7f7f9', '#2a2a33'],
    midnight: ['#ff7eb9', '#4a2c52', '#231a2a', '#f6e7f0'],
  };
  PD.Y2KT = Y2KT;
  const Y2KMAP = { pink: 'bubblegum', strawberry: 'bubblegum', sakura: 'bubblegum', rose: 'cherry', mono: 'chrome', lilac: 'lavender' };
  function y2kPalette() {
    const nm = PD.param('theme', 'bubblegum');
    let t = Y2KT[nm] || Y2KT[Y2KMAP[nm]] || Y2KT.bubblegum;
    const col = (P.get('col') || '').split(',').map((h) => '#' + h.trim().replace('#', '')).filter((h) => /^#[0-9a-f]{3,8}$/i.test(h));
    if (col.length >= 3) t = [col[0], col[1], col[2], col[3] || t[3]];
    const [a, a2, bg, ink] = t;
    const mix = (x, y, p) => `color-mix(in srgb, ${x} ${p}%, ${y})`;
    const n = parseInt(bg.slice(1, 7), 16), dark = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 < 0.4;
    const deep = mix(a, '#3a0f2a', 72), frame = mix(a, ink, 80);
    return { dark, v: {
      '--accent': a, '--accent-deep': deep, '--accent-soft': mix(a2, bg, 75), '--accent-faint': mix(a2, bg, 35), '--accent-2': a2,
      '--on-accent': '#ffffff', '--card': mix(a2, bg, 30), '--card-solid': mix(a2, bg, 30), '--page': mix(a2, bg, 30),
      '--y-a2': a2, '--y-bg': bg, '--y-frame': frame, '--y-deep': deep, '--y-white': dark ? mix(bg, '#000', 75) : '#ffffff',
      '--line': mix(frame, 'transparent', 30), '--dot': mix(a2, 'transparent', 70), '--fill': mix(a2, bg, 60),
      '--ink': ink, '--muted': mix(ink, bg, 58), '--tape1': 'transparent', '--tape2': 'transparent', '--shadow': 'none',
    } };
  }

  const accentParam = P.get('accent');
  const themeName = PD.param('theme', SKIN === 'mac' ? 'pink' : 'strawberry');
  const macName = MAC[themeName] ? themeName : DIARY2MAC[themeName] || 'pink';
  const accent = accentParam
    ? '#' + accentParam.replace('#', '')
    : PRESETS[themeName] || (MAC[themeName] ? MAC[themeName][0] : PRESETS.strawberry);
  const mode = PD.param('mode', 'auto');
  const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;

  function applyTheme() {
    if (Y2K) { const y = y2kPalette(); for (const k in y.v) root.style.setProperty(k, y.v[k]); root.dataset.mode = y.dark ? 'dark' : 'light'; document.dispatchEvent(new CustomEvent('pd:theme')); return; }
    const dark = mode === 'dark' || (mode === 'auto' && mq && mq.matches);
    const v = SKIN === 'mac' ? macPalette(macName, accentParam ? accent : null, dark) : palette(accent, dark);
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
  // Apple 스타일 · 도트(픽셀) 폰트
  Object.assign(FONTS, {
    pretendard: { n: 'Pretendard', css: 'https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/pretendard-dynamic-subset.css', s: 0.94 },
    sf: { n: '-apple-system', stack: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Apple SD Gothic Neo', 'Pretendard', system-ui", css: 'https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/pretendard-dynamic-subset.css', s: 0.94 },
    galmuri: { n: 'Galmuri11', css: 'https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css', s: 0.92, pixel: 1 },
    galmuri9: { n: 'Galmuri9', css: 'https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css', s: 0.92, pixel: 1 },
    galmurimono: { n: 'GalmuriMono11', css: 'https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css', s: 0.92, pixel: 1 },
    neodgm: { n: 'Neo둥근모', css: 'https://cdn.jsdelivr.net/npm/@kfonts/neodgm@0.5.0/index.css', s: 1.02, pixel: 1 },
    silkscreen: { n: 'Silkscreen', q: 'Silkscreen', css: 'https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css', stack: "'Silkscreen', 'Galmuri11'", s: 0.9, pixel: 1 },
  });
  const font = FONTS[PD.param('font', Y2K ? 'galmuri' : SKIN === 'mac' ? 'pretendard' : 'gowun')] || FONTS.gowun;
  const addCss = (href) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); };
  if (font.q) addCss(`https://fonts.googleapis.com/css2?family=${font.q}&display=swap`);
  if (font.css) addCss(font.css);
  root.style.setProperty('--font', font.stack || `'${font.n}'`);
  root.style.setProperty('--fs', font.s);
  if (font.pixel) root.classList.add('font-pixel');
  if (!PD.flag('dots', true)) root.classList.add('nodots');
  if (!PD.flag('bar', true)) root.classList.add('nobar');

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

  // Mac 스킨: 하트 대신 Apple 스타일 동그라미 (체크 · 도트 · 진행 표시에 공통)
  if (SKIN === 'mac') PD.icon.heart = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.6"/></svg>';

  /* ---------- label / edit button / editor ---------- */
  PD.label = (el, text) => {
    if (!el) return;
    if (!text) { el.style.display = 'none'; return; }
    el.innerHTML = `<span class="label-heart">${PD.icon.heart}</span><span></span>`;
    el.lastChild.textContent = PD.skin === 'mac' || PD.skin === 'y2k' ? String(text).replace(/\s*[♡♥]\s*/g, ' ').trim() : text;
    if (PD.skin === 'mac') { PD._tabTitle = el.lastChild.textContent; const t = document.querySelector('.mc-tab .tt'); if (t) t.textContent = PD._tabTitle; }
    if (PD.skin === 'y2k') { PD._tabTitle = String(text).replace(/\s*[♡♥]\s*/g, ' ').trim(); const t = document.querySelector('.y2-ttl'); if (t) t.textContent = `✧ ${PD._tabTitle} ✧`; }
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
  /* ---------- Mac skin: 브라우저 창 (탭 + 주소창) ---------- */
  const MC_NAMES = { clock: ['⏰', '시계'], dday: ['🎯', 'D-day'], calendar: ['📅', '달력'], weather: ['⛅', '날씨'], habit: ['✅', '습관 트래커'], progress: ['📊', '진행률'],
    pomodoro: ['🍅', '포모도로'], quote: ['📜', '오늘의 명언'], cheer: ['📣', '응원'], random: ['🎡', '뽑기'], todo: ['✅', 'Top 3'], memo: ['📝', '메모'], flashcard: ['🧮', '수식 카드'],
    heatmap: ['🌱', '공부 잔디'], studytime: ['⏳', '공부 시간'], pytorch: ['🔥', 'PyTorch'], links: ['🔗', '바로가기'], reading: ['📖', '읽는 논문'], checklist: ['☑️', '체크리스트'],
    abstract: ['🌅', 'Abstract'], venues: ['🎪', '학회 마감'], tamagotchi: ['🥚', '다마고치'], dbfolder: ['💾', 'DB 폴더'] };
  const IC = {
    back: '<svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    fwd: '<svg viewBox="0 0 16 16"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    reload: '<svg viewBox="0 0 16 16"><path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v3h-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    page: '<svg viewBox="0 0 16 16"><path d="M4 1.5h5l3 3v10H4z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 16 16"><path d="m8 1.8 1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>',
    menu: '<svg viewBox="0 0 16 16"><path d="M3 4.5h10M3 8h10M3 11.5h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  };
  const Y2K_FLOPPY = (() => { const m = ['kkkkkkkkkkk.', 'kalllklllakk', 'kalllklllaak', 'kalllllllaak', 'kaaaaaaaaaak', 'kaaaaaaaaaak', 'kawwwwwwwwak', 'kawkkkkkkwak', 'kawwwwwwwwak', 'kawkkkkkkwak', 'kawwwwwwwwak', 'kkkkkkkkkkkk'];
    const C = { k: 'var(--y-frame)', a: 'var(--accent)', l: 'var(--y-a2)', w: '#fff' }; let r = '';
    m.forEach((row, y) => { let x = 0; while (x < row.length) { const ch = row[x]; if (ch === '.') { x++; continue; } let e = x; while (row[e + 1] === ch) e++; r += `<rect x="${x}" y="${y}" width="${e - x + 1}" height="1" fill="${C[ch]}"/>`; x = e + 1; } });
    return `<svg class="y2-px" viewBox="0 0 12 12" width="12" height="12" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`; })();
  function buildY2K(card) {
    const [fav, nm] = MC_NAMES[widgetName] || ['💾', widgetName];
    const c = document.createElement('div');
    c.className = 'y2-chrome';
    c.innerHTML = `<div class="y2-tb"><span class="y2-ico"></span><span class="y2-ttl"></span><i>‒</i><i>□</i><i class="y2-x">♥</i></div>
      <div class="y2-menu"><span>파일(<u>F</u>)</span><span>편집(<u>E</u>)</span><span>보기(<u>V</u>)</span><span>도움말(<u>H</u>)</span></div>
      <div class="y2-addr"><b>주소(D)</b><span class="y2-box">${Y2K_FLOPPY}&nbsp;C:\\pinkdiary\\<span class="u"></span></span></div>`;
    c.querySelector('.y2-ico').innerHTML = Y2K_FLOPPY;
    c.querySelector('.y2-ttl').textContent = `✧ ${PD._tabTitle || nm} ✧`;
    c.querySelector('.u').textContent = nm;
    card.prepend(c);
    const lab = card.querySelector('.label'); if (lab) lab.classList.add('mc-hide');
  }
  function buildChrome(card) {
    const [fav, nm] = MC_NAMES[widgetName] || ['🍎', widgetName];
    const title = PD._tabTitle || nm;
    const c = document.createElement('div');
    c.className = 'mac-chrome';
    c.innerHTML = `<div class="mc-strip"><span class="mc-lights"><i></i><i></i><i></i></span>
      <div class="mc-tab"><span class="fav">${fav}</span><span class="tt"></span><span class="x">×</span></div><div class="mc-tab ghost"></div></div>
      <div class="mc-tool"><span class="mc-ic">${IC.back}</span><span class="mc-ic dim">${IC.fwd}</span><span class="mc-ic">${IC.reload}</span>
      <div class="mc-addr"><span class="mc-ic">${IC.page}</span><span class="u"></span></div><span class="mc-ic">${IC.star}</span><span class="mc-ic">${IC.menu}</span></div>`;
    c.querySelector('.tt').textContent = title;
    c.querySelector('.u').textContent = `pinkdiary.app/${widgetName}`;
    card.prepend(c);
    const lab = card.querySelector('.label'); if (lab) lab.classList.add('mc-hide');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.card');
    if (!card) return;
    if (SKIN === 'mac') { buildChrome(card); return; }
    if (Y2K) { buildY2K(card); return; }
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
