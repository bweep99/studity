(() => {
const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const P = k => new Date(k + 'T00:00');
const addD = (k, n) => { const d = P(k); d.setDate(d.getDate() + n); return iso(d); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today = iso(new Date());
const MO = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DA = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const short = k => { const d = P(k); return `${MO[d.getMonth()].slice(0, 3)} ${d.getDate()}`; };
const tmin = h => +h.slice(0, 2) * 60 + +h.slice(3);
const t12 = h => `${(+h.slice(0, 2)) % 12 || 12}:${h.slice(3)} ${+h.slice(0, 2) < 12 ? 'AM' : 'PM'}`;
const dur = s => tmin(s.end) - tmin(s.start);
const nid = () => Date.now() + Math.floor(Math.random() * 999);
const IC = {'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', 'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>', 'check': '<path d="M20 6 9 17l-5-5"/>', 'x': '<path d="M18 6 6 18M6 6l12 12"/>', 'plus': '<path d="M5 12h14M12 5v14"/>', 'chevL': '<path d="m15 18-6-6 6-6"/>', 'chevR': '<path d="m9 18 6-6-6-6"/>', 'chevD': '<path d="m6 9 6 6 6-6"/>', 'undo': '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>', 'redo': '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>', 'pin': '<path d="M12 17v5M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9a2 2 0 0 1-1.1-1.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>', 'more': '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>', 'keyboard': '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 15h10"/>', 'pen': '<path d="M12 20h9"/><path d="M16.4 3.6a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', 'highlighter': '<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>', 'eraser': '<path d="m7 21-4.3-4.3a1 1 0 0 1 0-1.4l9.6-9.6a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L13 21"/><path d="M22 21H7M5 11l9 9"/>', 'image': '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>', 'fileIn': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M12 18v-6M9 15l3 3 3-3"/>', 'layers': '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>', 'page': '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>', 'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>', 'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>', 'mic': '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/>', 'sparkles': '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>', 'brain': '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/>', 'panel': '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M15 3v18"/>', 'trash': '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>', 'scan': '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><rect x="7" y="7" width="3" height="3"/><rect x="14" y="7" width="3" height="3"/><rect x="7" y="14" width="3" height="3"/><path d="M14 14h3v3"/>', 'share': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>', 'copy': '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>', 'refresh': '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>', 'fileText': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M8 13h8M8 17h5"/>', 'list': '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', 'listO': '<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>', 'checkSq': '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m9 12 2 2 4-4"/>', 'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', 'alert': '<path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3M12 9v4M12 17h.01"/>', 'circleCheck': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>', 'book': '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V22h16"/>', 'dna': '<path d="M2 15c6.7-1.5 9.3-8.5 20-9M2 9c10.7-1.5 13.3 5.5 20 9M7 3.5c0 3 2 5 5 6.5s5 3.5 5 6.5M7 20.5c0-3 2-5 5-6.5"/>', 'sigma': '<path d="M18 7V4H6l6 8-6 8h12v-3"/>', 'bookopen': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>', 'flask': '<path d="M10 2v7.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V2M8.5 2h7M7 16h10"/>', 'globe': '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>', 'landmark': '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2 3 7h18z"/>', 'laptop': '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>', 'palette': '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20 2 2 0 0 0 1.6-3.2 2 2 0 0 1 1.6-3.2H18a4 4 0 0 0 4-4A10 10 0 0 0 12 2z"/>', 'music': '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>', 'trophy': '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1.2 1.2C7.8 18.5 7 20 7 22M14 14.7V17c0 .6.5 1 1.2 1.2 1 .3 1.8 1.8 1.8 3.8M18 2H6v7a6 6 0 0 0 12 0z"/>', 'calc': '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>', 'ruler': '<path d="M21.3 15.3 8.7 2.7a1 1 0 0 0-1.4 0L2.7 7.3a1 1 0 0 0 0 1.4l12.6 12.6a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 0 0 0-1.4zM7.5 10.5l2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2"/>', 'speech': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', 'scale': '<path d="M12 3v18M5 21h14M5 7h14M5 7l-3 8a4 4 0 0 0 6 0zM19 7l-3 8a4 4 0 0 0 6 0z"/>', 'leaf': '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.5 6-7.5"/>', 'coins': '<circle cx="12" cy="12" r="10"/><path d="M15 9.5a3 3 0 0 0-3-1.5c-1.7 0-3 .9-3 2.2 0 3 6 1.5 6 4.3 0 1.3-1.3 2.2-3 2.2a3 3 0 0 1-3-1.5M12 6v2M12 16v2"/>', 'star': '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.7 5.8 21 7 14.2l-5-4.9 6.9-1z"/>', 'chart': '<path d="M3 3v18h18M7 14l4-4 4 4 5-6"/>', 'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>', 'zap': '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>'};
const ic = (n, c = '') => IC[n] ? `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>` : n;
const loadAny = (urls, g) => window[g] ? Promise.resolve() : urls.reduce((p, u) => p.catch(() => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.append(s); })), Promise.reject()).then(() => { if (!window[g]) throw 0; });
const KEY = 'studyfm.v2';

const seed = () => ({
  theme: 'dark', hist: {[addD(today, -2)]: 40, [addD(today, -1)]: 30, [today]: 25}, goals: {}, icons: {}, subjects: ['Biology', 'Calculus', 'Literature'],
  set: {focus: 25, brk: 5, goal: 60},
  st: {total: 270, todayMin: 25, last: today},
  sessions: [
    {id:1, title:'Cell division & mitosis', subj:'Biology', date:today, start:'15:00', end:'15:25', pri:'Medium', rem:'10 min before', rep:'Never', doneOn:[today]},
    {id:2, title:'Practice integration problems', subj:'Calculus', date:today, start:'16:00', end:'16:45', pri:'Medium', rem:'10 min before', rep:'Never', doneOn:[]},
    {id:3, title:'Read & annotate chapter 4', subj:'Literature', date:today, start:'17:00', end:'17:30', pri:'Low', rem:'None', rep:'Never', doneOn:[]}],
  notes: [
    {id:1, title:'Mitosis phases', subj:'Biology', body:'Prophase → metaphase → anaphase → telophase\nChromosomes condense in prophase and align at the cell equator in metaphase.', pinned:true, ts:Date.now() - 36e5},
    {id:2, title:'Integration by parts', subj:'Calculus', body:'∫u dv = uv − ∫v du', pinned:false, ts:Date.now() - 864e5}],
  exams: [{id:1, name:'Biology midterm', subj:'Biology', date:addD(today, 12)}]
});
let S; try { S = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch { S = seed(); }
S.hist ||= {[today]: S.st.todayMin}; S.goals ||= {}; S.icons ||= {};
let saveErr = 0, saveT = 0;
const save = () => { clearTimeout(saveT); saveT = 0; try { localStorage.setItem(KEY, JSON.stringify(S)); saveErr = 0; } catch { if (!saveErr++) setTimeout(() => toast('Could not save: browser storage is full. Delete old notes/images or export your data.'), 0); } };
const saveSoon = () => { clearTimeout(saveT); saveT = setTimeout(save, 400); };
addEventListener('pagehide', () => saveT && save());
document.addEventListener('visibilitychange', () => { if (document.hidden) saveT && save(); else if (iso(new Date()) !== today && !T.run) location.reload(); });
const streak = () => { let k = (S.hist[today] || 0) > 0 ? today : addD(today, -1), n = 0; while ((S.hist[k] || 0) > 0) { n++; k = addD(k, -1); } return n; };
const rollDay = () => { if (S.st.last !== today) { S.st.todayMin = 0; S.st.last = today; save(); } };
rollDay();

const U = {ss:new Set(), selMode:0, view:'home', prev:'home', mode:'day', sel:today, nf:'all', q:'', edit:null, note:null, gm:today.slice(0, 8) + '01', gd:today, rng:null};
const T = {mode:'focus', left:S.set.focus * 60, run:false, id:null, subj:'', label:''};
const total = () => (T.mode === 'focus' ? S.set.focus : S.set.brk) * 60;

const occurs = (s, k) => s.date === k || (k > s.date && (s.rep === 'Daily' || (s.rep === 'Weekly' && Math.round((P(k) - P(s.date)) / 864e5) % 7 === 0)));
const onDay = k => S.sessions.filter(s => occurs(s, k)).sort((a, b) => a.start.localeCompare(b.start));
const isDone = (s, k) => s.doneOn.includes(k);
const subjOpts = (sel = '') => S.subjects.map(x => `<option ${x === sel ? 'selected' : ''}>${esc(x)}</option>`).join('');
const sel = (arr, v) => arr.map(x => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('');

function toast(m, undo) { const t = $('#toast'); t.textContent = m; if (undo) { const b = document.createElement('button'); b.type = 'button'; b.className = 'tundo'; b.textContent = 'Undo'; b.onclick = () => { clearTimeout(toast.id); t.hidden = true; undo(); toast('Restored'); }; t.append(b); } t.hidden = false; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''; clearTimeout(toast.id); toast.id = setTimeout(() => t.hidden = true, undo ? 6000 : 2200); }
const undoer = ks => { const s = {}; ks.forEach(k => s[k] = JSON.parse(JSON.stringify(S[k]))); return () => { ks.forEach(k => S[k] = s[k]); save(); render(); }; };
const noteEmpty = n => {
  if (n.pgs) return false;
  const t = document.createElement('div'); t.innerHTML = n.html || '';
  if ((n.title || '').trim() || (n.body || '').trim() || t.textContent.trim() || t.querySelector('img,.pdfpg,input') || (n.imgs || []).length) return false;
  const c = $('#ink'); if (!c || !c.width) return !n.ink;
  try { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return false; return true; } catch { return !n.ink; }
};
function sheet(html, onSubmit) {
  const m = $('#modal'); m.hidden = false; m.innerHTML = `<form class="sheet">${html}</form>`;
  const f = m.firstChild; const i = f.querySelector('input'); i && i.focus();
  f.onsubmit = e => { e.preventDefault(); onSubmit && onSubmit(new FormData(f)); };
}
let qrAnim = null;
const stopQrAnim = () => { clearInterval(qrAnim); qrAnim = null; };
const closeSheet = () => { try { U.nfcAc?.abort(); } catch {} stopCam(); stopQrAnim(); $('#modal').hidden = true; };
const cancelBtn = '<button type="button" class="btn dark" data-act="close">Cancel</button>';

const themeBtn = () => `<button class="round" data-act="theme" aria-label="Toggle theme">${ic(S.theme === 'dark' ? 'sun' : 'moon')}</button>`;
const head = (t, x = '') => `<div class="head"><h1>${t}</h1><div class="hr">${x}${themeBtn()}</div></div>`;
function ring(size, stroke, frac, inner, id) {
  const r = (size - stroke) / 2, C = 2 * Math.PI * r;
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle class="tr" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${stroke}"/><circle class="pg" ${id ? `id="${id}"` : ''} data-c="${C}" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${stroke}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - frac)}"/></svg><span>${inner}</span></div>`;
}
const taskRow = (s, k) => { const d = isDone(s, k); return `<div class="card row ${d ? 'done' : ''}" data-sk="s:${s.id}"><button class="chk ${d ? 'on' : ''}" data-act="toggle" data-id="${s.id}" data-d="${k}" aria-label="Mark done">${d ? ic('check') : ''}</button>${icon(s.subj)}<div class="tx" data-act="editsession" data-id="${s.id}"><b>${esc(s.title)}</b><div class="sub">${esc(s.subj)} · ${t12(s.start)} · ${dur(s)} min</div></div></div>`; };
const fab = a => `<button class="fab" data-act="${a}" aria-label="Add">${ic('plus')}</button>`;
const foot = () => { const n = S.exams.filter(e => e.date >= today).length; return `<p class="muted" style="margin-top:12px">${n} upcoming exam${n === 1 ? '' : 's'} · reminders appear in-app while the app is open.</p>`; };

document.execCommand('defaultParagraphSeparator', false, 'p');
const goalFor = k => S.goals[k] ?? S.set.goal;
const fm = m => m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ''}` : `${m}m`;
const fmtT = s => s >= 3600 ? `${Math.floor(s / 3600)}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}` : `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
const EMO_OLD = ['📚','🧬','➗','📖','🔬','⚗️','🌍','🏛️','💻','🎨','🎵','⚽','🧮','📐','🗣️','⚖️','🧠','🌱','💰','🔭','✏️','🧪','📝','🎭'];
const EMO = ['book','dna','sigma','bookopen','flask','globe','landmark','laptop','palette','music','trophy','calc','ruler','speech','scale','brain','leaf','coins','star','pen','fileText','chart','target','zap'];
const icon = s => { let v = S.icons[s]; if (EMO_OLD.includes(v)) v = 'ic:' + EMO[EMO_OLD.indexOf(v)]; return v ? (v.startsWith('data:') ? `<img class="ico" src="${v}" alt="">` : v.startsWith('ic:') ? `<span class="ico">${ic(v.slice(3))}</span>` : `<span class="ico">${v}</span>`) : `<span class="ico">${esc(s.slice(0, 1).toUpperCase())}</span>`; };
const picker = cur => `<label>Icon</label><div class="eg">${EMO.map(e => `<button type="button" class="eb ${'ic:' + e === cur ? 'on' : ''}" data-act="pick" data-e="ic:${e}">${ic(e)}</button>`).join('')}</div><label class="btn dark blk upl"><span id="ipv">${cur && cur.startsWith('data:') ? `<img class="ico" src="${cur}">` : ic('upload')}</span> Upload image &amp; crop<input type="file" id="ficon" accept="image/*" hidden></label><input type="hidden" name="ic" value="${esc(cur || '')}">`;
const readImg = (f, max, type, cb) => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); cb(c.toDataURL(type, .85)); }; im.src = r.result; }; r.readAsDataURL(f); };
const htmlOf = t => esc(t || '').split('\n').map(l => `<p>${l || '<br>'}</p>`).join('');
const blocks = n => { const d = document.createElement('div'); d.innerHTML = allHtml(n); return [...d.childNodes].filter(x => x.nodeType === 1 || x.textContent.trim()).map(x => ({h: x.outerHTML ?? `<p>${esc(x.textContent)}</p>`, t: x.textContent.trim()})); };
const pbList = id => { const n = S.notes.find(x => x.id == id); const b = n ? blocks(n) : []; return b.map((x, i) => `<label class="pk"><input type="checkbox" name="b" value="${i}"><span>${esc((x.t || 'Image').slice(0, 90))}</span></label>`).join('') || '<p class="muted">This note is empty.</p>'; };
const ed = () => $('#nb');
function ins(h) { const e = ed(); e.focus(); const s = getSelection(); let r = U.rng; if (!r) { r = document.createRange(); r.selectNodeContents(e); r.collapse(false); } s.removeAllRanges(); s.addRange(r); document.execCommand('insertHTML', false, h); e.dispatchEvent(new Event('input', {bubbles:true})); }
const loadPdf = () => loadAny(['js/pdf.min.js', 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'], 'pdfjsLib').then(() => { pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsLib.GlobalWorkerOptions.workerSrc || 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; });
async function importPdf(f) {
  toast('Reading PDF…'); await loadPdf();
  const d = await pdfjsLib.getDocument({data: await f.arrayBuffer()}).promise; let h = '';
  for (let i = 1; i <= d.numPages; i++) {
    const pg = await d.getPage(i), v0 = pg.getViewport({scale: 1}), v = pg.getViewport({scale: Math.min(2.2, 1000 / v0.width)}), c = document.createElement('canvas');
    c.width = v.width; c.height = v.height; await pg.render({canvasContext: c.getContext('2d'), viewport: v}).promise;
    h += `<div class="pdfpg" contenteditable="false"><img src="${c.toDataURL('image/jpeg', .72)}" alt="PDF page ${i}" draggable="false"></div>`; toast(`Importing page ${i} of ${d.numPages}…`);
  }
  ins(h + '<p><br></p>'); toast(`Imported ${d.numPages} page${d.numPages > 1 ? 's' : ''} as locked pages. Draw on them or type around them`);
  if (JSON.stringify(S).length > 4.4e6) setTimeout(() => toast('Storage is almost full. Delete old notes before importing more'), 2600);
}
const statsHtml = () => { const g = goalFor(today), m = S.st.todayMin;
  return `<div class="card stats"><div class="st"><span>⏱</span><b>${Math.round(S.st.total / 60 * 10) / 10}h</b><small>Total study</small></div><div class="st"><span>${ic('zap')}</span><b>${streak()}d</b><small>Streak</small></div><button class="st" data-act="goaledit" data-d="${today}">${ring(34, 5, Math.min(1, m / g), ic('target'))}<b>${m}/${g}m</b><small>Daily goal</small></button></div>`; };
const goalCal = () => { const d = P(U.gm), y = d.getFullYear(), mo = d.getMonth(), off = (new Date(y, mo, 1).getDay() + 6) % 7, n = new Date(y, mo + 1, 0).getDate();
  const cells = [...Array(n)].map((_, i) => { const k = `${y}-${pad(mo + 1)}-${pad(i + 1)}`, m = S.hist[k] || 0, c = k > today ? 'fut' : m >= goalFor(k) ? 'met' : m > 0 ? 'part' : ''; return `<button data-act="gsel" data-d="${k}" class="${c} ${k === U.gd ? 'sel' : ''} ${k === today ? 'tdy' : ''}">${i + 1}</button>`; }).join('');
  const k = U.gd, m = S.hist[k] || 0, g = goalFor(k);
  return `<h2>Daily goals</h2><div class="card"><div class="nav" style="margin-top:0"><button class="round" data-act="gshift" data-n="-1">${ic('chevL')}</button><b>${MO[mo]} ${y}</b><button class="round" data-act="gshift" data-n="1">${ic('chevR')}</button></div><div class="mg">${[...'MTWTFSS'].map(c => `<i>${c}</i>`).join('')}${'<span></span>'.repeat(off)}${cells}</div><div class="legend"><span><s></s>Goal met</span><span><s class="h"></s>Partial</span></div><div class="row" style="margin-top:6px"><div class="tx" style="cursor:default"><b>${short(k)}${S.goals[k] != null ? ' · custom goal' : ''}</b><div class="sub">${m} of ${g} min · ${k > today ? 'Upcoming' : m >= g ? 'Goal met' : 'Goal not met'}</div></div><button class="btn" style="height:30px" data-act="goaledit" data-d="${k}">Edit goal</button></div></div>`; };
const durCtl = (f, label, presets) => `<div class="dur"><label>${label}</label><div class="step"><button class="round" data-act="dur" data-f="${f}" data-n="-5" aria-label="Less">−</button><b data-act="durtype" data-f="${f}" title="Tap to type">${fm(S.set[f])}</b><button class="round" data-act="dur" data-f="${f}" data-n="5" aria-label="More">+</button></div><div class="chips">${presets.map(p => `<button class="chip ${S.set[f] === p ? 'on' : ''}" data-act="dur" data-f="${f}" data-v="${p}">${fm(p)}</button>`).join('')}</div></div>`;

U.nm = 'type'; U.pen = {t:'pen', c:'', w:3}; U.ink = [];
const curN = () => S.notes.find(x => x.id === U.note);
/* Note pages. n.html / n.ink / n.imgs always hold the page being edited. n.pgs (only when a note has 2+ pages)
   keeps every page, and n.pi says which one is live. Call stash() before reading n.pgs. */
const txOf = h => { const d = document.createElement('div'); d.innerHTML = h || ''; return d.innerText; };
const pgCount = n => n.pgs?.length || 1;
const stash = n => { if (n.pgs) { const html = n.html ?? htmlOf(n.body); n.pgs[n.pi] = {html, ink:n.ink || '', imgs:n.imgs || [], tx:txOf(html)}; } };
const loadPg = (n, i) => { const p = n.pgs[i]; n.pi = i; n.html = p.html; n.ink = p.ink || undefined; n.imgs = p.imgs?.length ? p.imgs : undefined; };
const pagesOf = n => { stash(n); return n.pgs || [{html:n.html ?? htmlOf(n.body), ink:n.ink || '', imgs:n.imgs || []}]; };
const bodyOf = (n, cur) => n.pgs ? n.pgs.map((p, i) => i === n.pi ? cur : p.tx || '').join('\n\n') : cur;
const allHtml = n => n.pgs ? pagesOf(n).map(p => p.html).join('') : (n.html ?? htmlOf(n.body));
function gotoPg(n, i, noStash) { if (!noStash) stash(n); loadPg(n, i); n.ts = Date.now(); U.ink = []; U.ih = null; U.si = null; U.rng = null; save(); render(); window.scrollTo(0, 0); }
const pgBar = n => { const c = pgCount(n), i = n.pi || 0; return `<div class="pgbar">${ib('pgprev', 'chevL', 'Previous page', '', i ? '' : 'disabled')}<span>Page ${i + 1} / ${c}</span>${ib('pgnext', 'chevR', 'Next page', '', i < c - 1 ? '' : 'disabled')}<i class="sep"></i>${ib('pgadd', 'plus', 'Add page after this one')}${ib('pgdel', 'trash', 'Delete this page', '', c < 2 ? 'disabled' : '')}</div>`; };
const mark = (act, key, val) => document.querySelectorAll(`[data-act=${act}]`).forEach(b => b.classList.toggle('on', b.dataset[key] === val));
const PAPER = {theme:['var(--card)', 'var(--text)'], white:['#ffffff', '#2a0726'], cream:['#fff6dc', '#3b2a10'], mint:['#e6f4df', '#1f3a1d'], sky:['#e2effb', '#14304d'], rose:['#fde4ef', '#5a1238'], night:['#1d1b26', '#eceaf5']};
const PAT = {blank:['none', 'auto'], lines:['linear-gradient(transparent 27px,var(--pl) 28px)', '100% 28px'], grid:['linear-gradient(var(--pl) 1px,transparent 1px),linear-gradient(90deg,var(--pl) 1px,transparent 1px)', '24px 24px'], dots:['radial-gradient(var(--pl) 1.3px,transparent 1.6px)', '24px 24px']};
const pageStyle = (n, ex) => { let [bg, tx] = PAPER[n.paper || 'theme']; if (ex && (n.paper || 'theme') === 'theme') [bg, tx] = ['#F5FBDA', '#450C3F']; const [im, sz] = PAT[n.pat || 'blank'];
  return `background-color:${bg};color:${tx};--pl:color-mix(in srgb,${tx} 20%,transparent);background-image:${im};background-size:${sz};${n.pat === 'lines' ? 'background-position:0 14px;--lh:28px;' : ''}`; };
const applyPage = () => { const pg = $('.page'), n = curN(); pg.dataset.p = n.pat || 'blank'; pg.style.cssText = n.pageless ? plStyle(n) : pageStyle(n); const w = $('#world'); if (w) w.style.cssText = pageStyle(n) + `transform:${pzT(n)}`; };
const loadJs = (u, g) => window[g] ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.append(s); });
const ALLOW = /^(P|H[1-6]|UL|OL|LI|B|STRONG|I|EM|U|S|BR|A|TABLE|THEAD|TBODY|TR|TD|TH|IMG|BLOCKQUOTE|PRE|CODE|SPAN|DIV|MARK|SUP|SUB|HR)$/;
function clean(h) {
  const d = new DOMParser().parseFromString(h, 'text/html');
  d.querySelectorAll('script,style,meta,link,title,iframe,object,embed,svg,form').forEach(x => x.remove());
  [...d.body.querySelectorAll('*')].forEach(el => {
    const s = el.style, fw = s.fontWeight, tg = el.tagName, pg = tg === 'DIV' && el.classList.contains('pdfpg'), inPg = tg === 'IMG' && !!el.closest('.pdfpg');
    const src = el.getAttribute('src'), keep = {src: tg === 'IMG' ? (src && /^(data:image\/|https?:)/i.test(src.trim()) ? src : null) : src, href:el.getAttribute('href'), colspan:el.getAttribute('colspan'), alt:inPg ? el.getAttribute('alt') : null};
    const fl = [(fw === 'bold' || +fw >= 600) && tg !== 'B' && !/^H|^TH/.test(tg) && 'b', s.fontStyle === 'italic' && tg !== 'I' && tg !== 'EM' && 'i', /underline/.test(s.textDecorationLine || s.textDecoration) && tg !== 'U' && tg !== 'A' && 'u'].filter(Boolean);
    if ((tg === 'B' && fw === 'normal') || !ALLOW.test(tg)) { el.replaceWith(...el.childNodes); return; }
    [...el.attributes].forEach(a => el.removeAttribute(a.name));
    Object.entries(keep).forEach(([k, v]) => v && (k !== 'href' || /^\s*(https?:|mailto:)/i.test(v)) && el.setAttribute(k, v));
    if (pg) { el.setAttribute('class', 'pdfpg'); el.setAttribute('contenteditable', 'false'); }
    if (inPg) el.setAttribute('draggable', 'false');
    fl.forEach(t => { const w = document.createElement(t); while (el.firstChild) w.append(el.firstChild); el.append(w); });
  });
  return d.body.innerHTML;
}
async function importFile(f) {
  const x = f.name.split('.').pop().toLowerCase();
  try {
    if (x === 'pdf') return await importPdf(f);
    if (x === 'docx') { toast('Reading Word file…'); await loadJs('https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js', 'mammoth'); ins(clean((await mammoth.convertToHtml({arrayBuffer: await f.arrayBuffer()})).value)); }
    else if (x === 'html' || x === 'htm') ins(clean(await f.text()));
    else if (['txt', 'md', 'csv'].includes(x)) ins((await f.text()).split('\n').map(l => /^#{1,6} /.test(l) ? `<h2>${esc(l.replace(/^#+ /, ''))}</h2>` : `<p>${esc(l) || '<br>'}</p>`).join(''));
    else return toast(x === 'doc' ? 'Save as .docx first, then import' : `.${x} files aren't supported yet`);
    toast('Imported ' + f.name);
  } catch { toast('Could not import that file (internet needed for PDF and Word)'); }
}
/* ink */
const stroke = (x, a, b, pr) => { const P = U.pen, er = P.t === 'eraser'; x.globalCompositeOperation = er ? 'destination-out' : 'source-over'; x.globalAlpha = P.t === 'marker' ? .35 : 1; x.strokeStyle = er ? '#000' : (P.c || getComputedStyle($('.page')).color);
  x.lineWidth = P.w * (P.t === 'pen' ? (pr && pr !== .5 ? .5 + pr : 1) : P.t === 'marker' ? 4 : 5); x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke(); };
function inkInit() {
  const pg = $('.page'), cv = $('#ink'), n = curN(), ctx = cv.getContext('2d'), draw = U.nm === 'draw';
  pg.classList.toggle('drawing', draw); $('#nb').contentEditable = String(!draw && U.nm !== 'img'); const sz = $('#world') || pg;
  const fit = () => { const w = sz.clientWidth, h = sz.clientHeight; if (cv.width === w && cv.height === h) return; const t = document.createElement('canvas'); t.width = cv.width; t.height = cv.height; t.getContext('2d').drawImage(cv, 0, 0); cv.width = w; cv.height = h; ctx.drawImage(t, 0, 0); };
  cv.width = sz.clientWidth; cv.height = sz.clientHeight;
  if (n.ink) { const im = new Image(); im.onload = () => ctx.drawImage(im, 0, 0); im.src = n.ink; }
  U.ro?.disconnect(); U.ro = new ResizeObserver(fit); U.ro.observe(sz);
  let dn = false, lp, mkS = null; const mk = ({b, p}) => { ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(b, 0, 0); ctx.save(); ctx.globalAlpha = .35; ctx.strokeStyle = U.pen.c || getComputedStyle(pg).color; ctx.lineWidth = U.pen.w * 4; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(...p[0]); if (p.length === 1) ctx.lineTo(...p[0]); else p.slice(1).forEach(q => ctx.lineTo(...q)); ctx.stroke(); ctx.restore(); }; const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.onpointerdown = e => { if (U.nm !== 'draw' || U.gest) return; cv.setPointerCapture(e.pointerId); U.ink.push(cv.toDataURL()); if (U.ink.length > 15) U.ink.shift(); dn = true; lp = pos(e); if (U.pen.t === 'marker') { const b = document.createElement('canvas'); b.width = cv.width; b.height = cv.height; b.getContext('2d').drawImage(cv, 0, 0); mkS = {b, p:[lp]}; mk(mkS); } else { mkS = null; stroke(ctx, lp, lp, e.pressure); } };
  cv.onpointermove = e => { if (!dn || U.gest) return; const q = pos(e); if (mkS) { mkS.p.push(q); mk(mkS); } else stroke(ctx, lp, q, e.pressure); lp = q; };
  cv.onpointerup = cv.onpointercancel = () => { if (!dn) return; dn = false; n.ink = cv.toDataURL(); n.ts = Date.now(); save(); };
}
/* crop */
function crop(src, done) {
  const o = document.createElement('div'); o.className = 'overlay'; o.style.zIndex = 12;
  o.innerHTML = `<div class="sheet"><h3>Crop icon</h3><div class="cv" id="cv"><img id="ci" src="${src}" draggable="false" alt=""></div><label>Zoom</label><input type="range" id="cz" min="1" max="4" step=".01" value="1" style="width:100%"><div class="g2" style="margin-top:12px"><button class="btn dark" id="cc">Cancel</button><button class="btn" id="cok">Use image</button></div></div>`;
  $('#app').append(o);
  const cv = $('#cv'), im = $('#ci'), V = 240; let x = 0, y = 0, z = 1, b = 1, d;
  const place = () => { const w = im.naturalWidth * b * z, h = im.naturalHeight * b * z; x = Math.min(0, Math.max(V - w, x)); y = Math.min(0, Math.max(V - h, y)); im.style.cssText = `width:${w}px;height:${h}px;transform:translate(${x}px,${y}px)`; };
  im.onload = () => { b = V / Math.min(im.naturalWidth, im.naturalHeight); x = (V - im.naturalWidth * b) / 2; y = (V - im.naturalHeight * b) / 2; place(); };
  if (im.complete && im.naturalWidth) im.onload();
  $('#cz').oninput = e => { const nz = +e.target.value, k = nz / z; x = V / 2 - (V / 2 - x) * k; y = V / 2 - (V / 2 - y) * k; z = nz; place(); };
  cv.onpointerdown = e => { d = [e.clientX - x, e.clientY - y]; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if (!d) return; x = e.clientX - d[0]; y = e.clientY - d[1]; place(); };
  cv.onpointerup = () => d = null;
  $('#cc').onclick = () => o.remove();
  $('#cok').onclick = () => { const k = b * z, c = document.createElement('canvas'); c.width = c.height = 128; c.getContext('2d').drawImage(im, -x / k, -y / k, V / k, V / k, 0, 0, 128, 128); o.remove(); done(c.toDataURL('image/png')); };
}
/* Verity ball */
const D = {bt:0, by:0, ey:1, cu:8, cl:8, bl:0, lx:0, ly:0, wk:1};
const MOODS = {
  angry:{c:'#c9457f', b:{bt:24, by:2, ey:.7, cu:-6, cl:8}, v:[{ey:.5, cu:-12, cl:-12}, {bt:32, cu:-8, cl:24}, {lx:-1}, {lx:1, ly:.5}]},
  sad:{c:'#8d78c0', b:{bt:-20, by:3, ey:.85, cu:-15, cl:-15}, v:[{ly:1}, {lx:-1, ly:.6}, {bt:-28, cu:-8, cl:-2}, {ey:.5, cu:-18, cl:-18}]},
  mid:{c:'#dcefc2', b:{ey:.6, cu:0, cl:0}, v:[{lx:1}, {lx:-1}, {ey:.9, cu:3, cl:6}, {bt:-6, by:-3, cu:-2, cl:-2}]},
  calm:{c:'#c8e193', b:{cu:9, cl:9}, v:[{lx:1}, {lx:-1, ly:-.5}, {cu:10, cl:20, by:-3}, {wk:.1, cu:12, cl:20}]},
  joy:{c:'#d6ef7d', b:{bt:-10, by:-8, cu:12, cl:44, bl:1}, v:[{ey:.25, cu:14, cl:52, bt:-14}, {wk:.1, cl:50}, {lx:1, ly:-.5, cl:48}, {lx:-1, cl:48}]},
  happy:{c:'#B9D175', b:{bt:-6, by:-5, cu:8, cl:34, bl:.7}, v:[{ey:.3, cu:10, cl:46, bt:-10}, {wk:.1}, {lx:1, ly:-.5, cl:40}, {lx:-1, cl:40}, {cl:22, cu:14}]}
};
const STAGES = [
  {m:'sad',   t:'Studity is sad…',            s:'Nothing done yet. Tick off a task to cheer me up.'},
  {m:'mid',   t:'Studity is warming up',      s:'A good start. Keep the momentum going!'},
  {m:'calm',  t:'Studity is feeling better',  s:'Nice progress, you are over the hump.'},
  {m:'happy', t:'Studity is happy!',          s:'Almost there. Just a little more.'},
  {m:'joy',   t:'Studity is thrilled!',    s:'Everything for today is done. Great work!'}
];
const stageOf = () => {
  const ts = onDay(today), dn = ts.filter(x => isDone(x, today)).length, g = goalFor(today), fm_ = Math.min(1, S.st.todayMin / g);
  const p = ts.length ? .65 * (dn / ts.length) + .35 * fm_ : fm_;
  const full = ts.length ? dn === ts.length : fm_ >= 1;
  const i = full ? 4 : p <= 0 ? 0 : p < .34 ? 1 : p < .67 ? 2 : 3;
  return {i, dn, n: ts.length, g, ...STAGES[i]};
};
const sh = (h, t) => { const n = parseInt(h.slice(1), 16); return `rgb(${[n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(t > 0 ? v + (255 - v) * t : v * (1 + t)))})`; };
const VBs = new Set(); let vid = 0;
const eye = c => `<g class="${c}"><ellipse rx="19" ry="23" fill="#fff"/><g class="pu"><circle r="12" fill="#2a0726"/><circle cx="-4" cy="-4.5" r="5" fill="#fff"/><circle cx="3.5" cy="4" r="2.4" fill="#fff" opacity=".85"/></g></g>`;
function Verity(host, o = {}) {
  const id = 'vg' + vid++;
  host.innerHTML = `<div class="vb"><svg class="vs${o.pop ? ' pop' : ''}" viewBox="0 0 200 220"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".85"><stop offset="0"/><stop offset=".5"/><stop offset="1"/></radialGradient><radialGradient id="${id}h"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><ellipse class="vsh" cx="100" cy="208" rx="60" ry="8"/><circle cx="100" cy="100" r="92" fill="url(#${id})"/><g class="fc"><ellipse class="bl" cx="42" cy="124" rx="16" ry="10"/><ellipse class="bl" cx="158" cy="124" rx="16" ry="10"/>${eye('eL')}${eye('eR')}<rect class="bL" x="-13" y="-2.5" width="26" height="5" rx="2.5" opacity=".75"/><rect class="bR" x="-13" y="-2.5" width="26" height="5" rx="2.5" opacity=".75"/><path class="mo" fill="#2a0726" stroke="#2a0726" stroke-width="5" stroke-linejoin="round"/><path class="tear" d="M58 118q-7 11 0 15q7-4 0-15z"/></g><ellipse cx="66" cy="50" rx="32" ry="18" transform="rotate(-32 66 50)" fill="url(#${id}h)"/></svg></div>`;
  const q = s => host.querySelector(s), qa = s => [...host.querySelectorAll(s)], st = qa('stop'), [eL, eR, bL, bR, mo, fc, sv] = ['.eL', '.eR', '.bL', '.bR', '.mo', '.fc', '.vs'].map(q), pu = qa('.pu'), bls = qa('.bl');
  const v = {h:host, m:'', c:{...D}, tg:{...D}, base:{...D}, nv:0, nb:performance.now() + 1200, bw:[], ck:1, pl:[0, 0], pt:0, vr:false, tilt:o.tilt};
  const vary = () => { const M = MOODS[v.m]; return {...v.base, ...M.v[Math.random() * M.v.length | 0]}; };
  v.mood = m => { if (m === v.m) return; v.m = m; host.dataset.m = m; const M = MOODS[m]; v.base = {...D, ...M.b}; v.tg = {...v.base}; v.vr = false; v.nv = performance.now() + 1500; st[0].style.stopColor = sh(M.c, .4); st[1].style.stopColor = M.c; st[2].style.stopColor = sh(M.c, -.38); };
  v.step = now => {
    if (now > v.nv) { v.vr = !v.vr; v.tg = v.vr ? vary() : {...v.base}; v.nv = now + (v.vr ? 1400 + Math.random() * 1000 : 1200 + Math.random() * 1600); }
    if (now > v.nb) { const L = 110 + Math.random() * 50; v.bw = [[now, now + L]]; if (Math.random() < .22) v.bw.push([now + L + 110, now + 2 * L + 110]); v.nb = now + (v.bw.length > 1 ? 2200 : 1300) + Math.random() * 2600; }
    const t = {...v.tg}; if (now - v.pt < 2500) { t.lx = v.pl[0]; t.ly = v.pl[1]; }
    for (const k in D) v.c[k] += (t[k] - v.c[k]) * .14;
    v.ck += ((v.bw.some(([s, e]) => now >= s && now < e) ? .05 : 1) - v.ck) * .6;
    const c = v.c, ey = c.ey * v.ck;
    fc.setAttribute('transform', `translate(${c.lx * 4} ${c.ly * 3})`);
    eL.setAttribute('transform', `translate(72 92) scale(1 ${ey})`); eR.setAttribute('transform', `translate(128 92) scale(1 ${Math.min(ey, c.wk)})`);
    pu.forEach(p => p.setAttribute('transform', `translate(${c.lx * 6} ${c.ly * 7})`));
    bL.setAttribute('transform', `translate(72 ${58 + c.by}) rotate(${c.bt})`); bR.setAttribute('transform', `translate(128 ${58 + c.by}) rotate(${-c.bt})`);
    mo.setAttribute('d', `M78 136Q100 ${136 + c.cu * 1.6} 122 136Q100 ${136 + c.cl * 1.6} 78 136Z`);
    bls.forEach(b => b.style.opacity = c.bl);
  };
  const vb = q('.vb');
  sv.classList.toggle('hop', !o.pop && !!o.hop);
  vb.addEventListener('animationend', ev => { if (ev.target === vb && (ev.animationName === 'vpop' || ev.animationName === 'vhop')) sv.classList.remove('pop', 'hop'); });
  if (o.click) host.onclick = () => { sv.classList.remove('pop', 'hop'); void vb.offsetWidth; sv.classList.add('hop'); v.vr = true; v.tg = vary(); v.nv = performance.now() + 2000; };
  v.mood(o.mood || 'normal'); v.step(performance.now()); VBs.add(v);
  if (!Verity.on) { Verity.on = 1; (function f(t) { VBs.forEach(x => x.h.isConnected ? x.step(t) : VBs.delete(x)); requestAnimationFrame(f); })(performance.now()); }
  return v;
}
const LIQ = `<div class="liq" id="liq"><i class="w"></i><i class="w w2"></i>${[...Array(7)].map((_, i) => `<b style="--x:${8 + i * 13}%;--d:${3 + i % 4}s;--s:${4 + i % 3 * 3}px;--l:${i * .7}s"></b>`).join('')}</div>`;
function mount(anim) {
  const h = $('#vhome');
  if (h) { const st = stageOf(), up = !anim && U.stg != null && st.i > U.stg; U.stg = st.i;
    Verity(h, {mood:st.m, pop:false, hop:up, click:true, tilt:true});
    }
  const f = $('#vfocus'); U.fv = f ? Verity(f, {mood:'normal'}) : null; if (f) paint();
  if ($('.page')) { inkInit(); plInit(); fitImgs(); } if ($('#qz')) qzDraw(); if (U.view === 'review') briefLoad();
}
document.addEventListener('pointermove', e => VBs.forEach(v => { if (!v.tilt) return; const r = v.h.getBoundingClientRect(), cl = n => Math.max(-1, Math.min(1, n)); v.pl = [cl((e.clientX - r.left - r.width / 2) / (innerWidth / 2) * 1.5), cl((e.clientY - r.top - r.height / 2) / (innerHeight / 2) * 1.5)]; v.pt = performance.now(); }));

const views = {
  home() {
    const ts = onDay(today), dn = ts.filter(s => isDone(s, today)).length, mins = ts.reduce((a, s) => a + dur(s), 0);
    const next = ts.find(s => !isDone(s, today));
    const ex = S.exams.filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
    return `<div class="head"><span class="logo">Studity</span><div class="hr">${themeBtn()}<button class="pill" data-act="nav" data-v="profile">Me</button></div></div>
    <div class="date">${DA[new Date().getDay()]}, ${MO[new Date().getMonth()]} ${new Date().getDate()}</div>
    <div class="home-grid"><section class="hcol a"><div class="hello">Hey It's me, It's Studity!</div>
    <div class="vwrap"><div class="vhost" id="vhome"></div></div>
    <div class="card hero">${ring(64, 9, ts.length ? dn / ts.length : 0, `${dn}/${ts.length}`)}<div><b>${dn} of ${ts.length} tasks done</b><div class="sub">${mins} mins planned</div><button class="btn" style="margin-top:8px" data-act="nav" data-v="focus">Start studying</button></div></div>
    ${next ? `<div class="card hl"><small>Focus next</small><div><b>${esc(next.title)}</b></div><div class="sub">${esc(next.subj)} · ${t12(next.start)} · ${next.pri.toLowerCase()} priority</div></div>` : ''}
    </section><section class="hcol b"><h2>Today's plan</h2>${ts.map(s => taskRow(s, today)).join('') || '<div class="card muted">Nothing planned today.</div>'}
    <h2>Coming up</h2>${ex.map(e => `<div class="card row exam" data-sk="e:${e.id}"><div><b>${esc(e.name)}</b><div class="sub">${esc(e.subj)} · ${short(e.date)}</div></div><b class="d">${Math.round((P(e.date) - P(today)) / 864e5)}d</b></div>`).join('') || '<div class="card muted">No upcoming exams.</div>'}</section></div>${fab('quick')}`;
  },
  schedule() {
    const M = U.mode, d = P(U.sel); let label, body = '';
    if (M === 'day') label = `${DA[d.getDay()].slice(0, 3)}, ${short(U.sel)}`;
    if (M === 'week') {
      const mon = addD(U.sel, -((d.getDay() + 6) % 7)), sun = addD(mon, 6);
      label = `${short(mon)} – ${P(sun).getDate()}`;
      body = '<div class="strip">' + [...Array(7)].map((_, i) => { const k = addD(mon, i); return `<button data-act="sel" data-d="${k}" class="${k === U.sel ? 'on' : ''} ${onDay(k).length || S.exams.some(e => e.date === k) ? 'dot' : ''}">${'MTWTFSS'[i]}<b>${P(k).getDate()}</b></button>`; }).join('') + '</div>';
    }
    if (M === 'month') {
      const y = d.getFullYear(), mo = d.getMonth(), off = (new Date(y, mo, 1).getDay() + 6) % 7, n = new Date(y, mo + 1, 0).getDate();
      label = `${MO[mo]} ${y}`;
      const kk = i => `${y}-${pad(mo + 1)}-${pad(i + 1)}`, up = [];
      const cell = i => { const k = kk(i), ss = onDay(k); return `<button data-act="pickday" data-d="${k}" class="${k === U.sel ? 'on' : ''} ${S.exams.some(e => e.date === k) ? 'ex' : ''}"><em>${i + 1}</em>${ss.slice(0, 2).map(x => `<u>${esc(x.title)}</u>`).join('')}${ss.length > 2 ? `<u>+${ss.length - 2} more</u>` : ''}</button>`; };
      for (let i = 0; i < n; i++) { const k = kk(i); if (k < today) continue;
        onDay(k).forEach(x => up.push(`<li data-act="pickday" data-d="${k}" class="${isDone(x, k) ? 'dn' : ''}"><b>${DA[P(k).getDay()].slice(0, 3)}, ${short(k)}</b> · ${t12(x.start)} — ${esc(x.title)} <small>${esc(x.subj)}</small></li>`));
        S.exams.filter(e => e.date === k).forEach(e => up.push(`<li class="ex" data-act="pickday" data-d="${k}"><b>${short(k)}</b> · Exam — ${esc(e.name)} <small>${esc(e.subj)}</small></li>`)); }
      body = '<div class="cal-grid"><div><div class="card"><div class="mg cal">' + [...'MTWTFSS'].map(c => `<i>${c}</i>`).join('') + '<span></span>'.repeat(off) + [...Array(n)].map((_, i) => cell(i)).join('') + '</div></div><div class="legend"><span><s></s>Study session</span><span><s class="b"></s>Exam</span></div></div><div><h2>Upcoming this month</h2><ul class="ul">' + (up.join('') || '<li class="muted">Nothing upcoming this month.</li>') + '</ul></div></div>';
    }
    const exD = S.exams.filter(e => e.date === U.sel), exW = M === 'week' ? S.exams.filter(e => e.date >= addD(U.sel, -((d.getDay() + 6) % 7)) && e.date <= addD(U.sel, 6 - ((d.getDay() + 6) % 7))) : [];
    const list = onDay(U.sel), over = S.sessions.filter(s => s.rep === 'Never' && s.date < today && !isDone(s, s.date));
    const listing = M === 'month' ? '' : (exW.length ? `<h2>Exams this week</h2><div class="tgrid">${exW.map(exRow).join('')}</div>` : '') + (M === 'week' ? `<h2>${DA[d.getDay()]}, ${short(U.sel)}</h2>` : '') + '<div class="tgrid">' + (M === 'day' ? exD.map(exRow).join('') : '') + (list.map(s => taskRow(s, U.sel)).join('') || (M === 'day' && exD.length ? '' : '<div class="card muted">Nothing planned.</div>')) + '</div>';
    return `${head('Schedule', selBtns())}<div class="nav"><button class="round" data-act="shift" data-n="-1">${ic('chevL')}</button><b>${label}</b><button class="round" data-act="shift" data-n="1">${ic('chevR')}</button></div>
    <div class="seg">${['day', 'week', 'month'].map(m => `<button data-act="mode" data-m="${m}" class="${M === m ? 'on' : ''}">${m[0].toUpperCase() + m.slice(1)}</button>`).join('')}</div>${body}${listing}
    ${M === 'day' ? `<h2>Overdue</h2><div class="tgrid">${over.map(s => taskRow(s, s.date)).join('') || '<div class="card muted">No overdue sessions.</div>'}</div>` : ''}${foot()}${fab('quick')}`;
  },
  notes() {
    return `${head('Notes', selBtns())}<input type="search" id="q" placeholder="Search title, content, subject" value="${esc(U.q)}">
    <div class="chips">${['all', 'pinned', 'recent'].map(f => `<button class="chip ${U.nf === f ? 'on' : ''}" data-act="filter" data-f="${f}">${f[0].toUpperCase() + f.slice(1)}</button>`).join('')}</div><div id="nl">${noteList()}</div>${fab('newnote')}`;
  },
  focus() {
    const run = T.run, paused = !run && T.left < total();
    return `${head('Focus')}<div class="focus-grid"><div class="fcol"><small id="tstate"></small>
    <div class="orbw" id="orbw">${ring(200, 14, 0, `${LIQ}<div class="vhost faint" id="vfocus"></div><div class="clock" id="clock"></div>`, 'tring')}</div>
    <div class="btns" style="justify-content:center"><button class="btn" id="tbtn" data-act="startpause"></button><button class="btn dark" data-act="treset">Reset</button><button class="btn pink" data-act="tend">End early</button></div></div>
    <div class="fcol"><div class="card"><label style="margin-top:0">Subject</label><select data-f="subj">${subjOpts(T.subj)}</select><label>Label (optional)</label><input type="text" data-f="label" placeholder="e.g. Chapter 4 review" value="${esc(T.label)}">
    ${durCtl('focus', 'Focus length', [15, 25, 45, 60, 90])}${durCtl('brk', 'Break length', [5, 10, 15, 20])}</div>
    <p class="muted" id="today"></p></div></div>`;
  },
  profile() {
    const g = Math.min(100, Math.round(S.st.todayMin / S.set.goal * 100));
    return `${head('Profile')}<div class="prof-grid"><div><h2 style="margin-top:4px">Overview</h2>${statsHtml()}${goalCal()}</div><div>
    <h2 style="margin-top:4px">Subjects</h2>${S.subjects.map(s => { const a = S.sessions.filter(x => x.subj === s).length, b = S.notes.filter(x => x.subj === s).length, c = S.exams.filter(x => x.subj === s).length;
      return `<div class="card row"><button class="icb" data-act="editsubj" data-s="${esc(s)}" aria-label="Change icon">${icon(s)}</button><div class="tx" style="cursor:default"><div><b>${esc(s)}</b><div class="sub">${[a && `${a} session${a > 1 ? 's' : ''}`, b && `${b} note${b > 1 ? 's' : ''}`, c && `${c} exam${c > 1 ? 's' : ''}`].filter(Boolean).join(' · ') || 'Nothing yet'}</div></div></div><button class="round" data-act="delsubj" data-s="${esc(s)}" aria-label="Delete subject">${ic('x')}</button></div>`; }).join('')}
    <button class="btn dark blk" style="margin-top:4px" data-act="newsubj">+ New subject</button>
    <h2>Settings</h2><div class="card" data-act="settings" style="cursor:pointer;font-size:11px">Focus ${S.set.focus} · Break ${S.set.brk} · Goal ${S.set.goal} min · Week starts Monday</div>
    <button class="btn dark blk" style="margin-top:8px" data-act="aiset">${ic('sparkles')} Use my own AI key</button>
    <div class="btns"><button class="btn dark" data-act="export">Export data</button><button class="btn pink" data-act="resetask">Reset</button></div></div></div>`;
  },
  session() {
    const e = U.edit || {title:'', subj:S.subjects[0] || '', date:U.sel, start:'16:00', end:'16:45', pri:'Medium', rem:'10 min before', rep:'Never'};
    return `<div class="head"><div class="hr"><button type="button" class="round back" data-act="back">${ic('chevL')}</button><b style="font-size:14px">${U.edit ? 'Edit' : 'New'} study session</b></div></div>
    <form id="sf"><label>Title</label><input type="text" name="title" placeholder="e.g. Review chapter 5" value="${esc(e.title)}" required>
    <label>Subject</label><select name="subj">${subjOpts(e.subj)}</select><label>Date</label><input type="date" name="date" value="${e.date}" required>
    <div class="two"><div><label>Start</label><input type="time" name="start" value="${e.start}" required></div><div><label>End</label><input type="time" name="end" value="${e.end}" required></div>
    <div><label>Priority</label><select name="pri">${sel(['Low', 'Medium', 'High'], e.pri)}</select></div><div><label>Reminder</label><select name="rem">${sel(['None', '5 min before', '10 min before', '30 min before'], e.rem)}</select></div></div>
    <label>Repeat</label><select name="rep">${sel(['Never', 'Daily', 'Weekly'], e.rep)}</select>
    <div class="btns" style="margin-top:16px"><button type="button" class="btn dark" data-act="back">Cancel</button><button class="btn">Save session</button></div>
    ${U.edit ? '<button type="button" class="btn pink blk" data-act="delsession">Delete session</button>' : ''}</form>`;
  }
};
function noteList() {
  let n = [...S.notes].sort((a, b) => b.pinned - a.pinned || b.ts - a.ts);
  if (U.nf === 'pinned') n = n.filter(x => x.pinned);
  if (U.nf === 'recent') n = n.filter(x => Date.now() - x.ts < 7 * 864e5).sort((a, b) => b.ts - a.ts);
  const q = U.q.toLowerCase(); if (q) n = n.filter(x => (x.title + x.body + x.subj).toLowerCase().includes(q));
  return n.map(x => `<div class="card note" data-sk="n:${x.id}" data-act="opennote" data-id="${x.id}"><div class="t">${icon(x.subj)}${esc(x.title) || 'Untitled'}${x.pinned ? ic('pin', 'ntpin') : ''}</div><div class="m">${esc(x.subj)}${x.ch ? ' · ' + esc(x.ch) : ''} · ${short(iso(new Date(x.ts)))}</div><p>${esc((x.body || '').split('\n').find(l => l.trim()) || '')}</p></div>`).join('') +
    (n.length ? '' : S.notes.length ? '<div class="card empty"><p>No notes found</p></div>' : '<div class="card empty"><p>You have no notes yet</p><button class="btn" data-act="newnote">Create your first note</button></div>');
}
function paint() {
  const c = $('#clock'); if (!c) return;
  const tot = total(), r = $('#tring'), C = +r.dataset.c;
  c.textContent = fmtT(T.left); c.classList.toggle('lg', tot >= 3600);
  const ow = $('#orbw'), near = T.mode === 'focus' && T.left <= Math.min(60, tot * .15) && (T.run || T.left < tot);
  ow.dataset.m = T.mode; ow.classList.toggle('near', near); ow.classList.toggle('run', T.run); $('#liq').style.setProperty('--lv', .05 + .9 * (tot - T.left) / tot);
  if (U.fv) { const mm = T.mode === 'break' ? 'happy' : near ? 'angry' : 'calm'; U.fv.mood(mm); setFav(mm); }
  r.style.strokeDashoffset = C * (1 - (tot - T.left) / tot);
  const paused = !T.run && T.left < tot;
  $('#tbtn').textContent = T.run ? 'Pause' : paused ? 'Resume' : 'Start';
  $('#tstate').textContent = T.mode === 'break' ? 'Break time' : paused ? 'Paused' : 'Focus session';
  $('#today').textContent = `Today: ${S.st.todayMin} min focused`;
}
const touchy = () => matchMedia('(pointer:coarse)').matches || matchMedia('(hover:none)').matches;
const form = () => innerWidth >= 1024 && !touchy() && matchMedia('(hover:hover) and (pointer:fine)').matches ? 'l' : 'p';
const applyNav = () => { document.documentElement.dataset.nav = navSide(); document.documentElement.dataset.form = form(); };
['(pointer:coarse)', '(hover:none)', '(pointer:fine)', '(hover:hover)'].forEach(q => matchMedia(q).addEventListener?.('change', applyNav));
const navSide = () => (S.navs || {})[form()] || (form() === 'p' ? 'right' : 'left');
addEventListener('resize', applyNav);
function render(anim) {
  document.documentElement.dataset.theme = S.theme; applyNav();
  const v = $('#view'); v.innerHTML = views[U.view]();
  v.classList.remove('enter'); if (anim) { void v.offsetWidth; v.classList.add('enter'); }
  const main = ['home', 'schedule', 'notes', 'focus', 'review', 'profile'].includes(U.view);
  $('#tabs').hidden = !main;
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === U.view));
  paint(); mount(anim); try { setFav(U.view === 'focus' && U.fv ? U.fv.m : stageOf().m); } catch {} v.classList.toggle('selmode', !!U.selMode); updSel();
}
const go = (v, back) => { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); clearInterval(U.qzI); U.rng = null; U.selMode = 0; U.ss.clear(); if (v === 'note' && U.view !== 'note') { U.selTxt = ''; U.qz = null; } if (v === 'note' && U.view !== 'note') { U.nm = 'type'; U.ink = []; } if (back) U.prev = back; U.view = v; window.scrollTo(0, 0); render(true); };
function credit(min) {
  if (min < 1) return; rollDay();
  S.st.todayMin += min; S.st.total += min; S.hist[today] = (S.hist[today] || 0) + min; save();
}
function tick() {
  T.left = Math.max(0, Math.ceil((T.end - Date.now()) / 1000));
  if (T.left > 0) return paint();
  clearInterval(T.id); T.run = false;
  if (T.mode === 'focus') { credit(S.set.focus); toast('Focus done · break starts now'); T.mode = 'break'; T.left = total(); T.end = Date.now() + T.left * 1000; T.run = true; T.id = setInterval(tick, 1000); } else { toast('Break over · back to focus'); T.mode = 'focus'; T.left = total(); }
  T.left = total(); if (U.view === 'focus') render(); 
}
const A = {
  nav: d => go(d.v),
  back: () => { if (U.view === 'note') { const n = curN(); if (n && noteEmpty(n)) { S.notes = S.notes.filter(x => x !== n); save(); } } go(U.prev || 'home'); },
  theme: () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); render(); },
  navside: () => { S.navs ||= {}; S.navs[form()] = navSide() === 'right' ? 'left' : 'right'; save(); applyNav(); toast(`Menu on the ${S.navs[form()]}`); },
  toggle: (d, el) => {
    const s = S.sessions.find(x => x.id == d.id); if (!s) return; rollDay();
    const k = d.d, was = isDone(s, k), m = Math.max(0, dur(s)), sg = was ? -1 : 1;
    s.doneOn = was ? s.doneOn.filter(x => x !== k) : [...s.doneOn, k];
    S.hist[k] = Math.max(0, (S.hist[k] || 0) + sg * m); S.st.total = Math.max(0, S.st.total + sg * m);
    if (k === today) S.st.todayMin = Math.max(0, S.st.todayMin + sg * m);
    save(); render();
  },
  mode: d => { U.mode = d.m; render(); },
  shift: d => { const n = +d.n; if (U.mode === 'day') U.sel = addD(U.sel, n); if (U.mode === 'week') U.sel = addD(U.sel, 7 * n); if (U.mode === 'month') { const x = P(U.sel); x.setDate(1); x.setMonth(x.getMonth() + n); U.sel = iso(x); } render(); },
  sel: d => { U.sel = d.d; render(); },
  pickday: d => { U.sel = d.d; U.mode = 'day'; render(true); },
  filter: d => { U.nf = d.f; render(); },
  quick: () => sheet(`<h3>Quick add</h3><div class="g2"><button type="button" class="btn" data-act="addsession">Study session</button><button type="button" class="btn" data-act="newnote">Note</button><button type="button" class="btn dark" data-act="newexam">Exam / deadline</button><button type="button" class="btn dark" data-act="newsubj">Subject</button><button type="button" class="btn dark full" data-act="nfcadd">${ic('nfc')} Add from an NFC tag</button><button type="button" class="btn dark full" data-act="close">Cancel</button></div>`),
  addsession: () => { closeSheet(); U.edit = null; go('session', U.view); },
  editsession: d => { U.edit = S.sessions.find(x => x.id == d.id); go('session', U.view); },
  delsession: () => { const un = undoer(['sessions']); S.sessions = S.sessions.filter(x => x.id !== U.edit.id); save(); toast('Session deleted', un); go(U.prev); },
  newnote: () => { closeSheet(); const n = {id:nid(), title:'', subj:S.subjects[0] || '', body:'', pinned:false, ts:Date.now()}; S.notes.push(n); U.note = n.id; save(); go('note', 'notes'); },
  opennote: d => { U.note = +d.id; go('note', 'notes'); },
  pinnote: () => { const n = S.notes.find(x => x.id === U.note); n.pinned = !n.pinned; save(); render(); },
  cmd: d => { if (U.nm === 'img' && (d.c === 'undo' || d.c === 'redo')) return imgUndo(d.c === 'redo'); const e = ed(); e.focus(); document.execCommand(d.c, false, d.v || null); e.dispatchEvent(new Event('input', {bubbles:true})); },
  todo: () => ins('<div><input type="checkbox">&nbsp;</div>'),
  img: () => $('#fimg').click(),
  pdfin: () => $('#fpdf').click(),
  nmode: d => { U.nm = d.m; U.rng = null; render(); },
  pen: d => { U.pen.t = d.t; mark('pen', 't', d.t); },
  inkc: d => { U.pen.c = d.c; mark('inkc', 'c', d.c); },
  inkundo: () => { const u = U.ink.pop(); if (!u) return; const cv = $('#ink'), c = cv.getContext('2d'), im = new Image(); im.onload = () => { c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, cv.width, cv.height); c.drawImage(im, 0, 0); curN().ink = cv.toDataURL(); save(); }; im.src = u; },
  setpat: d => { curN().pat = d.p; save(); applyPage(); mark('setpat', 'p', d.p); },
  setpaper: d => { curN().paper = d.p; save(); applyPage(); mark('setpaper', 'p', d.p); },
  fromnote: () => { const cur = S.notes.find(x => x.id === U.note), o = S.notes.filter(x => x.id !== U.note).sort((a, b) => (b.subj === cur.subj) - (a.subj === cur.subj) || a.subj.localeCompare(b.subj) || (a.ch || '').localeCompare(b.ch || '', undefined, {numeric:true}));
    if (!o.length) return toast('No other notes to pull from yet');
    sheet(`<h3>Insert from another note</h3><label>Note</label><select id="pn" name="n">${o.map(x => `<option value="${x.id}">${esc(x.subj)}${x.ch ? ' · ' + esc(x.ch) : ''} — ${esc(x.title || 'Untitled')}</option>`).join('')}</select><div id="pb" class="pbl">${pbList(o[0].id)}</div><label class="pk"><input type="checkbox" name="src" checked><span>Add a “from” source line</span></label><div class="g2" style="margin-top:10px">${cancelBtn}<button class="btn">Insert</button></div>`,
      f => { const n = S.notes.find(x => x.id == f.get('n')), idx = f.getAll('b').map(Number), bs = blocks(n).filter((_, i) => idx.includes(i)); if (!bs.length) return toast('Select at least one part');
        closeSheet(); ins((f.get('src') ? `<p><small>↳ From “${esc(n.title || 'Untitled')}”${n.ch ? ' · ' + esc(n.ch) : ''}</small></p>` : '') + bs.map(x => x.h).join('')); toast('Inserted'); }); },
  pick: d => { const f = $('#modal form'); f.ic.value = d.e; f.querySelectorAll('.eb').forEach(b => b.classList.toggle('on', !!d.e && b.dataset.e === d.e)); },
  editsubj: d => sheet(`<h3>Icon for ${esc(d.s)}</h3>${picker(S.icons[d.s] || '')}<div class="g2" style="margin-top:14px">${cancelBtn}<button class="btn">Save</button><button type="button" class="btn pink full" data-act="pick" data-e="">Clear icon (use letter)</button></div>`, f => { f.get('ic') ? S.icons[d.s] = f.get('ic') : delete S.icons[d.s]; save(); closeSheet(); render(); }),
  gsel: d => { U.gd = d.d; render(); },
  gshift: d => { const x = P(U.gm); x.setMonth(x.getMonth() + +d.n); U.gm = iso(x); render(); },
  goaledit: d => sheet(`<h3>Goal for ${short(d.d)}</h3><label>Minutes</label><input type="number" name="g" min="1" max="1440" value="${goalFor(d.d)}"><label class="pk"><input type="checkbox" name="all"><span>Use as my default daily goal</span></label><div class="g2" style="margin-top:10px">${cancelBtn}<button class="btn">Save goal</button>${S.goals[d.d] != null ? `<button type="button" class="btn pink full" data-act="goalreset" data-d="${d.d}">Reset to default</button>` : ''}</div>`,
    f => { const g = Math.max(1, +f.get('g') || 1); if (f.get('all')) { S.set.goal = g; delete S.goals[d.d]; } else S.goals[d.d] = g; save(); closeSheet(); render(); toast('Goal saved'); }),
  goalreset: d => { delete S.goals[d.d]; save(); closeSheet(); render(); },
  dur: d => { const f = d.f; S.set[f] = Math.min(f === 'focus' ? 480 : 120, Math.max(1, d.v ? +d.v : S.set[f] + +d.n)); save(); if (!T.run && T.mode === (f === 'focus' ? 'focus' : 'break')) T.left = total(); render(); },
  durtype: d => sheet(`<h3>${d.f === 'focus' ? 'Focus' : 'Break'} length</h3><label>Minutes</label><input type="number" name="m" min="1" value="${S.set[d.f]}"><div class="g2" style="margin-top:14px">${cancelBtn}<button class="btn">Set</button></div>`, f => { closeSheet(); A.dur({f: d.f, v: Math.max(1, +f.get('m') || 1)}); }),
  notemenu: () => sheet(`<h3>Note options</h3><div class="g2"><button type="button" class="btn pink" data-act="delnote">Delete note</button>${cancelBtn}</div>`),
  delnote: () => { const un = undoer(['notes']); S.notes = S.notes.filter(x => x.id !== U.note); save(); closeSheet(); toast('Note deleted', un); go('notes'); },
  newexam: () => { closeSheet(); sheet(`<h3>New exam / deadline</h3><input type="text" name="n" placeholder="Name" required><label>Subject</label><select name="s">${subjOpts()}</select><label>Date</label><input type="date" name="d" value="${addD(today, 7)}" required><div class="g2" style="margin-top:14px">${cancelBtn}<button class="btn">Save</button></div>`,
    f => { S.exams.push({id:nid(), name:f.get('n').trim(), subj:f.get('s'), date:f.get('d')}); save(); closeSheet(); render(); toast('Exam added'); }); },
  newsubj: () => { closeSheet(); sheet(`<h3>New subject</h3><input type="text" name="n" placeholder="Subject name" required>${picker('')}<div class="g2" style="margin-top:14px">${cancelBtn}<button class="btn">Add</button></div>`,
    f => { const n = f.get('n').trim(); if (n && !S.subjects.includes(n)) { S.subjects.push(n); if (f.get('ic')) S.icons[n] = f.get('ic'); } save(); closeSheet(); render(); toast('Subject added'); }); },
  delsubj: d => sheet(`<h3>Delete “${esc(d.s)}”?</h3><p class="muted" style="margin-bottom:14px">Sessions and notes using this subject are kept.</p><div class="g2"><button type="button" class="btn dark" data-act="close">No</button><button class="btn pink">Yes, delete</button></div>`,
    () => { const un = undoer(['subjects', 'icons']); S.subjects = S.subjects.filter(x => x !== d.s); delete S.icons[d.s]; save(); closeSheet(); render(); toast('Subject deleted', un); }),
  settings: () => sheet(`<h3>Settings</h3><div class="two"><div><label>Focus (min)</label><input type="number" name="f" min="1" value="${S.set.focus}"></div><div><label>Break (min)</label><input type="number" name="b" min="1" value="${S.set.brk}"></div></div><label>Default daily goal (min)</label><input type="number" name="g" min="1" value="${S.set.goal}"><div class="g2" style="margin-top:14px">${cancelBtn}<button class="btn">Save</button></div>`,
    f => { S.set = {focus:Math.max(1, +f.get('f') || 25), brk:Math.max(1, +f.get('b') || 5), goal:Math.max(1, +f.get('g') || 60)}; if (!T.run) T.left = total(); save(); closeSheet(); render(); }),
  export: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], {type:'application/json'})); a.download = 'studity-data.json'; a.click(); URL.revokeObjectURL(a.href); toast('Data exported'); },
  resetask: () => sheet(`<h3>Reset all data?</h3><p class="muted" style="margin-bottom:14px">Sessions, notes, exams and stats will be deleted. This can't be undone.</p><div class="g2">${cancelBtn}<button class="btn pink">Yes, reset</button></div>`,
    () => { const th = S.theme; S = seed(); S.theme = th; save(); closeSheet(); render(); toast('Data reset'); }),
  startpause: () => { T.run = !T.run; clearInterval(T.id); if (T.run) { T.end = Date.now() + T.left * 1000; T.id = setInterval(tick, 1000); } paint(); },
  treset: () => { clearInterval(T.id); T.run = false; T.mode = 'focus'; T.left = total(); paint(); },
  tend: () => { const el = Math.floor((total() - T.left) / 60); clearInterval(T.id); T.run = false; if (T.mode === 'focus' && el >= 1) { credit(el); toast(`${el} min logged`); } T.mode = 'focus'; T.left = total(); paint(); },
  close: closeSheet
};
document.addEventListener('click', e => { if (U.lp) { U.lp = 0; return; } if (U.selMode) { const it = e.target.closest('[data-sk]'); if (it) return pick(it); } if (e.target.matches('#nb input[type=checkbox]')) { e.target.toggleAttribute('checked', e.target.checked); ed().dispatchEvent(new Event('input', {bubbles:true})); } const el = e.target.closest('[data-act]'); if (el) return A[el.dataset.act](el.dataset, el); if (e.target.id === 'modal') closeSheet(); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.pw) U.pen.w = +t.value;
  if (t.id === 'q') { U.q = t.value; $('#nl').innerHTML = noteList(); }
  if (t.id === 'nb' || t.dataset.n) { const n = S.notes.find(x => x.id === U.note); if (t.id === 'nb') { n.html = t.innerHTML; n.body = bodyOf(n, t.innerText); } else n[t.dataset.n] = t.value; n.ts = Date.now(); saveSoon(); $('#saved').textContent = 'Saved ' + new Date().toLocaleTimeString([], {hour:'numeric', minute:'2-digit'}); }
});
document.addEventListener('change', e => {
  const t = e.target, fl = t.files && t.files[0];
  if (t.id === 'fimg' && fl) readImg(fl, 1000, fl.type === 'image/png' ? 'image/png' : 'image/jpeg', addImg);
  if (t.type === 'file') t.value = '';
  if (t.id === 'fpdf' && fl) importFile(fl);
  if (t.id === 'ficon' && fl) { const r = new FileReader(); r.onload = () => crop(r.result, u => { const f = $('#modal form'); f.ic.value = u; f.querySelectorAll('.eb').forEach(b => b.classList.remove('on')); $('#ipv').innerHTML = `<img class="ico" src="${u}">`; }); r.readAsDataURL(fl); t.value = ''; }
  if (t.id === 'pn') $('#pb').innerHTML = pbList(t.value);
  const f = t.dataset.f; if (!f) return;
  if (f === 'subj' || f === 'label') T[f] = e.target.value;
  else { S.set[f] = Math.max(1, +e.target.value || 1); save(); if (!T.run && T.mode === (f === 'focus' ? 'focus' : 'break') ) T.left = total(); paint(); }
});
document.addEventListener('submit', e => {
  if (e.target.id !== 'sf') return; e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  if (tmin(f.end) <= tmin(f.start)) return toast('End must be after start');
  if (U.edit) Object.assign(U.edit, f); else S.sessions.push({id:nid(), ...f, doneOn:[]});
  U.sel = f.date; save(); toast('Session saved'); go(U.prev || 'schedule');
});
document.addEventListener('mousedown', e => { if (e.target.closest('.doctools') && !e.target.closest('select')) e.preventDefault(); });
document.addEventListener('selectionchange', () => { const e = ed(), s = getSelection(); if (e && s.rangeCount && e.contains(s.anchorNode)) U.rng = s.getRangeAt(0).cloneRange(); });
document.addEventListener('paste', e => { if (e.target.id !== 'nb') return; const cd = e.clipboardData, f = [...(cd?.files || [])].find(x => x.type.startsWith('image/')), h = cd?.getData('text/html');
  if (f) { e.preventDefault(); readImg(f, 900, 'image/jpeg', u => ins(`<img src="${u}">`)); } else if (h) { e.preventDefault(); ins(clean(h)); } });
