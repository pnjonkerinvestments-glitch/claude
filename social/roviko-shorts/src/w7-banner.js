/*
  Roviko content week 7 (30 Nov - 6 Dec 2026): a banner per post (same design as src/w6-banner.js), 1080x1920, all four built the same way so they read as one set.
  w7-banner.html?id=D1P1. Logo and date on top, the series (fixed colour and icon per series) with its slot, a two-line headline,
  the post itself in one fixed-size card, and the same call to action. Texts and images: data/w7banners.js (build/w7_pack.py).
*/
// @scripts data/w7banners.js lib/ios.js
const id = Q.get('id') || 'D1P1', B = W7B[id], W = 1080, H = 1920;
S(document.body, { width: W, height: H }); S(stage, { width: W, height: H, overflow: 'hidden' });
S(stage, { background: 'radial-gradient(900px 800px at 85% 6%, rgba(31,128,107,.12), transparent 70%), radial-gradient(1000px 900px at 10% 90%, rgba(54,179,245,.12), transparent 70%), #F6F3E9' });
const uiL = el(stage, { width: W, height: H, zIndex: 20 });
// one colour and one icon per series, the same every day
const SER = { P1: ['flag', 'WHAT FLAG IS THIS?', ['#FF6B5E', '#E5484D']], P2: ['map', 'MAP CHALLENGE', ['#5AC8FA', '#0A84FF']],
  P3: ['play', 'ROVIKO EXPLAINS', ['#34C759', '#1F806B']], P4: ['swap', 'FLAG TWINS', ['#FFCC00', '#FF9500']] }[B.slot];
el(uiL, { left: 64, top: 120, display: 'flex', alignItems: 'center', gap: '14px', whiteSpace: 'pre' },
  `<img src="${ASSETS}roviko-globe.svg" style="width:60px;height:60px"><span style="font-family:Fredoka;font-weight:600;font-size:48px;color:${C.forest}">roviko</span>`);
el(uiL, { left: 'auto', right: 64, top: 126, padding: '12px 26px', borderRadius: 999, background: C.forest, color: '#fff', fontFamily: 'Manrope', fontWeight: 800, fontSize: 28, letterSpacing: '.08em', whiteSpace: 'pre' }, B.day);
el(uiL, { left: 64, top: 232, display: 'flex', alignItems: 'center', gap: '16px', whiteSpace: 'pre' },
  `${iconTile(SER[0] === 'play' ? 'bolt' : SER[0], 62, ...SER[2])}<span style="font-family:Manrope;font-weight:800;font-size:30px;letter-spacing:.1em;color:${C.forest}">${SER[1]}</span><span style="font-family:Manrope;font-weight:800;font-size:30px;color:#8E8E93">${B.time}</span>`);
const head = el(uiL, { left: 64, top: 330, width: 952, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 86, lineHeight: 1.08, color: C.forest, whiteSpace: 'nowrap' },
  `<div>${B.l1}</div><div style="color:${C.green}">${B.l2}</div>`);
// the post, always the same frame
el(uiL, { left: 54, top: 548, width: 972, height: 1060, borderRadius: 52, background: '#fff', boxShadow: '0 2px 4px rgba(22,59,50,.06), 0 30px 70px rgba(22,59,50,.18)' });
el(uiL, { left: 64, top: 558, width: 952, height: 1040, borderRadius: 44, overflow: 'hidden', background: '#eee' },
  `<img src="${B.src}" style="width:100%;height:100%;object-fit:cover;object-position:50% ${B.pos ?? 50}%;display:block">`);
if (B.reel) el(uiL, { left: 540 - 70, top: 558 + (B.play ?? 520) - 70, width: 140, height: 140, borderRadius: 70, background: 'rgba(22,59,50,.78)', display: 'grid', placeItems: 'center', zIndex: 2 },
  `<svg width="60" height="60" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="#fff"/></svg>`);
el(uiL, { left: 0, top: 1660, width: W, display: 'flex', justifyContent: 'center' },
  `<span style="display:inline-flex;align-items:center;gap:14px;padding:22px 42px;border-radius:999px;background:${C.forest};color:#fff;font-family:Fredoka;font-weight:600;font-size:48px">${B.cta}${glyph('arrow', 44, '#fff')}</span>`);
window.filmReady = (async () => {
  await Promise.all(['600 28px Fredoka', '800 13px Manrope'].map(f => document.fonts.load(f)));
  await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  const w = head.scrollWidth; if (w > 952) S(head, { fontSize: 86 * 952 / w });
  return true;
})();
