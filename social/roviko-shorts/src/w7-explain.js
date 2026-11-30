/*
  Roviko content week 7 (30 Nov - 6 Dec 2026), the 17:30 post: Roviko explains, v2 (from src/w6-explain.js). w7-explain.html?d=1..7
  Built to keep people watching: a hook card on the first frame, a progress bar, word-by-word captions, a camera that never
  sits still (fly with motion blur, slow push-in, punch-in on every label), counters that roll up, stamps, flashes and shakes on
  the twist and the fact, and Roviko reacting. Lines and scenes: data/w7ex.js; voice timings: data/w7voice.js (build/w5-voice.py --week 7).
  New this week: disc (a true-scale circle, the Moon over Australia) and shapes with their own colour and label.
*/
// @scripts data/w7.js data/w7ex.js data/w7voice.js
const D = +(Q.get('d') || 1), X = W7EX[D], TEMPO = X.tempo, DIL = TEMPO / 130;
const SEA = '#BFE4F8', LAND = '#CFE9DA', KPX = 6, CEN = X.center || 0;
setupStage(C.cream);
S(stage, { background: 'radial-gradient(900px 700px at 85% 8%, rgba(31,128,107,.12), transparent 70%), radial-gradient(1000px 900px at 10% 92%, rgba(54,179,245,.14), transparent 70%), #F6F3E9' });
const S2B = s => s * TEMPO / 60;
// Greenland is not in GEO (no ISO country): take its outline from the extra land rings
if (!GEO.GRL) { const g = (window.GEO_EXTRA || []).filter(r => { const b = bboxOf(r); return b[0] > -75 && b[2] < -10 && b[1] > 59; }); if (g.length) GEO.GRL = g.map(r => [r]); }

// ---- timing: the voice decides (each scene = its line + 0.45 s), else a reading-speed estimate
const VO = (window.W7VO || {})[D];
const durs = X.scenes.map((sc, i) => VO ? VO.durs[i] + 0.45 : sc.say.split(/\s+/).length / 2.6 + 0.8);
const starts = durs.reduce((a, d, i) => (a.push(i ? a[i - 1] + durs[i - 1] : 0.5), a), []);
const DURATION = starts.at(-1) + durs.at(-1) + 0.4;
const sceneAt = sec => Math.max(0, starts.findLastIndex(s => sec >= s));