document.addEventListener('dragover', e => { if (e.target.closest('.page')) e.preventDefault(); });
document.addEventListener('drop', e => { if (!e.target.closest('.page') || !e.dataTransfer.files.length) return; e.preventDefault(); [...e.dataTransfer.files].forEach(f => f.type.startsWith('image/') ? readImg(f, 900, 'image/jpeg', u => ins(`<img src="${u}">`)) : importFile(f)); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!$('#modal').hidden) return closeSheet(); if (U.view === 'note' && curN()?.pageless && !U.qz?.full && !e.target.matches?.('input,textarea,select')) A.pageless(); });
document.addEventListener('keydown', e => {
  const t = e.target; if (e.key !== 'Enter' || e.isComposing || !t.matches?.('input, select') || /^(checkbox|radio|file|button|submit|range|color)$/.test(t.type) || t.form) return;
  e.preventDefault(); t.blur();
  if (t.dataset.n === 'title') ed()?.focus();
  else if (t.dataset.f) toast('Applied');
  else if (t.id === 'q') toast(`${$('#nl').querySelectorAll('.card.note').length} found`);
});
/*QR*/
const QR=(()=>{
const EC=[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],NB=[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25];
const raw=v=>{let r=(16*v+128)*v+64;if(v>=2){const a=(v/7|0)+2;r-=(25*a-10)*a-55;if(v>=7)r-=36}return r};
const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z};
const gen=d=>{const r=Array(d-1).fill(0);r.push(1);let q=1;for(let i=0;i<d;i++){for(let j=0;j<r.length;j++){r[j]=mul(r[j],q);if(j+1<r.length)r[j]^=r[j+1]}q=mul(q,2)}return r};
const rem=(data,g)=>{const r=g.map(()=>0);for(const b of data){const f=b^r.shift();r.push(0);g.forEach((c,i)=>r[i]^=mul(c,f))}return r};
function make(text){
  const u=new TextEncoder().encode(text);let v=1;
  for(;v<=40;v++){if(4+(v<10?8:16)+8*u.length<=((raw(v)>>3)-EC[v]*NB[v])*8)break}
  if(v>40)throw Error('too big');
  const cap=((raw(v)>>3)-EC[v]*NB[v])*8,bits=[],put=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push((x>>>i)&1)};
  put(4,4);put(u.length,v<10?8:16);u.forEach(b=>put(b,8));
  for(let i=0;i<4&&bits.length<cap;i++)bits.push(0);
  while(bits.length%8)bits.push(0);
  for(let p=0xEC;bits.length<cap;p^=0xEC^0x11)put(p,8);
  const data=[];for(let i=0;i<bits.length;i+=8)data.push(parseInt(bits.slice(i,i+8).join(''),2));
  const nb=NB[v],eb=EC[v],rc=raw(v)>>3,ns=nb-rc%nb,sl=rc/nb|0,g=gen(eb),blocks=[];
  for(let i=0,k=0;i<nb;i++){const d=data.slice(k,k+sl-eb+(i<ns?0:1));k+=d.length;const e=rem(d,g);if(i<ns)d.push(0);blocks.push(d.concat(e))}
  const cw=[];for(let i=0;i<blocks[0].length;i++)blocks.forEach((b,j)=>{if(i!==sl-eb||j>=ns)cw.push(b[i])});
  const n=v*4+17,M=Array.from({length:n},()=>Array(n).fill(false)),F=Array.from({length:n},()=>Array(n).fill(false));
  const set=(x,y,d)=>{M[y][x]=d;F[y][x]=true};
  for(let i=0;i<n;i++){set(6,i,i%2==0);set(i,6,i%2==0)}
  const fin=(x,y)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;if(xx>=0&&xx<n&&yy>=0&&yy<n)set(xx,yy,d!=2&&d!=4)}};
  fin(3,3);fin(n-4,3);fin(3,n-4);
  const al=[];if(v>1){const na=(v/7|0)+2,st=v==32?26:Math.ceil((v*4+4)/(na*2-2))*2;al.push(6);for(let p=n-7;al.length<na;p-=st)al.splice(1,0,p)}
  al.forEach((x,i)=>al.forEach((y,j)=>{if(!(i==0&&j==0||i==0&&j==al.length-1||i==al.length-1&&j==0))for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(x+dx,y+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1)}));
  const fmt=m=>{const d=8|m;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=((d<<10)|r)^0x5412,t=i=>((b>>>i)&1)!=0;
    for(let i=0;i<=5;i++)set(8,i,t(i));set(8,7,t(6));set(8,8,t(7));set(7,8,t(8));for(let i=9;i<15;i++)set(14-i,8,t(i));
    for(let i=0;i<8;i++)set(n-1-i,8,t(i));for(let i=8;i<15;i++)set(8,n-15+i,t(i));set(8,n-8,true)};
  if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=(v<<12)|r;for(let i=0;i<18;i++){const t=((b>>>i)&1)!=0,a=n-11+i%3,c=i/3|0;set(a,c,t);set(c,a,t)}}
  fmt(0);
  let i=0;for(let right=n-1;right>=1;right-=2){if(right==6)right=5;for(let vert=0;vert<n;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)==0,y=up?n-1-vert:vert;if(!F[y][x]&&i<cw.length*8){M[y][x]=((cw[i>>>3]>>>(7-(i&7)))&1)!=0;i++}}}
  const mk=[(x,y)=>(x+y)%2==0,(x,y)=>y%2==0,(x,y)=>x%3==0,(x,y)=>(x+y)%3==0,(x,y)=>((x/3|0)+(y/2|0))%2==0,(x,y)=>x*y%2+x*y%3==0,(x,y)=>(x*y%2+x*y%3)%2==0,(x,y)=>((x+y)%2+x*y%3)%2==0];
  const ap=m=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!F[y][x]&&mk[m](x,y))M[y][x]=!M[y][x]};
  const pen=()=>{let p=0;for(let a=0;a<2;a++)for(let i=0;i<n;i++){let run=1;for(let j=1;j<n;j++){const c=a?M[j][i]:M[i][j],d=a?M[j-1][i]:M[i][j-1];if(c===d){run++;if(run==5)p+=3;else if(run>5)p++}else run=1}}return p};
  let best=0,bp=1e9;for(let m=0;m<8;m++){ap(m);fmt(m);const p=pen();if(p<bp){bp=p;best=m}ap(m)}
  ap(best);fmt(best);return {n,M};
}
return {make,draw(text,cv,px=5){const {n,M}=make(text),q=4,s=(n+2*q)*px;cv.width=cv.height=s;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,s,s);x.fillStyle='#000';M.forEach((r,y)=>r.forEach((d,xx)=>d&&x.fillRect((xx+q)*px,(y+q)*px,px,px)))}};
})();
/*ENDQR*/

