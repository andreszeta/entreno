(() => {
const K = 'entreno-v1', $ = (s) => document.querySelector(s), E = P.E;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const vacio = () => ({ inicio: null, sesiones: [], papel: [], cuerpo: [], rutina: {}, activa: null, respaldo: null, sonido: true });
let S = vacio(), roto = false;
try { const t = localStorage.getItem(K); if (t) S = Object.assign(vacio(), JSON.parse(t)); } catch (e) { roto = true; }
const V = { vista: 'hoy', dia: null, set: null, rb: null, rd: 'lun', rs: null, ex: null, resumen: null };
const hoy = () => L.ymd(new Date()), fmt = L.fmt;
const lee = (t) => { const n = parseFloat(String(t).replace(',', '.')); return isFinite(n) ? n : null; };
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const fecha = (f) => { const [, m, d] = f.split('-'); return `${+d} ${MES[m - 1]}`; };
const un = (ex) => ({ peso: 'kg', lastre: 'kg extra', reps: '', seg: '' }[E[ex].tipo]);
const txtSet = (ex, s) => { const t = E[ex].tipo; return t === 'peso' ? `${s.w ? fmt(s.w) : '—'} kg × ${s.r}` : t === 'lastre' ? (s.w ? `+${fmt(s.w)} kg × ${s.r}` : `${s.r} reps`) : t === 'seg' ? `${s.r} s` : `${s.r} reps`; };
const rango = (i) => `${i.s ?? i.plan} × ${i.lo}-${i.hi}${E[i.ex].tipo === 'seg' ? ' s' : ''}`;

function guarda() {
  if (roto) return false;
  try { localStorage.setItem(K, JSON.stringify(S)); return true; }
  catch (e) { aviso('No se pudo guardar. Haz un respaldo en Datos.', false, 8000); return false; }
}
let tA; function aviso(t, rec, ms = 2800) { const a = $('#aviso'); a.textContent = t; a.className = 'v' + (rec ? ' rec' : ''); clearTimeout(tA); tA = setTimeout(() => (a.className = rec ? 'rec' : ''), ms); }
const sem = () => L.semana(S.inicio, hoy()) || { antes: true, abs: 1, bloque: 1, sem: 1 };
const semTrab = () => { const s = sem(); return s.antes ? { ...s, abs: 1, bloque: 1, sem: 1, descarga: false } : s; };
const items = (b, d) => S.rutina[b + '-' + d] || (d === 'sab' && S.sabFuerte ? P.sabFuerte(b) : P.dias(b)[d]);
const diaHoy = () => ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'][new Date().getDay()];
const nombre = (d) => (d === 'sab' && S.sabFuerte ? 'Glúteo' : P.DIAS[d].t);

/* ---------- sonido, pantalla encendida y reloj ---------- */
let ac, lock;
function audio() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {} }
function pita() {
  if (navigator.vibrate) navigator.vibrate([250, 120, 250]);
  if (!S.sonido || !ac) return;
  [0, .25, .5].forEach((t, i) => { const o = ac.createOscillator(), g = ac.createGain(), z = ac.currentTime + t; o.frequency.value = i === 2 ? 1175 : 880; g.gain.setValueAtTime(.35, z); g.gain.exponentialRampToValueAtTime(.001, z + .2); o.connect(g).connect(ac.destination); o.start(z); o.stop(z + .22); });
}
async function despierta() { try { if (S.activa && document.visibilityState === 'visible') { if (!lock || lock.released) lock = await navigator.wakeLock.request('screen'); } else if (lock) { await lock.release(); lock = null; } } catch (e) {} }
document.addEventListener('visibilitychange', () => { despierta(); tic(); });
function crono(seg, txt) { S.activa.reloj = { fin: Date.now() + seg * 1000, total: seg, txt, son: false }; guarda(); pintaReloj(); }
function pintaReloj() {
  const r = S.activa && S.activa.reloj, c = $('#reloj');
  c.hidden = !r; document.body.classList.toggle('reloj', !!r);
  if (!r) return;
  c.innerHTML = `<div class="b"></div><div class="in"><span class="t" role="timer"></span><span class="crece mut peq">${esc(r.txt)}</span><button data-a="mas">+15 s</button><button data-a="saltar">${r.son ? 'Cerrar' : 'Saltar'}</button></div>`;
  tic();
}
function tic() {
  const r = S.activa && S.activa.reloj; if (!r) return;
  const q = Math.max(0, Math.ceil((r.fin - Date.now()) / 1000)), t = $('#reloj .t'); if (!t) return;
  t.textContent = `${Math.floor(q / 60)}:${String(q % 60).padStart(2, '0')}`;
  $('#reloj .b').style.transform = `scaleX(${Math.min(1, q / r.total)})`;
  $('#reloj').classList.toggle('ya', q === 0);
  if (q === 0 && !r.son) { r.son = true; guarda(); if (Date.now() - r.fin < 5000) pita(); pintaReloj(); }
}
setInterval(tic, 250);

/* ---------- vistas ---------- */
function pinta(arriba) {
  $('#nav').innerHTML = [['hoy', S.activa ? 'Entreno' : 'Hoy'], ['rutina', 'Rutina'], ['progreso', 'Progreso'], ['datos', 'Datos']].map(([v, n]) => `<button data-a="ir" data-v="${v}" ${V.vista === v ? 'aria-current="page"' : ''}>${n}</button>`).join('');
  const x = $('.ejs') ? $('.ejs').scrollLeft : 0;
  $('#app').innerHTML = V.vista === 'hoy' ? (V.resumen ? vResumen() : S.activa ? vEntreno() : vHoy()) : V.vista === 'rutina' ? vRutina() : V.vista === 'progreso' ? vProgreso() : vDatos();
  if ($('.ejs')) { $('.ejs').scrollLeft = x; const s = $('.ej.sel'); if (s && matchMedia('(max-width:759px)').matches) $('.ejs').scrollLeft = s.offsetLeft - 16; }
  if (arriba) scrollTo(0, 0);
  pintaReloj(); graficos();
}
const tira = (s) => `<div class="semanas" role="img" aria-label="Semana ${s.abs} de 18">${[1, 2, 3].map((b) => `<div class="${!s.antes && s.bloque === b ? 'act' : ''}"><div class="ticks">${[1, 2, 3, 4, 5, 6].map((w) => { const n = (b - 1) * 6 + w; return `<i class="${w === 6 ? 's ' : ''}${s.antes ? '' : n < s.abs || s.fin ? 'h' : n === s.abs ? 'a' : ''}"></i>`; }).join('')}</div><span>${P.BLOQUES[b].n}</span></div>`).join('')}</div>`;

function vHoy() {
  const s = sem(), t = semTrab(), dh = diaHoy(), lun = L.lunesDe(hoy());
  const estaSem = S.sesiones.filter((x) => x.fecha >= lun);
  const d = V.dia || (dh === 'dom' ? 'lun' : dh);
  let cab;
  if (!S.inicio) {
    const prox = L.sumaDias(lun, 7);
    cab = `<h1>Tu plan de 18 semanas</h1><p class="mut" style="margin:8px 0 16px">Tres bloques de 6 semanas. La última de cada bloque es suave.</p>
    <div class="fila envuelve"><button class="pri" data-a="inicia" data-f="${prox}">Empezar el lunes ${fecha(prox)}</button><button data-a="inicia" data-f="${lun}">Contar desde esta semana</button></div>
    `;
  } else {
    cab = `<h1>${s.fin ? 'Completaste las 18 semanas' : s.antes ? `Empiezas el lunes ${fecha(S.inicio)}` : `Semana ${s.sem} de 6`}</h1>
    <p class="mut" style="margin-top:6px">${s.antes ? 'Si quieres adelantar un día, puedes entrenar desde ya.' : s.descarga ? 'Semana suave: la mitad de las series y menos peso. Aquí es donde el músculo se recupera.' : `Bloque ${P.BLOQUES[s.bloque].n}. ${P.BLOQUES[s.bloque].d}.`}</p>`;
  }
  const av = [];
  if (!S.papel.length && S.sesiones.length < 5) av.push('<div class="nota ac fila entre envuelve"><p><b>Falta tu historial.</b> Carga el archivo “Historial de papel” para que la app calcule tus pesos.</p><button class="lim" data-a="cargar">Cargarlo</button></div>');
  if (s.fin) av.push(`<div class="nota ac"><p>Mira en Progreso qué ejercicios te funcionaron mejor.</p><button class="lim" data-a="ciclo">Empezar otro ciclo</button></div>`);
  const caen = [...new Set(Object.values(P.dias(t.bloque)).flat().map((i) => i.ex))].filter((x) => L.cae(S, x));
  if (caen.length) av.push(`<div class="nota"><p><b>Descansa más.</b> Bajaste dos sesiones seguidas en ${caen.map((x) => E[x].n.toLowerCase()).join(' y ')}. Duerme bien y quita una serie esta vez.</p></div>`);
  if (L.tercerDia(S, s.abs)) av.push(`<div class="nota ac"><p><b>¿Un tercer día de pierna?</b> Tus básicos no han avanzado y te recuperas bien. El sábado puede ser de glúteo en serio.</p><button class="lim" data-a="tercer" data-v="1">Activarlo</button><button class="lim" data-a="tercer" data-v="0">Ahora no</button></div>`);
  const uc = S.cuerpo[S.cuerpo.length - 1];
  if (!uc || L.num(hoy()) - L.num(uc.fecha) >= 7) av.push(`<div class="nota fila entre envuelve"><p>Toca medirte: peso y cintura, en ayunas.</p><button class="lim" data-a="medir">Anotar</button></div>`);
  const ur = S.respaldo || (S.sesiones[0] && S.sesiones[0].fecha);
  if (ur && L.num(hoy()) - L.num(ur) >= 7 && S.sesiones.some((x) => x.fecha >= ur)) av.push(`<div class="nota fila entre envuelve"><p>Hace una semana o más que no haces respaldo.</p><button class="lim" data-a="respalda">Hacerlo ahora</button></div>`);
  const lista = P.ORDEN.map((k) => { const h = estaSem.some((x) => x.dia === k); return `<button class="dia ${k === d ? 'sel' : ''} ${k === dh ? 'hoy' : ''}" data-a="dia" data-d="${k}" aria-pressed="${k === d}"><span class="nd">${P.DIAS[k].n.slice(0, 3)}</span><span class="crece"><b>${nombre(k)}</b><span class="mut peq">${P.DIAS[k].sub}</span></span>${h ? '<span class="ok peq">Hecho</span>' : ''}</button>`; }).join('');
  const li = items(t.bloque, d);
  const prev = d === 'sab' && !S.sabFuerte
    ? `<h2>Sábado a elección</h2><p class="mut">Descansar también cuenta. Si te sientes bien, elige uno:</p><ul class="lista">${P.SAB.map((o) => `<li class="fila entre"><div><h3>${o.n}</h3><p class="mut peq">${o.d}</p></div><button data-a="${o.min ? 'actividad' : 'empezar'}" data-d="sab" data-id="${o.id}">${o.min ? 'Anotar' : 'Empezar'}</button></li>`).join('')}</ul>`
    : `<div class="fila entre"><h2>${P.DIAS[d].n}: ${nombre(d)}</h2><span class="mut peq">${L.minutos(li.map((i) => ({ ...i, s: L.series(i.s, t.descarga) })))} min</span></div>
      <ul class="lista prev">${li.map((i) => `<li>${fila(i, L.sugerir(S, i, t.descarga), L.series(i.s, t.descarga))}</li>`).join('')}</ul>
      <button class="pri ancho hecho" data-a="empezar" data-d="${d}">Empezar</button>`;
  return `<div class="dos"><section class="pila"><header>${cab}${S.inicio ? tira(s) : ''}</header>${av.join('')}<div>${lista}</div>${dh === 'dom' ? '<p class="mut">Hoy es domingo: descanso.</p>' : ''}</section><section class="caja pila">${prev}</section></div>`;
}

const fila = (i, g, s) => `<span class="crece"><b style="font-weight:600;display:block">${E[i.ex].n}</b><span class="mut peq">${s} ${s === 1 ? 'serie' : 'series'}, rango ${i.lo}-${i.hi}${g.estimado ? ', peso estimado' : ''}</span></span><span class="cifra" style="font-size:20px;font-weight:700">${E[i.ex].tipo === 'peso' && !g.w ? 'Elige el peso' : txtSet(i.ex, g)}</span>`;
const setAct = (en) => { const k = V.set; if (k !== null && en.sets[k]) return k; const i = en.sets.findIndex((s) => !s.done); return i; };
function vEntreno() {
  const a = S.activa, n = a.entradas.length, c = Math.min(a.cur, n), en = a.entradas[c];
  const hechosEj = (x) => x.sets.filter((s) => s.done).length;
  const chips = a.entradas.map((x, i) => { const h = hechosEj(x), f = h === x.sets.length; return `<button class="ej ${i === c ? 'sel' : ''} ${f ? 'fin' : ''}" data-a="ej" data-i="${i}">${E[x.ex].n}<small>${f ? 'Completo' : `${h} de ${x.sets.length} series`}</small></button>`; }).join('')
    + `<button class="ej ${c === n ? 'sel' : ''} ${a.final.hecho ? 'fin' : ''}" data-a="ej" data-i="${n}">Final sorpresa<small>${a.final.hecho ? 'Completo' : Math.round(a.final.seg / 60) + ' minutos'}</small></button>`;
  let cuerpo;
  if (c === n) {
    cuerpo = `<h1>${a.final.n}</h1><p>${a.final.d}</p><p class="mut">${P.DIAS[a.dia].pierna || a.descarga ? 'Hoy es suave, para que te recuperes.' : 'Último esfuerzo y terminas.'}</p>
    <div class="fila envuelve"><button data-a="finCrono">Iniciar ${Math.round(a.final.seg / 60)} min</button><button class="${a.final.hecho ? '' : 'pri'}" data-a="finHecho">${a.final.hecho ? 'Marcar pendiente' : 'Hecho'}</button></div>
    <button class="pri ancho hecho" data-a="terminar">Terminar entrenamiento</button>`;
  } else {
    const e = E[en.ex], k = setAct(en), ult = L.sugerir(S, en, false, a.id).ult;
    const filas = en.sets.map((s, i) => i !== k ? `<button class="sr ${s.done ? 'hecha' : ''}" data-a="set" data-i="${i}"><span>Serie ${i + 1}</span>${s.rec ? '<span class="peq" style="color:var(--ac)">Récord</span>' : ''}<span class="cifra">${s.done ? '✓ ' : ''}${txtSet(en.ex, s)}</span></button>` :
      `<div class="act-s"><div class="fila entre"><h3>Serie ${i + 1} de ${en.sets.length}</h3>${e.tipo === 'seg' ? `<button class="lim" data-a="segCrono" data-s="${s.r}">Cronómetro</button>` : ''}</div><div class="ctrl">
      ${e.tipo === 'peso' || e.tipo === 'lastre' ? paso('w', s.w, e.tipo === 'lastre' ? 'kg extra' : 'kg' + (e.nota ? ' ' + e.nota : '')) : ''}${paso('r', s.r, e.tipo === 'seg' ? 'segundos' : 'repeticiones')}</div>
      <button class="pri ancho hecho" data-a="hecha" data-i="${i}">${s.done ? 'Guardar cambio' : 'Serie hecha'}</button>${s.done ? `<button class="lim" data-a="deshace" data-i="${i}">Marcar como no hecha</button>` : ''}</div>`).join('');
    cuerpo = `<header><h1>${e.n}</h1><p class="mut" style="margin-top:6px">${rango(en)} · descanso ${en.d} s</p></header>
    ${c < 2 && e.tipo === 'peso' && e.tope === 100 && !a.edita && !hechosEj(en) && L.aprox(en.sets[0].w).length ? `<div class="nota"><p><b>Antes, para calentar:</b> ${L.aprox(en.sets[0].w).map((x) => txtSet(en.ex, x)).join(', ')}. No se anotan.</p></div>` : ''}
    ${e.aviso ? `<div class="nota mal">${e.aviso}</div>` : ''}
    <p>${ult ? `<b>Última vez:</b> ${ult.sets.map((x) => txtSet(en.ex, x)).join(', ')}` : ''}${en.msg ? `${ult ? '<br>' : ''}<span class="${en.sube ? 'ok' : 'mut'}">${en.msg}</span>` : ''}</p>
    ${L.cae(S, en.ex) ? '<div class="nota">Bajaste dos sesiones seguidas aquí. Haz una serie menos y descansa más.</div>' : ''}
    <div>${filas}</div>
    ${k === -1 ? `<button class="pri ancho hecho" data-a="ej" data-i="${c + 1}">Siguiente: ${c + 1 < n ? E[a.entradas[c + 1].ex].n : 'final sorpresa'}</button>` : ''}
    <p class="mut peq">${e.tip}</p>
    <div class="fila envuelve"><button data-a="cambiar">Cambiar por…</button><button data-a="masSerie">Agregar serie</button>${en.sets.length > 1 && !en.sets[en.sets.length - 1].done ? '<button data-a="menosSerie">Quitar serie</button>' : ''}</div>`;
  }
  const cal = P.CAL[P.DIAS[a.dia].pierna ? 'pierna' : a.dia];
  return `<div class="fila entre" style="margin-bottom:12px"><div><b>${nombre(a.dia)}</b> <span class="mut peq">${a.edita ? 'Corrigiendo ' + fecha(a.fecha) : a.descarga ? 'semana suave' : ''}</span></div><button class="lim" data-a="terminar">Terminar</button></div>
  <div class="dos entr"><div class="pila"><div class="ejs">${chips}</div>${a.edita || a.entradas.some((x) => hechosEj(x)) ? '' : `<details open><summary>Calentamiento</summary><ul class="peq">${cal.map((x) => `<li>${x}</li>`).join('')}</ul></details>`}</div><section class="pila">${cuerpo}</section></div>`;
}
const paso = (c, v, t) => `<div class="paso"><button data-a="paso" data-c="${c}" data-v="-1" aria-label="Menos ${t}">−</button><div class="val"><input inputmode="decimal" enterkeyhint="done" data-c="${c}" value="${fmt(v)}" aria-label="${t}"><span>${t}</span></div><button data-a="paso" data-c="${c}" data-v="1" aria-label="Más ${t}">+</button></div>`;

function vResumen() {
  const r = V.resumen, s = S.sesiones.find((x) => x.id === r.id); if (!s) { V.resumen = null; return vHoy(); }
  const n = s.entradas.reduce((t, e) => t + e.sets.length, 0), recs = s.entradas.filter((e) => e.sets.some((x) => x.rec));
  const sube = s.entradas.map((e) => ({ e, g: L.sugerir(S, { ex: e.ex, lo: e.lo, hi: e.hi }) })).filter((x) => x.g.sube);
  return `<div class="pila" style="max-width:640px;margin:auto"><h1>Listo por hoy</h1><p>${nombre(s.dia)}: ${n} ${n === 1 ? 'serie' : 'series'} en ${s.min} min.</p>
  ${recs.length ? `<div class="nota ac"><h3>${recs.length === 1 ? 'Un récord' : recs.length + ' récords'}</h3><ul class="lista">${recs.map((e) => `<li class="fila entre"><span>${E[e.ex].n}</span><span class="cifra">${txtSet(e.ex, e.sets.filter((x) => x.rec).pop())}</span></li>`).join('')}</ul></div>` : ''}
  ${sube.length ? `<div class="caja"><h2>La próxima vez subes</h2><ul class="lista">${sube.map((x) => `<li class="fila entre"><span>${E[x.e.ex].n}</span><span class="cifra">${E[x.e.ex].tipo === 'lastre' ? '+' : ''}${fmt(x.g.w)} kg</span></li>`).join('')}</ul></div>` : ''}
  <p class="mut">Ahora come proteína y toma agua. El músculo crece mientras descansas.</p><button class="pri" data-a="cierraRes">Volver al inicio</button></div>`;
}

function vRutina() {
  const t = semTrab(), b = V.rb || t.bloque, d = V.rd, li = items(b, d), m = {};
  const w = V.rs || (b === t.bloque ? t.sem : 1), desc = w === 6, falta = Math.max(0, b === t.bloque ? w - t.sem : w - 1), pasada = b < t.bloque || (b === t.bloque && w < t.sem);
  P.ORDEN.forEach((k) => { if (k !== 'sab' || S.sabFuerte) { const x = L.porMusculo(items(b, k)); for (const q in x) m[q] = (m[q] || 0) + x[q]; } });
  return `<header style="margin-bottom:16px"><h1>Rutina</h1><p class="mut">Tu meta para cada serie, semana por semana. Toca un ejercicio para cambiarlo.</p></header>
  <div class="dos"><section class="pila"><div class="tabs">${[1, 2, 3].map((x) => `<button data-a="rb" data-v="${x}" aria-pressed="${x === b}">${x}. ${P.BLOQUES[x].n}</button>`).join('')}</div>
  <div class="tabs">${P.ORDEN.map((k) => `<button data-a="rd" data-v="${k}" aria-pressed="${k === d}">${P.DIAS[k].n.slice(0, 3)}</button>`).join('')}</div>
  <div class="tabs sems">${[1, 2, 3, 4, 5, 6].map((x) => `<button data-a="rs" data-v="${x}" aria-pressed="${x === w}" aria-label="Semana ${x}">S${x}</button>`).join('')}</div>
  <div class="caja"><h2>${nombre(d)}, semana ${w}</h2><p class="mut peq">${pasada ? 'Esta semana ya pasó. Lo que hiciste está en Progreso.' : desc ? 'Semana suave: mitad de series y menos peso.' : b !== t.bloque ? 'Aproximado, con tu fuerza de hoy. Se ajusta cuando llegues.' : falta ? 'Meta si completas las semanas anteriores.' : 'El mismo peso en todas las series.'}</p><ul class="lista">${li.map((i, k) => `<li style="padding:0"><button class="dia" style="padding-inline:0" data-a="item" data-i="${k}">${pasada ? `<span class="crece"><b>${E[i.ex].n}</b></span><span class="cifra">${rango(i)}</span>` : fila(i, L.meta(S, i, falta, desc), L.series(i.s, desc))}</button></li>`).join('')}</ul>
  <div class="fila envuelve"><button data-a="agregar">Agregar ejercicio</button>${S.rutina[b + '-' + d] ? '<button class="lim" data-a="restaura">Volver a la original</button>' : ''}</div></div></section>
  <section class="caja"><h2>Series por semana</h2><p class="mut peq" style="margin-bottom:10px">Cuando un músculo solo ayuda, la serie cuenta como media.${S.sabFuerte ? '' : ' Sin contar el sábado.'}</p>${barras(m)}
  ${S.sabFuerte ? '<button class="lim" data-a="tercer" data-v="0">Volver al sábado ligero</button>' : ''}</section></div>`;
}
const barras = (m) => { const mx = Math.max(1, ...Object.values(m)); return Object.keys(P.MUSC).map((k) => `<div class="barra"><span>${P.MUSC[k]}</span><span><i style="width:${(m[k] || 0) / mx * 100}%"></i></span><span class="cifra">${fmt(m[k] || 0)}</span></div>`).join(''); };

function vProgreso() {
  const con = Object.keys(E).filter((x) => L.historial(S, x).length);
  if (!V.ex || !con.includes(V.ex)) V.ex = ['hip', 'sentadilla', 'banca'].find((x) => con.includes(x)) || con[0] || null;
  const lun = L.lunesDe(hoy()), m = L.porMusculo(S.sesiones.filter((x) => x.fecha >= lun).flatMap((x) => x.entradas));
  const av = L.avances(S), h = V.ex ? L.historial(S, V.ex) : [], ult = S.sesiones.slice().sort((a, b) => b.id - a.id);
  const c0 = S.cuerpo[0], c1 = S.cuerpo[S.cuerpo.length - 1];
  const dif = (k, u) => { const l = S.cuerpo.filter((x) => x[k]); if (!l.length) return ''; const a = l[0][k], b = l[l.length - 1][k], q = b - a; return `<div><p class="mut peq">${k === 'peso' ? 'Peso' : 'Cintura'}</p><p class="cifra" style="font-size:30px;font-weight:700">${fmt(b)} ${u}</p><p class="mut peq">${l.length > 1 ? `${q > 0 ? '+' : ''}${fmt(q)} ${u} desde el ${fecha(l[0].fecha)}` : fecha(l[0].fecha)}</p></div>`; };
  return `<header style="margin-bottom:16px"><h1>Progreso</h1></header><div class="dos"><section class="pila">
  <div class="caja pila"><h2 style="margin:0">Por ejercicio</h2>${V.ex ? `<select data-ch="ex" aria-label="Ejercicio">${con.map((x) => `<option value="${x}" ${x === V.ex ? 'selected' : ''}>${E[x].n}</option>`).join('')}</select>
  <p class="mut peq">${{ peso: 'Fuerza estimada: lo que podrías levantar una sola vez, calculado con tus series.', lastre: 'Fuerza estimada, contando tu peso corporal.', reps: 'Mejor serie, en repeticiones.', seg: 'Mejor serie, en segundos.' }[E[V.ex].tipo]}</p><div class="graf" data-g="ex"></div>
  <details><summary>Ver todas las sesiones</summary><table><tr><th>Cuándo</th><th>Series</th></tr>${h.slice().reverse().map((x) => `<tr><td>${x.papel ? esc(x.tag) : fecha(x.fecha)}${x.descarga ? ' (suave)' : ''}</td><td>${x.sets.map((z) => txtSet(V.ex, z)).join(', ')}</td></tr>`).join('')}</table></details>` : '<p class="mut">Cuando termines tu primer entrenamiento, aquí verás tu avance.</p>'}</div>
  <div class="caja pila"><div class="fila entre"><h2 style="margin:0">Cuerpo</h2><button data-a="medir">Anotar medida</button></div>${c1 ? `<div class="fila" style="gap:32px;align-items:start">${dif('peso', 'kg')}${dif('cintura', 'cm')}</div>${S.cuerpo.filter((x) => x.cintura).length > 1 ? '<p class="mut peq">Cintura, en cm</p><div class="graf" data-g="cintura"></div>' : ''}${S.cuerpo.filter((x) => x.peso).length > 1 ? '<p class="mut peq">Peso, en kg</p><div class="graf" data-g="peso"></div>' : ''}
  <details><summary>Ver medidas</summary><table><tr><th>Fecha</th><th>Peso</th><th>Cintura</th><th></th></tr>${S.cuerpo.map((x, i) => `<tr><td>${fecha(x.fecha)}</td><td>${x.peso ? fmt(x.peso) : ''}</td><td>${x.cintura ? fmt(x.cintura) : ''}</td><td><button class="lim" data-a="borraMed" data-i="${i}">Borrar</button></td></tr>`).reverse().join('')}</table></details>` : '<p class="mut">Mide tu cintura a la altura del ombligo, en ayunas, una vez por semana. Dice más de la barriga que el peso.</p>'}</div></section>
  <section class="pila"><div class="caja"><h2>Series de esta semana</h2>${barras(m)}</div>
  ${av.length ? `<div class="caja"><h2>Lo que más avanzó</h2><ul class="lista">${av.slice(0, 8).map((x) => `<li class="fila entre"><span>${E[x.ex].n}</span><span class="cifra ${x.pct > 0 ? 'ok' : ''}">${x.pct > 0 ? '+' : ''}${fmt(Math.round(x.pct * 10) / 10)} %</span></li>`).join('')}</ul></div>` : ''}
  <div class="caja"><h2>Entrenamientos</h2>${ult.length ? `<ul class="lista">${ult.slice(0, 40).map((s) => `<li><details><summary><span class="crece">${s.act ? esc(s.act) : nombre(s.dia)}</span><span class="mut peq">${fecha(s.fecha)} · ${s.min} min</span></summary><div class="pila peq" style="padding-left:22px">${s.entradas.map((e) => `<div><b>${E[e.ex].n}</b><br><span class="mut">${e.sets.map((z) => txtSet(e.ex, z)).join(', ')}</span></div>`).join('')}${s.nota ? `<p>${esc(s.nota)}</p>` : ''}<div class="fila">${s.act ? '' : `<button data-a="corrige" data-id="${s.id}">Corregir</button>`}<button class="mal" data-a="borraSes" data-id="${s.id}">Borrar</button></div></div></details></li>`).join('')}</ul>` : '<p class="mut">Todavía no hay entrenamientos guardados.</p>'}</div></section></div>`;
}

function vDatos() {
  const s = sem();
  return `<div class="pila" style="max-width:640px;margin:auto"><h1>Datos</h1>
  <div class="caja pila"><h2 style="margin:0">Respaldo</h2><p>Todo se guarda solo en este equipo. Si borras los datos del navegador o cambias de tablet, se pierde. Guarda un respaldo cada semana.</p><p class="mut">Último respaldo: ${S.respaldo ? fecha(S.respaldo) : 'ninguno'}. El archivo queda en Descargas.</p>
  <button class="pri" data-a="respalda">Guardar respaldo</button><button data-a="cargar">Cargar respaldo o historial de papel</button>${S.papel.length ? `<p class="mut peq">Historial de papel cargado: ${S.papel.length} registros.</p>` : ''}</div>
  <div class="caja pila"><h2 style="margin:0">Semana del plan</h2>${S.inicio ? `<p>${s.antes ? 'Empieza el ' + fecha(S.inicio) : s.fin ? 'Plan completo' : `Vas en la semana ${s.abs} de 18`}. Si te enfermas o viajas, repite la semana.</p><div class="fila envuelve"><button data-a="mueve" data-v="7">Repetir semana</button><button data-a="mueve" data-v="-7">Adelantar semana</button></div>` : '<p class="mut">Todavía no empiezas el plan.</p>'}</div>
  <div class="caja"><label class="chk"><input type="checkbox" data-ch="sonido" ${S.sonido ? 'checked' : ''}>Sonido al terminar el descanso</label></div></div>`;
}

/* ---------- gráficos: una sola serie, línea fina, lectura al tocar ---------- */
let GR = {};
function graficos() {
  document.querySelectorAll('.graf').forEach((g) => {
    const t = g.dataset.g, pc = L.pesoCorp(S);
    const p = t === 'ex' ? L.historial(S, V.ex).map((x, i) => ({ x: i, y: L.marca(V.ex, x.sets, pc), l: x.papel ? x.tag : fecha(x.fecha), hueco: x.papel }))
      : S.cuerpo.filter((c) => c[t]).map((c) => ({ x: L.num(c.fecha), y: c[t], l: fecha(c.fecha) }));
    linea(g, p);
  });
}
function linea(g, p) {
  if (!p.length) return;
  const W = g.clientWidth || 320, H = 200, a = 40, b = 48, t = 18, z = 28;
  let lo = Math.min(...p.map((q) => q.y)), hi = Math.max(...p.map((q) => q.y)); const m = Math.max((hi - lo) * .15, hi * .02, 1); lo -= m; hi += m;
  const x0 = p[0].x, dx = p[p.length - 1].x - x0 || 1;
  const X = (q) => p.length === 1 ? (a + W - b) / 2 : a + (q.x - x0) / dx * (W - a - b), Y = (y) => t + (hi - y) / (hi - lo) * (H - t - z);
  const gr = [0, .5, 1].map((k) => lo + m + (hi - lo - 2 * m) * k).map((v) => `<line x1="${a}" x2="${W - b + 8}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--lin)"/><text x="${a - 8}" y="${Y(v) + 5}" text-anchor="end">${fmt(hi - lo < 12 ? Math.round(v * 10) / 10 : Math.round(v))}</text>`);
  const u = p[p.length - 1], ph = p.filter((q) => q.hueco).length;
  g.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="De ${fmt(Math.round(p[0].y))} a ${fmt(Math.round(u.y))}">${[...new Set(gr)].join('')}
  <path d="${p.map((q, i) => (i ? 'L' : 'M') + X(q) + ' ' + Y(q.y)).join('')}" fill="none" stroke="var(--ac)" stroke-width="2" stroke-linejoin="round"/>
  ${p.map((q) => `<circle cx="${X(q)}" cy="${Y(q.y)}" r="4" fill="${q.hueco ? 'var(--sup)' : 'var(--ac)'}" stroke="${q.hueco ? 'var(--ac)' : 'var(--sup)'}" stroke-width="2"/>`).join('')}
  <text class="et" x="${X(u) + 9}" y="${Y(u.y) + 5}">${fmt(Math.round(u.y * 10) / 10)}</text>
  <text x="${a}" y="${H - 4}">${esc(p[0].l)}</text>${p.length > 1 ? `<text x="${W - b}" y="${H - 4}" text-anchor="end">${esc(u.l)}</text>` : ''}
  <line class="cz" y1="${t}" y2="${H - z}" stroke="var(--mut)" visibility="hidden"/></svg><div class="tip" hidden></div>${ph ? '<p class="mut peq">Los círculos vacíos vienen de tus hojas de papel.</p>' : ''}`;
  const mueve = (ev) => {
    const r = g.getBoundingClientRect(), x = ev.clientX - r.left, q = p.reduce((m, c) => Math.abs(X(c) - x) < Math.abs(X(m) - x) ? c : m);
    const c = g.querySelector('.cz'), tip = g.querySelector('.tip'); c.setAttribute('x1', X(q)); c.setAttribute('x2', X(q)); c.setAttribute('visibility', 'visible');
    tip.hidden = false; tip.textContent = `${q.l}: ${fmt(Math.round(q.y * 10) / 10)}`; tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, X(q) - tip.offsetWidth / 2)) + 'px';
  };
  g.onpointermove = mueve; g.onpointerdown = mueve;
  g.onpointerleave = () => { g.querySelector('.tip').hidden = true; g.querySelector('.cz').setAttribute('visibility', 'hidden'); };
}
let tr; addEventListener('resize', () => { clearTimeout(tr); tr = setTimeout(graficos, 150); });

/* ---------- ventanas ---------- */
const dlg = $('#dlg');
const abre = (h) => { dlg.innerHTML = h; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; };
const cierra = () => dlg.open && dlg.close();
dlg.addEventListener('click', (e) => { if (e.target === dlg) cierra(); });
let siConf; const confirma = (t, d, b, f) => { siConf = f; abre(`<div class="pila"><h2 style="margin:0">${t}</h2><p>${d}</p><div class="fila envuelve"><button class="pri" data-a="si">${b}</button><button data-a="no">Cancelar</button></div></div>`); };
const grupo = (ex) => Object.values(E).filter((x) => x.g === E[ex].g && x.id !== ex);

/* ---------- acciones ---------- */
const nuevaEnt = (i, desc) => { const g = L.sugerir(S, i, desc), n = L.series(i.s, desc); return { ex: i.ex, lo: i.lo, hi: i.hi, d: i.d, plan: n, msg: g.msg, sube: g.sube, sets: Array.from({ length: n }, () => ({ w: g.w, r: g.r, done: false })) }; };
const act = () => S.activa.entradas[S.activa.cur];
function editaRut(f) { const b = V.rb || semTrab().bloque, k = b + '-' + V.rd, l = items(b, V.rd).map((x) => ({ ...x })); f(l); S.rutina[k] = l; guarda(); pinta(); }
function toma() { const k = $('.act-s'); if (!k) return; k.querySelectorAll('input').forEach((i) => ponVal(i.dataset.c, i.value)); }
function ponVal(c, t) {
  const en = act(), e = E[en.ex], i = setAct(en), n = lee(t); if (i < 0 || n === null) return;
  const v = c === 'r' ? Math.max(0, Math.min(999, Math.round(n))) : Math.max(0, Math.min(500, Math.round(n * 100) / 100));
  if (en.sets[i][c] === v) return;
  en.sets[i][c] = v;
  // El peso nuevo pasa a las series que faltan
  if (c === 'w' && !en.sets[i].done) en.sets.forEach((s, j) => { if (j > i && !s.done) s.w = v; });
  if (c === 'w' && v > e.tope) aviso(`Ojo: tu equipo llega a ${fmt(e.tope)} kg.`);
}
const A = {
  ir: (d) => { V.vista = d.v; V.set = null; if (d.v !== 'hoy') V.resumen = null; pinta(true); },
  dia: (d) => { V.dia = d.d; pinta(); },
  inicia: (d) => { S.inicio = d.f; guarda(); if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); pinta(true); },
  empezar: (d) => {
    audio(); const t = semTrab();
    S.activa = { id: Date.now(), fecha: hoy(), dia: d.d, bloque: t.bloque, sem: t.sem, descarga: !!t.descarga, t0: Date.now(), cur: 0,
      entradas: items(t.bloque, d.d).map((i) => nuevaEnt(i, t.descarga)), final: L.final(t.abs, d.d, t.descarga || P.DIAS[d.d].pierna) };
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
    V.set = null; guarda(); despierta(); pinta(true);
  },
  ej: (d) => { S.activa.cur = +d.i; V.set = null; guarda(); pinta(true); },
  set: (d) => { V.set = +d.i; pinta(); },
  paso: (d) => { const en = act(), i = setAct(en), e = E[en.ex], p = d.c === 'w' ? e.paso : e.tipo === 'seg' ? 5 : 1; ponVal(d.c, en.sets[i][d.c] + p * d.v); guarda(); const x = $(`.act-s input[data-c="${d.c}"]`); x.value = fmt(en.sets[i][d.c]); },
  hecha: (d) => {
    audio(); const a = S.activa, en = act(), i = +d.i, s = en.sets[i], e = E[en.ex];
    if (!s.r) return aviso('Pon cuántas repeticiones hiciste.');
    if (e.tipo === 'peso' && !s.w) return aviso('Pon el peso que usaste.');
    const era = s.done; s.done = true;
    s.rec = !a.descarga && L.esRecord(S, en.ex, s, en.sets.filter((x, j) => j !== i && x.done), a.id);
    if (!era) en.sets.forEach((x, j) => { if (j > i && !x.done) x.r = s.r; });
    V.set = null; guarda(); pinta();
    const sig = $('.act-s') || $('[data-a=ej].hecho'); if (sig && matchMedia('(max-width:759px)').matches) sig.scrollIntoView({ block: 'center' });
    if (s.rec) aviso(`Récord en ${e.n.toLowerCase()}: ${txtSet(en.ex, s)}`, true, 4000);
    if (!era && !a.edita) { const q = en.sets.some((x) => !x.done); crono(en.d, q ? 'Descanso' : 'Descanso antes del siguiente ejercicio'); }
  },
  deshace: (d) => { const s = act().sets[+d.i]; s.done = false; s.rec = false; V.set = null; guarda(); pinta(); },
  masSerie: () => { const en = act(), u = en.sets[en.sets.length - 1]; en.sets.push({ w: u.w, r: u.r, done: false }); guarda(); pinta(); },
  menosSerie: () => { act().sets.pop(); V.set = null; guarda(); pinta(); },
  mas: () => { const r = S.activa.reloj; r.fin = Math.max(Date.now(), r.fin) + 15000; r.total = Math.max(r.total, (r.fin - Date.now()) / 1000); r.son = false; guarda(); pintaReloj(); },
  saltar: () => { S.activa.reloj = null; guarda(); pintaReloj(); },
  segCrono: (d) => { audio(); crono(act().sets[setAct(act())].r, 'Aguanta'); },
  finCrono: () => { audio(); crono(S.activa.final.seg, S.activa.final.n); },
  finHecho: () => { S.activa.final.hecho = !S.activa.final.hecho; guarda(); pinta(); },
  cambiar: () => { const en = act(); abre(`<div class="pila"><h2 style="margin:0">Cambiar ${E[en.ex].n.toLowerCase()} por</h2>${grupo(en.ex).map((x) => `<button style="text-align:left" data-a="cambia" data-ex="${x.id}">${x.n}</button>`).join('')}<label class="chk"><input type="checkbox" id="todo">Usarlo también el resto del bloque</label><button data-a="no">Cancelar</button></div>`); },
  cambia: (d) => {
    const a = S.activa, en = act(), h = en.sets.filter((s) => s.done).length, nuevo = nuevaEnt({ ex: d.ex, s: Math.max(1, en.sets.length - h), lo: en.lo, hi: en.hi, d: en.d }, false);
    if (E[d.ex].tipo === 'seg' && E[en.ex].tipo !== 'seg') Object.assign(nuevo, nuevaEnt({ ex: d.ex, s: nuevo.plan, lo: 30, hi: 60, d: en.d }, false));
    if (E[d.ex].tipo !== 'seg' && E[en.ex].tipo === 'seg') Object.assign(nuevo, nuevaEnt({ ex: d.ex, s: nuevo.plan, lo: 10, hi: 15, d: en.d }, false));
    if ($('#todo').checked) { const k = a.bloque + '-' + a.dia; S.rutina[k] = items(a.bloque, a.dia).map((x) => x.ex === en.ex ? { ...x, ex: d.ex, lo: nuevo.lo, hi: nuevo.hi } : x); }
    if (h) { en.sets = en.sets.filter((s) => s.done); a.entradas.splice(a.cur + 1, 0, nuevo); a.cur++; } else a.entradas[a.cur] = nuevo;
    V.set = null; guarda(); cierra(); pinta(true);
  },
  terminar: () => {
    const a = S.activa, n = a.entradas.reduce((t, e) => t + e.sets.filter((s) => s.done).length, 0), f = a.entradas.reduce((t, e) => t + e.sets.length, 0) - n;
    if (!n) return abre(`<div class="pila"><h2 style="margin:0">Todavía no marcas ninguna serie</h2><p>No hay nada que guardar.</p><button class="mal" data-a="descarta">${a.edita ? 'Salir sin cambios' : 'Descartar entrenamiento'}</button><button data-a="no">Seguir entrenando</button></div>`);
    abre(`<div class="pila"><h2 style="margin:0">¿Cómo te sentiste?</h2>${f ? `<p class="mut">Te faltan ${f} series. Se guarda solo lo que marcaste.</p>` : ''}<div class="tabs">${[['cansado', 'Cansado'], ['normal', 'Normal'], ['fuerte', 'Fuerte']].map(([v, t]) => `<button class="op" data-a="animo" data-v="${v}" aria-pressed="${(a.animo || 'normal') === v}">${t}</button>`).join('')}</div><label>Nota (opcional)<textarea id="nota" rows="2">${esc(a.nota)}</textarea></label><button class="pri hecho" data-a="guardaSes">Guardar entrenamiento</button><button data-a="no">Seguir entrenando</button><button class="lim mal" data-a="descarta">${a.edita ? 'Salir sin cambios' : 'Descartar todo'}</button></div>`);
  },
  animo: (d) => { S.activa.animo = d.v; dlg.querySelectorAll('.op').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === d.v)); },
  guardaSes: () => {
    const a = S.activa, s = { id: a.id, fecha: a.fecha, dia: a.dia, bloque: a.bloque, sem: a.sem, descarga: a.descarga, animo: a.animo || 'normal', nota: $('#nota').value.trim(), min: a.edita ? a.min : Math.max(1, Math.round((Date.now() - a.t0) / 60000)), final: a.final,
      entradas: a.entradas.map((e) => ({ ex: e.ex, lo: e.lo, hi: e.hi, d: e.d, plan: e.plan, sets: e.sets.filter((x) => x.done) })).filter((e) => e.sets.length) };
    const antes = S.sesiones; S.sesiones = antes.filter((x) => x.id !== s.id).concat(s).sort((x, y) => x.id - y.id); S.activa = null;
    if (!guarda()) { S.sesiones = antes; S.activa = a; return; }
    V.resumen = { id: s.id }; V.dia = null; V.set = null; V.vista = 'hoy'; cierra(); despierta(); pinta(true);
  },
  descarta: () => { const ed = S.activa.edita; confirma(ed ? '¿Salir sin cambios?' : '¿Descartar este entrenamiento?', ed ? 'Queda guardado como estaba.' : 'Se borran las series que marcaste hoy.', ed ? 'Salir' : 'Descartar', () => { S.activa = null; V.set = null; guarda(); despierta(); pinta(true); }); },
  cierraRes: () => { V.resumen = null; pinta(true); },
  corrige: (d) => {
    if (S.activa) return aviso('Primero termina el entrenamiento que tienes abierto.');
    const s = JSON.parse(JSON.stringify(S.sesiones.find((x) => x.id === +d.id)));
    S.activa = { ...s, edita: true, cur: 0, final: s.final || L.final(1, s.dia, true), entradas: s.entradas.map((e) => ({ ...e, msg: '', sets: e.sets.map((x) => ({ ...x, done: true })) })) };
    V.vista = 'hoy'; V.resumen = null; V.set = 0; guarda(); pinta(true);
  },
  borraSes: (d) => confirma('¿Borrar este entrenamiento?', 'No se puede deshacer.', 'Borrar', () => { S.sesiones = S.sesiones.filter((x) => x.id !== +d.id); guarda(); pinta(); }),
  actividad: (d) => { const o = P.SAB.find((x) => x.id === d.id); abre(`<div class="pila"><h2 style="margin:0">${o.n}</h2><label>Minutos<input id="min" inputmode="numeric" value="${o.min}"></label><button class="pri" data-a="guardaAct" data-id="${o.id}">Guardar</button><button data-a="no">Cancelar</button></div>`); },
  guardaAct: (d) => { const m = lee($('#min').value); if (!m || m < 1) return aviso('Pon los minutos.'); S.sesiones.push({ id: Date.now(), fecha: hoy(), dia: 'sab', act: P.SAB.find((x) => x.id === d.id).n, min: Math.round(m), entradas: [] }); guarda(); cierra(); pinta(); aviso('Guardado.'); },
  medir: () => { const u = S.cuerpo[S.cuerpo.length - 1] || {}; abre(`<div class="pila"><h2 style="margin:0">Medidas de hoy</h2><label>Peso, en kg<input id="mp" inputmode="decimal" placeholder="${u.peso ? fmt(u.peso) : ''}"></label><label>Cintura a la altura del ombligo, en cm<input id="mc" inputmode="decimal" placeholder="${u.cintura ? fmt(u.cintura) : ''}"></label><button class="pri" data-a="guardaMed">Guardar</button><button data-a="no">Cancelar</button></div>`); },
  guardaMed: () => {
    const p = lee($('#mp').value), c = lee($('#mc').value);
    if (p === null && c === null) return aviso('Escribe al menos una medida.');
    if ((p !== null && (p < 30 || p > 250)) || (c !== null && (c < 40 || c > 200))) return aviso('Revisa los números: parecen fuera de rango.');
    const f = hoy(), ya = S.cuerpo.find((x) => x.fecha === f) || {}; S.cuerpo = S.cuerpo.filter((x) => x.fecha !== f).concat({ fecha: f, peso: p ?? ya.peso ?? null, cintura: c ?? ya.cintura ?? null }).sort((a, b) => a.fecha < b.fecha ? -1 : 1);
    guarda(); cierra(); pinta(); aviso('Medida guardada.');
  },
  borraMed: (d) => confirma('¿Borrar esta medida?', 'No se puede deshacer.', 'Borrar', () => { S.cuerpo.splice(+d.i, 1); guarda(); pinta(); }),
  tercer: (d) => { S.sabFuerte = d.v === '1'; S.sabNo = d.v === '0'; guarda(); pinta(); aviso(S.sabFuerte ? 'El sábado ahora es de glúteo.' : 'El sábado queda ligero.'); },
  ciclo: () => confirma('¿Empezar otro ciclo?', 'Vuelves al bloque Base el próximo lunes. Tu historial se queda.', 'Empezar', () => { S.inicio = L.sumaDias(L.lunesDe(hoy()), 7); S.sabNo = false; guarda(); pinta(true); }),
  mueve: (d) => { S.inicio = L.sumaDias(S.inicio, +d.v); guarda(); pinta(); const s = sem(); aviso(s.antes ? `Empieza el ${fecha(S.inicio)}` : `Ahora vas en la semana ${s.abs}`); },
  rb: (d) => { V.rb = +d.v; V.rs = null; pinta(); }, rs: (d) => { V.rs = +d.v; pinta(); }, rd: (d) => { V.rd = d.v; pinta(); },
  item: (d) => {
    const b = V.rb || semTrab().bloque, i = +d.i, l = items(b, V.rd), x = l[i], f = (id, t, v) => `<label>${t}<input id="${id}" inputmode="numeric" value="${v}"></label>`;
    abre(`<div class="pila"><h2 style="margin:0">${E[x.ex].n}</h2><label>Ejercicio<select id="ix">${[E[x.ex], ...grupo(x.ex)].map((e) => `<option value="${e.id}">${e.n}</option>`).join('')}</select></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${f('is', 'Series', x.s)}${f('id', 'Descanso, en segundos', x.d)}${f('il', 'Mínimo', x.lo)}${f('ih', 'Máximo', x.hi)}</div><button class="pri" data-a="guardaItem" data-i="${i}">Guardar</button><div class="fila envuelve">${i ? `<button data-a="sube" data-i="${i}" data-v="-1">Mover antes</button>` : ''}${i < l.length - 1 ? `<button data-a="sube" data-i="${i}" data-v="1">Mover después</button>` : ''}${l.length > 1 ? `<button class="mal" data-a="quita" data-i="${i}">Quitar</button>` : ''}<button data-a="no">Cancelar</button></div></div>`);
  },
  guardaItem: (d) => {
    const [s, r, lo, hi] = ['is', 'id', 'il', 'ih'].map((k) => Math.round(lee($('#' + k).value) || 0));
    if (s < 1 || s > 10 || lo < 1 || hi <= lo || hi > 600 || r < 0 || r > 600) return aviso('Revisa: 1 a 10 series, y el máximo mayor que el mínimo.');
    const ex = $('#ix').value; cierra(); editaRut((l) => { l[+d.i] = { ex, s, lo, hi, d: r }; });
  },
  sube: (d) => { cierra(); editaRut((l) => { const i = +d.i, [x] = l.splice(i, 1); l.splice(i + +d.v, 0, x); }); },
  quita: (d) => { cierra(); editaRut((l) => l.splice(+d.i, 1)); },
  agregar: () => { const g = {}; Object.values(E).forEach((e) => (g[e.g] = g[e.g] || []).push(e)); abre(`<div class="pila"><h2 style="margin:0">Agregar ejercicio</h2><label>Ejercicio<select id="ax">${Object.keys(g).map((k) => `<optgroup label="${k}">${g[k].map((e) => `<option value="${e.id}">${e.n}</option>`).join('')}</optgroup>`).join('')}</select></label><button class="pri" data-a="agrega">Agregar</button><button data-a="no">Cancelar</button></div>`); },
  agrega: () => { const ex = $('#ax').value; cierra(); const sg = E[ex].tipo === 'seg'; editaRut((l) => l.push({ ex, s: 3, lo: sg ? 30 : 10, hi: sg ? 60 : 12, d: 60 })); },
  restaura: () => confirma('¿Volver a la rutina original?', 'Se quitan tus cambios de este día en este bloque.', 'Volver', () => { delete S.rutina[(V.rb || semTrab().bloque) + '-' + V.rd]; guarda(); pinta(); }),
  respalda: () => {
    S.respaldo = hoy(); const u = URL.createObjectURL(new Blob([JSON.stringify({ formato: 'entreno-respaldo', creado: hoy(), datos: { ...S, activa: null } })], { type: 'application/json' }));
    const l = document.createElement('a'); l.href = u; l.download = `Entreno respaldo ${hoy()}.json`; l.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); guarda(); pinta(); aviso('Respaldo guardado en Descargas.');
  },
  cargar: () => $('#archivo').click(),
  si: () => { const f = siConf; siConf = null; cierra(); f && f(); }, no: () => cierra(),
};
document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b) return; if (S.activa && V.vista === 'hoy' && b.dataset.a !== 'paso') toma(); A[b.dataset.a](b.dataset, b); });
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.closest('.act-s')) { ponVal(t.dataset.c, t.value); const en = act(); t.value = fmt(en.sets[setAct(en)][t.dataset.c]); guarda(); }
  if (t.dataset.ch === 'ex') { V.ex = t.value; pinta(); }
  if (t.dataset.ch === 'sonido') { S.sonido = t.checked; guarda(); }
});
document.addEventListener('focusin', (e) => { if (e.target.closest('.act-s') && e.target.select) e.target.select(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.closest('.act-s') && e.target.tagName === 'INPUT') e.target.blur(); });
$('#archivo').addEventListener('change', async (e) => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  let d; try { d = JSON.parse(await f.text()); } catch (x) { return aviso('No se pudo leer ese archivo.', false, 5000); }
  const m = L.valida(d); if (m) return aviso(m, false, 5000);
  if (d.formato === 'historial-papel') { S.papel = d.papel; if (guarda()) { pinta(); aviso(`Listo: ${d.papel.length} registros de tus hojas.`); } return; }
  const g = () => { try { localStorage.setItem(K + '-antes', JSON.stringify(S)); } catch (x) {} S = Object.assign(vacio(), d.datos); roto = false; if (guarda()) { pinta(true); aviso('Respaldo cargado.'); } };
  S.sesiones.length ? confirma('¿Reemplazar lo que hay en este equipo?', `Aquí hay ${S.sesiones.length} entrenamientos; el respaldo tiene ${d.datos.sesiones.length}.`, 'Reemplazar', g) : g();
});
if ('serviceWorker' in navigator) {
  const habia = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // Versión nueva: recarga sola, salvo en medio de un entrenamiento
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (habia && !S.activa && !dlg.open) location.reload(); });
}
pinta(); despierta();
if (roto) aviso('Tus datos guardados no se pueden leer. No entrenes todavía: carga tu último respaldo en Datos.', false, 15000);
})();