// ---- the map in a rounded card; longitudes wrap around the video's central meridian
const VIEW = { x: 40, y: 470, w: 1000, h: 930 };
const shake = el(stage, { width: 1080, height: 1920, zIndex: 2 });
el(shake, { left: VIEW.x - 8, top: VIEW.y - 8, width: VIEW.w + 16, height: VIEW.h + 16, borderRadius: 52, background: '#fff', boxShadow: '0 2px 4px rgba(22,59,50,.06), 0 26px 60px rgba(22,59,50,.16)' });
const mapWrap = el(shake, { left: VIEW.x, top: VIEW.y, width: VIEW.w, height: VIEW.h, borderRadius: 44, overflow: 'hidden', background: SEA });
const svg = svgEl(mapWrap, 'svg', { width: VIEW.w, height: VIEW.h }); svg.style.position = 'absolute';
const cam = svgEl(svg, 'g');
const lonW = lo => ((lo - CEN + 540) % 360) - 180;                 // -180..180 around the centre
const wx = lo => (lonW(lo) + 180) * KPX, wy = la => (90 - la) * KPX;
const okRing = r => r.every((q, i) => !i || Math.abs(lonW(q[0]) - lonW(r[i - 1][0])) < 180);
const ringD = r => r.map(([lo, la], i) => (i ? 'L' : 'M') + wx(lo).toFixed(1) + ' ' + wy(la).toFixed(1)).join('') + 'Z';
const countryD = iso => (GEO[iso] || []).map(p => p.filter(okRing).map(ringD).join('')).join('');
const allRings = [...Object.values(GEO).flatMap(p => p.map(q => q[0])), ...(window.GEO_EXTRA || [])].filter(okRing);
svgEl(cam, 'path', { d: allRings.map(ringD).join(''), fill: LAND });
svgEl(cam, 'path', { d: Object.keys(GEO).map(countryD).join(''), fill: 'none', stroke: '#fff', 'stroke-width': 1.4, 'vector-effect': 'non-scaling-stroke', 'stroke-linejoin': 'round' });
const ON = { 'stroke': '#fff', 'stroke-width': 2, 'vector-effect': 'non-scaling-stroke', 'stroke-linejoin': 'round' };
const scenesG = X.scenes.map(sc => {
  const g = svgEl(cam, 'g', { opacity: 0 });
  (sc.groups || []).forEach(G => G.c.forEach(iso => svgEl(g, 'path', Object.assign({ d: countryD(iso), fill: G.col, 'fill-opacity': 0.95 }, ON))));
  return g;
});
// time-zone meridians, a drawn line (date line), an arc through the Earth
const meridG = svgEl(cam, 'g', { opacity: 0 });
[...new Set(X.scenes.flatMap(s => s.meridians || []))].forEach(lo => svgEl(meridG, 'path', { d: `M ${wx(lo)} ${wy(85)} L ${wx(lo)} ${wy(-60)}`, fill: 'none', stroke: C.forest, 'stroke-width': 5, 'stroke-dasharray': '16 10', 'vector-effect': 'non-scaling-stroke', opacity: 0.85 }));
const lines = X.scenes.map(sc => sc.line ? svgEl(cam, 'path', { d: sc.line.map(([lo, la], i) => (i ? 'L' : 'M') + wx(lo) + ' ' + wy(la)).join(''), fill: 'none', stroke: RED, 'stroke-width': 1, 'stroke-dasharray': '1 0', pathLength: 1 }) : null);
const arcSvg = svgEl(el(shake, { left: VIEW.x, top: VIEW.y, width: VIEW.w, height: VIEW.h, zIndex: 3, overflow: 'hidden', borderRadius: 44 }), 'svg', { width: VIEW.w, height: VIEW.h }); arcSvg.style.position = 'absolute';
const arcPath = svgEl(arcSvg, 'path', { fill: 'none', stroke: RED, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '18 14' });
const arcDot = svgEl(arcSvg, 'circle', { r: 16, fill: RED, stroke: '#fff', 'stroke-width': 5 });

// ---- camera
const camOf = ([lo0, la0, lo1, la1]) => { let a = lonW(lo0), b = lonW(lo1); if (b <= a) b += 360; if (lo0 === -180 && lo1 === 180) { a = -180; b = 180; }
  return { z: Math.min(VIEW.w / ((b - a) * KPX), VIEW.h / ((la1 - la0) * KPX)), cx: (a + b) / 2 * KPX + 180 * KPX, cy: wy((la0 + la1) / 2) }; };
const CAMS = X.scenes.map(s => camOf(s.cam));
let CUR = CAMS[0];
const toScreen = (lo, la) => [VIEW.x + VIEW.w / 2 + (wx(lo) - CUR.cx) * CUR.z, VIEW.y + VIEW.h / 2 + (wy(la) - CUR.cy) * CUR.z];

// ---- overlays
const uiL = el(stage, { width: 1080, height: 1920, zIndex: 20 });
el(uiL, { left: 64, top: 160, display: 'flex', alignItems: 'center', gap: '14px', whiteSpace: 'pre' },
  `<img src="${ASSETS}roviko-globe.svg" style="width:56px;height:56px"><span style="font-family:Fredoka;font-weight:600;font-size:44px;color:${C.forest}">roviko</span>`);
el(uiL, { left: 'auto', right: 64, top: 163, height: 62, borderRadius: 31, padding: '0 22px', background: 'rgba(255,255,255,.9)', boxShadow: '0 6px 18px rgba(22,59,50,.10)', display: 'flex', alignItems: 'center', gap: '12px', whiteSpace: 'pre' },
  `<span style="width:40px;height:40px;border-radius:11px;background:linear-gradient(180deg,#5AC8FA,#0A84FF);display:grid;place-items:center;color:#fff;font-family:Fredoka;font-weight:700;font-size:26px">?</span><span style="font-family:Manrope;font-weight:800;font-size:24px;letter-spacing:.1em;color:${C.forest}">ROVIKO EXPLAINS</span><span style="font-family:Manrope;font-weight:800;font-size:24px;color:#8E8E93">${W7.days[D]}</span>`);