/* ===== v6: sharing, AI, review ===== */
let AI = {}; try { AI = JSON.parse(localStorage.getItem('studyfm.ai')) || {}; } catch {}
const copyTxt = async t => { try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } };
const dleft = d => { const n = Math.round((P(d) - P(today)) / 864e5); return n === 0 ? 'Today' : n > 0 ? n + 'd' : 'Past'; };
const exRow = e => `<div class="card row exam" data-sk="e:${e.id}"><span class="icb">${icon(e.subj)}</span><div class="tx" style="cursor:default"><b>${esc(e.name)}</b><div class="sub">Exam · ${esc(e.subj)} · ${short(e.date)}</div></div><b class="d">${dleft(e.date)}</b></div>`;
const selBtns = () => `<button class="pill ${U.selMode ? 'on' : ''}" data-act="selmode">${U.selMode ? 'Done' : 'Select'}</button><button class="round" data-act="nfcadd" title="Add a note or schedule from an NFC tag" aria-label="Add from NFC tag">${ic('nfc')}</button><button class="round" data-act="receive" title="Receive (scan QR / NFC)" aria-label="Receive">${ic('scan')}</button>`;

/* ---- share codes ---- */
const b64u = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const pipe = async (u, S_) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S_)).arrayBuffer());
async function pack(o) { let u = new TextEncoder().encode(JSON.stringify(o)), t = 0; if (self.CompressionStream) { u = await pipe(u, new CompressionStream('deflate-raw')); t = 1; } return `SFM${t}.${b64u(u)}`; }
async function unpack(s) {
  s = s.trim(); const i = s.indexOf('#share='); if (i >= 0) s = decodeURIComponent(s.slice(i + 7));
  const m = /^SFM([01])\.([\w-]+)$/.exec(s); if (!m) throw Error('That is not a Studity code');
  let u = unb64u(m[2]); if (m[1] === '1') u = await pipe(u, new DecompressionStream('deflate-raw'));
  return JSON.parse(new TextDecoder().decode(u));
}
const picked = () => [...U.ss].map(k => ({t:k[0], id:+k.slice(2)}));
const shrinkImg = (src, max = 320, q = 0.55) => new Promise(ok => {
  if (!src || !src.startsWith('data:image/')) return ok(src);
  const im = new Image();
  im.onload = () => {
    const k = Math.min(1, max / Math.max(im.width, im.height));
    if (k >= 1 && src.length < 4000) return ok(src);
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(im.width * k));
    c.height = Math.max(1, Math.round(im.height * k));
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    ok(c.toDataURL('image/jpeg', q));
  };
  im.onerror = () => ok(src);
  im.src = src;
});
const shrinkInk = src => new Promise(ok => {
  const im = new Image();
  im.onload = () => {
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data;
    let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
    for (let y = 0; y < c.height; y += 2) for (let i = 0; i < c.width; i += 2)
      if (d[(y * c.width + i) * 4 + 3]) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < x0) return ok('');
    x0 = Math.max(0, x0 - 4); y0 = Math.max(0, y0 - 4);
    x1 = Math.min(c.width, x1 + 5); y1 = Math.min(c.height, y1 + 5);
    const bw = x1 - x0, bh = y1 - y0, sc = Math.min(1, 480 / Math.max(bw, bh));
    const o = document.createElement('canvas'); o.width = Math.max(1, Math.round(bw * sc)); o.height = Math.max(1, Math.round(bh * sc));
    o.getContext('2d').drawImage(c, x0, y0, bw, bh, 0, 0, o.width, o.height);
    ok({s: o.toDataURL('image/webp', 0.6), x: x0, y: y0, w: bw, h: bh, cw: c.width, ch: c.height});
  };
  im.onerror = () => ok(src);
  im.src = src;
});
async function bundle(mode = 'full') {
  const o = {v:2, n:[], s:[], e:[]};
  for (const {t, id} of picked()) {
    if (t === 'n') {
      const n = S.notes.find(x => x.id === id);
      if (!n) continue;
      const q = {t:n.title, s:n.subj, c:n.ch || ''};
      const pgs = pagesOf(n).slice(); if (pgs.length === 1 && n.html == null) pgs[0] = {...pgs[0], html:''};
      const pb = async p => {
        const r = {}; let h = p.html || '';
        if (h) {
          const d = document.createElement('div'); d.innerHTML = h;
          if (mode === 'lite') d.querySelectorAll('img,.pdfpg').forEach(el => el.remove());
          else if (mode === 'qr') {
            for (const im of d.querySelectorAll('img')) im.src = await shrinkImg(im.src, 300, 0.5);
          }
          h = d.innerHTML;
        }
        if (h) r.h = h;
        if (mode !== 'lite' && p.imgs?.length) {
          r.im = await Promise.all(p.imgs.map(async ({src, x, y, w, r:ar, z}) => ({
            s: mode === 'qr' ? await shrinkImg(src, 320, 0.55) : src, x, y, w, r:ar, z
          })));
        }
        if (mode !== 'lite' && p.ink) {
          const k = mode === 'qr' ? await shrinkInk(p.ink) : p.ink;
          if (k) r.k = k;
        }
        return r;
      };
      if (pgs.length > 1) { q.pg = []; for (const p of pgs) q.pg.push(await pb(p)); }
      else { Object.assign(q, await pb(pgs[0])); if (!q.h && n.body) q.b = n.body; }
      if (n.paper && n.paper !== 'theme') q.pp = n.paper;
      if (n.pat && n.pat !== 'blank') q.pt = n.pat;
      if (n.pageless) { q.pl = 1; q.pz = n.pz || {x:0, y:0, k:1}; }
      o.n.push(q);
    }
    if (t === 's') { const s = S.sessions.find(x => x.id === id); if (s) { const {id:_, doneOn, ...r} = s; o.s.push(r); } }
    if (t === 'e') { const e = S.exams.find(x => x.id === id); if (e) { const {id:_, ...r} = e; o.e.push(r); } }
  }
  return o;
}
function readable() {
  return picked().map(({t, id}) => {
    if (t === 'n') { const n = S.notes.find(x => x.id === id); return n && `${n.title || 'Untitled'}\n${n.subj}${n.ch ? ' · ' + n.ch : ''}\n\n${n.body || ''}`; }
    if (t === 's') { const s = S.sessions.find(x => x.id === id); return s && `Study session: ${s.title}\n${s.subj} · ${s.date} · ${t12(s.start)}–${t12(s.end)} · ${s.pri} priority`; }
    const e = S.exams.find(x => x.id === id); return e && `Exam: ${e.name}\n${e.subj} · ${e.date}`;
  }).filter(Boolean).join('\n\n———\n\n');
}
const oneOf = (v, a) => a.includes(v) ? v : a[0];
const fin = (v, d = 0) => Number.isFinite(+v) ? +v : d;
const dataImg = s => typeof s === 'string' && /^data:image\/(png|jpe?g|gif|webp);base64,/i.test(s) && !/["'<>\s]/.test(s) ? s : '';
const impPg = (p, onInk) => {
  const o = {html:p.h ? clean(String(p.h)) : '', imgs:[], ink:''};
  o.imgs = (Array.isArray(p.im) ? p.im : []).slice(0, 30).map((i, k) => ({id:nid() + k, src:dataImg(i.s), x:Math.max(0, fin(i.x)), y:Math.max(0, fin(i.y)), w:Math.max(.04, Math.min(3, fin(i.w, .5))), r:Math.max(.05, Math.min(20, fin(i.r, 1))), z:i.z === 'back' ? 'back' : 'front'})).filter(i => i.src);
  if (p.k && typeof p.k === 'object' && dataImg(p.k.s)) {
    const k = p.k, inkIm = new Image();
    inkIm.onload = () => {
      const c = document.createElement('canvas');
      c.width = Math.min(3000, Math.max(1, fin(k.cw, 400)));
      c.height = Math.min(3000, Math.max(1, fin(k.ch, 600)));
      c.getContext('2d').drawImage(inkIm, fin(k.x), fin(k.y), fin(k.w, c.width), fin(k.h, c.height));
      onInk(c.toDataURL());
    };
    inkIm.src = k.s;
  } else if (dataImg(p.k)) o.ink = p.k;
  return o;
};
function imp(o) {
  const sj = x => { x = String(x || '').slice(0, 40); if (x && !S.subjects.includes(x)) S.subjects.push(x); return x || S.subjects[0] || ''; };
  (o.n || []).forEach(n => {
    const nt = {id:nid(), title:String(n.t || '').slice(0, 120), subj:sj(n.s), ch:String(n.c || '').slice(0, 40), body:'', pinned:false, ts:Date.now()};
    const done = () => { save(); if (U.view === 'note' && U.note === nt.id) render(); };
    if (Object.hasOwn(PAPER, n.pp)) nt.paper = n.pp;
    if (Object.hasOwn(PAT, n.pt)) nt.pat = n.pt;
    if (n.pl) { const z = n.pz || {}; nt.pageless = true; nt.pz = {x:fin(z.x), y:fin(z.y), k:Math.max(.15, Math.min(5, fin(z.k, 1)))}; }
    if (Array.isArray(n.pg) && n.pg.length > 1) {
      nt.pgs = n.pg.slice(0, 40).map((p, i) => { const pg = impPg(p, k => { pg.ink = k; if (nt.pi === i) nt.ink = k; done(); }); pg.tx = txOf(pg.html); return pg; });
      nt.body = nt.pgs.map(p => p.tx).join('\n\n').slice(0, 50000); loadPg(nt, 0);
    } else {
      const pg = impPg(Array.isArray(n.pg) && n.pg[0] ? n.pg[0] : n, k => { nt.ink = k; done(); });
      nt.html = pg.html || undefined; if (pg.imgs.length) nt.imgs = pg.imgs; if (pg.ink) nt.ink = pg.ink;
      nt.body = String(n.b || '').slice(0, 50000) || txOf(pg.html);
    }
    S.notes.push(nt);
  });
  (o.s || []).forEach(s => { if (/^\d{4}-\d\d-\d\d$/.test(s.date) && /^\d\d:\d\d$/.test(s.start) && /^\d\d:\d\d$/.test(s.end)) S.sessions.push({id:nid(), title:String(s.title || 'Session').slice(0, 120), subj:sj(s.subj), date:s.date, start:s.start, end:s.end, pri:oneOf(s.pri, ['Medium', 'Low', 'High']), rem:oneOf(s.rem, ['None', '5 min before', '10 min before', '30 min before']), rep:oneOf(s.rep, ['Never', 'Daily', 'Weekly']), doneOn:[]}); });
  (o.e || []).forEach(e => { if (/^\d{4}-\d\d-\d\d$/.test(e.date)) S.exams.push({id:nid(), name:String(e.name || 'Exam').slice(0, 120), subj:sj(e.subj), date:e.date}); });
  save();
}

/* ---- selection ---- */
function updSel() {
  const b = $('#selbar'); if (!b) return; b.hidden = !U.selMode; if (!U.selMode) return;
  const n = U.ss.size, d = n ? '' : 'disabled';
  b.innerHTML = `<span><b>${n}</b> selected</span><button class="btn" data-act="share" ${d}>${ic('share')} Share</button><button class="btn dark" data-act="copysel" ${d}>${ic('copy')} Copy</button><button class="btn pink" data-act="delsel" ${d}>${ic('trash')} Delete</button><button class="round" data-act="selmode" aria-label="Exit select mode">${ic('x')}</button>`;
}
function pick(el) { const k = el.dataset.sk; U.ss.has(k) ? U.ss.delete(k) : U.ss.add(k); el.classList.toggle('picked', U.ss.has(k)); updSel(); }
let lpT; document.addEventListener('pointerdown', e => { const it = e.target.closest('[data-sk]'); if (!it || U.selMode || e.target.closest('.chk')) return; lpT = setTimeout(() => { U.selMode = 1; U.lp = 1; U.ss.add(it.dataset.sk); render(); navigator.vibrate?.(15); }, 550); });
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => { clearTimeout(lpT); setTimeout(() => U.lp = 0, 80); }));
document.addEventListener('scroll', () => clearTimeout(lpT), true);

