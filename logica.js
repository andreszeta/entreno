// Reglas de progreso. Sin pantalla: todo lo de aquí se puede probar con node.
(function (root) {
  const P = typeof module !== 'undefined' ? require('./programa.js') : root.P;
  const DAY = 86400000;
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const num = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) / DAY; };
  const lunesDe = (s) => { const n = num(s); const dow = (new Date(n * DAY).getUTCDay() + 6) % 7; return new Date((n - dow) * DAY).toISOString().slice(0, 10); };
  const sumaDias = (s, k) => new Date((num(s) + k) * DAY).toISOString().slice(0, 10);

  // Semana 1..18 → bloque 1..3, semana 1..6 del bloque; la 6 es de descarga
  function semana(inicio, hoy) {
    if (!inicio) return null;
    const i = Math.floor((num(hoy) - num(inicio)) / 7);
    if (i < 0) return { antes: true, abs: 0, bloque: 1, sem: 1, descarga: false, fin: false };
    const k = Math.min(i, 17);
    return { antes: false, abs: k + 1, bloque: Math.floor(k / 6) + 1, sem: (k % 6) + 1, descarga: k % 6 === 5, fin: i >= 18 };
  }

  const e1 = (w, r) => (w > 0 && r > 0 ? w * (1 + Math.min(r, 20) / 30) : 0);
  const hechas = (en) => en.sets.filter((s) => s.done !== false && s.r > 0);
  // Una sola cifra por sesión para comparar: fuerza estimada, reps o segundos
  function marca(ex, sets, pc = 75) {
    const t = P.E[ex].tipo;
    return sets.reduce((m, s) => Math.max(m, t === 'peso' ? e1(s.w, s.r) : t === 'lastre' ? e1(pc + (s.w || 0), s.r) : s.r), 0);
  }
  // Todo lo hecho de un ejercicio, de lo más viejo a lo más nuevo
  function historial(S, ex, sinId) {
    const papel = (S.papel || []).filter((x) => x.ex === ex).map((x) => ({ papel: true, tag: x.tag, fecha: x.fecha || null, sets: [{ w: x.w || 0, r: x.r }] }));
    const app = [];
    S.sesiones.filter((s) => s.id !== sinId).slice().sort((a, b) => a.id - b.id).forEach((s) =>
      s.entradas.forEach((en) => { if (en.ex === ex && hechas(en).length) app.push({ id: s.id, fecha: s.fecha, descarga: s.descarga, bloque: s.bloque, lo: en.lo, hi: en.hi, plan: en.plan, sets: hechas(en) }); }));
    return papel.concat(app);
  }
  const redondea = (w, paso) => Math.round(w / paso) * paso;
  const pesoCorp = (S) => { const p = (S.cuerpo || []).filter((c) => c.peso); return p.length ? p[p.length - 1].peso : 75; };

  // Qué peso y repeticiones poner hoy
  function sugerir(S, item, descarga, sinId) {
    const e = P.E[item.ex];
    const h = historial(S, item.ex, sinId).filter((x) => !x.descarga);
    // Si el ejercicio va dos días con rangos distintos, cada día sigue su propia línea
    const ult = h.slice(-3).reverse().find((x) => x.lo === item.lo && x.hi === item.hi) || h[h.length - 1];
    const base = { w: 0, r: item.lo, msg: '', sube: false, ult: ult || null };
    if (!ult) {
      const q = P.REF[item.ex], hr = q ? historial(S, q[0], sinId).filter((x) => !x.descarga).pop() : null;
      if (hr && e.tipo === 'peso') {
        // Estimado: 3 repeticiones de reserva y redondeo hacia abajo
        const m = Math.max(...hr.sets.map((s) => e1(s.w, s.r))) * q[1] * (descarga ? .85 : 1);
        const w = Math.min(e.tope, Math.max(e.paso, Math.floor(m / (1 + (item.lo + 3) / 30) / e.paso) * e.paso));
        return { ...base, w, estimado: true, msg: `Peso estimado con tu ${P.E[q[0]].n.toLowerCase()}. Ajústalo en la primera serie.` };
      }
    }
    if (!ult) { base.msg = e.tipo === 'peso' ? 'Primera vez: elige un peso que puedas mover con 2 repeticiones de sobra.' : 'Primera vez: termina con 2 repeticiones de sobra.'; return base; }
    const top = Math.max(...ult.sets.map((s) => s.w || 0));
    const conTop = ult.sets.filter((s) => (s.w || 0) === top);
    const rmin = Math.min(...conTop.map((s) => s.r));
    const mismo = ult.lo === item.lo && ult.hi === item.hi;
    let w = top, r = Math.min(item.hi, Math.max(item.lo, rmin + (mismo ? (e.tipo === 'seg' ? 5 : 1) : 0))), msg = '', sube = false;
    if (e.tipo === 'reps' || e.tipo === 'seg') {
      w = 0;
      const completo = mismo && ult.sets.length >= ult.plan && rmin >= item.hi;
      msg = completo ? 'Llegaste al máximo del rango: hazlo más lento o cámbialo por uno más difícil.' : '';
    } else if (mismo) {
      if (ult.sets.length >= ult.plan && conTop.length >= ult.plan && rmin >= item.hi) {
        if (top + e.sube <= e.tope) { w = top + e.sube; r = item.lo; sube = true; msg = `Sube a ${fmt(w)} kg: completaste todas las series.`; }
        else msg = 'Llegaste al tope de tu equipo: baja en 3 segundos o suma repeticiones.';
      }
    } else if (e.tipo === 'peso') {
      // Cambió el rango de repeticiones: se calcula el peso dejando 2 reps de reserva
      const mejor = Math.max(...ult.sets.map((s) => e1(s.w, s.r)));
      w = Math.min(e.tope, Math.max(e.paso, redondea(mejor / (1 + (item.lo + 2) / 30), e.paso)));
      r = item.lo;
      if (w !== top) msg = `Peso ajustado para ${item.lo} a ${item.hi} repeticiones.`;
    } else {
      // Lastre: si el rango nuevo es más corto que lo que ya hace, se agrega peso
      const pc = pesoCorp(S), mejor = Math.max(...ult.sets.map((s) => e1(pc + (s.w || 0), s.r)));
      w = Math.max(0, Math.floor((mejor / (1 + (item.lo + 2) / 30) - pc) / 2.5) * 2.5);
      r = item.lo;
      if (w > 0 && w !== top) msg = `Agrega ${fmt(w)} kg para este rango.`;
    }
    if (descarga) {
      if (e.tipo === 'peso') w = Math.max(e.paso, redondea(top * .85, e.paso)); else if (e.tipo === 'lastre') w = 0;
      r = item.lo; sube = false; msg = 'Semana suave: menos series y menos peso.';
      if (e.tipo === 'peso' && !mismo) w = Math.min(w, redondea(Math.max(...ult.sets.map((s) => e1(s.w, s.r))) / (1 + (item.lo + 5) / 30), e.paso));
    }
    return { w, r, msg, sube, ult };
  }
  // Ejercicios de un entreno en los que toca subir de peso, con el peso anterior
  function subidas(S, items, descarga) {
    return items.map((i) => ({ ex: i.ex, g: sugerir(S, i, descarga) })).filter((x) => x.g.sube)
      .map(({ ex, g }) => ({ ex, w: g.w, antes: Math.max(...g.ult.sets.map((s) => s.w || 0)) }));
  }
  // El peso más alto de cada sesión y sus mejores repeticiones. Vacío si nunca se usó peso
  function kilos(S, ex) {
    const t = P.E[ex].tipo;
    if (t !== 'peso' && t !== 'lastre') return [];
    const l = historial(S, ex).map((x) => { const w = Math.max(...x.sets.map((s) => s.w || 0)); return { ...x, w, r: Math.max(...x.sets.filter((s) => (s.w || 0) === w).map((s) => s.r)) }; })
      .filter((x) => t === 'lastre' || x.w > 0);
    return l.some((x) => x.w > 0) ? l : [];
  }
  // Meta de una semana futura: suma 1 repetición (o 5 segundos) hasta el máximo y ahí sube el peso
  function meta(S, item, faltan, descarga) {
    const e = P.E[item.ex], g = sugerir(S, item, false);
    if (!faltan) return descarga ? sugerir(S, item, true) : g;
    let { w, r } = g;
    if (e.tipo === 'peso' && !w) return g;
    for (let k = 0; k < faltan - (descarga ? 1 : 0); k++) {
      if (r < item.hi) r += e.tipo === 'seg' ? Math.min(5, item.hi - r) : 1;
      else if ((e.tipo === 'peso' || e.tipo === 'lastre') && w + e.sube <= e.tope) { w += e.sube; r = item.lo; }
    }
    if (descarga) { r = item.lo; w = e.tipo === 'peso' ? Math.max(e.paso, redondea(w * .85, e.paso)) : 0; }
    return { w, r, estimado: g.estimado };
  }
  // Series de aproximación antes del peso de trabajo
  const aprox = (w) => (w < 30 ? [] : [[.5, 8], [.7, 5], [.85, 2]].map(([p, r]) => ({ w: redondea(w * p, 2.5), r })));
  const series = (s, descarga) => (descarga ? Math.ceil(s / 2) : s);
  const fmt = (n) => (Math.round(n * 100) / 100).toString().replace('.', ',');

  // Dos sesiones seguidas bajando, con el mismo rango de repeticiones
  function cae(S, ex) {
    const t = historial(S, ex).filter((x) => !x.papel && !x.descarga), u = t[t.length - 1];
    const h = u ? t.filter((x) => x.lo === u.lo && x.hi === u.hi).slice(-3) : [];
    if (h.length < 3) return false;
    const m = h.map((x) => marca(ex, x.sets, pesoCorp(S)));
    return m[1] < m[0] * .98 && m[2] < m[1] * .98;
  }
  // ¿Esta serie supera todo lo anterior? Sin historia previa no hay récord
  function esRecord(S, ex, set, previas, sinId) {
    const pc = pesoCorp(S);
    const antes = historial(S, ex, sinId).map((x) => marca(ex, x.sets, pc));
    if (!antes.length) return false;
    const m = marca(ex, [set], pc);
    return m > Math.max(...antes, previas.length ? marca(ex, previas, pc) : 0) + .01;
  }
  // Avance de cada ejercicio desde que empezó el programa
  function avances(S) {
    const pc = pesoCorp(S), out = [];
    Object.keys(P.E).forEach((ex) => {
      const h = historial(S, ex).filter((x) => !x.papel && !x.descarga && (!S.inicio || x.fecha >= S.inicio));
      if (h.length < 2) return;
      const a = marca(ex, h[0].sets, pc), b = marca(ex, h[h.length - 1].sets, pc);
      if (a) out.push({ ex, pct: (b / a - 1) * 100, n: h.length });
    });
    return out.sort((x, y) => y.pct - x.pct);
  }
  // Tercer día de pierna: 6 semanas, sin avance en los básicos y con buena recuperación
  function tercerDia(S, abs) {
    if (S.sabFuerte || S.sabNo || abs < 7) return false;
    const a = avances(S).filter((x) => ['hip', 'rdl', 'sentadilla'].includes(x.ex) && x.n >= 4);
    if (a.length < 2) return false;
    const media = a.reduce((t, x) => t + x.pct, 0) / a.length;
    const s = S.sesiones.filter((x) => x.animo).slice(-10);
    const cansado = s.filter((x) => x.animo === 'cansado').length;
    return media < 2 && s.length >= 6 && cansado / s.length < .4 && !a.some((x) => cae(S, x.ex));
  }
  // Series por músculo en una lista de entradas ya hechas
  function porMusculo(entradas) {
    const m = {};
    entradas.forEach((en) => { const n = Array.isArray(en.sets) ? hechas(en).length : en.s; for (const k in P.E[en.ex].m) m[k] = (m[k] || 0) + n * P.E[en.ex].m[k]; });
    return m;
  }
  const minutos = (items) => Math.round(items.reduce((t, i) => t + i.s * (i.d + (P.E[i.ex].tipo === 'seg' ? i.hi : 45)), 0) / 60 + 8 + items.length);
  function final(abs, dia, suave) {
    const l = suave ? P.FIN_SUAVE : P.FIN_FUERTE;
    // Cada grupo avanza a su ritmo para no repetir seguido
    const orden = suave ? ['lun', 'jue', 'sab'] : ['mar', 'mie', 'vie'];
    const i = Math.max(0, orden.indexOf(dia));
    const f = l[((abs - 1) * orden.length + i) % l.length];
    return { n: f[0], d: f[1], seg: f[2] };
  }
  // Un respaldo tiene que tener la forma correcta antes de reemplazar nada
  function valida(d) {
    const nOk = (x) => typeof x === 'number' && isFinite(x);
    if (!d || typeof d !== 'object') return 'El archivo no es de esta app.';
    if (d.formato === 'historial-papel') return Array.isArray(d.papel) && d.papel.every((x) => P.E[x.ex] && nOk(x.r)) ? '' : 'El historial tiene datos que no reconozco.';
    if (d.formato !== 'entreno-respaldo' || !d.datos || !Array.isArray(d.datos.sesiones)) return 'El archivo no es un respaldo de esta app.';
    const ok = d.datos.sesiones.every((s) => nOk(s.id) && /^\d{4}-\d\d-\d\d$/.test(s.fecha) && Array.isArray(s.entradas) && s.entradas.every((e) => P.E[e.ex] && Array.isArray(e.sets) && e.sets.every((z) => nOk(z.r) && nOk(z.w))));
    return ok ? '' : 'El respaldo está dañado o incompleto.';
  }
  const fechaDia = (lunes, k) => +sumaDias(lunes, k).slice(8);
  // Lo hecho y lo planeado en la semana: [hecho, meta]. Pierna cuenta las series donde trabaja como músculo principal
  function semanaMeta(sesiones, plan, descarga, sabFuerte) {
    const dePierna = (ex) => ['gluteo', 'femoral', 'cuadriceps', 'pantorrilla'].some((k) => P.E[ex].m[k] === 1);
    const dias = P.ORDEN.filter((k) => k !== 'sab' || sabFuerte), it = dias.flatMap(plan), en = sesiones.flatMap((s) => s.entradas);
    const meta = (l) => l.reduce((t, i) => t + series(i.s, descarga), 0), hecho = (l) => l.reduce((t, e) => t + hechas(e).length, 0);
    return { dias: [new Set(sesiones.map((s) => s.fecha)).size, dias.length], series: [hecho(en), meta(it)], pierna: [hecho(en.filter((e) => dePierna(e.ex))), meta(it.filter((i) => dePierna(i.ex)))] };
  }
  const L = { fechaDia, semanaMeta, ymd, num, lunesDe, sumaDias, semana, e1, marca, historial, sugerir, subidas, kilos, meta, aprox, series, fmt, cae, esRecord, avances, tercerDia, porMusculo, minutos, final, hechas, pesoCorp, valida };
  if (typeof module !== 'undefined') module.exports = L; else root.L = L;
})(this);