const head = el(uiL, { left: 64, top: 254, width: 952, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80, lineHeight: 1.08, color: C.forest, whiteSpace: 'nowrap' },
  `<div>${X.title[0]}</div><div style="color:${C.green}">${X.title[1]}</div>`);
// progress bar along the top of the map card, a tick per scene
const prog = el(uiL, { left: VIEW.x + 30, top: VIEW.y + 22, width: VIEW.w - 60, height: 12, borderRadius: 6, background: 'rgba(22,59,50,.16)', zIndex: 28, overflow: 'hidden' });
const progFill = el(prog, { left: 0, top: 0, height: 12, width: 0, background: C.green, borderRadius: 6 });
starts.slice(1).forEach(s => el(prog, { left: (VIEW.w - 60) * s / DURATION - 2, top: 0, width: 4, height: 12, background: 'rgba(255,255,255,.9)' }));
// the hook: a big card over the map on the first frame (also the cover)
const hook = el(uiL, { left: 90, top: 760, width: 900, zIndex: 35, transformOrigin: '50% 50%', borderRadius: 44, background: '#fff', padding: '40px 44px', boxSizing: 'border-box', textAlign: 'center',
  boxShadow: '0 30px 70px rgba(22,59,50,.25)', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 76, lineHeight: 1.08, color: C.forest },
  `<div>${X.title[0]}</div><div style="color:${C.green}">${X.title[1]}</div><div style="margin-top:18px;display:inline-block;padding:10px 26px;border-radius:999px;background:${RED};color:#fff;font-family:Manrope;font-weight:800;font-size:28px;letter-spacing:.12em">WATCH TILL THE END</div>`);
// labels: one pill per group
const pillHTML = (t, c, size = 48) => `<span style="display:inline-flex;align-items:center;gap:14px;padding:12px 28px 12px 18px;border-radius:999px;background:#fff;box-shadow:0 10px 26px rgba(22,59,50,.22);font-family:Fredoka;font-weight:700;font-size:${size}px;color:${C.forest}"><span style="width:${size * 0.56}px;height:${size * 0.56}px;border-radius:50%;background:${c};box-shadow:0 0 0 4px ${c}33"></span>${t}</span>`;
const tagHTML = t => `<span style="display:inline-block;padding:8px 20px;border-radius:14px;background:${C.forest};color:#fff;font-family:Manrope;font-weight:800;font-size:28px;letter-spacing:.06em;box-shadow:0 8px 20px rgba(22,59,50,.25)">${t}</span>`;
const labelEls = X.scenes.map(sc => (sc.groups || []).filter(G => G.label).map((G, k) => ({ G, k, e: el(uiL, { zIndex: 25, whiteSpace: 'pre', transformOrigin: '50% 50%' }, pillHTML(G.label, G.col === '#FFFFFF' ? '#9AD4F5' : G.col, G.label.length > 14 ? 40 : 48)) })));
const tagEls = X.scenes.map(sc => (sc.tags || []).map(([t, lo, la], k) => ({ lo, la, k, e: el(uiL, { zIndex: 26, whiteSpace: 'pre', transformOrigin: '50% 50%' }, tagHTML(t)) })));
const stampEl = el(uiL, { zIndex: 34, whiteSpace: 'pre', transformOrigin: '50% 50%' }, '');
const ring = el(uiL, { width: 120, height: 120, borderRadius: 60, border: `7px solid ${RED}`, zIndex: 23, boxShadow: `0 0 0 8px rgba(229,72,77,.18)` });
const ripple = el(uiL, { width: 120, height: 120, borderRadius: 60, border: `4px solid ${RED}`, zIndex: 22 });
// the counter card
const counter = el(uiL, { left: 540, top: 1180, zIndex: 32, transformOrigin: '50% 50%', borderRadius: 36, background: C.forest, padding: '18px 40px 20px', boxSizing: 'border-box', textAlign: 'center',
  boxShadow: '0 22px 50px rgba(22,59,50,.35)', whiteSpace: 'pre' }, '');