/* ---- share / receive ---- */
let cam = null;
function stopCam() { cam?.getTracks().forEach(t => t.stop()); cam = null; }
const jsQRLoad = () => loadAny(['js/jsQR.min.js', 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js', 'https://unpkg.com/jsqr@1.4.0/dist/jsQR.js', 'https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js'], 'jsQR').catch(() => { throw Error('QR reader could not load (a blocker or firewall may be stopping the script). Try Choose QR image, or paste the code.'); });
async function detector() { if ('BarcodeDetector' in self) try { return new BarcodeDetector({formats:['qr_code']}); } catch {} await jsQRLoad(); return null; }
async function decodeCv(c, det) { if (det) return (await det.detect(c))[0]?.rawValue; const x = c.getContext('2d', {willReadFrequently:true}), d = x.getImageData(0, 0, c.width, c.height); return self.jsQR(d.data, d.width, d.height)?.data; }
const fetchShare = async id => {
  const r = await fetch('/api/share?id=' + encodeURIComponent(id)).catch(() => { throw Error('No internet connection'); });
  if (r.status === 404) throw Error('This share link has expired or does not exist');
  if (!r.ok) throw Error('Could not load the shared note');
  return r.text();
};
const uploadShare = async code => {
  const r = await fetch('/api/share', {method:'POST', headers:{'Content-Type':'text/plain'}, body:code}).catch(() => { throw Error('offline'); });
  if (r.status === 429) throw Error('Too many shares this hour, try again later');
  if (r.status === 413) throw Error('This note is too big for a link');
  if (!r.ok) throw Error('Share server unavailable');
  return `${location.origin}/?s=${(await r.json()).id}`;
};
async function gotCode(text) {
  try {
    const lk = /^https?:\/\/\S*[?&#]s=([\w-]{8,32})\s*$/.exec(String(text).trim());
    if (lk) { toast('Loading shared note…'); text = await fetchShare(lk[1]); }
    const o = await unpack(text), c = [(o.n || []).length, (o.s || []).length, (o.e || []).length];
    if (!c.some(Boolean)) throw Error('Nothing to import');
    sheet(`<h3>Import shared items?</h3><p class="muted" style="margin-bottom:14px">${c[0]} note${c[0] === 1 ? '' : 's'} · ${c[1]} session${c[1] === 1 ? '' : 's'} · ${c[2]} exam${c[2] === 1 ? '' : 's'}</p><div class="g2">${cancelBtn}<button class="btn">Add to my planner</button></div>`, () => { imp(o); closeSheet(); render(); toast('Imported ✓'); });
  } catch (e) { toast(e.message); }
}
async function renderShareModal(lite = false) {
  stopQrAnim();
  if (!U.codeFull) U.codeFull = await pack(await bundle('full'));
  U.code = U.codeFull;
  if (!U.link && U.codeFull.length < 4e6) {
    toast('Creating share link…');
    try { U.link = await uploadShare(U.codeFull); }
    catch (e) { if (e.message !== 'offline') toast(e.message + ' · using offline QR instead'); }
  }
  if (U.link) {
    U.code = U.link;
    sheet(`<h3>Share ${U.ss.size} item${U.ss.size > 1 ? 's' : ''}</h3><canvas id="qrc" class="qrc"></canvas><p class="muted" style="text-align:center">Scan with any camera app. Includes drawings, images, PDFs and page style. Link works for 7 days.</p><div class="g2" style="margin-top:10px"><button type="button" class="btn" data-act="copycode">Copy link</button><button type="button" class="btn dark" data-act="nativeshare">Share…</button><button type="button" class="btn dark full" data-act="nfcwrite">Write to NFC tag</button>${cancelBtn.replace('class="btn dark"', 'class="btn dark full"')}</div>`);
    return QR.draw(U.link, $('#qrc'), 5);
  }

  const hasMedia = picked().some(({t, id}) => {
    if (t !== 'n') return false;
    const n = S.notes.find(x => x.id === id);
    return n && pagesOf(n).some(p => p.ink || p.imgs?.length || /<img|\.pdfpg/i.test(p.html || ''));
  });

  let qrCode = await pack(await bundle(lite ? 'lite' : 'qr')), autoText = false;
  if (!lite && qrCode.length > 22000) {
    qrCode = await pack(await bundle('lite'));
    autoText = true;
  }

  const multi = qrCode.length > 2400;
  const chunks = multi
    ? (() => { const sz = 850, tot = Math.ceil(qrCode.length / sz); return [...Array(tot)].map((_, i) => `SFMP:${i + 1}/${tot}:${qrCode.slice(i * sz, (i + 1) * sz)}`); })()
    : [qrCode];

  const hint = autoText
    ? 'Text & formatting QR (media too large — use Copy/Share for full note)'
    : multi
      ? `Animated QR (frame 1 / ${chunks.length}) · hold camera steady`
      : 'On the other device: Receive → Scan QR';

  sheet(`<h3>Share ${U.ss.size} item${U.ss.size > 1 ? 's' : ''}</h3>
    <canvas id="qrc" class="qrc"></canvas>
    <p id="qrstat" class="muted" style="text-align:center">${hint}</p>
    ${hasMedia && !autoText ? `<label class="pk" style="justify-content:center"><input type="checkbox" id="qrmedia" ${lite ? '' : 'checked'}><span>Include drawings &amp; images</span></label>` : ''}
    <div class="g2" style="margin-top:10px">
      <button type="button" class="btn" data-act="copycode">Copy code</button>
      <button type="button" class="btn dark" data-act="nativeshare">Share…</button>
      <button type="button" class="btn dark full" data-act="nfcwrite">Write to NFC tag</button>
      ${cancelBtn.replace('class="btn dark"', 'class="btn dark full"')}
    </div>`);

  const cv = $('#qrc'), st = $('#qrstat'); let idx = 0;
  QR.draw(chunks[0], cv, multi ? 3 : 4);
  if (multi) {
    qrAnim = setInterval(() => {
      if (!cv.isConnected) return stopQrAnim();
      idx = (idx + 1) % chunks.length;
      QR.draw(chunks[idx], cv, 3);
      if (st) st.textContent = `Animated QR (frame ${idx + 1} / ${chunks.length}) · hold camera steady`;
    }, 260);
  }
  $('#qrmedia')?.addEventListener('change', e => renderShareModal(!e.target.checked));
}
Object.assign(A, {
  selmode: () => { U.selMode = !U.selMode; U.ss.clear(); render(); },
  share: () => { if (U.ss.size) { U.codeFull = null; U.link = null; renderShareModal(false); } },
  copycode: async () => { await copyTxt(U.code); toast(U.link ? 'Link copied' : 'Code copied'); },
  nativeshare: async () => { try { navigator.share ? await navigator.share({title:'Studity', text:U.code}) : (await copyTxt(U.code), toast('Code copied')); } catch {} },
  copysel: async () => { await copyTxt(readable()); toast('Copied to clipboard'); },
  delsel: () => sheet(`<h3>Delete ${U.ss.size} item${U.ss.size > 1 ? 's' : ''}?</h3><p class="muted" style="margin-bottom:14px">This can't be undone.</p><div class="g2">${cancelBtn}<button class="btn pink">Delete</button></div>`, () => {
    const un = undoer(['notes', 'sessions', 'exams']); picked().forEach(({t, id}) => { if (t === 'n') S.notes = S.notes.filter(x => x.id !== id); if (t === 's') S.sessions = S.sessions.filter(x => x.id !== id); if (t === 'e') S.exams = S.exams.filter(x => x.id !== id); });
    U.ss.clear(); U.selMode = 0; save(); closeSheet(); render(); toast('Deleted', un); }),
  nfcwrite: async () => {
    if (!('NDEFReader' in self)) return toast('NFC needs Chrome on Android. Phone-to-phone taps are not possible on the web.');
    const link = /^https?:\/\//.test(U.code || '');
    try { toast('Hold an NFC tag to the back of your phone…'); await new NDEFReader().write({records:[{recordType:link ? 'url' : 'text', data:U.code}]}); toast('Written to tag ✓'); }
    catch (e) { toast(/size|large|capacity|space|NotSupported/i.test(e.name + ' ' + e.message) ? 'That tag is too small for this. Use the share link (needs internet) or a bigger tag such as NTAG216' : 'NFC: ' + (e.message || e)); }
  },
  nfcadd: async () => {
    if (!('NDEFReader' in self)) return toast('NFC needs Chrome on Android');
    U.nfcAc?.abort(); const ac = U.nfcAc = new AbortController();
    sheet(`<h3>Add from NFC tag</h3><p class="muted" style="margin-bottom:12px">Hold the back of your phone against a Studity tag. A tag can add a note, a study session or an exam. To make one, select it, press Share, then Write to NFC tag.</p><div class="g2">${cancelBtn.replace('class="btn dark"', 'class="btn dark full"')}</div>`);
    try {
      const r = new NDEFReader(); await r.scan({signal:ac.signal});
      r.onreading = e => { for (const m of e.message.records) { if (m.recordType !== 'text' && m.recordType !== 'url') continue; let t = ''; try { t = new TextDecoder(m.encoding || 'utf-8').decode(m.data); } catch {} if (t.trim()) { ac.abort(); closeSheet(); return gotCode(t); } } toast('That tag does not hold a Studity note or schedule'); };
    } catch (e) { closeSheet(); toast(e.name === 'NotAllowedError' ? 'Allow NFC for this site to scan tags' : 'NFC: ' + (e.message || e)); }
  },
  receive: () => sheet(`<h3>Receive</h3><video id="cam" class="cam" playsinline muted hidden></video><div class="g2"><button type="button" class="btn" data-act="scan">Scan QR</button><button type="button" class="btn dark" data-act="nfcread">Read NFC tag</button><label class="btn dark full upl">Choose QR image<input type="file" id="qrimg" accept="image/*" hidden></label></div><label>Or paste a code / link</label><input type="text" id="pcode" placeholder="SFM1.…"><div class="g2" style="margin-top:10px">${cancelBtn}<button class="btn">Import</button></div>`, () => { const v = $('#pcode').value; v && gotCode(v); }),
  scan: async () => {
    const v = $('#cam'); try { cam = await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}); } catch { return toast('Camera unavailable. Try "Choose QR image" or paste the code.'); }
    v.srcObject = cam; v.hidden = false; await v.play(); let det; try { det = await detector(); } catch (e) { stopCam(); return toast(e.message); }
    const c = document.createElement('canvas'), parts = new Map(); let totalParts = 0;
    const tick = async () => {
      if (!cam) return;
      if (v.videoWidth) {
        c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d').drawImage(v, 0, 0);
        const t = await decodeCv(c, det).catch(() => 0);
        if (t) {
          const m = /^SFMP:(\d+)\/(\d+):([\s\S]+)$/.exec(t);
          if (m) {
            const i = +m[1], tot = +m[2];
            if (totalParts !== tot) { parts.clear(); totalParts = tot; }
            if (!parts.has(i)) { parts.set(i, m[3]); toast(`Scanning animated QR: ${parts.size} / ${tot} frames…`); }
            if (parts.size === tot) { const full = [...Array(tot)].map((_, k) => parts.get(k + 1)).join(''); stopCam(); closeSheet(); return gotCode(full); }
          } else { stopCam(); closeSheet(); return gotCode(t); }
        }
      }
      requestAnimationFrame(tick);
    };
    tick();
  },
  nfcread: () => A.nfcadd(),
});
document.addEventListener('change', async e => {
  if (e.target.id !== 'qrimg' || !e.target.files[0]) return;
  try { const bm = await createImageBitmap(e.target.files[0]), c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; c.getContext('2d').drawImage(bm, 0, 0); const t = await decodeCv(c, await detector()); t ? (closeSheet(), gotCode(t)) : toast('No QR code found in that image'); } catch (er) { toast(er.message); }
});

/* ---- speech to note ---- */
const LANGS = [['en-US', 'English'], ['id-ID', 'Bahasa Indonesia'], ['es-ES', 'Español'], ['fr-FR', 'Français'], ['de-DE', 'Deutsch'], ['ja-JP', '日本語']];
const speakPanel = () => `<div class="card ai"><div class="row" style="justify-content:space-between"><b>${ic('mic')} Speech to note</b><select id="slang" style="width:auto;height:30px">${LANGS.map(([v, l]) => `<option value="${v}" ${v === (navigator.language || 'en-US') ? 'selected' : ''}>${l}</option>`).join('')}</select></div><div class="micw"><button type="button" class="mic" id="mic" data-act="mic" aria-label="Start dictation">${ic('mic')}</button><small id="sst">Tap the mic and start talking</small></div><textarea id="stx" class="stx" placeholder="Your words appear here. You can edit them."></textarea><label class="pk"><input type="checkbox" id="sauto" checked><span>Organize into points with AI when I stop</span></label><div class="g2"><button type="button" class="btn" data-act="sorg">Organize with AI</button><button type="button" class="btn dark" data-act="sraw">Insert as is</button></div><div id="sout"></div></div>`;
const localPoints = t => '<ul>' + t.split(/(?<=[.!?])\s+/).filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';
Object.assign(A, {
  mic: () => {
    const R = self.SpeechRecognition || self.webkitSpeechRecognition; if (!R) return toast('Speech recognition needs Chrome, Edge or Safari');
    if (U.rec) { U.rec.stop(); return; }
    const r = U.rec = new R(), t = $('#stx'), base = t.value.trim() ? t.value.trim() + ' ' : ''; r.lang = $('#slang').value; r.continuous = true; r.interimResults = true;
    r.onresult = e => { let f = '', i = ''; for (const x of e.results) x.isFinal ? f += x[0].transcript : i += x[0].transcript; t.value = base + f + i; };
    r.onerror = e => toast('Mic: ' + e.error);
    r.onend = () => { U.rec = null; $('#mic')?.classList.remove('rec'); const s = $('#sst'); s && (s.textContent = 'Stopped. Tap to keep going'); if (t.isConnected && t.value.trim() && $('#sauto')?.checked) A.sorg(); };
    r.start(); $('#mic').classList.add('rec'); $('#sst').textContent = 'Listening…';
  },
  sorg: async () => {
    const t = $('#stx').value.trim(); if (!t) return toast('Nothing to organize yet'); const o = $('#sout'); o.innerHTML = '<div class="card muted">Organizing your notes…</div>'; let h;
    try { const r = await gem(`Turn this spoken transcript into clean study notes. Return JSON {"title":string,"sections":[{"heading":string,"points":[string]}]}. Fix speech-recognition mistakes, keep the original language, be concise.\n\nTRANSCRIPT:\n${t.slice(0, 15000)}`); h = `<h2>${esc(r.title)}</h2>` + (r.sections || []).map(s => `<h2>${esc(s.heading)}</h2><ul>${(s.points || []).map(p => `<li>${esc(p)}</li>`).join('')}</ul>`).join(''); }
    catch (e) { h = localPoints(t); toast(e.message === 'nokey' ? 'Basic bullets used. Add a Gemini key in Profile for AI.' : 'AI: ' + e.message); }
    U.sh = h; o.innerHTML = `<div class="card pv">${h}</div><button type="button" class="btn blk" data-act="sins">Insert into note</button>`;
  },
  sins: () => { U.rng = null; ins(U.sh); A.nmode({m:'type'}); toast('Added to note'); },
  sraw: () => { const t = $('#stx').value.trim(); if (!t) return; U.rng = null; ins(`<p>${esc(t)}</p>`); A.nmode({m:'type'}); toast('Added to note'); }
});
document.addEventListener('selectionchange', () => { const e = ed(), s = getSelection(); if (e && s.rangeCount && e.contains(s.anchorNode)) { const t = s.toString().trim(); if (t) U.selTxt = t; } });

/* ---- quiz + flashcards: timers, full screen, history, answer review ---- */
const mmss = t => Math.floor(t / 60) + ':' + pad(t % 60);
const QTU = {'0':'Turn a timer on to practise under time pressure.', q:'seconds for each question or card', s:'minutes for the whole set'};
const qzList = n => { if (n.quiz && !n.quizzes) { n.quizzes = [{id:nid(), ts:n.ts, items:n.quiz, runs:[]}]; delete n.quiz; } return n.quizzes || []; };
const qzTotal = tm => tm.k === 'q' ? tm.v : tm.v * 60;
const qzCfg = () => {
  const k = $('#qtk')?.value ?? S.qt?.k ?? '0'; if (k === '0') return {k, v:0};
  const lo = k === 'q' ? 5 : 1, hi = k === 'q' ? 600 : 180, raw = Math.round(+$('#qtv')?.value) || (S.qt?.k === k ? S.qt.v : k === 'q' ? 30 : 10);
  return {k, v:Math.max(lo, Math.min(hi, raw))};
};
function qzStart(quiz, o = {}) {
  const tm = o.tm || qzCfg(); if (!o.tm) { S.qt = tm; save(); }
  U.qz = {qid:quiz.id, items:o.items || quiz.items, i:0, sc:0, mode:o.mode || 'quiz', pick:null, picks:[], known:[], flip:false, full:!!U.qz?.full, tm, sub:!!o.sub};
  qzTimer(); qzDraw();
}
function qzTimer() {
  clearInterval(U.qzI); const q = U.qz; if (!q || q.tm.k === '0' || q.done || q.review) return;
  if (q.tm.k === 'q' || !q.end) q.end = Date.now() + qzTotal(q.tm) * 1000;
  U.qzI = setInterval(qzTick, 250); qzTick();
}
function qzTick() {
  const q = U.qz; if (!q || !$('#qz') || q.done || q.review) return clearInterval(U.qzI);
  const tot = qzTotal(q.tm), left = Math.max(0, Math.ceil((q.end - Date.now()) / 1000)), el = $('#qtm'); q.left = left;
  if (el) { el.textContent = mmss(left); el.closest('.qchip').classList.toggle('low', left <= 5 || left <= tot * .1); $('#qtb').style.width = left / tot * 100 + '%'; }
  if (left > 0) return;
  clearInterval(U.qzI);
  if (q.tm.k === 's') return qzFinish(true);
  if (q.mode === 'cards') { if (!q.flip) { q.flip = true; qzDraw(); } }
  else if (q.pick == null) { q.pick = -1; q.picks[q.i] = -1; qzDraw(); }
}
function qzFinish(timeUp) {
  const q = U.qz; clearInterval(U.qzI); q.done = true; q.timeUp = !!timeUp;
  if (q.mode === 'quiz') q.items.forEach((_, k) => { if (q.picks[k] == null) q.picks[k] = -1; });
  const quiz = !q.sub && qzList(curN()).find(x => x.id == q.qid);
  if (quiz) { (quiz.runs ||= []).push({ts:Date.now(), mode:q.mode, sc:q.mode === 'quiz' ? q.sc : q.known.filter(Boolean).length, n:q.items.length, picks:q.mode === 'quiz' ? q.picks.slice() : null, known:q.mode === 'cards' ? q.items.map((_, k) => !!q.known[k]) : null, tm:q.tm}); quiz.runs = quiz.runs.slice(-20); save(); }
  qzDraw();
}
function qzFull(on) {
  const q = U.qz; if (!q) return; q.full = on; qzDraw();
  if (on) document.documentElement.requestFullscreen?.().catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
}
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && U.qz?.full) { U.qz.full = false; qzDraw(); } });
document.addEventListener('keydown', e => {
  const q = U.qz; if (!q?.full || !$('#qz') || e.ctrlKey || e.metaKey || e.target.matches?.('input,textarea,select')) return;
  if (e.key === 'Escape') { e.preventDefault(); return qzFull(false); }
  if (q.done || q.review) return;
  if (q.mode === 'quiz') { if (/^[1-4]$/.test(e.key) && q.pick == null) A.qans({i:+e.key - 1}); else if ((e.key === 'Enter' || e.key === 'ArrowRight') && q.pick != null) A.qnav({n:1}); }
  else if ((e.key === ' ' || e.key === 'Enter') && !q.flip) { e.preventDefault(); A.qflip(); }
  else if (e.key === 'ArrowRight') q.flip ? A.qknow({v:'1'}) : A.qnav({n:1});
  else if (e.key === 'ArrowLeft') q.flip ? A.qknow({v:'0'}) : A.qnav({n:-1});
});
document.addEventListener('change', e => {
  if (e.target.id === 'qtk') { const k = e.target.value, v = $('#qtv'); v.disabled = k === '0'; v.min = k === 's' ? 1 : 5; v.max = k === 's' ? 180 : 600; v.value = k === 's' ? 10 : 30; $('#qtu').textContent = QTU[k]; }
  if (e.target.id === 'qrun' && U.qz?.review) { U.qz.run = +e.target.value; qzDraw(); }
});
/* the answers + an explanation for every question. picks/known null = just the answer key */
const qzReviewHtml = (items, picks, known, mode) => items.map((it, k) => {
  const key = mode === 'quiz' ? !picks : !known, p = picks?.[k], ok = mode === 'cards' ? !!known?.[k] : p === it.answer;
  const mine = key ? '' : mode === 'cards' ? (ok ? 'You knew this one' : 'Marked to review') : p == null || p === -1 ? 'No answer: ' + (p === -1 ? 'time ran out' : 'skipped') : 'Your answer: ' + esc(it.options[p]);
  return `<div class="rvq ${key ? 'key' : ok ? 'ok' : 'no'}"><div class="rvh"><span class="rvb">${key ? k + 1 : ok ? '✓' : '✗'}</span><b>${esc(it.q)}</b></div>${mine ? `<div class="rva">${mine}</div>` : ''}${key || mode === 'cards' || !ok ? `<div class="rva good">${mode === 'cards' ? 'Answer' : 'Correct answer'}: ${esc(it.options[it.answer])}</div>` : ''}${it.why ? `<p class="rvw">${esc(it.why)}</p>` : ''}</div>`;
}).join('');
const qzTimerCtl = () => { const t = S.qt || {k:'0', v:30}, k = t.k;
  return `<label>Timer</label><div class="two"><select id="qtk"><option value="0" ${k === '0' ? 'selected' : ''}>No timer</option><option value="q" ${k === 'q' ? 'selected' : ''}>Per question</option><option value="s" ${k === 's' ? 'selected' : ''}>Whole set</option></select><input type="number" id="qtv" min="${k === 's' ? 1 : 5}" max="${k === 's' ? 180 : 600}" value="${k === '0' ? 30 : t.v}" ${k === '0' ? 'disabled' : ''}></div><small id="qtu" style="display:block;margin-top:4px">${QTU[k]}</small>`; };
function qzHome(c, n) {
  const list = qzList(n), day = ts => short(iso(new Date(ts)));
  c.innerHTML = `<b>${ic('brain')} Quiz & flashcards</b><p class="muted" style="margin:6px 0">AI writes questions from this note${U.selTxt ? ' or the text you highlighted' : ''}.</p>${U.selTxt ? `<label class="pk"><input type="radio" name="qsrc" value="sel" checked><span>Highlighted text (${U.selTxt.length} chars)</span></label><label class="pk"><input type="radio" name="qsrc" value="all"><span>Whole note</span></label>` : ''}<label>Questions</label><select id="qn">${[5, 8, 10].map(x => `<option>${x}</option>`).join('')}</select>${qzTimerCtl()}<button type="button" class="btn blk" style="margin-top:12px" data-act="qgen">Generate</button><div id="qerr"></div>${list.length ? `<h3 class="rvt">Past quizzes</h3>${list.map(x => { const qr = (x.runs || []).filter(r => r.mode === 'quiz'), last = qr[qr.length - 1], best = qr.length ? Math.max(...qr.map(r => r.sc)) : 0, meta = (x.runs || []).length ? `${last ? `Last ${last.sc}/${x.items.length} · best ${best}/${x.items.length} · ` : ''}${x.runs.length} ${x.runs.length > 1 ? 'tries' : 'try'}` : 'Not taken yet';
      return `<div class="qhist"><div class="qhm"><b>${day(x.ts)} · ${x.items.length} questions</b><small>${meta}</small><small>${esc(x.items[0]?.q || '')}</small></div><div class="qha"><button type="button" class="btn" data-act="qopen" data-id="${x.id}" data-m="quiz">Quiz</button><button type="button" class="btn dark" data-act="qopen" data-id="${x.id}" data-m="cards">Cards</button><button type="button" class="btn dark" data-act="qrev" data-id="${x.id}">Review</button><button type="button" class="round" data-act="qdel" data-id="${x.id}" aria-label="Delete this quiz">${ic('trash')}</button></div></div>`; }).join('')}` : ''}`;
}
function qzReviewScreen(c, q) {
  const quiz = qzList(curN()).find(x => x.id == q.qid), runs = quiz?.runs || [], r = q.run >= 0 ? runs[q.run] : null, day = ts => short(iso(new Date(ts)));
  c.innerHTML = `<div class="qbar"><button type="button" class="btn dark" data-act="qreset" style="height:32px">${ic('chevL')} Back</button><div class="qr"><button type="button" class="ib" data-act="qfull" title="${q.full ? 'Exit full screen' : 'Full screen'}" aria-label="${q.full ? 'Exit full screen' : 'Full screen'}">${ic(q.full ? 'x' : 'expand')}</button></div></div><label>Show</label><select id="qrun"><option value="-1" ${q.run < 0 ? 'selected' : ''}>Answer key</option>${runs.map((x, k) => `<option value="${k}" ${k === q.run ? 'selected' : ''}>${day(x.ts)} · ${x.mode === 'cards' ? 'Cards' : 'Quiz'} · ${x.sc}/${x.n}</option>`).reverse().join('')}</select><h3 class="rvt">Answers & explanations</h3>${qzReviewHtml(q.items, r?.picks, r ? r.known : null, r ? r.mode : 'quiz')}<div class="g2" style="margin-top:12px"><button type="button" class="btn" data-act="qopen" data-id="${q.qid}" data-m="quiz">Take quiz again</button><button type="button" class="btn dark" data-act="qopen" data-id="${q.qid}" data-m="cards">Flashcards</button></div>`;
}
function qzDraw() {
  const c = $('#qz'); if (!c) return; const n = curN(), q = U.qz;
  c.classList.toggle('qfull', !!q?.full);
  if (!q) return qzHome(c, n);
  if (q.review) return qzReviewScreen(c, q);
  const tmOn = q.tm.k !== '0' && !q.done, tot = qzTotal(q.tm), left = q.left ?? tot, fl = q.full ? 'Exit full screen' : 'Full screen';
  const top = `<div class="qbar"><div class="seg sm"><button data-act="qmode" data-m="quiz" class="${q.mode === 'quiz' ? 'on' : ''}">Quiz</button><button data-act="qmode" data-m="cards" class="${q.mode === 'cards' ? 'on' : ''}">Flashcards</button></div><div class="qr">${tmOn ? `<span class="qchip ${left <= 5 ? 'low' : ''}">${ic('clock')}<b id="qtm">${mmss(left)}</b></span>` : ''}<button type="button" class="ib" data-act="qfull" title="${fl}" aria-label="${fl}">${ic(q.full ? 'x' : 'expand')}</button></div></div>${tmOn ? `<div class="bar qtbar"><i id="qtb" style="width:${left / tot * 100}%"></i></div>` : ''}`;
  if (q.done) {
    const N = q.items.length, got = q.mode === 'quiz' ? q.sc : q.known.filter(Boolean).length, miss = N - got;
    const msg = q.mode === 'cards' ? 'cards you knew' : got === N ? 'Perfect score!' : got >= N / 2 ? 'Nice work. Check the misses below, then try again.' : 'Keep going, repetition builds memory.';
    c.innerHTML = `${top}<div class="empty"><h2 style="margin:0">${got} / ${N}</h2><p>${q.timeUp ? "Time's up. " : ''}${msg}</p><div class="btns" style="flex-wrap:wrap">${miss ? `<button type="button" class="btn" data-act="qmiss">Retry ${miss} missed</button>` : ''}<button type="button" class="btn ${miss ? 'dark' : ''}" data-act="qretry">Try again</button><button type="button" class="btn dark" data-act="qreset">Back to list</button></div></div><h3 class="rvt">Answers & explanations</h3>${qzReviewHtml(q.items, q.mode === 'quiz' ? q.picks : null, q.mode === 'cards' ? q.items.map((_, k) => !!q.known[k]) : null, q.mode)}`;
    return;
  }
  const it = q.items[q.i], prog = `<small>${q.i + 1} / ${q.items.length}</small><div class="bar"><i style="width:${(q.i + 1) / q.items.length * 100}%"></i></div>`;
  if (q.mode === 'cards') {
    c.innerHTML = `${top}${prog}<button type="button" class="fcard ${q.flip ? 'flip' : ''}" data-act="qflip"><small>${q.flip ? 'Answer' : 'Question (tap to flip)'}</small><b>${esc(q.flip ? it.options[it.answer] : it.q)}</b>${q.flip && it.why ? `<span class="muted">${esc(it.why)}</span>` : ''}</button>${q.flip ? '<div class="g2"><button type="button" class="btn pink" data-act="qknow" data-v="0">Review again</button><button type="button" class="btn" data-act="qknow" data-v="1">Got it</button></div>' : `<div class="g2"><button type="button" class="btn dark" data-act="qnav" data-n="-1" ${q.i ? '' : 'disabled'}>Back</button><button type="button" class="btn" data-act="qflip">Show answer</button></div>`}`;
    return;
  }
  const ok = q.pick === it.answer;
  c.innerHTML = `${top}${prog}<h3 class="qq">${esc(it.q)}</h3>${it.options.map((o, i) => `<button type="button" class="qo ${q.pick == null ? '' : i === it.answer ? 'ok' : i === q.pick ? 'no' : ''}" data-act="qans" data-i="${i}" ${q.pick == null ? '' : 'disabled'}>${esc(o)}</button>`).join('')}${q.pick != null ? `<div class="qwhy ${ok ? 'ok' : 'no'}"><b>${q.pick === -1 ? "Time's up" : ok ? 'Correct' : 'Not quite'}</b>${it.why ? `<p>${esc(it.why)}</p>` : ''}</div><button type="button" class="btn blk" data-act="qnav" data-n="1">${q.i === q.items.length - 1 ? 'See results' : 'Next'}</button>` : ''}`;
}
Object.assign(A, {
  qgen: async () => {
    const n = curN(), src = document.querySelector('input[name=qsrc]:checked')?.value === 'sel' ? U.selTxt : (ed().innerText || n.body || '');
    if (!src || src.trim().length < 30) return toast('Write a bit more in the note first');
    const b = $('[data-act=qgen]'); b.textContent = 'Generating…'; b.disabled = true;
    try { const r = await gem(`Create ${$('#qn').value} multiple-choice study questions from the notes below. Return JSON {"items":[{"q":string,"options":[exactly 4 strings],"answer":index 0-3 of the correct option,"why":one-sentence explanation of why that answer is right}]}. Use the same language as the notes.\n\nNOTES:\n${src.slice(0, 12000)}`);
      const items = (r.items || []).filter(x => x.q && Array.isArray(x.options) && x.options[x.answer] != null); if (!items.length) throw Error('No questions came back, try again');
      const quiz = {id:nid(), ts:Date.now(), items, runs:[]}; qzList(n); n.quizzes = [quiz, ...(n.quizzes || [])].slice(0, 10); save(); qzStart(quiz); }
    catch (e) { $('#qerr').innerHTML = `<div class="card hl" style="margin-top:10px">${e.message === 'nokey' ? 'AI is not available right now.' : esc(e.message)} <button type="button" class="btn dark" data-act="aiset" style="margin-top:8px">Use my own AI key</button></div>`; b.textContent = 'Generate'; b.disabled = false; }
  },
  qopen: d => { const quiz = qzList(curN()).find(x => x.id == d.id); if (quiz) qzStart(quiz, {mode:d.m}); },
  qrev: d => { const quiz = qzList(curN()).find(x => x.id == d.id); if (!quiz) return; U.qz = {review:true, qid:quiz.id, items:quiz.items, mode:'quiz', run:(quiz.runs || []).length - 1, full:!!U.qz?.full}; qzDraw(); },
  qdel: d => { const n = curN(), list = qzList(n), k = list.findIndex(x => x.id == d.id); if (k < 0) return; const [gone] = list.splice(k, 1); save(); qzDraw(); toast('Quiz deleted', () => { n.quizzes.splice(k, 0, gone); save(); qzDraw(); }); },
  qmode: d => { const q = U.qz; if (q.mode === d.m) return; qzStart({id:q.qid, items:q.items}, {mode:d.m, tm:q.tm, items:q.items, sub:q.sub}); },
  qans: d => { const q = U.qz; if (q.pick != null) return; if (q.tm.k === 'q') clearInterval(U.qzI); q.pick = +d.i; q.picks[q.i] = q.pick; if (q.pick === q.items[q.i].answer) q.sc++; qzDraw(); },
  qflip: () => { const q = U.qz; q.flip = !q.flip; if (q.flip && q.tm.k === 'q') clearInterval(U.qzI); qzDraw(); },
  qknow: d => { U.qz.known[U.qz.i] = d.v === '1'; A.qnav({n:1}); },
  qnav: d => { const q = U.qz, k = q.i + +d.n; q.pick = null; q.flip = false; if (k >= q.items.length) return qzFinish(false); q.i = Math.max(0, k); if (q.tm.k === 'q') qzTimer(); qzDraw(); },
  qretry: () => { const q = U.qz; qzStart({id:q.qid, items:q.items}, {mode:q.mode, tm:q.tm, items:q.items, sub:q.sub}); },
  qmiss: () => { const q = U.qz, items = q.items.filter((it, k) => q.mode === 'quiz' ? q.picks[k] !== it.answer : !q.known[k]); if (items.length) qzStart({id:q.qid, items}, {mode:q.mode, tm:q.tm, items, sub:true}); },
  qfull: () => qzFull(!U.qz?.full),
  qreset: () => { clearInterval(U.qzI); if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); U.qz = null; qzDraw(); }
});