// true-size shapes (Greenland over Africa)
const shapeSvg = svgEl(el(uiL, { width: 1080, height: 1920, zIndex: 22 }), 'svg', { width: 1080, height: 1920 }); shapeSvg.style.position = 'absolute';
const shapes = {};
X.scenes.forEach(sc => (sc.shapes || []).forEach(([iso, , , col, lab]) => { if (shapes[iso]) return;
  const ctr = geoCentre(iso), P = laea(ctr.lon, ctr.lat), rings = ctr.near.flatMap(p => p.map(r => r.map(([lo, la]) => P(lo, la)))), b = bboxOf(rings.flat());
  const p = svgEl(shapeSvg, 'path', { fill: col || SKY, 'fill-opacity': 0.9, stroke: '#fff', 'stroke-width': 4, 'stroke-linejoin': 'round' });
  const t = el(uiL, { zIndex: 26, whiteSpace: 'pre', transformOrigin: '50% 50%' }, tagHTML(lab || (iso === 'GRL' ? 'GREENLAND, REAL SIZE' : iso)));
  shapes[iso] = { rings, b, p, t, first: X.scenes.findIndex(s => (s.shapes || []).some(q => q[0] === iso)) };
}));
// a true-scale disc (the Moon): diameter in km; on this map one degree of latitude is 111.32 km, and east-west is stretched by 1/cos(lat)
const discG = svgEl(shapeSvg, 'g', {});
const discBody = svgEl(discG, 'ellipse', { fill: '#E4E4EA', 'fill-opacity': 0.72, stroke: '#fff', 'stroke-width': 5 });
const craters = [[-.35, -.25, .16], [.3, -.38, .1], [.18, .28, .2], [-.3, .4, .09], [.52, .05, .08], [-.6, .05, .07]].map(([x, y, r]) => [x, y, r, svgEl(discG, 'ellipse', { fill: '#C9C9D3', 'fill-opacity': 0.9 })]);
const discTag = el(uiL, { zIndex: 26, whiteSpace: 'pre', transformOrigin: '50% 50%' }, tagHTML((X.scenes.find(s => s.disc) || { disc: [0, 0, 0, ''] }).disc[3]));
const discFirst = X.scenes.findIndex(s => s.disc);
// word-by-word captions: chunks of up to 5 words, each word timed by its length
const capBox = el(uiL, { left: 250, top: 1450, width: 790, zIndex: 30 });
const capEl = el(capBox, { position: 'relative', display: 'inline-block', padding: '20px 28px', borderRadius: 34, background: '#fff', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 52, lineHeight: 1.25, color: C.forest,
  boxShadow: '0 2px 4px rgba(22,59,50,.06), 0 18px 40px rgba(22,59,50,.14)' }, '');
const chunks = [];
X.scenes.forEach((sc, i) => {
  if (sc.outro) return;
  const words = sc.say.split(/\s+/), total = durs[i] - 0.45, chars = words.reduce((a, w) => a + w.length + 1, 0);
  let t = starts[i], cur = [];
  words.forEach((w, k) => { const d = total * (w.length + 1) / chars; cur.push({ w, t0: t, t1: t + d }); t += d;
    if (cur.length === 5 || /[.,?!:]$/.test(w) && cur.length >= 3 || k === words.length - 1) { chunks.push(cur); cur = []; } });
});
const mBox = el(uiL, { left: 20, top: 1430, width: 240, height: 240, zIndex: 31 }); const mascot = Mascot(mBox, 240); S(mascot.svg, { left: 0, top: 0 });
const flash = el(stage, { width: 1080, height: 1920, zIndex: 60, background: '#fff', opacity: 0 });
const outro = el(uiL, { left: 140, top: 700, width: 800, zIndex: 40, transformOrigin: '50% 50%', borderRadius: 48, background: C.forest, padding: '50px 40px', boxSizing: 'border-box', textAlign: 'center', boxShadow: '0 30px 80px rgba(22,59,50,.35)' },
  `<span style="display:inline-grid;place-items:center;width:150px;height:150px;border-radius:40px;background:#fff"><img src="${ASSETS}roviko-globe.svg" style="width:118px;height:118px"></span><div style="font-family:Fredoka;font-weight:700;font-size:72px;color:#fff;line-height:1.05;margin-top:22px">A new map,<br><span style="color:#F6B84B">explained every day</span></div><div style="font-family:Manrope;font-weight:800;font-size:30px;color:rgba(255,255,255,.85);margin-top:22px;letter-spacing:.06em">FOLLOW · PLAY ROVIKO · ROVIKO.APP</div>`);