/* ---- review ---- */
U.rv = {m:'week', o:0};
function rvData() {
  const {m, o} = U.rv; let a, b;
  if (m === 'day') a = b = addD(today, o);
  else if (m === 'week') { const d = P(addD(today, 7 * o)); a = addD(iso(d), -((d.getDay() + 6) % 7)); b = addD(a, 6); }
  else { const d = P(today); d.setDate(1); d.setMonth(d.getMonth() + o); a = iso(d); d.setMonth(d.getMonth() + 1); d.setDate(0); b = iso(d); }
  const ks = []; for (let k = a; k <= b; k = addD(k, 1)) ks.push(k);
  const sub = {}; let tot = 0, dn = 0, miss = 0;
  ks.forEach(k => onDay(k).forEach(s => { const x = sub[s.subj] ||= {t:0, d:0}; x.t++; tot++; if (isDone(s, k)) { x.d++; dn++; } else if (k < today) miss++; }));
  const foc = ks.map(k => S.hist[k] || 0), goals = ks.map(k => goalFor(k)), fm = foc.reduce((x, y) => x + y, 0);
  const met = ks.filter((k, i) => k <= today && foc[i] >= goals[i]).length;
  const notes = S.notes.filter(n => { const k = iso(new Date(n.ts)); return k >= a && k <= b; }).length;
  const exams = S.exams.filter(e => e.date >= today && e.date <= addD(today, 21)).sort((x, y) => x.date.localeCompare(y.date));
  return {m, a, b, ks, sub, tot, dn, miss, foc, goals, fm, met, notes, exams, streak:streak()};
}
function localBrief(d) {
  const pct = d.tot ? Math.round(d.dn / d.tot * 100) : 0, w = [], c = [], rec = [];
  if (d.tot) w.push(`${d.dn} of ${d.tot} sessions done (${pct}%)`); if (d.fm) w.push(`${d.fm} minutes of focused study`); if (d.met) w.push(`Daily goal met on ${d.met} day${d.met > 1 ? 's' : ''}`); if (d.streak > 1) w.push(`${d.streak}-day streak`);
  if (d.miss) c.push(`${d.miss} session${d.miss > 1 ? 's' : ''} not completed`);
  const weak = Object.entries(d.sub).filter(([, v]) => v.t > v.d).sort((x, y) => (y[1].t - y[1].d) - (x[1].t - x[1].d))[0]; if (weak) c.push(`${weak[0]} has the most unfinished work`);
  const ex = d.exams[0]; if (ex) { const n = Math.round((P(ex.date) - P(today)) / 864e5); rec.push({title:`Prepare for ${ex.name}`, why:`${n === 0 ? 'It is today' : n + ' day' + (n > 1 ? 's' : '') + ' away'}. Plan a revision session for ${ex.subj}.`, action:'session'}); }
  if (d.miss && weak) rec.push({title:`Catch up on ${weak[0]}`, why:'Finish missed sessions before adding new ones.', action:'focus'});
  if (d.fm < d.ks.length * Math.min(...d.goals) * .5) rec.push({title:'Start a focus block', why:'A 25-minute sprint is the easiest way to build momentum.', action:'focus'});
  if (!d.notes) rec.push({title:'Capture a note', why:'Writing key ideas down helps them stick, then quiz yourself on it.', action:'note'});
  return {local:1, headline:!d.tot && !d.fm ? 'A quiet stretch' : pct >= 80 ? 'Strong work!' : pct >= 50 ? 'Solid progress' : 'Room to grow', summary:d.tot || d.fm ? `${d.dn}/${d.tot} sessions, ${d.fm} min of focus and ${d.notes} new note${d.notes === 1 ? '' : 's'}.` : 'Nothing logged for this period yet.', wins:w, watch:c, recs:rec.slice(0, 3)};
}
const REC = {focus:'Start focus', session:'Plan it', note:'New note'};
Object.assign(A, {
  rvmode: d => { U.rv = {m:d.m, o:0}; render(); }, rvshift: d => { U.rv.o += +d.n; render(); }, bfrefresh: () => briefLoad(true),
  recact: d => { if (d.a === 'focus') go('focus'); else if (d.a === 'session') A.addsession(); else if (d.a === 'note') A.newnote(); }
});


/* ===== v7: Samsung-Notes note screen, AI sidebar, Now-Brief review ===== */
const PEN_COL = ['', '#2a0726', '#A33E79', '#e8590c', '#e0a800', '#6a9a1f', '#2b6cb0', '#7c3aed', '#F5FBDA'];
const ib = (act, i, l, x = '', a = '') => `<button type="button" class="ib ${x}" ${act ? `data-act="${act}"` : ''} title="${l}" aria-label="${l}" ${a}>${ic(i)}</button>`;
const swatches = () => PEN_COL.map(c => `<button type="button" class="swb ${U.pen.c === c ? 'on' : ''}" data-act="inkc" data-c="${c}" style="background:${c || 'conic-gradient(#fff,#000,#fff)'}" aria-label="Colour"></button>`).join('');
const sizeRg = () => `<input type="range" min="1" max="12" value="${U.pen.w}" data-pw="1" aria-label="Pen size">`;
function popHtml() {
  const n = curN();
  if (U.pop === 'page') return `<b>Page settings</b><label>Background colour</label><div class="tools sw">${Object.entries(PAPER).map(([k, v]) => `<button type="button" class="swb ${(n.paper || 'theme') === k ? 'on' : ''}" data-act="setpaper" data-p="${k}" style="background:${k === 'theme' ? 'linear-gradient(135deg,#591f54 50%,#D9EFBD 50%)' : v[0]}" aria-label="${k}"></button>`).join('')}</div><label>Pattern</label><div class="chips">${Object.keys(PAT).map(k => `<button type="button" class="chip ${(n.pat || 'blank') === k ? 'on' : ''}" data-act="setpat" data-p="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>`;
  if (U.pop === 'pen') return `<div class="pv"><svg viewBox="0 0 200 40"><path d="M10 28C50 4 70 4 100 22s60 8 90-14" fill="none" stroke="${U.pen.c || 'currentColor'}" stroke-width="${U.pen.t === 'marker' ? U.pen.w * 2.5 : U.pen.w}" stroke-linecap="round" opacity="${U.pen.t === 'marker' ? .4 : 1}"/></svg><button type="button" class="ib" data-act="pop" data-k="" aria-label="Close">${ic('x')}</button></div><div class="tools">${[['pen', 'Pen', 'pen'], ['marker', 'Highlighter', 'highlighter'], ['eraser', 'Eraser', 'eraser']].map(([t, l, i]) => `<button type="button" class="pill ${U.pen.t === t ? 'on' : ''}" data-act="pen" data-t="${t}">${ic(i)} ${l}</button>`).join('')}</div><div class="tools sw"><b id="pwv">${U.pen.w}</b>${sizeRg()}</div><div class="tools sw wrap">${swatches()}</div>`;
  return '';
}
const popRefresh = () => { const p = $('#pop'); if (!p) return; p.innerHTML = popHtml(); p.hidden = !U.pop; };
views.note = () => {
  const n = curN(), dr = U.nm === 'draw'; if (U._nid !== n.id) { U._nid = n.id; U.pop = null; }
  const F = (i, c, v, l) => ib('cmd', i, l, '', `data-c="${c}"${v ? ` data-v="${v}"` : ''}`);
  const tool = (t, i, l) => ib('tool', i, l, dr && U.pen.t === t ? 'on' : '', `data-t="${t}"`);
  return `<div class="nt ${n.pageless ? 'cvm' : ''}"><div class="nthead">${ib('back', 'chevL', 'Back', 'back')}<input type="text" class="noteTitle" data-n="title" placeholder="Title" value="${esc(n.title)}"><div class="ntact">${dr ? ib('inkundo', 'undo', 'Undo') : F('undo', 'undo', '', 'Undo')}${dr ? ib('', 'redo', 'Redo', '', 'disabled') : F('redo', 'redo', '', 'Redo')}${ib('pinnote', 'pin', n.pinned ? 'Unpin' : 'Pin', n.pinned ? 'on' : '')}${ib('side', 'panel', 'Study with AI', U.side ? 'on' : '')}${ib('notemenu', 'more', 'More')}</div></div>
  <div class="ntmeta"><label class="psel"><select data-n="subj">${subjOpts(n.subj)}</select>${ic('chevD')}</label><input type="text" data-n="ch" placeholder="Chapter" value="${esc(n.ch || '')}"></div>
  ${U.nm === 'speak' ? speakPanel() : ''}
  <div class="ntbody ${U.side ? 'side' : ''}"><div class="page ${n.pageless ? 'pl' : ''} ${U.nm === 'img' ? 'imgmode' : ''}" data-p="${n.pat || 'blank'}" style="${n.pageless ? plStyle(n) : pageStyle(n)}">${n.pageless ? `<div class="world" id="world" style="${pageStyle(n)}transform:${pzT(n)}">` : ''}<div id="nb" contenteditable="true" data-ph="Start writing, paste from Docs/Word, or drop a file…">${n.html ?? htmlOf(n.body)}</div>${imgsHtml(n)}<canvas id="ink"></canvas>${n.pageless ? '</div><div class="zc"><button type="button" data-act="zoom" data-d="-1" aria-label="Zoom out">' + ic('minus') + '</button><button type="button" data-act="zoom" data-d="0">Fit</button><button type="button" data-act="zoom" data-d="1" aria-label="Zoom in">' + ic('plus') + '</button></div>' : ''}</div>
  ${U.side ? `<aside class="qside"><div class="qh"><b>${ic('sparkles')} Study with AI</b>${ib('side', 'x', 'Close')}</div><div class="card ai" id="qz"></div></aside>` : ''}</div>
  <input type="file" id="fimg" accept="image/*" hidden><input type="file" id="fpdf" accept=".pdf,.docx,.txt,.md,.html,.htm,.csv" hidden>
  <div class="ntdock"><div class="pgrow"><small id="saved">Saved ${new Date(n.ts).toLocaleTimeString([], {hour: 'numeric', minute: '2-digit'})}</small>${n.pageless ? '' : pgBar(n)}</div><div id="pop" class="pop" ${U.pop ? '' : 'hidden'}>${popHtml()}</div>
  <div class="dr1 ${dr ? '' : 'fmt'}">${U.nm === 'img' ? imgBar() : dr ? swatches() + sizeRg() : F('<b>B</b>', 'bold', '', 'Bold') + F('<i>I</i>', 'italic', '', 'Italic') + F('<u>U</u>', 'underline', '', 'Underline') + F('<b>H</b>', 'formatBlock', 'h2', 'Heading') + F('list', 'insertUnorderedList', '', 'Bullets') + F('listO', 'insertOrderedList', '', 'Numbered') + ib('todo', 'checkSq', 'Checklist') + F('highlighter', 'hiliteColor', '#b9d175', 'Highlight')}</div>
  <div class="dr2">${ib('nmode', 'keyboard', 'Type', !dr && U.nm !== 'speak' ? 'on' : '', 'data-m="type"')}${tool('pen', 'pen', 'Pen')}${tool('marker', 'highlighter', 'Highlighter')}${tool('eraser', 'eraser', 'Eraser')}<i class="sep"></i>${ib('img', 'image', 'Add image')}${ib('nmode', 'move', 'Move and resize images', U.nm === 'img' ? 'on' : '', 'data-m="img"')}${ib('pdfin', 'fileIn', 'Import file')}${ib('fromnote', 'layers', 'Insert from note')}${ib('pagestyle', 'page', 'Page settings', U.pop === 'page' ? 'on' : '')}${ib('nmode', 'mic', 'Speech to note', U.nm === 'speak' ? 'on' : '', 'data-m="speak"')}${ib('pageless', 'expand', n.pageless ? 'Exit canvas mode' : 'Canvas mode (fullscreen)', n.pageless ? 'on' : '')}${ib('exportpdf', 'download', 'Download PDF')}</div></div></div>`;
};
const _pen = A.pen, _inkc = A.inkc;
Object.assign(A, {
  nmode: d => { if (d.m === 'quiz') U.side = true; else U.nm = d.m === 'speak' && U.nm === 'speak' ? 'type' : d.m; U.pop = null; U.rng = null; render(); },
  tool: d => { if (U.nm !== 'draw') { U.nm = 'draw'; U.pen.t = d.t; U.pop = null; return render(); } if (U.pen.t === d.t) { U.pop = U.pop === 'pen' ? null : 'pen'; popRefresh(); } else { U.pen.t = d.t; U.pop = null; render(); } },
  pop: d => { U.pop = d.k || null; popRefresh(); },
  pagestyle: () => { U.pop = U.pop === 'page' ? null : 'page'; popRefresh(); document.querySelector('[data-act=pagestyle]')?.classList.toggle('on', U.pop === 'page'); },
  pen: (d, e) => { _pen(d, e); document.querySelectorAll('[data-act=tool]').forEach(b => b.classList.toggle('on', b.dataset.t === U.pen.t)); popRefresh(); },
  inkc: (d, e) => { _inkc(d, e); popRefresh(); },
  side: () => { U.side = !U.side; render(); },
  exportpdf: () => exportPdf(),
  pgprev: () => { const n = curN(); if (n.pgs && n.pi > 0) gotoPg(n, n.pi - 1); },
  pgnext: () => { const n = curN(); if (n.pgs && n.pi < n.pgs.length - 1) gotoPg(n, n.pi + 1); },
  pgadd: () => { const n = curN(); if (!n.pgs) { n.pgs = [{}]; n.pi = 0; } stash(n); n.pgs.splice(n.pi + 1, 0, {html:'', ink:'', imgs:[], tx:''}); gotoPg(n, n.pi + 1); toast('Page ' + (n.pi + 1) + ' added'); },
  pgdel: () => {
    const n = curN(); if (pgCount(n) < 2) return; stash(n);
    const at = n.pi, gone = n.pgs.splice(at, 1)[0];
    if (n.pgs.length === 1) { const q = n.pgs[0]; n.pgs = undefined; n.pi = undefined; n.html = q.html; n.ink = q.ink || undefined; n.imgs = q.imgs?.length ? q.imgs : undefined; n.ts = Date.now(); U.ink = []; U.ih = null; save(); render(); }
    else gotoPg(n, Math.min(at, n.pgs.length - 1), true);
    n.body = bodyOf(n, n.pgs ? n.pgs[n.pi].tx : txOf(n.html));
    toast('Page deleted', () => { if (!n.pgs) { n.pgs = [{}]; n.pi = 0; } stash(n); n.pgs.splice(at, 0, gone); if (at <= n.pi) n.pi++; gotoPg(n, at); });
  }
});
document.addEventListener('mousedown', e => { if (e.target.closest('.ntdock [data-act=cmd],.ntdock [data-act=todo],.nthead [data-act=cmd]')) e.preventDefault(); });
document.addEventListener('input', e => { if (e.target.dataset.pw) { document.querySelectorAll('[data-pw]').forEach(r => r.value = e.target.value); const v = $('#pwv'); if (v) v.textContent = e.target.value; if (U.pop === 'pen') popRefresh(); } });

/* ---- review: Now-Brief look ---- */
const rvScore = d => { const days = d.ks.filter(k => k <= today).length || 1, g = d.goals.reduce((a, b) => a + b, 0) * days / d.ks.length, f = g ? Math.min(1, d.fm / g) : 0, s = d.tot ? d.dn / d.tot : f; return Math.round((s * .5 + f * .5) * 100); };
const mascot = `<svg viewBox="0 0 100 100" class="mas"><defs><radialGradient id="mg" cx=".35" cy=".3"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#2f8cf0"/></radialGradient></defs><path d="M50 7c9 0 12 6 19 8 9 2 17 8 15 18 6 4 8 10 7 17 5 5 5 14-2 19-1 9-9 15-17 14-6 6-14 6-19 3-6 3-13 3-19-3-9 1-16-5-17-14-7-5-7-14-2-19-1-7 1-13 7-17-2-10 6-16 15-18 7-2 10-8 18-8z" fill="url(#mg)"/><ellipse cx="40" cy="48" rx="3" ry="4.5" fill="#12305a"/><ellipse cx="60" cy="48" rx="3" ry="4.5" fill="#12305a"/><path d="M44 58q6 5 12 0" fill="none" stroke="#12305a" stroke-width="3" stroke-linecap="round"/></svg>`;
const bfOut = el => new Promise(ok => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !el.children.length) return ok();
  [...el.children].forEach((c, i) => c.style.setProperty('--i', i)); el.classList.remove('bf-in'); el.classList.add('bf-out');
  setTimeout(ok, 230 + el.children.length * 30);
});
async function briefLoad(force) {
  const d = rvData(), key = `${d.m}:${d.a}`; S.briefs ||= {}; let el = $('#bf'); if (!el) return;
  const c = S.briefs[key]; if (c && !force) return bfDraw(c.d, c.ts);
  if (force) { await bfOut(el); if (!(el = $('#bf'))) return; }
  const lb = localBrief(d); bfDraw(lb, 0, true);
  try {
    const r = await gem(`You are a friendly study coach. Review this student's ${d.m} (${d.a} to ${d.b}). Data: ${JSON.stringify({sessionsPlanned:d.tot, sessionsDone:d.dn, missed:d.miss, focusMinutes:d.fm, dailyGoalsMet:d.met, notesWritten:d.notes, streakDays:d.streak, bySubject:d.sub, upcomingExams:d.exams.slice(0, 4).map(e => ({name:e.name, subject:e.subj, inDays:Math.round((P(e.date) - P(today)) / 864e5)}))})}. Return JSON {"headline":max 5 words,"summary":2 warm sentences,"wins":[up to 3 short strings],"watch":[up to 3 short strings],"recs":[up to 3 {"title":string,"why":one sentence,"action":"focus"|"session"|"note"|"none"}]}.`);
    r.recs = (r.recs || []).slice(0, 3); S.briefs[key] = {d:r, ts:Date.now()}; save(); if (U.view === 'review' && key === `${U.rv.m}:${rvData().a}`) bfDraw(r, Date.now(), false, true);
  } catch (e) { bfDraw(lb, 0, false, force); toast(e.message === 'nokey' ? 'Add a Gemini key' : 'AI: ' + e.message); }
}
function bfDraw(b, ts, busy, anim) {
  const el = $('#bf'); if (!el) return; const d = rvData(), {m, o} = U.rv, sc = rvScore(d); U.rv.o = o - 1; const pv = rvScore(rvData()); U.rv.o = o; const dl = sc - pv;
  const nm = {day: 'day', week: 'week', month: 'month'}[m], ex = d.exams[0], exd = ex ? Math.round((P(ex.date) - P(today)) / 864e5) : 0;
  const li = (a, i) => a.length ? a.map(x => `<div class="nli">${ic(i)}<span>${esc(x)}</span></div>`).join('') : '<p class="nmu">Nothing here yet.</p>';
  const lvl = sc >= 80 ? 'Locked in' : sc >= 55 ? 'On track' : sc >= 25 ? 'Warming up' : 'Fresh start';
  el.classList.remove('bf-out', 'bf-in'); el.style.transition = 'opacity .25s'; el.style.opacity = busy ? '.55' : '';
  el.innerHTML = `<section class="nbc hero"><div class="nbrow"><span class="nbtag">${ic('sparkles')} ${b.local ? 'Smart summary' : 'AI brief'}</span><small>${busy ? 'Asking AI…' : ts ? new Date(ts).toLocaleTimeString([], {hour: 'numeric', minute: '2-digit'}) : ''}</small><button type="button" class="ib" data-act="bfrefresh" aria-label="Refresh">${ic('refresh')}</button></div><h2>${esc(b.headline)}</h2><p>${esc(b.summary)}</p><hr><small>Focus time this ${nm}</small><b>${fm(d.fm)} · goal met ${d.met}×</b>${ex ? `<small>Don't miss your exam</small><b>${esc(ex.name)} ${exd ? 'in ' + exd + ' day' + (exd > 1 ? 's' : '') : 'is today'}</b>` : ''}</section>
  <p class="nbs">Here's your <a>study score</a> for this ${nm}.</p>
  <section class="nbc score"><div class="nbrow top"><div><div class="big">${sc}<small>${dl ? (dl > 0 ? '▲' : '▼') + Math.abs(dl) : '–'}</small></div><span class="nmu">Study score</span></div>${mascot}</div><h3>${lvl}</h3><p>${d.dn} of ${d.tot} sessions done, ${d.notes} new note${d.notes === 1 ? '' : 's'}${d.streak > 1 ? `, ${d.streak}-day streak` : ''}.</p>${d.ks.length > 1 ? `<div class="bars ${d.ks.length > 8 ? 'thin' : ''}">${d.ks.map((k, i) => `<i title="${short(k)}: ${d.foc[i]}/${d.goals[i]} min" class="${d.foc[i] >= d.goals[i] ? 'met' : ''} ${k > today ? 'fut' : ''}" style="--h:${Math.max(4, Math.min(100, d.foc[i] / d.goals[i] * 100))}%"></i>`).join('')}</div>` : ''}</section>
  <p class="nbs">Here's what <a>stood out</a>.</p>
  <section class="nbc lav"><h3>${ic('circleCheck')} Highlights</h3>${li(b.wins || [], 'check')}<h3>${ic('alert')} Watch out</h3>${li(b.watch || [], 'alert')}</section>
  <p class="nbs">Here's what to <a>do next</a>.</p>
  <section class="nbc grn">${(b.recs || []).map(r => `<div class="nrec"><b>${esc(r.title)}</b><span class="nmu">${esc(r.why)}</span>${REC[r.action] ? `<button type="button" class="nbtn" data-act="recact" data-a="${r.action}">${REC[r.action]}</button>` : ''}</div>`).join('') || '<p class="nmu">You are all caught up.</p>'}</section>
  ${Object.keys(d.sub).length ? `<p class="nbs">By <a>subject</a>.</p><section class="nbc score">${Object.entries(d.sub).map(([s, v]) => `<div class="row" style="margin:8px 0">${icon(s)}<div class="tx" style="cursor:default"><b>${esc(s)}</b> <small>${v.d}/${v.t} done</small><div class="bar"><i style="width:${v.d / v.t * 100}%"></i></div></div></div>`).join('')}</section>` : ''}`;
  if (anim && !busy) {
    const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    [...el.children].forEach((c, i) => c.style.setProperty('--i', i)); void el.offsetWidth; el.classList.add('bf-in');
    setTimeout(() => el.classList.remove('bf-in'), 700 + el.children.length * 70);
    requestAnimationFrame(() => el.firstElementChild?.scrollIntoView({behavior: rm ? 'auto' : 'smooth', block: 'nearest'}));
  }
}
views.review = () => {
  const d = rvData(), {m, o} = U.rv, lab = m === 'day' ? (o === 0 ? 'Today' : short(d.a)) : m === 'week' ? `${short(d.a)} – ${short(d.b)}` : `${MO[P(d.a).getMonth()]} ${P(d.a).getFullYear()}`;
  return `<div class="nbr"><div class="head"><span></span><div class="hr">${themeBtn()}</div></div><h1>${m[0].toUpperCase() + m.slice(1)}ly brief</h1><p class="nbsub">Start your ${m} with this briefing.</p>
  <div class="nbnav"><button class="ib" data-act="rvshift" data-n="-1" aria-label="Previous">${ic('chevL')}</button><b>${lab}</b><button class="ib" data-act="rvshift" data-n="1" aria-label="Next">${ic('chevR')}</button></div>
  <div class="seg">${['day', 'week', 'month'].map(x => `<button data-act="rvmode" data-m="${x}" class="${m === x ? 'on' : ''}">${x[0].toUpperCase() + x.slice(1)}</button>`).join('')}</div><div id="bf"></div></div>`;
};


/* ===== v8 ===== */
Object.assign(IC, {nfc:'<path d="M6 8.5a5 5 0 0 1 0 7M10 6a9 9 0 0 1 0 12M14 3.5a13 13 0 0 1 0 17"/>', expand:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>', move:'<path d="m5 9-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>', minus:'<path d="M5 12h14"/>'});
/* AI: provider fallback + retry */
const AIMODELS = [
  ['gemini-3.8-flash', 'Gemini 3.8 Flash (default, general-purpose)'],
  ['gemini-3.5-flash-lite', 'Gemini 3.5 Flash-Lite (fastest, ~500/day)'],
  ['gemini-3.6-flash', 'Gemini 3.6 Flash (~20/day)'],
  ['gemini-3.1-flash-lite', 'Gemini 3.1 Flash-Lite (older stable)'],
  ['gemini-2.5-flash', 'Gemini 2.5 Flash (phasing out)'],
  ['gemini-2.5-flash-lite', 'Gemini 2.5 Flash-Lite (phasing out)'],
  ['gemini-2.5-pro', 'Gemini 2.5 Pro (deprecated, routes to 3.8 Flash Dec 1, 2026)'],
  ['gemma-4', 'Gemma 4 (open-weight, ~14,400/day)']
];
const AIM = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemma-4'], sleep = ms => new Promise(r => setTimeout(r, ms));
const resolveM = m => m === 'gemini-2.5-pro' && Date.now() >= Date.UTC(2026, 11, 1) ? 'gemini-3.8-flash' : m;
const gemBody = (m, prompt) => /^gemma/i.test(m)
  ? {contents:[{parts:[{text:prompt + '\n\nReply with one valid JSON object only. No markdown, no commentary.'}]}]}
  : {contents:[{parts:[{text:prompt}]}], generationConfig:{responseMimeType:'application/json'}};
const bad = (m, retry) => Object.assign(Error(m), {retry});
const parseJ = t => {
  const s = String(t).replace(/^\s*```(?:json)?|```\s*$/g, '').trim();
  try { return JSON.parse(s); } catch {}
  const a = s.search(/[{[]/), z = Math.max(s.lastIndexOf('}'), s.lastIndexOf(']'));
  if (a >= 0 && z > a) { try { return JSON.parse(s.slice(a, z + 1)); } catch {} }
  throw bad('AI returned an unreadable answer', 1);
};
async function gemCall(m, prompt) {
  const r = await (AI.key
    ? fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {method:'POST', headers:{'Content-Type':'application/json', 'x-goog-api-key':AI.key}, body:JSON.stringify(gemBody(m, prompt))})
    : fetch('/api/ai', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({model:m, body:gemBody(m, prompt)})})).catch(() => { throw bad('Network error', 1); });
  const d = await r.json().catch(() => ({})); if (!r.ok) throw bad(d.error?.message || 'Request failed (' + r.status + ')', /per ?day|daily/i.test(d.error?.message || '') ? 0 : [429, 500, 502, 503, 504].includes(r.status) || /demand|overload|quota/i.test(d.error?.message || ''));
  return parseJ((d.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join(''));
}
async function groqCall(prompt) {
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {method:'POST', headers:{'Content-Type':'application/json', Authorization:'Bearer ' + AI.gkey}, body:JSON.stringify({model:AI.gmodel || 'llama-3.3-70b-versatile', response_format:{type:'json_object'}, messages:[{role:'system', content:'Reply with one valid JSON object only.'}, {role:'user', content:prompt}]})}).catch(() => { throw bad('Network error', 1); });
  const d = await r.json().catch(() => ({})); if (!r.ok) throw bad(d.error?.message || 'Request failed (' + r.status + ')', [429, 500, 502, 503].includes(r.status));
  return parseJ(d.choices?.[0]?.message?.content);
}
async function gem(prompt) {
  const order = [AI.prov === 'groq' ? 'groq' : 'gemini']; order.push(order[0] === 'groq' ? 'gemini' : 'groq');
  const has = p => p === 'groq' ? AI.gkey : true, tries = order.filter(has); if (!tries.length) throw Error('nokey'); let last;
  for (const p of tries) for (const m of p === 'groq' ? [0] : [...new Set([AI.model, ...AIM].filter(Boolean).map(resolveM))]) for (let t = 0; t < 2; t++) {
    try { return p === 'groq' ? await groqCall(prompt) : await gemCall(m, prompt); } catch (e) { last = e; if (!e.retry) break; await sleep(700 * (t + 1)); }
  }
  throw Error(/demand|overload|quota|Network|unreadable/i.test(last.message) ? 'The AI is busy right now. Wait a few seconds and retry, or add your own key under Profile → Use my own AI key.' : last.message);
}
A.aiset = () => sheet(`<h3>Use my own AI key</h3><p class="muted">Studity's built-in AI works without a key. Only add your own if it stops working or hits its limit. Keys stay in this browser.</p><label>Preferred provider</label><select name="p"><option value="gemini" ${AI.prov !== 'groq' ? 'selected' : ''}>Google Gemini</option><option value="groq" ${AI.prov === 'groq' ? 'selected' : ''}>Groq (free, very fast)</option></select><label>Gemini model</label><select name="m">${AIMODELS.map(([id, l]) => `<option value="${id}" ${(AI.model || AIM[0]) === id ? 'selected' : ''}>${l}</option>`).join('')}</select><label>Gemini API key (blank = built-in)</label><input type="password" name="k" value="${esc(AI.key || '')}" placeholder="AIza…"><label>Groq API key (console.groq.com)</label><input type="password" name="g" value="${esc(AI.gkey || '')}" placeholder="gsk_…"><div class="g2" style="margin-top:12px">${cancelBtn}<button class="btn">Save</button></div>`, f => { AI.key = f.get('k').trim(); AI.gkey = f.get('g').trim(); AI.prov = f.get('p'); AI.model = f.get('m') || AIM[0]; localStorage.setItem('studyfm.ai', JSON.stringify(AI)); closeSheet(); toast('AI settings saved'); });
/* favicon follows the ball */
let favM = '';
const favSvg = m => {
  const M = MOODS[m], b = {...D, ...M.b}, c = M.c, k = '#2a0726', ey = Math.max(.35, b.ey);
  const eyes = [11.5, 20.5].map(x => `<ellipse cx="${x}" cy="15" rx="3.5" ry="${(4.2 * ey).toFixed(2)}" fill="#fff"/><circle cx="${x}" cy="15.3" r="2.2" fill="${k}"/><circle cx="${x - .7}" cy="14.4" r="1" fill="#fff"/>`).join('');
  const brow = (x, s) => `<rect x="-3.2" y="-.8" width="6.4" height="1.6" rx=".8" fill="${k}" opacity=".75" transform="translate(${x} ${9.8 + b.by * .16}) rotate(${s * b.bt})"/>`;
  const my = 21.6, mo = `M11.5 ${my}Q16 ${my + b.cu * .3} 20.5 ${my}Q16 ${my + b.cl * .3} 11.5 ${my}Z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><radialGradient id="g" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${sh(c, .4)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${sh(c, -.38)}"/></radialGradient></defs><circle cx="16" cy="16" r="15" fill="url(#g)"/><ellipse cx="6.8" cy="20.5" rx="2.6" ry="1.7" fill="#ff7aa8" opacity="${b.bl}"/><ellipse cx="25.2" cy="20.5" rx="2.6" ry="1.7" fill="#ff7aa8" opacity="${b.bl}"/>${eyes}${brow(11.5, 1)}${brow(20.5, -1)}<path d="${mo}" fill="${k}" stroke="${k}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
};
function setFav(m) {
  if (m === favM || !MOODS[m]) return; favM = m;
  const svg = favSvg(m);
  $('#fav').href = 'data:image/svg+xml,' + encodeURIComponent(svg);
}
/* floating images */
const plStyle = n => pageStyle(n).replace(/background-image:.*$/, 'background-image:none;');
const pzT = n => { const z = n.pz ||= {x:0, y:0, k:1}; return `translate(${z.x}px,${z.y}px) scale(${z.k})`; };
const imgsHtml = (n, ex) => `<div class="imgs">${(n.imgs || []).map(o => `<div class="fi ${o.z === 'back' ? 'back' : 'front'} ${!ex && U.nm === 'img' && U.si === o.id ? 'sel' : ''}" data-i="${o.id}" style="left:${o.x * 100}%;top:${o.y}px;width:${o.w * 100}%"><img src="${o.src}" alt="" draggable="false">${ex ? '' : '<i class="rz"></i>'}</div>`).join('')}</div>`;
const imgBar = () => `${ib('img', 'plus', 'Add image')}${ib('imgz', 'layers', 'Send behind text / bring to front')}${ib('imgdel', 'trash', 'Delete image')}<small class="hint">Drag to move, pull the corner to resize</small>`;
function fitImgs() { const pg = $('.page'); if (!pg) return; pg.querySelectorAll('.fi img').forEach(i => i.complete || i.addEventListener('load', fitImgs, {once:true})); if (pg.classList.contains('pl')) return; let m = 0; pg.querySelectorAll('.fi').forEach(f => m = Math.max(m, f.offsetTop + f.offsetHeight + 30)); pg.style.minHeight = m ? m + 'px' : ''; }
const snapImgs = () => (curN().imgs || []).map(o => ({...o}));
const imgSame = (a, b) => a.length === b.length && a.every((o, i) => { const p = b[i]; return p && o.id === p.id && o.x === p.x && o.y === p.y && o.w === p.w && o.z === p.z && o.src === p.src; });
const ihist = () => { const n = curN(); if (!U.ih || U.ih.id !== n.id) U.ih = {id:n.id, u:[], r:[]}; return U.ih; };
const imgPush = (s = snapImgs()) => { const h = ihist(); h.u.push(s); if (h.u.length > 50) h.u.shift(); h.r = []; };
function imgUndo(redo) {
  if (U.nm !== 'img') return false;
  const n = curN(), h = ihist(), from = redo ? h.r : h.u, to = redo ? h.u : h.r, s = from.pop();
  if (!s) { toast(redo ? 'Nothing to redo' : 'Nothing to undo'); return true; }
  to.push(snapImgs()); n.imgs = s; if (!s.some(o => o.id === U.si)) U.si = null; n.ts = Date.now(); save(); render(); return true;
}
document.addEventListener('keydown', e => {
  if (U.view !== 'note' || U.nm !== 'img' || !(e.ctrlKey || e.metaKey) || e.altKey || e.target.matches?.('input,textarea,select,[contenteditable=true]')) return;
  const k = e.key.toLowerCase(); if (k !== 'z' && k !== 'y') return;
  e.preventDefault(); imgUndo(k === 'y' || e.shiftKey);
});
function addImg(src) {
  const n = curN(), im = new Image(); im.onload = () => {
    const pg = $('.page'), w = $('#world'), z = n.pz || {x:0, y:0, k:1}; n.imgs ||= [];
    const y = w ? (pg.clientHeight / 2 - z.y) / z.k - 100 : Math.max(10, -pg.getBoundingClientRect().top + 70), x = w ? ((pg.clientWidth / 2 - z.x) / z.k - 300) / w.offsetWidth : .08;
    const o = {id:nid(), src, x:Math.max(0, x), y:Math.max(0, y), w:w ? .12 : .5, r:im.height / im.width, z:'front'}; imgPush(); n.imgs.push(o); U.si = o.id; U.nm = 'img'; n.ts = Date.now(); save(); render(); toast('Drag to move, pull the corner to resize');
  }; im.src = src;
}
document.addEventListener('pointerdown', e => {
  if (U.nm !== 'img') return; const fi = e.target.closest('.fi'), cont = $('.imgs'); if (!cont) return;
  if (!fi) { if (e.target.closest('.page')) { U.si = null; document.querySelectorAll('.fi.sel').forEach(f => f.classList.remove('sel')); } return; }
  e.preventDefault(); U.si = +fi.dataset.i; document.querySelectorAll('.fi').forEach(f => f.classList.toggle('sel', f === fi));
  const n = curN(), o = n.imgs.find(i => i.id === U.si), r = cont.getBoundingClientRect(), k = r.width / cont.offsetWidth || 1, rz = e.target.closest('.rz'), sx = e.clientX, sy = e.clientY, ox = o.x, oy = o.y, ow = o.w, h0 = snapImgs();
  const mv = ev => { const dx = ev.clientX - sx, dy = ev.clientY - sy; if (rz) o.w = Math.max(.04, Math.min(3, ow + dx / r.width)); else { o.x = ox + dx / r.width; o.y = Math.max(0, oy + dy / k); } fi.style.left = o.x * 100 + '%'; fi.style.top = o.y + 'px'; fi.style.width = o.w * 100 + '%'; };
  const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (!imgSame(h0, n.imgs || [])) imgPush(h0); n.ts = Date.now(); save(); fitImgs(); };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
});
Object.assign(A, {
  imgz: () => { const o = curN().imgs?.find(i => i.id === U.si); if (!o) return toast('Tap an image first'); imgPush(); o.z = o.z === 'back' ? 'front' : 'back'; save(); toast(o.z === 'back' ? 'Image sent behind text' : 'Image in front'); document.querySelector('.fi.sel')?.classList.toggle('back', o.z === 'back'); document.querySelector('.fi.sel')?.classList.toggle('front', o.z !== 'back'); },
  imgdel: () => { const n = curN(); if (!n.imgs?.some(i => i.id === U.si)) return toast('Tap an image first'); imgPush(); n.imgs = n.imgs.filter(i => i.id !== U.si); U.si = null; save(); render(); },
  pageless: () => { const n = curN(); n.pageless = !n.pageless; n.pz ||= {x:0, y:0, k:1}; save(); render(); toast(n.pageless ? (pgCount(n) > 1 ? 'Canvas shows the current page only. ' : '') + 'Pinch, Ctrl+scroll or use + / − to zoom. Esc exits' : 'Page mode'); },
  zoom: d => { const n = curN(), z = n.pz, pg = $('.page'), k2 = +d.d === 0 ? 1 : Math.max(.15, Math.min(5, z.k * (+d.d > 0 ? 1.25 : .8))), cx = pg.clientWidth / 2, cy = pg.clientHeight / 2; if (+d.d === 0) { z.x = z.y = 0; } else { z.x = cx - (cx - z.x) * k2 / z.k; z.y = cy - (cy - z.y) * k2 / z.k; } z.k = k2; $('#world').style.transform = pzT(n); save(); }
});
/* delete one imported PDF page: tap the x in its top-right corner (drawn by CSS, so it never ends up in the saved note) */
function delPdfPage(el) {
  const e = ed(), before = e.innerHTML, i = [...e.querySelectorAll('.pdfpg')].indexOf(el) + 1;
  el.remove(); if (!e.textContent.trim() && !e.querySelector('img,.pdfpg,input')) e.innerHTML = '<p><br></p>';
  e.dispatchEvent(new Event('input', {bubbles:true}));
  toast('PDF page ' + i + ' removed', () => { e.innerHTML = before; e.dispatchEvent(new Event('input', {bubbles:true})); });
}
document.addEventListener('click', e => {
  const pg = e.target.closest?.('#nb .pdfpg'); if (!pg || U.nm === 'draw' || U.nm === 'img') return;
  const r = pg.getBoundingClientRect(), k = r.width / pg.offsetWidth || 1;
  if (e.clientX >= r.right - 46 * k && e.clientY <= r.top + 46 * k) delPdfPage(pg);
});
/* pageless pan / zoom */
function plInit() {
  const w = $('#world'); if (!w) return; const n = curN(), pg = $('.page'), z = n.pz ||= {x:0, y:0, k:1}, ps = new Map(); let g = null, pan = null; U.gest = 0;
  const ap = () => w.style.transform = pzT(n), cl = k => Math.max(.15, Math.min(5, k));
  pg.addEventListener('wheel', e => { e.preventDefault(); const r = pg.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top; if (e.ctrlKey || e.metaKey) { const k2 = cl(z.k * Math.exp(-e.deltaY * .01)); z.x = mx - (mx - z.x) * k2 / z.k; z.y = my - (my - z.y) * k2 / z.k; z.k = k2; } else { z.x -= e.deltaX; z.y -= e.deltaY; } ap(); }, {passive:false});
  pg.addEventListener('pointerdown', e => { ps.set(e.pointerId, [e.clientX, e.clientY]);
    if (ps.size === 2) { U.gest = 1; const [a, b] = [...ps.values()]; g = {d:Math.hypot(a[0] - b[0], a[1] - b[1]), k:z.k, c:[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], x:z.x, y:z.y}; pan = null; }
    else if (U.nm !== 'draw' && U.nm !== 'img' && !e.target.closest('#nb,.zc')) pan = {sx:e.clientX, sy:e.clientY, x:z.x, y:z.y}; }, true);
  pg.addEventListener('pointermove', e => { if (!ps.has(e.pointerId)) return; ps.set(e.pointerId, [e.clientX, e.clientY]);
    if (ps.size === 2 && g) { const [a, b] = [...ps.values()], r = pg.getBoundingClientRect(), k2 = cl(g.k * Math.hypot(a[0] - b[0], a[1] - b[1]) / g.d), c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], wx = (g.c[0] - r.left - g.x) / g.k, wy = (g.c[1] - r.top - g.y) / g.k; z.k = k2; z.x = c[0] - r.left - wx * k2; z.y = c[1] - r.top - wy * k2; ap(); }
    else if (pan) { z.x = pan.x + e.clientX - pan.sx; z.y = pan.y + e.clientY - pan.sy; ap(); } }, true);
  const end = e => { ps.delete(e.pointerId); if (ps.size < 2) { g = null; setTimeout(() => U.gest = 0, 80); } pan = null; save(); };
  pg.addEventListener('pointerup', end, true); pg.addEventListener('pointercancel', end, true);
}
async function worldCanvas() {
  const n = curN(), cv = $('#ink'), nb = ed(), cs = getComputedStyle($('.page')), W = cv.width, H = cv.height, load = loadImg;
  const ims = await Promise.all((n.imgs || []).map(async o => ({o, im:await load(o.src)}))), d = cv.getContext('2d').getImageData(0, 0, W, H).data;
  let x0 = W, y0 = H, x1 = 0, y1 = 0; for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const rs = [[nb.offsetLeft, nb.offsetTop, nb.offsetWidth, nb.offsetHeight]]; if (x1 >= x0) rs.push([x0, y0, x1 - x0, y1 - y0]); ims.forEach(({o, im}) => im && rs.push([o.x * W, o.y, o.w * W, o.w * W * im.height / im.width]));
  const nbr = nb.getBoundingClientRect(), kz = nbr.width / nb.offsetWidth || 1, pdf = await Promise.all([...nb.querySelectorAll('.pdfpg img')].map(async im => { const r = im.getBoundingClientRect(); return {im:await load(im.currentSrc || im.src), x:nb.offsetLeft + (r.left - nbr.left) / kz, y:nb.offsetTop + (r.top - nbr.top) / kz, w:r.width / kz, h:r.height / kz}; })); pdf.forEach(p => p.im && rs.push([p.x, p.y, p.w, p.h]));
  const bx = Math.max(0, Math.min(...rs.map(r => r[0])) - 48), by = Math.max(0, Math.min(...rs.map(r => r[1])) - 48), bw = Math.min(W, Math.max(...rs.map(r => r[0] + r[2])) + 48) - bx, bh = Math.min(H, Math.max(...rs.map(r => r[1] + r[3])) + 48) - by;
  const sc = Math.min(2, 7000 / Math.max(bw, bh)), o = document.createElement('canvas'); o.width = bw * sc; o.height = bh * sc; const c = o.getContext('2d'); c.scale(sc, sc);
  c.fillStyle = cs.backgroundColor; c.fillRect(0, 0, bw, bh); c.strokeStyle = cs.color; c.fillStyle = cs.color; c.globalAlpha = .18;
  const pt = n.pat || 'blank', st = pt === 'lines' ? 28 : 24; if (pt !== 'blank') for (let y = Math.ceil(by / st) * st; y < by + bh; y += st) { if (pt === 'lines' || pt === 'grid') { c.beginPath(); c.moveTo(0, y - by); c.lineTo(bw, y - by); c.stroke(); } if (pt !== 'lines') for (let x = Math.ceil(bx / st) * st; x < bx + bw; x += st) pt === 'grid' ? (c.beginPath(), c.moveTo(x - bx, 0), c.lineTo(x - bx, bh), c.stroke()) : c.fillRect(x - bx - 1, y - by - 1, 2, 2); }
  c.globalAlpha = 1; const put = z => ims.filter(({o}) => (o.z === 'back') === z).forEach(({o, im}) => im && c.drawImage(im, o.x * W - bx, o.y - by, o.w * W, o.w * W * im.height / im.width)); put(true);
  const ti = await textLayer(nb, nb.offsetWidth, nb.offsetHeight);
  pdf.forEach(p => p.im && c.drawImage(p.im, p.x - bx, p.y - by, p.w, p.h)); ti && c.drawImage(ti, nb.offsetLeft - bx, nb.offsetTop - by); put(false); c.drawImage(cv, bx, by, bw, bh, 0, 0, bw, bh);
  o._w = bw; o._h = bh; return o;
}

/* ---- PDF download: every page is drawn onto a canvas, saved as a JPEG and wrapped in a small hand-written PDF file. No print dialog. ---- */
function loadImg(src) { return new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; }); }
const expCss = ac => `.x,.x *{box-sizing:border-box;margin:0}.x h2{font-size:18px;font-weight:800;margin:10px 0 6px;color:${ac}}.x p{margin:0 0 6px}.x ul,.x ol{padding-left:22px;margin:6px 0}.x img{max-width:100%;border-radius:8px;margin:6px 0;display:block}.x .pdfpg{margin:0 0 10px;border-radius:6px;overflow:hidden}.x .pdfpg img{width:100%;margin:0;border-radius:0}.x input[type=checkbox]{width:15px;height:15px;vertical-align:-2px}.x [style*=background]{color:#450C3F}`;
const xStyle = (cs, w) => `.x{width:${w}px;font-family:${cs.fontFamily};font-size:${cs.fontSize};font-weight:${cs.fontWeight};line-height:${cs.lineHeight};color:${cs.color};padding:${cs.padding};overflow-wrap:anywhere}`;
/* the note text as a transparent image (an SVG foreignObject), styled like the editor */
async function textLayer(el, w, h) {
  const cs = getComputedStyle(el), cl = el.cloneNode(true), box = el.querySelectorAll('input[type=checkbox]');
  cl.querySelectorAll('input[type=checkbox]').forEach((b, i) => b.toggleAttribute('checked', !!box[i]?.checked));
  cl.querySelectorAll('.pdfpg img').forEach(i => i.style.visibility = 'hidden');
  const xs = new XMLSerializer(), inner = [...cl.childNodes].map(c => xs.serializeToString(c)).join('');
  const ac = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#B9D175';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml"><style>${expCss(ac)}${xStyle(cs, w)}</style><div class="x">${inner}</div></div></foreignObject></svg>`;
  return loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));   // a data: URL keeps the canvas exportable (blob: URLs taint it)
}
function paintPat(c, pat, W, H, col) {
  if (!pat || pat === 'blank') return;
  c.save(); c.globalAlpha = .2; c.fillStyle = col;
  if (pat === 'lines') for (let y = 41; y < H; y += 28) c.fillRect(0, y, W, 1);
  else if (pat === 'grid') { for (let y = 0; y < H; y += 24) c.fillRect(0, y, W, 1); for (let x = 0; x < W; x += 24) c.fillRect(x, 0, 1, H); }
  else for (let y = 12; y < H; y += 24) for (let x = 12; x < W; x += 24) { c.beginPath(); c.arc(x, y, 1.3, 0, 7); c.fill(); }
  c.restore();
}
const clipTxt = (c, t, m) => { let r = t; while (r.length > 1 && c.measureText(r).width > m) r = r.slice(0, -1); return r === t ? t : r.trimEnd() + '…'; };
/* one note page -> canvas. `band` = height of the title strip drawn above the page (first page only) */
async function pageCanvas(n, p, W, band) {
  const pgCs = getComputedStyle($('.page')), liveCs = getComputedStyle(ed()), ac = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#B9D175';
  const host = document.createElement('div'); host.style.cssText = `position:fixed;left:-99999px;top:0;width:${W}px;visibility:hidden;pointer-events:none`;
  host.innerHTML = `<style>${expCss(ac)}${xStyle(liveCs, W)}</style><div class="x">${p.html || ''}</div>`; document.body.append(host);
  try {
    const x = host.querySelector('.x'); await Promise.all([...x.querySelectorAll('img')].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
    const nbH = Math.ceil(x.offsetHeight), xr = x.getBoundingClientRect(), pdfs = [...x.querySelectorAll('.pdfpg img')].map(im => { const r = im.getBoundingClientRect(); return {im, x:r.left - xr.left, y:r.top - xr.top, w:r.width, h:r.height}; });
    const [ims, ink] = await Promise.all([Promise.all((p.imgs || []).map(async o => ({o, im:await loadImg(o.src)}))), p.ink ? loadImg(p.ink) : null]);
    let H = Math.max(Math.round(W * 1.414), nbH); ims.forEach(({o, im}) => im && (H = Math.max(H, o.y + o.w * W * im.height / im.width + 30)));
    const is = ink ? W / ink.width : 1; if (ink) H = Math.max(H, ink.height * is); H = Math.ceil(H);
    const tot = H + band, sc = Math.min(2, 16000 / tot), cv = document.createElement('canvas'); cv.width = Math.round(W * sc); cv.height = Math.round(tot * sc);
    const c = cv.getContext('2d'), fg = pgCs.color; c.scale(sc, sc);
    c.fillStyle = pgCs.backgroundColor; c.fillRect(0, 0, W, tot);
    if (band) {
      c.fillStyle = fg; c.textBaseline = 'alphabetic'; c.font = '800 22px Inter,system-ui,sans-serif'; c.fillText(clipTxt(c, n.title || 'Untitled', W - 40), 20, 34);
      c.globalAlpha = .65; c.font = '500 12px Inter,system-ui,sans-serif'; c.fillText(clipTxt(c, `${n.subj || ''}${n.ch ? ' · ' + n.ch : ''} · ${short(iso(new Date(n.ts)))}`, W - 40), 20, 54);
      c.globalAlpha = .2; c.fillRect(20, band - 6, W - 40, 1); c.globalAlpha = 1;
    }
    c.translate(0, band); paintPat(c, n.pat, W, H, fg);
    const put = back => ims.filter(({o}) => (o.z === 'back') === back).forEach(({o, im}) => im && c.drawImage(im, o.x * W, o.y, o.w * W, o.w * W * im.height / im.width));
    put(true); pdfs.forEach(d => c.drawImage(d.im, d.x, d.y, d.w, d.h));
    const ti = await textLayer(x, W, nbH); if (ti) c.drawImage(ti, 0, 0, W, nbH);
    put(false); if (ink) c.drawImage(ink, 0, 0, ink.width * is, ink.height * is);
    return {cv, tot};
  } finally { host.remove(); }
}
/* minimal PDF writer: one JPEG per page */
function pdfBlob(pages) {
  const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
  const put = d => { const u = typeof d === 'string' ? enc.encode(d) : d; parts.push(u); len += u.length; };
  const obj = (id, body, stream) => { offs[id] = len; put(`${id} 0 obj\n${body}`); if (stream) { put('\nstream\n'); put(stream); put('\nendstream'); } put('\nendobj\n'); };
  put('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}] >>`);
  pages.forEach((pg, i) => {
    const id = 3 + i * 3, k = Math.min(.75, 14400 / pg.h), w = +(pg.w * k).toFixed(2), h = +(pg.h * k).toFixed(2), cs = `q ${w} 0 0 ${h} 0 0 cm /Im0 Do Q`;
    obj(id, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Im0 ${id + 2} 0 R >> >> /Contents ${id + 1} 0 R >>`);
    obj(id + 1, `<< /Length ${cs.length} >>`, cs);
    obj(id + 2, `<< /Type /XObject /Subtype /Image /Width ${pg.pw} /Height ${pg.ph} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pg.jpg.length} >>`, pg.jpg);
  });
  const N = 3 + pages.length * 3, at = len; let x = `xref\n0 ${N}\n0000000000 65535 f \n`;
  for (let i = 1; i < N; i++) x += `${String(offs[i]).padStart(10, '0')} 00000 n \n`;
  put(x + `trailer\n<< /Size ${N} /Root 1 0 R >>\nstartxref\n${at}\n%%EOF\n`);
  return new Blob(parts, {type:'application/pdf'});
}
let exporting = false;
async function exportPdf() {
  if (exporting) return; exporting = true; const n = curN(); toast('Creating PDF…');
  try {
    const pages = [], add = async (cv, w, h) => {
      const b = await new Promise(r => cv.toBlob(r, 'image/jpeg', .9)); if (!b) throw Error('jpeg');
      pages.push({jpg:new Uint8Array(await b.arrayBuffer()), pw:cv.width, ph:cv.height, w, h}); cv.width = cv.height = 0;
    };
    if (n.pageless) { const cv = await worldCanvas(); await add(cv, cv._w, cv._h); }
    else { const W = $('.page').clientWidth, list = pagesOf(n); for (let i = 0; i < list.length; i++) { if (list.length > 1) toast(`Creating PDF… page ${i + 1} of ${list.length}`); const r = await pageCanvas(n, list[i], W, i ? 0 : 70); await add(r.cv, W, r.tot); } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(pdfBlob(pages)); a.download = ((n.title || 'note').replace(/[\\/:*?"<>|\x00-\x1f]+/g, '-').trim().slice(0, 80) || 'note') + '.pdf';
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('PDF downloaded');
  } catch (e) { console.error(e); toast('Could not create the PDF'); }
  finally { exporting = false; }
}

const fired = new Set();
setInterval(() => {
  const n = new Date(), nm = n.getHours() * 60 + n.getMinutes();
  onDay(today).forEach(s => { const m = parseInt(s.rem); if (!m || isDone(s, today)) return; const k = s.id + today;
    if (tmin(s.start) - m === nm && !fired.has(k)) { fired.add(k); toast(`${s.title} starts in ${m} min`); } });
}, 20000);
T.subj = S.subjects[0] || '';
render(true);
{ const sid = new URLSearchParams(location.search).get('s');
  if (sid) { history.replaceState(null, '', location.pathname); fetchShare(sid).then(gotCode).catch(e => toast(e.message)); } }
})();