// ---- sound
ev(0.02, 'boom', -9);
X.scenes.forEach((sc, i) => {
  const s = starts[i];
  if (i) ev(S2B(s), 'swoosh', -9);
  (sc.groups || []).filter(G => G.label).forEach((G, k) => ev(S2B(s + 0.55 + 0.25 * k), 'pop', -9, { rate: 1 + 0.06 * k }));
  (sc.tags || []).forEach((_, k) => ev(S2B(s + 0.9 + 0.3 * k), 'tap', -10));
  if (sc.ring) ev(S2B(s + 0.7), 'pin', -9);
  if (sc.count) { const n = 9; for (let k = 0; k < n; k++) ev(S2B(s + 0.9 + k * 0.11), 'tick', -15, { rate: 1 + k * 0.04 }); ev(S2B(s + 1.95), 'kaching', -9); }
  if (sc.twist) { ev(S2B(s + 0.05), 'scratch', -7); }
  if (sc.fact) { ev(S2B(s + 0.35), 'impactbig', -8); ev(S2B(s + 0.45), 'sparkle', -11); }
  if (sc.shapes) (sc.shapes || []).forEach(([iso]) => { if (shapes[iso].first === i) ev(S2B(s + 0.4), 'boinghit', -8); });
  if (sc.disc && i === discFirst) ev(S2B(s + 0.5), 'boinghit', -8);
  if (sc.arc) ev(S2B(s + 0.4), 'whoosh', -10);
  if (sc.outro) ev(S2B(s + 0.2), 'levelup2', -9);
});

const fmtN = (v, dec) => v.toLocaleString('en-US', { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 });
function seek(tReal) {
  const sec = clamp(tReal, 0, DURATION), t = sec * DIL, i = sceneAt(sec), sc = X.scenes[i], ls = sec - starts[i];
  // camera: fly in 0.9 s (blur while fast), then a slow push-in, plus a punch on the first label
  const q = clamp(ls / 0.9), e = E.inOutCubic(q), A = CAMS[Math.max(0, i - 1)], B = CAMS[i];
  const push = 1 + 0.07 * clamp((ls - 0.9) / Math.max(1, durs[i] - 0.9)) + 0.045 * Math.exp(-Math.max(0, ls - 0.55) * 5) * (ls > 0.55 && sc.groups && sc.groups.some(G => G.label) ? 1 : 0);
  const z = (i ? Math.exp(lerp(Math.log(A.z), Math.log(B.z), e)) : B.z) * push;
  CUR = { z, cx: i ? lerp(A.cx, B.cx, e) : B.cx, cy: i ? lerp(A.cy, B.cy, e) : B.cy };
  cam.setAttribute('transform', `translate(${VIEW.w / 2 - CUR.cx * z} ${VIEW.h / 2 - CUR.cy * z}) scale(${z})`);
  const speed = i && q < 1 ? Math.sin(q * Math.PI) : 0;
  S(mapWrap, { filter: speed > 0.05 ? `blur(${(speed * 3.2).toFixed(2)}px)` : 'none' });
  // highlights
  scenesG.forEach((g, k) => { const on = k === i ? segB(t, S2B(starts[k] + 0.3), S2B(starts[k] + 0.8)) : k === i - 1 ? 1 - segB(t, S2B(starts[i]), S2B(starts[i] + 0.45)) : 0; g.setAttribute('opacity', on.toFixed(3)); });
  meridG.setAttribute('opacity', sc.meridians ? segB(t, S2B(starts[i] + 0.5), S2B(starts[i] + 1.2)).toFixed(3) : 0);
  lines.forEach((L, k) => { if (!L) return; const on = k === i; L.setAttribute('stroke-dashoffset', 0); L.setAttribute('stroke-dasharray', `${on ? segB(t, S2B(starts[k] + 0.6), S2B(starts[k] + 1.6)) : 0} 1`); L.setAttribute('stroke-width', (7 / z).toFixed(3)); });
  // arc through the Earth: a curve from A to B with a travelling dot
  if (sc.arc) {
    const [a, b] = sc.arc.map(p => { const [x, y] = toScreen(...p); return [x - VIEW.x, y - VIEW.y]; });
    const mx = (a[0] + b[0]) / 2, my = Math.max(a[1], b[1]) + 160, d = `M ${a[0]} ${a[1]} Q ${mx} ${my} ${b[0]} ${b[1]}`;
    arcPath.setAttribute('d', d); const p = segB(t, S2B(starts[i] + 0.4), S2B(starts[i] + 2.2), E.inOutCubic), u = 1 - p;
    arcDot.setAttribute('cx', u * u * a[0] + 2 * u * p * mx + p * p * b[0]); arcDot.setAttribute('cy', u * u * a[1] + 2 * u * p * my + p * p * b[1]);
    S(arcSvg, { visibility: 'visible' }); arcPath.setAttribute('opacity', Math.min(1, p * 3));
  } else S(arcSvg, { visibility: 'hidden' });
  // labels and tags
  labelEls.forEach((Ls, k) => Ls.forEach(L => { if (k !== i) { S(L.e, { visibility: 'hidden' }); return; }
    const [x, y] = toScreen(...L.G.at), w = L.e.offsetWidth, p = spB(t, S2B(starts[k] + 0.55 + 0.25 * L.k), 2.6, 0.55);
    S(L.e, { left: clamp(x - w / 2, 56, 1024 - w), top: clamp(y - 40, VIEW.y + 50, VIEW.y + VIEW.h - 100), transform: `scale(${p})`, visibility: p > 0.01 ? 'visible' : 'hidden' }); }));
  tagEls.forEach((Ts, k) => Ts.forEach(T_ => { if (k !== i) { S(T_.e, { visibility: 'hidden' }); return; }
    const [x, y] = toScreen(T_.lo, T_.la), w = T_.e.offsetWidth, p = spB(t, S2B(starts[k] + 0.9 + 0.3 * T_.k), 2.6, 0.55);
    S(T_.e, { left: clamp(x - w / 2, 56, 1024 - w), top: clamp(y - 26, VIEW.y + 50, VIEW.y + VIEW.h - 80), transform: `scale(${p}) rotate(${T_.k ? 3 : -3}deg)`, visibility: p > 0.01 ? 'visible' : 'hidden' }); }));
  if (sc.ring) { const [x, y] = toScreen(...sc.ring), p = spB(t, S2B(starts[i] + 0.7), 2.4, 0.6), r = ((sec - starts[i] - 0.7) % 1.2 + 1.2) % 1.2;
    S(ring, { left: x - 60, top: y - 60, transform: `scale(${p})`, visibility: p > 0.01 ? 'visible' : 'hidden' });
    S(ripple, { left: x - 60, top: y - 60, transform: `scale(${1 + r * 1.4})`, opacity: p > 0.5 ? 0.8 * (1 - r / 1.2) : 0, visibility: 'visible' }); }
  else { S(ring, { visibility: 'hidden' }); S(ripple, { visibility: 'hidden' }); }
  // stamp: PLOT TWIST / FUN FACT
  if (sc.twist || sc.fact) {
    const txt = sc.fact ? '★ FUN FACT' : '⚡ WAIT FOR IT'.replace('⚡ ', '');
    if (stampEl.dataset.k !== String(i)) { stampEl.innerHTML = `<span style="display:inline-block;padding:14px 34px;border-radius:18px;border:6px solid ${sc.fact ? GOLD : RED};background:${sc.fact ? '#FFF7E3' : '#FFEDEE'};color:${sc.fact ? '#B7791F' : RED};font-family:Fredoka;font-weight:700;font-size:56px;letter-spacing:.04em">${sc.fact ? txt : 'PLOT TWIST'}</span>`; stampEl.dataset.k = i; }
    const p = spB(t, S2B(starts[i] + 0.3), 3.2, 0.45), out = segB(t, S2B(starts[i] + 2.4), S2B(starts[i] + 2.8));
    S(stampEl, { left: 540 - stampEl.offsetWidth / 2, top: VIEW.y + 90, transform: `scale(${(2.2 - 1.2 * Math.min(1, p)) * (1 - out)}) rotate(-6deg)`, opacity: Math.min(1, p * 2) * (1 - out), visibility: p > 0.01 && out < 1 ? 'visible' : 'hidden' });
  } else S(stampEl, { visibility: 'hidden' });
  // flash and shake on the hit
  const hit = (sc.twist || sc.fact) ? Math.max(0, 1 - Math.abs(ls - 0.35) / 0.35) * (ls > 0.3 ? Math.exp(-(ls - 0.35) * 6) : 0) : 0;
  S(flash, { opacity: (0.55 * hit).toFixed(3) });
  const sh = (sc.twist || sc.fact) && ls > 0.33 ? 14 * Math.exp(-(ls - 0.33) * 7) : 0;
  S(shake, { transform: `translate(${(sh * Math.sin(ls * 90)).toFixed(1)}px, ${(sh * Math.cos(ls * 70)).toFixed(1)}px)` });
  // counter
  if (sc.count) {
    const Cn = sc.count, p = segB(t, S2B(starts[i] + 0.9), S2B(starts[i] + 1.95), E.outCubic), pop = spB(t, S2B(starts[i] + 0.75), 2.6, 0.5), bump = 1 + 0.1 * Math.exp(-Math.max(0, ls - 1.95) * 8) * (ls > 1.95 ? 1 : 0);
    counter.innerHTML = `<div style="font-family:Fredoka;font-weight:700;font-size:110px;line-height:1;color:#fff">${Cn.pre || ''}${fmtN(Cn.to * p, Cn.dec)}<span style="font-size:60px;color:#F6B84B">${Cn.unit || ''}</span></div>${Cn.cap ? `<div style="font-family:Manrope;font-weight:800;font-size:26px;letter-spacing:.08em;color:rgba(255,255,255,.8);margin-top:8px">${Cn.cap.toUpperCase()}</div>` : ''}`;
    S(counter, { left: 540 - counter.offsetWidth / 2, transform: `scale(${pop * bump})`, visibility: pop > 0.01 ? 'visible' : 'hidden' });
  } else S(counter, { visibility: 'hidden' });
  // true-size shapes
  const pxPerUnit = 6371 * KPX * CUR.z / 111.32;
  Object.entries(shapes).forEach(([iso, s]) => {
    const own = (sc.shapes || []).find(q_ => q_[0] === iso);
    if (!own) { s.p.setAttribute('d', ''); S(s.t, { visibility: 'hidden' }); return; }
    const p = i === s.first ? spB(t, S2B(starts[i] + 0.4), 2.4, 0.55) : 1, k = pxPerUnit * p;
    const [cx, cy] = toScreen(own[1], own[2]), ox = cx - k * (s.b[0] + s.b[2]) / 2, oy = cy - k * (s.b[1] + s.b[3]) / 2;
    s.p.setAttribute('d', s.rings.map(r => r.map(([x, y], j) => (j ? 'L' : 'M') + (ox + k * x).toFixed(1) + ' ' + (oy + k * y).toFixed(1)).join('') + 'Z').join(''));
    S(s.t, { left: cx - s.t.offsetWidth / 2, top: cy + k * (s.b[3] - s.b[1]) / 2 + 10, transform: `scale(${p})`, visibility: p > 0.05 ? 'visible' : 'hidden' });
  });
  // the disc
  if (sc.disc) {
    const [lo, la, km] = sc.disc, p = i === discFirst ? spB(t, S2B(starts[i] + 0.5), 2.4, 0.55) : 1, [cx, cy] = toScreen(lo, la);
    const ry = km / 2 / 111.32 * KPX * CUR.z * p, rx = ry / Math.cos(la * Math.PI / 180);
    [['cx', cx], ['cy', cy], ['rx', rx], ['ry', ry]].forEach(([k, v]) => discBody.setAttribute(k, v.toFixed(1)));
    craters.forEach(([x, y, r, e]) => [['cx', cx + x * rx], ['cy', cy + y * ry], ['rx', r * rx], ['ry', r * ry]].forEach(([k, v]) => e.setAttribute(k, v.toFixed(1))));
    S(discG, { visibility: p > 0.02 ? 'visible' : 'hidden' });
    S(discTag, { left: cx - discTag.offsetWidth / 2, top: cy - ry - 64, transform: `scale(${p})`, visibility: p > 0.05 ? 'visible' : 'hidden' });
  } else { S(discG, { visibility: 'hidden' }); S(discTag, { visibility: 'hidden' }); }
  // hook card (first scene), header shows after it
  const hp = i === 0 ? 1 : 1 - segB(t, S2B(starts[1] - 0.1), S2B(starts[1] + 0.35), E.inBack);
  S(hook, { transform: `scale(${(hp * (1 + 0.015 * Math.sin(sec * 7))).toFixed(4)}) rotate(${(Math.sin(sec * 3) * 1.2).toFixed(2)}deg)`, visibility: hp > 0.01 ? 'visible' : 'hidden' });
  S(head, { opacity: 1 - (i === 0 ? 1 : 0) * 0 });
  // progress
  S(progFill, { width: (VIEW.w - 60) * sec / DURATION });
  // captions, word by word
  const ch = !sc.outro && chunks.find(c => sec >= c[0].t0 - 0.05 && sec < c.at(-1).t1 + 0.1);
  if (ch) {
    capEl.innerHTML = ch.map(W => { const on = sec >= W.t0, cur = on && sec < W.t1; const p = Math.min(1, Math.max(0, (sec - W.t0) / 0.12));
      return `<span style="display:inline-block;margin-right:12px;opacity:${on ? 1 : 0.25};transform:scale(${(0.85 + 0.15 * p).toFixed(3)});${cur ? `background:${C.green};color:#fff;border-radius:12px;padding:0 8px;margin-left:-8px;margin-right:4px` : ''}">${W.w}</span>`; }).join('');
    S(capEl, { visibility: 'visible' });
  } else S(capEl, { visibility: 'hidden' });
  // outro
  const op = sc.outro ? spB(t, S2B(starts[i] + 0.2), 2.2, 0.6) : 0;
  S(outro, { transform: `scale(${op})`, visibility: op > 0.01 ? 'visible' : 'hidden' });
  // Roviko reacts
  const hop = Math.abs(Math.sin(t / BEAT * Math.PI / 2));
  const M = sc.outro ? { happy: 1, mouth: 'grin', cheeks: 0.8, arms: [[-112, 66, 22, 10], [118, -86, -18, 10]], hop: hop * 8 }
    : (sc.fact || sc.twist) && ls < 2.4 ? { mouth: 'o', eyesBig: 0.6, brows: 'up', sweat: sc.twist ? 1 : 0, arms: [[-92, -58, -30, 11], [92, -58, -30, 11]] }
    : sc.count && ls > 1.9 && ls < 3 ? { happy: 1, mouth: 'grin', cheeks: 0.8, arms: [[-118, -92, -22, 11], [118, -92, -22, 11]], hop: hop * 10 }
    : i === 0 ? { mouth: 'flat', brow: 1, look: [0.6, -0.8], arms: [[-112, 66, 22, 10], [40, 30, -40, 10]] }
    : { mouth: 'smile', cheeks: 0.4, look: [0.7, -0.6], arms: [[-112, 66, 22, 10], [150, -40, -10, 10]], hop: hop * 4 };
  drawMascot(mascot, Object.assign({ legs: 1, blink: blinkAt(t, [3, 9, 15, 21, 27, 33, 39]) }, M));
}
boot(seek, DURATION);
