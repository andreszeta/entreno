// Dibujos de los ejercicios: una figura articulada que va de la posición A a la B.
// Medidas en un plano con el piso en y=150. De lado mira a la derecha; t = inclinación del torso (0 de pie, 90 boca abajo, -90 boca arriba).
(function (root) {
  const P = typeof module !== 'undefined' ? require('./programa.js') : root.P;
  const F = {};
  const lado = (id, a, b, eq = [], o = {}) => (F[id] = { v: 'lado', a, b: { ...a, ...b }, eq, ...o });
  const frente = (id, a, b, eq = [], o = {}) => (F[id] = { v: 'frente', a, b: { ...a, ...b }, eq, ...o });
  // s hombro fijo (en vez de h), cv curva de la espalda, mid punto de paso
  // h cadera, m mano, m2 mano de atrás, r mano medida desde el hombro, p tobillo, p2 el de atrás, f y f2 inclinación del pie
  const pie = { h: [100, 75], t: 2, p: [100, 144] };
  const abajo = [105, 81];
  const piso = ['piso'];
  const disco = (en = 'm', x = 0, y = 0, r = 15) => ['disco', en, x, y, r];
  const mancH = ['manc', 'm', 0], mancV = ['manc', 'm', 90];

  /* Glúteo y femoral */
  lado('hip', { s: [63, 105], t: -50, c: 22, p: [137, 144], m: [99, 121] }, { t: -91, c: 14, m: [107, 95] }, [piso, ['caja', 30, 70, 114], disco('h', 3, -11)]);
  const pu = [{ s: [56, 140], t: -90, p: [130, 144], m: [104, 146] }, { t: -115, c: 25 }];
  lado('puenteB', { ...pu[0], m: [99, 130] }, { ...pu[1], m: [97, 112] }, [piso, disco('h', 3, -11)]);
  lado('puente', ...pu, [piso]);
  lado('puente1', { ...pu[0], p2: [160, 116] }, { ...pu[1], p2: [153, 86] }, [piso], { dosP: 1 });
  lado('rdl', { ...pie, r: [3, 48.5] }, { h: [82, 82], t: 72, r: [-13, 46.5], c: -14 }, [piso, disco()]);
  lado('rdlM', { ...pie, r: [3, 48.5] }, { h: [82, 82], t: 72, r: [-11, 47], c: -14 }, [piso, mancH]);
  lado('pm', { h: [78, 106], t: 55, c: -12, p: [100, 144], r: [-1.5, 48.5] }, { ...pie, c: 0, r: [3, 48.5] }, [piso, disco('m', 0, 0, 18)], { mid: { h: [80, 90], t: 46 } });
  lado('curlPolea', { h: [100, 75], t: 8, p: [106, 142], p2: [96, 144], m: [140, 62] }, { p: [69, 96], f: 100 }, [piso, ['torre', 158, 20], ['cable', 154, 140, 'p']], { dosP: 1 });
  lado('curlMaq', { h: [104, 104], t: 90, p: [35, 106], m: [150, 128], f: 90 }, { p: [66, 72], f: 200 }, [piso, ['banco', 62, 156, 114], ['rodillo', 'p', -1, -7]]);
  lado('curlDesliz', { h: [90, 131], t: -104, p: [152, 143], m: [98, 146], f: -70 }, { h: [88, 121], t: -116, p: [116, 143], f: -40 }, [piso, ['toalla', 'p']]);

  /* Zancadas */
  const zb = { h: [100, 108], t: 10, p: [120, 144], p2: [54, 137], f2: 65, r: [3, 48.5] };
  lado('zancAtras', { h: [114, 75], t: 2, p: [118, 144], p2: [112, 144], f2: 0, r: [3, 48.5] }, zb, [piso, mancH], { dosP: 1, mid: { p2: [80, 130] } });
  lado('zancCam', { h: [58, 75], t: 2, p: [62, 144], p2: [54, 144], f2: 0, r: [3, 48.5] }, { ...zb, p2: [54, 137] }, [piso, mancH], { dosP: 1, mid: { p: [96, 130], h: [79, 82] } });
  lado('subidas', { h: [97, 81], t: 14, p: [124, 114], p2: [92, 144], f2: 20, r: [3, 48.5] }, { h: [122, 45], t: 2, p2: [116, 114], f2: 0 }, [piso, ['caja', 106, 152, 120], mancH], { dosP: 1, mid: { h: [116, 66], t: 17, p2: [97, 122] } });

  /* Cuádriceps */
  lado('sentadilla', { h: [100, 75], t: 5, p: [100, 144], r: [5, -5], c: 0 }, { h: [77, 111], t: 38, r: [7, -2], c: -18 }, [piso, disco('s', -5, -5)]);
  lado('frontal', { h: [100, 75], t: 2, p: [100, 144], r: [7, -8] }, { h: [80, 112], t: 20, r: [8, -7] }, [piso, disco('s', 9, -5)]);
  lado('goblet', { h: [100, 75], t: 2, p: [100, 144], r: [16, 9] }, { h: [80, 112], t: 22, r: [18, 6] }, [piso, mancV]);
  lado('bulgara', { h: [100, 81], t: 6, p: [116, 144], p2: [46, 110], f2: 110, r: [3, 48.5] }, { h: [92, 109], t: 16 }, [piso, ['caja', 24, 58, 118], mancH], { dosP: 1 });
  lado('prensa', { h: [68, 116], t: -22, p: [106, 102], f: -80, m: [72, 122] }, { p: [135, 102] }, [piso, ['respaldo', 68, 116, -22], ['caja', 48, 86, 126], ['placa', 'p']]);
  lado('extension', { h: [80, 100], t: -12, p: [116, 135], m: [82, 106], f: 0 }, { p: [149, 95], f: -80 }, [piso, ['respaldo', 80, 100, -12], ['caja', 62, 106, 110], ['rodillo', 'p', 5, -5]]);
  lado('sissy', { h: [92, 74], t: 0, p: [92, 143], m: [114, 74], f: 5 }, { h: [90, 100], t: -32, p: [94, 138], m: [112, 82], f: 35 }, [piso, ['torre', 114, 10]]);
  lado('talonPie', { h: [98, 72], t: 3, p: [98, 141], f: -12, r: [5, -5] }, { h: [103, 60], p: [103, 129], f: 48 }, [piso, ['caja', 104, 134, 142], disco('s', -5, -5)]);
  lado('talonSent', { h: [72, 103], t: 4, p: [108, 140], f: -10, m: [100, 92] }, { p: [110, 129], f: 48, m: [100, 86] }, [piso, ['caja', 114, 138, 143], ['banco', 44, 90, 113], disco('k', -5, -11, 13)]);

  /* Pecho */
  const plano = ['banco', 38, 114, 116], tum = { h: [100, 106], t: -90, p: [134, 144] };
  lado('banca', { ...tum, m: [60, 58] }, { m: [70, 93] }, [piso, plano, disco()]);
  lado('cerrado', { ...tum, m: [62, 58] }, { m: [76, 92] }, [piso, plano, disco('m', 0, 0, 11)]);
  lado('bancaM', { ...tum, m: [60, 58] }, { m: [68, 91] }, [piso, plano, mancH]);
  lado('inclinado', { h: [102, 113], t: -58, p: [138, 144], m: [68, 43] }, { m: [80, 78] }, [piso, ['respaldo', 102, 113, -58], ['caja', 88, 116, 123], mancH]);
  lado('fondos', { h: [89, 78], t: 10, p: [60, 121], f: 60, m: [98, 85] }, { h: [88, 104], t: 32, p: [56, 142] }, [['barraF', 98, 89, 158]]);
  lado('flexDecl', { h: [103, 102], t: 86, p: [33, 107], f: 80, m: [146, 146] }, { h: [102, 122], t: 102, p: [33, 108] }, [piso, ['caja', 14, 46, 119]]);
  frente('cruce', { h: [92, 75], pd: [102, 144], pi: [80, 144], d: [150, 14], i: [68, 74], ei: 1 }, { d: [97, 79] }, [piso, ['torre', 184, -8], ['cable', 180, -6, 'd'], ['agarre', 'd']]);
  frente('aperturas', { h: [100, 78], pd: [118, 132], pi: [82, 132], d: [161, 42], i: [39, 42], ka: 1, kp: .8 }, { d: [107, 24], i: [93, 24], ka: .42 }, [['colchon', 82, 118, 4, 92], ['manc', 'd', 90], ['manc', 'i', 90]]);

  /* Tríceps */
  lado('triPolea', { ...pie, t: 8, m: [122, 50] }, { m: [113, 82] }, [piso, ['torre', 140, -14], ['cable', 122, -12, 'm'], ['agarre', 'm']]);
  lado('frances', { ...tum, m: [56, 58] }, { m: [32, 84] }, [piso, plano, disco('m', 0, 0, 10)]);
  lado('triCabeza', { ...pie, m: [103, -14] }, { m: [80, 20] }, [piso, mancV]);

  /* Espalda */
  frente('dominadas', { h: [100, 78], pd: [106, 146], pi: [94, 146], d: [134, -8], i: [66, -8] }, { h: [100, 45], pd: [106, 113], pi: [94, 113] }, [['barraH', 48, 152, -8]], { atras: 1 });
  lado('jalon', { h: [90, 106], t: -6, p: [124, 144], m: [104, 20] }, { t: -14, m: [98, 60] }, [piso, ['caja', 70, 108, 116], ['torre', 150, -16], ['cable', 106, -14, 'm'], ['agarre', 'm']]);
  lado('remoBarra', { h: [82, 83], t: 60, p: [100, 144], m: [114, 110] }, { m: [99, 90] }, [piso, disco()]);
  lado('remoPolea', { h: [66, 118], t: 14, p: [132, 124], f: -80, m: [122, 88] }, { t: -6, m: [82, 98] }, [piso, ['caja', 44, 90, 128], ['torre', 174, 60], ['cable', 170, 100, 'm'], ['agarre', 'm'], ['placaF', 143, 104, 138]]);
  lado('remoMano', { h: [70, 87], t: 78, p: [74, 144], p2: [52, 144], m: [112, 126], m2: [128, 110] }, { m: [92, 98] }, [piso, ['banco', 92, 160, 114], mancH], { dosP: 1, dosM: 1 });

  /* Bíceps */
  lado('curlBarra', { ...pie, m: [108, 80] }, { m: [118, 44] }, [piso, disco('m', 0, 0, 12)]);
  lado('curlAlt', { ...pie, m: [107, 80], m2: [109, 80] }, { m: [118, 44], m2: [118, 44] }, [piso, ['manc', 'm2', 0], mancH], { dosM: 1 });
  lado('martillo', { ...pie, m: [107, 80], m2: [109, 80] }, { m: [118, 44], m2: [118, 44] }, [piso, ['manc', 'm2', 90], mancV], { dosM: 1 });
  lado('concentrado', { h: [80, 106], t: 38, p: [118, 144], m: [116, 119] }, { m: [126, 82] }, [piso, ['caja', 58, 96, 116], mancH]);
  lado('curlPoleaB', { ...pie, m: [110, 79] }, { m: [118, 44] }, [piso, ['torre', 166, 10], ['cable', 162, 140, 'm'], ['agarre', 'm']]);

  /* Hombro */
  lado('militar', { ...pie, m: [111, 25] }, { m: [104, -14] }, [piso, disco('m', 0, 0, 14)]);
  lado('pressM', { h: [88, 104], t: -6, p: [124, 144], m: [97, 52] }, { m: [87, 15] }, [piso, ['respaldo', 88, 104, -6], ['caja', 72, 110, 114], mancH]);
  const parado = { h: [100, 75], pd: [110, 144], pi: [90, 144] };
  frente('lateral', { ...parado, d: [122, 80], i: [78, 80] }, { d: [161, 38], i: [39, 38] }, [piso, ['manc', 'd', 0], ['manc', 'i', 0]]);
  frente('latPolea', { ...parado, d: [114, 82], i: [78, 74], ei: 1 }, { d: [161, 38] }, [piso, ['torre', 34, 20], ['cable', 38, 140, 'd'], ['agarre', 'd']]);
  lado('face', { h: [92, 75], t: 0, p: [92, 144], m: [139, 26] }, { t: -5, m: [106, 16] }, [piso, ['torre', 176, 0], ['cable', 172, 14, 'm'], ['agarre', 'm']], { codo: 1 });
  frente('posterior', { h: [100, 88], L: 20, hc: [0, 5], pd: [112, 144], pi: [88, 144], d: [108, 114], i: [92, 114] }, { d: [160, 66], i: [40, 66] }, [piso, ['manc', 'd', 0], ['manc', 'i', 0]], { atras: 1 });

  /* Abdomen */
  lado('crunch', { h: [90, 110], t: 12, p: [62, 146], f: 175, m: [112, 52] }, { h: [84, 111], t: 70, c: 48, m: [134, 116], cv: -9 }, [piso, ['torre', 166, -8], ['cable', 134, -6, 'm'], ['agarre', 'm']]);
  lado('rueda', { h: [76, 109], t: 62, p: [40, 146], f: 175, m: [120, 134], cv: -4 }, { h: [100, 122], t: 82, m: [184, 138], cv: -1 }, [piso, ['rueda', 'm']]);
  lado('piernas', { h: [92, 140], t: -90, p: [161, 134], f: -60, m: [98, 146] }, { h: [90, 131], t: -102, p: [102, 62], f: -100, cv: -3 }, [piso]);
  lado('plancha', { h: [97, 119], t: 82, p: [29, 139], f: 80, m: [160, 145] }, { h: [97, 117.5] }, [piso]);
  frente('planchaLat', { h: [96, 131], t: 62, pd: [30, 146], pi: [30, 138], d: [160, 145], i: [92, 112], ed: -1, ei: 1 }, { h: [94, 116], t: 72 }, [piso]);

  /* Glúteo ligero */
  lado('patada', { h: [98, 76], t: 22, p: [104, 142], p2: [98, 144], m: [146, 70] }, { p: [46, 122], f: 40 }, [piso, ['torre', 160, 20], ['cable', 156, 140, 'p']], { dosP: 1 });
  frente('abduccion', { h: [100, 75], pd: [110, 142], pi: [92, 144], d: [122, 74], i: [54, 58], ed: -1 }, { pd: [150, 124] }, [piso, ['torre', 50, 10], ['cable', 54, 140, 'pd']]);

  /* ---------- movimiento ---------- */
  // Extremidades libres: giran en arco desde la articulación, no en línea recta
  const ARCO = { curlPolea: 'p', curlMaq: 'p', extension: 'p', patada: 'p', piernas: 'p', triPolea: 'm', frances: 'm', triCabeza: 'm', curlBarra: 'm', curlAlt: 'm m2', martillo: 'm m2', concentrado: 'm', curlPoleaB: 'm', lateral: 'd i', latPolea: 'd', cruce: 'd', posterior: 'd i', aperturas: 'd i', abduccion: 'pd' };
  // Ejercicios que empiezan bajando el peso: A arriba, B abajo
  const BAJA = 'rdl rdlM zancAtras zancCam sentadilla frontal goblet bulgara sissy banca cerrado bancaM inclinado fondos aperturas flexDecl frances triCabeza rueda'.split(' ');
  const ALTERNA = ['curlAlt', 'martillo'], SOSTEN = ['plancha'];
  const suave = (x) => x * x * x * (x * (6 * x - 15) + 10);            // bajada controlada
  const fuerza = (x) => { const s = x * x * (3 - 2 * x); return s + .35 * x * (1 - x) * (x - .45); }; // subida con esfuerzo a la mitad
  // Posición [k, k2] en un momento dado: bajar toma casi el doble que subir, con pausa en cada extremo
  function fase(id, ms) {
    if (SOSTEN.includes(id)) return [.5 - .5 * Math.cos(ms / 3600 * 2 * Math.PI), 0];
    const S = 1050, P1 = 350, B = 1900, P2 = 300, T = S + P1 + B + P2, t = ms % T, baja = BAJA.includes(id);
    let k;
    if (baja) k = t < B ? suave(t / B) : t < B + P2 ? 1 : t < B + P2 + S ? 1 - fuerza((t - B - P2) / S) : 0;
    else k = t < S ? fuerza(t / S) : t < S + P1 ? 1 : t < S + P1 + B ? 1 - suave((t - S - P1) / B) : 0;
    k = Math.max(0, Math.min(1, k));
    return ALTERNA.includes(id) && Math.floor(ms / T) % 2 ? [0, k] : [k, 0];
  }

  /* ---------- esqueleto ---------- */
  const mez = (a, b, k) => Array.isArray(a) ? a.map((x, i) => x + ((b ?? a)[i] - x) * k) : a + ((b ?? a) - a) * k;
  const n1 = (x) => Math.round(x * 10) / 10;
  const rad = (g) => g * Math.PI / 180;
  // Codo o rodilla: raíz A, punta B; el lado positivo es el frente del cuerpo
  function union(A, B, l1, l2, s) {
    let dx = A[0] - B[0], dy = A[1] - B[1], d = Math.hypot(dx, dy) || .01; const largo = d;
    const ux = dx / d, uy = dy / d; d = Math.max(Math.abs(l1 - l2) + .5, Math.min(l1 + l2 - .2, d));
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)) * s;
    return { j: [A[0] - ux * a - uy * h, A[1] - uy * a + ux * h], e: [A[0] - ux * d, A[1] - uy * d], falta: largo - l1 - l2 };
  }
  // Valores de la pose en k; mid es un punto de paso a mitad de camino
  function pose(D, k) {
    const q = {}; for (const x in { ...D.a, ...D.b }) { const a = D.a[x] ?? D.b[x], b = D.b[x]; q[x] = mez(a, b, k);
      if (D.mid && D.mid[x] !== undefined) { const g = 4 * k * (1 - k), c = mez(a, b, .5); q[x] = Array.isArray(a) ? q[x].map((v, i) => v + g * (D.mid[x][i] - c[i])) : q[x] + g * (D.mid[x] - c); } }
    return q;
  }
  function huesos(D, q) {
    const t = rad(q.t || 0), L = q.L || 42, J = {}, fal = [];
    // Con s fijo, el hombro se queda apoyado y la cadera gira a su alrededor
    J.h = q.s ? [q.s[0] - L * Math.sin(t), q.s[1] + L * Math.cos(t)] : q.h;
    const u = (A, B, l1, l2, s) => { const z = union(A, B, l1, l2, s); fal.push(z.falta); return z; };
    J.s = [J.h[0] + L * Math.sin(t), J.h[1] - L * Math.cos(t)]; J.t = t;
    J.th = t + rad(q.c || 0); J.c = q.hc ? [J.s[0] + q.hc[0], J.s[1] + q.hc[1]] : [J.s[0] + 18 * Math.sin(J.th), J.s[1] - 18 * Math.cos(J.th)];
    const tramos = [];
    const par = (raiz, meta, l1, l2, s, j, e) => { const z = u(J[raiz], meta, l1, l2, s); J[j] = z.j; J[e] = z.e; tramos.push([e, raiz, j, l1, l2]); };
    if (D.v === 'lado') {
      const m = q.r ? [J.s[0] + q.r[0], J.s[1] + q.r[1]] : q.m, c = D.codo || -1;
      par('s', m, 25, 24, c, 'e', 'm'); par('s', D.dosM ? q.m2 : m, 25, 24, c, 'e2', 'm2');
      par('h', q.p, 36, 35, 1, 'k', 'p'); par('h', D.dosP ? q.p2 : q.p, 36, 35, 1, 'k2', 'p2');
      J.pf = q.f || 0; J.pf2 = D.dosP ? q.f2 || 0 : q.f || 0;
    } else {
      const c = Math.cos(t), s = Math.sin(t), ka = q.ka || 1, kp = q.kp || 1;
      J.sd = [J.s[0] + 15 * c, J.s[1] + 15 * s]; J.si = [J.s[0] - 15 * c, J.s[1] - 15 * s];
      J.hd = [J.h[0] + 7 * c, J.h[1] + 7 * s]; J.hi = [J.h[0] - 7 * c, J.h[1] - 7 * s];
      par('sd', q.d, 25 * ka, 24 * ka, D.a.ed || 1, 'ed', 'd'); par('si', q.i, 25 * ka, 24 * ka, D.a.ei || -1, 'ei', 'i');
      par('hd', q.pd, 36 * kp, 35 * kp, 1, 'kd', 'pd'); par('hi', q.pi, 36 * kp, 35 * kp, -1, 'ki', 'pi');
      const recta = (H, k, e) => { const x = (H[0] + e[0]) / 2, y = (H[1] + e[1]) / 2; return [x + (k[0] - x) * .45, y + (k[1] - y) * .45]; };
      J.kd = recta(J.hd, J.kd, J.pd); J.ki = recta(J.hi, J.ki, J.pi);
    }
    J.falta = Math.max(...fal); J.tramos = tramos; return J;
  }
  const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
  const giro = (a, b, k) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * k; };
  const ext = {};
  function esqueleto(D, k, k2 = 0) {
    const J = huesos(D, pose(D, k)), l = D.id && ARCO[D.id];
    if (l) {
      const E = ext[D.id] || (ext[D.id] = [huesos(D, pose(D, 0)), huesos(D, pose(D, 1))]);
      l.split(' ').forEach((n) => {
        const [, raiz, j, l1, l2] = J.tramos.find((x) => x[0] === n), v = n === 'm2' ? k2 : k, R = J[raiz], [A, B] = E;
        const a1 = giro(ang(A[raiz], A[j]), ang(B[raiz], B[j]), v), a2 = giro(ang(A[j], A[n]), ang(B[j], B[n]), v);
        J[j] = [R[0] + l1 * Math.cos(a1), R[1] + l1 * Math.sin(a1)]; J[n] = [J[j][0] + l2 * Math.cos(a2), J[j][1] + l2 * Math.sin(a2)];
      });
    }
    if (D.v === 'lado') { if (!D.dosM) { J.e2 = J.e; J.m2 = J.m; } if (!D.dosP) { J.k2 = J.k; J.p2 = J.p; } }
    // Curva de la espalda: natural, salvo que el ejercicio la redondee
    const q = pose(D, k); J.cv = q.cv ?? 1.3;
    return J;
  }

  /* ---------- trazos ---------- */
  function tramo(a, b, r1, r2, c) {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, x = dy / d, y = -dx / d;
    const q = (p, r, s) => n1(p[0] + x * r * s) + ' ' + n1(p[1] + y * r * s);
    return `<path class="${c}" d="M${q(a, r1, 1)}L${q(b, r2, 1)}A${r2} ${r2} 0 0 1 ${q(b, r2, -1)}L${q(a, r1, -1)}A${r1} ${r1} 0 0 1 ${q(a, r1, 1)}Z"/>`;
  }
  // Punto entre dos articulaciones contado desde la de abajo, corrido hacia el frente
  const en = (a, b, k, f) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; return [a[0] + dx * k - dy / d * f, a[1] + dy * k + dx / d * f]; };
  const cir = (p, r, c) => `<circle class="${c}" cx="${n1(p[0])}" cy="${n1(p[1])}" r="${n1(r)}"/>`;
  const rec = (x, y, w, h, c, rx = 2) => `<rect class="${c}" x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${rx}"/>`;
  // Contorno cerrado y suave que pasa por todos los puntos
  function curva(p, c) {
    const n = p.length, g = (i) => p[(i + n) % n], f = (x, y) => n1(x) + ' ' + n1(y); let d = 'M' + f(...p[0]);
    for (let i = 0; i < n; i++) { const [a, b, e, h] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${f(b[0] + (e[0] - a[0]) / 6, b[1] + (e[1] - a[1]) / 6)} ${f(e[0] - (h[0] - b[0]) / 6, e[1] - (h[1] - b[1]) / 6)} ${f(...e)}`; }
    return `<path class="${c}" d="${d}Z"/>`;
  }
  // Extremidad con forma: F y B son [posición desde la raíz, ancho] por delante y por detrás
  const forma = (R, X, F, B, c) => curva([...F.map(([k, w]) => en(X, R, 1 - k, w)), ...B.slice().reverse().map(([k, w]) => en(X, R, 1 - k, -w))], c);
  // Músculo: huso entre k0 y k1, corrido f hacia el frente, con una fibra clara encima
  function huso(R, X, k0, k1, f, w, c) {
    const p = (k, x) => en(X, R, 1 - k, x), m = (a) => k0 + (k1 - k0) * a;
    return curva([p(k0, f), p(m(.3), f + w), p(m(.65), f + w * .8), p(k1, f * .8), p(m(.65), f - w * .8), p(m(.3), f - w)], c)
      + (c === 'mg' ? '' : `<path class="fi" d="M${p(m(.2), f + w * .3).map(n1).join(' ')}Q${p(m(.5), f + w * .75).map(n1).join(' ')} ${p(m(.8), f + w * .2).map(n1).join(' ')}"/>`);
  }

  const cuadro = {};
  function caja(id) {
    if (cuadro[id]) return cuadro[id];
    const D = F[id], xs = [], ys = [], va = (x, y) => { xs.push(x); ys.push(y); };
    [0, .5, 1].forEach((k) => { const J = esqueleto(D, k, k);
      for (const n in J) if (Array.isArray(J[n]) && typeof J[n][0] === 'number') { const r = n === 'c' ? 12 : 9; va(J[n][0] - r, J[n][1] - r); va(J[n][0] + r, Math.min(J[n][1] + r, 156)); }
      D.eq.forEach((e) => { if (e[0] === 'disco') { const p = J[e[1]]; va(p[0] + e[2] - e[4] - 1, p[1] + e[3] - e[4] - 1); va(p[0] + e[2] + e[4] + 1, 150); } if (e[0] === 'cable') va(e[1] + 4, e[2] - 4); if (e[0] === 'torre') { va(e[1] - 10, 150); va(e[1] + 10, 150); } if (e[0] === 'caja' || e[0] === 'banco') { va(e[1], 150); va(e[2], 150); } if (e[0] === 'rueda') va(J.m[0] + 13, 150); }); });
    let x = Math.min(...xs) - 4, y = Math.min(...ys) - 4, w = Math.max(...xs) + 4 - x, h = Math.max(...ys) + 4 - y;
    const W = Math.max(w, h * 1.2, 130), H = W / 1.2; x -= (W - w) / 2; y -= H - h;
    return (cuadro[id] = [x, y, W, H].map(n1));
  }

  /* ---------- equipo ---------- */
  function equipo(e, J, B, D) {
    const [t, a, b, c, d] = e, p = J[a];
    const patas = (x1, x2, y) => rec(x1, y, 4, 150 - y, 'eq', 1) + rec(x2, y, 4, 150 - y, 'eq', 1) + rec(x1 - 3, 147.5, 10, 3, 'eq', 1.5) + rec(x2 - 3, 147.5, 10, 3, 'eq', 1.5);
    switch (t) {
      case 'piso': return ['<path class="pi" d="M' + B[0] + ' 151H' + (B[0] + B[2]) + '"/>', ''];
      case 'disco': { const q = [p[0] + b, p[1] + c]; return ['', cir(q, d, 'di') + cir(q, d * .8, 'di3') + cir(q, d * .55, 'di2') + `<path class="br" d="M${n1(q[0] - d * .62)} ${n1(q[1] - d * .62)}A${n1(d * .88)} ${n1(d * .88)} 0 0 1 ${n1(q[0] + d * .3)} ${n1(q[1] - d * .83)}"/>` + cir(q, d * .2, 'me') + cir(q, d * .08, 'eq')]; }
      case 'manc': return ['', `<g transform="translate(${n1(p[0])} ${n1(p[1])}) rotate(${b})">${rec(-8, -1.6, 16, 3.2, 'me')}${rec(-8.6, -6, 4, 12, 'di', 1.5)}${rec(-11.6, -4.6, 3.4, 9.2, 'di', 1.5)}${rec(4.6, -6, 4, 12, 'di', 1.5)}${rec(8.2, -4.6, 3.4, 9.2, 'di', 1.5)}</g>`];
      case 'caja': case 'banco': { const m = t === 'caja' ? 4 : 9; return [(150 - c > 14 ? patas(a + m, b - m - 4, c + 7) : '') + rec(a, c, b - a, 7, 'ac', 3) + rec(a + 1.5, c + .8, b - a - 3, 1.8, 'acl', 1), '']; }
      case 'colchon': return [rec(a, c, b - a, d - c, 'ac', 7) + rec(a + 3, c + 3, b - a - 6, d - c - 6, 'acl', 5), ''];
      case 'respaldo': { const g = rad(c), s = Math.sin(g), k = -Math.cos(g), q = (l, f) => [a + l * s + k * f, b + l * k - s * f]; return [tramo(q(-2, 14.5), q(54, 14.5), 3.8, 3.8, 'ac') + tramo(q(0, 12.6), q(52, 12.6), .9, .9, 'acl'), '']; }
      case 'torre': {
        // Con cable, las placas suben lo que se estira el cable
        const ca = D.eq.find((x) => x[0] === 'cable'); if (!ca) return [rec(a - 3, b, 6, 150 - b, 'eq', 1) + rec(a - 9, 147, 18, 3.5, 'eq', 1), ''];
        const lg = (j) => Math.hypot(j[ca[3]][0] - ca[1], j[ca[3]][1] - ca[2]);
        const z = D.lg ?? (D.lg = Math.min(lg(esqueleto(D, 0)), lg(esqueleto(D, 1)))), su = Math.max(0, Math.min(150 - b - 46, (lg(J) - z) * .7));
        const pl = [0, 1, 2, 3].map((i) => rec(a - 7, 121 + i * 5 - su, 14, 4.2, 'pl', 1)).join('') + [0, 1].map((i) => rec(a - 7, 141 + i * 4.4, 14, 3.8, 'pl0', 1)).join('');
        return [`<path class="ca" d="M${a} ${b + 4}V${n1(121 - su)}"/>` + rec(a - 9.5, b, 3, 150 - b, 'eq', 1) + rec(a + 6.5, b, 3, 150 - b, 'eq', 1) + rec(a - 10, b - 2, 20, 5, 'eq', 1.5) + (Math.abs(ca[1] - a) > 11 && ca[2] < b + 10 ? rec(Math.min(ca[1], a), b - 1, Math.abs(ca[1] - a), 4, 'eq', 1.5) : '') + pl, ''];
      }
      case 'cable': { const q = J[c]; return ['', `<path class="ca" d="M${a} ${b}L${n1(q[0])} ${n1(q[1])}"/>` + cir([a, b], 4.4, 'eq') + cir([a, b], 2, 'me')]; }
      case 'agarre': return ['', tramo([p[0] - 1, p[1] - 4], [p[0] + 1, p[1] + 4], 1.8, 1.8, 'me')];
      case 'rodillo': return ['', cir([p[0] + b, p[1] + c], 6, 'ac') + cir([p[0] + b, p[1] + c], 2, 'me')];
      case 'placa': return [rec(p[0] + 7, p[1] - 24, 5, 40, 'eq') + rec(p[0] + 12, p[1] - 3, 40, 4, 'me', 1), ''];
      case 'placaF': return [rec(a, b, 5, c - b, 'eq') + rec(a - 1, c, 7, 150 - c, 'eq', 1), ''];
      case 'toalla': return ['', rec(p[0] - 11, 147.4, 24, 3.2, 'to', 1.5)];
      case 'rueda': return ['', cir([p[0], 139], 11, 'di') + cir([p[0], 139], 7.5, 'di2') + cir([p[0], 139], 3, 'me')];
      case 'barraH': return [rec(a, c - 2.5, b - a, 5, 'me', 2.5), ''];
      case 'barraF': return [rec(a + 10, b, 5, c - b, 'eq', 0) + rec(a - 14, b - 2, 32, 5, 'me', 2.5), ''];
    }
    return ['', ''];
  }

  /* ---------- cuerpo ---------- */
  const zapato = (p, g, c, esc = 1) => `<g transform="translate(${n1(p[0])} ${n1(p[1])}) rotate(${n1(g)}) scale(${esc} 1)"><path class="${c}" d="M-4.4 -3.4C-5.6 0 -5.4 3 -4.8 4.6H13.6C14.4 2 11.6 .8 8.6 .2 6 -.4 4.4 -2 3.6 -3.8Z"/><path class="su" d="M-5 3.8H13.9V5.6Q13.9 6.4 13 6.4H-4Q-5 6.4 -5 5.6Z"/></g>`;
  const cabeza = (p, g, v) => `<g transform="translate(${n1(p[0])} ${n1(p[1])}) rotate(${n1(g)})">${v === 'lado'
    ? '<path class="cu" d="M-7.6 -1C-7.6 -7 -3.6 -10.4 1 -10.2 5.6 -10 8 -7 8 -3.4L10 .4 8.2 1.4 8.4 4.4C8.4 7.6 6.4 9 3.6 9L-2 6.6C-5.8 5.6 -7.6 3 -7.6 -1Z"/><path class="so" d="M-2 6.6L3.6 9C6.4 9 8.4 7.6 8.4 5.6 5 7 1 5 -2 3Z"/><path class="pe" d="M8 -5.6C7.6 -9.4 4.4 -11.4 .6 -11.2 -4.6 -11 -8.2 -7 -7.9 -1.2 -7.8 .8 -7 2.4 -6 3.2L-4 1.4C-3.6 -.6 -2.6 -1.8 -1 -1.8L.4 .2 .8 -3.6C2.6 -5.8 5.4 -4.8 8 -5.6Z"/><ellipse class="or" cx="-1.4" cy=".8" rx="1.7" ry="2.4"/>'
    : v === 'atras' ? '<ellipse class="cu" cx="-7.6" cy=".6" rx="1.7" ry="2.6"/><ellipse class="cu" cx="7.6" cy=".6" rx="1.7" ry="2.6"/><path class="cu" d="M-7 0C-7 7 -4 9 0 9S7 7 7 0Z"/><path class="pe" d="M-7.8 -1C-8.4 -8 -4.6 -11.4 0 -11.4S8.4 -8 7.8 -1C7.4 3 5.6 5.6 3.6 5.2 1.6 4.8 -1.6 4.8 -3.6 5.2 -5.6 5.6 -7.4 3 -7.8 -1Z"/>'
    : '<ellipse class="cu" cx="-7.6" cy=".6" rx="1.7" ry="2.6"/><ellipse class="cu" cx="7.6" cy=".6" rx="1.7" ry="2.6"/><path class="cu" d="M-7.4 -2C-7.4 -8 -4.4 -10.4 0 -10.4S7.4 -8 7.4 -2C7.4 5 4 9.6 0 9.6S-7.4 5 -7.4 -2Z"/><path class="pe" d="M-7.8 -1C-8.8 -8 -4.8 -11.8 0 -11.8S8.8 -8 7.8 -1C7 -3.4 6.4 -5 5.4 -6 2 -4.8 -2 -4.8 -5.4 -6 -6.4 -5 -7 -3.4 -7.8 -1Z"/><path class="ra" d="M-4.4 -1.4H-1.8M1.8 -1.4H4.4M-1.6 5H1.6M0 0V2.2"/>'}</g>`;
  const T = {
    musloF: [[-.1, 5], [.05, 8.4], [.35, 8.8], [.7, 6.6], [.95, 5.4], [1.08, 3]], musloB: [[-.1, 5], [.05, 8.8], [.35, 7.8], [.7, 5.8], [.95, 4.8], [1.08, 3]],
    pantF: [[-.08, 3], [.02, 5], [.3, 4.4], [.7, 3.2], [1, 3], [1.06, 1.6]], pantB: [[-.08, 3], [.02, 4.6], [.28, 6.8], [.62, 4], [1, 2.8], [1.06, 1.6]],
    brazoF: [[-.16, 3], [.02, 5.8], [.45, 5], [.85, 3.8], [1.08, 2.4]], brazoB: [[-.16, 3], [.02, 6], [.42, 5.2], [.85, 4], [1.08, 2.4]],
    antF: [[-.08, 2.4], [.05, 4], [.3, 4.5], [.75, 2.9], [1, 2.5]], antB: [[-.08, 2.4], [.05, 4], [.3, 4], [.75, 2.7], [1, 2.5]],
  };
  const medio = (B) => B.map(([k], i) => [k, -B[i][1] * .1]); // línea de sombra, un poco detrás del eje
  const hinca = (F, d) => F.map(([k, w], i) => [k, i && i < F.length - 1 ? w + d : w]);

  function cuerpo(id, k, k2 = 0) {
    const D = F[id], J = esqueleto(D, k, k2), B = caja(id), M = P.E[id].m, baja = BAJA.includes(id), ac = Math.max(baja ? 1 - k : k, k2);
    const mu = (x) => (M[x] ? (M[x] === 1 ? 'mu' : 'mu2') : 'mg'), hin = (x) => (M[x] ? 1 + .16 * ac : 1); // el músculo se hincha al contraerse
    const eq = D.eq.map((e) => equipo(e, J, B, D)), at = eq.map((e) => e[0]).join(''), ad = eq.map((e) => e[1]).join('');
    // Forma + sombra por detrás; con borde se separa de lo que tapa
    const parte = (R, X, f, b, c, borde) => (borde ? forma(R, X, f, b, 'bo') : '') + forma(R, X, f, b, c) + (c === 'cu' ? forma(R, X, medio(b), b, 'so') : '');
    let s = '';
    const xs = [J.h[0], J.s[0], ...(D.v === 'lado' ? [J.p[0], J.p2[0]] : [J.pd[0], J.pi[0]])], x0 = Math.min(...xs) - 8, x1 = Math.max(...xs) + 10;
    if (D.eq.includes(piso)) s += `<ellipse class="sm" cx="${n1((x0 + x1) / 2)}" cy="151.4" rx="${n1((x1 - x0) / 2)}" ry="2.6"/>`;
    if (D.v === 'lado') {
      const n = en(J.h, J.s, 0, 1), nx = n[0] - J.h[0], ny = n[1] - J.h[1], ins = baja ? k : 1 - k;
      const tp = (a, f) => { const q = mez(J.h, J.s, a), g = a > 0 && a < 1 ? J.cv * 4 * a * (1 - a) + f : f; return [q[0] + nx * g, q[1] + ny * g]; };
      const brazo = (e, m, c, v) => { let z = '';
        z += parte(J.s, e, T.brazoF, T.brazoB, c, v) + parte(e, m, T.antF, T.antB, c, v);
        if (v) z += forma(J.s, e, T.brazoF, T.brazoB, c) + huso(J.s, e, .2, .88, -2.3, 2.3 * hin('triceps'), mu('triceps')) + huso(J.s, e, .24, .9, 2, 2.3 * hin('biceps'), mu('biceps')) + curva([en(e, J.s, 1.2, 0), en(e, J.s, 1.06, 5), en(e, J.s, .8, 4.2), en(e, J.s, .56, .2), en(e, J.s, .8, -4.4), en(e, J.s, 1.06, -5.2)], mu('hombro')) + huso(e, m, .06, .62, 1.2, 1.7, 'mg');
        return z + cir(m, 3.7, c) + (v ? cir(en(m, e, -.02, -1.4), 1.9, 'so') : ''); };
      const pierna = (r, p, g, c, v) => { let z = '';
        z += parte(r, p, T.pantF, T.pantB, c, v) + (v ? huso(r, p, .06, .6, -3.1, 2.6 * hin('pantorrilla'), mu('pantorrilla')) : '') + zapato(p, g, v ? 'za' : 'za2')
          + parte(J.h, r, T.musloF, T.musloB, c, v) + forma(J.h, r, hinca(T.musloF, .5).slice(0, 3).concat([[.52, 8.4]]), hinca(T.musloB, .5).slice(0, 3).concat([[.52, 7.4]]), v ? 'ro' : 'ro2');
        if (v) z += huso(J.h, r, .16, .97, 3.4, 3.4 * hin('cuadriceps'), M.cuadriceps ? mu('cuadriceps') : 'mr') + huso(J.h, r, .18, .95, -3.4, 2.9 * hin('femoral'), M.femoral ? mu('femoral') : 'mr') + cir(en(p, r, 1, 2.4), 2.4, 'mg');
        return z; };
      // El glúteo va entre la espalda baja y el muslo, y gira con los dos
      const nalga = (c) => { const m = en(J.k, J.h, 1, -1), a = [m[0] - J.h[0] - nx, m[1] - J.h[1] - ny], l = Math.hypot(...a) || 1, u = [a[0] / l, a[1] / l], w = hin('gluteo');
        const q = (x, y) => [J.h[0] + u[0] * x - u[1] * y, J.h[1] + u[1] * x + u[0] * y]; return curva([q(9.6 * w, 0), q(6.4, 6.4), q(.4, 6.8), q(-2.6, 0), q(.4, -6.8), q(6.4, -6.4)], c); };
      const pecho = 9.6 + .9 * ins;
      const espalda = (c) => curva([tp(.98, -6.6), tp(.8, -8.8), tp(.55, -7), tp(.34, -5.4), tp(.52, -1.4), tp(.78, -.6)], c), pectoral = (c) => curva([tp(.96, 2.6), tp(.95, 7.6), tp(.8, pecho - .5), tp(.66, 8), tp(.68, 4), tp(.82, 1.6)], c);
      const tr = [tp(-.12, 3), tp(0, 7.4), tp(.3, 6.8), tp(.58, 8.2), tp(.8, pecho), tp(.97, 8), tp(1.1, 3.4), tp(1.12, -3.6), tp(.98, -8), tp(.75, -9.4), tp(.42, -6.6), tp(.2, -6.8), tp(0, -9.2), tp(-.12, -5)];
      s += brazo(J.e2, J.m2, 'cu2') + pierna(J.k2, J.p2, J.pf2, 'cu2')
        + tramo(J.s, J.c, 5, 4.4, 'cu') + tramo(en(J.s, J.c, 0, -1.6), en(J.s, J.c, .8, -1.6), 3.2, 2.6, 'so') + cabeza(J.c, J.th * 180 / Math.PI, 'lado')
        + curva(tr, 'cu') + curva([tp(.98, -8), tp(.75, -9.4), tp(.42, -6.6), tp(.2, -6.8), tp(0, -9.2), tp(.1, -2), tp(.45, -1.6), tp(.8, -2.4)], 'so')
        + espalda(mu('espalda'))
        + pectoral(mu('pecho'))
        + [.2, .35, .5].map((a) => curva([tp(a, 6.6), tp(a + .12, 7.2), tp(a + .12, 3.4), tp(a, 3)], mu('abdomen'))).join('')
        + curva([tp(-.1, 4), tp(.02, 7.9), tp(.17, 7.4), tp(.17, -7.2), tp(.02, -9.7), tp(-.1, -6)], 'ro')
        + pierna(J.k, J.p, J.pf, 'cu', true) + nalga(M.gluteo ? mu('gluteo') : 'mr')
        + brazo(J.e, J.m, 'cu', true) + (M.pecho === 1 ? pectoral('mu tr') : '') + (M.espalda === 1 ? espalda('mu tr') : '');
    } else {
      const pt = (a, f) => en(J.h, J.s, a, f), g = J.t * 180 / Math.PI, at2 = !!D.atras;
      const esp = (l) => l.concat(l.slice().reverse().map(([a, f]) => [a, -f])).map(([a, f]) => pt(a, f));
      const lad = (z, sg) => { const S = J['s' + z], E = J['e' + z], m = J[z], H = J['h' + z], R = J['k' + z], X = J['p' + z];
        const q = (R0, X0, f, b, c, bo) => sg > 0 ? parte(R0, X0, f, b, c, bo) : (bo ? forma(R0, X0, b, f, 'bo') : '') + forma(R0, X0, b, f, c) + (c === 'cu' ? forma(R0, X0, b, medio(f).map(([a, w]) => [a, w]), 'so') : '');
        const h = (R0, X0, a, b, f, w, c) => huso(R0, X0, a, b, f * sg, w, c);
        return { pierna: q(R, X, [[-.08, 3], [.02, 4.6], [.3, 5.8], [.65, 3.8], [1, 2.9]], [[-.08, 3], [.02, 4.4], [.26, 5.2], [.62, 3.4], [1, 2.8]], 'cu') + h(R, X, .08, .55, 2.4, 1.9, mu('pantorrilla')) + h(R, X, .08, .5, -2.2, 1.7, mu('pantorrilla'))
            + zapato([X[0], X[1]], sg > 0 ? 5 : -5, 'za', sg * .72)
            + q(H, R, [[-.12, 4], [.05, 8], [.35, 7.6], [.75, 5.6], [1.04, 4]], [[-.12, 4], [.05, 6.6], [.35, 6.6], [.75, 5], [1.04, 4]], 'cu') + h(H, R, .3, .98, 2.6, 2.4, at2 ? 'mg' : mu('cuadriceps')) + h(H, R, .36, 1, -2.4, 2, at2 ? 'mg' : mu('cuadriceps'))
            + forma(H, R, [[-.1, 5], [.05, 8.6], [.52, 8]], [[-.1, 6], [.05, 7], [.52, 7.6]].map(([a, w]) => [a, w]), 'ro'),
          gluteo: M.gluteo ? h(H, R, -.16, .3, 4.6, 3.4 * hin('gluteo'), mu('gluteo')) : '',
          brazo: q(S, E, T.brazoF, T.brazoB, 'cu', true) + q(E, m, T.antF, T.antB, 'cu', true) + forma(S, E, T.brazoF, T.brazoB, 'cu') + h(S, E, .26, .9, .4, 2.6, at2 ? mu('triceps') : mu('biceps'))
            + h(E, m, .06, .6, .8, 1.8, 'mg') + curva([en(E, S, 1.24, 0), en(E, S, 1.06, 5.6), en(E, S, .78, 4.6), en(E, S, .54, 0), en(E, S, .78, -4.6), en(E, S, 1.06, -5.6)], mu('hombro')) + cir(m, 3.7, 'cu') }; };
      const I = lad('i', -1), R = lad('d', 1);
      s += I.pierna + R.pierna + tramo(J.s, J.c, 5.2, 4.8, 'cu')
        + curva(esp([[-.06, 9], [.05, 12.6], [.3, 10.8], [.62, 13.4], [.86, 16], [1.02, 15], [1.1, 7]]), 'cu')
        + (at2 ? '' : curva([pt(.98, 0), pt(1, 14), pt(.84, 15), pt(.6, 12.6), pt(.3, 10.2), pt(.1, 11), pt(.3, 4), pt(.6, 3)], 'so'));
      if (at2) s += [1, -1].map((x) => curva([pt(.9, x * 1.4), pt(.86, x * 14.6), pt(.62, x * 12.6), pt(.34, x * 6), pt(.26, x * 1)], mu('espalda')) + curva([pt(1.14, x * 1), pt(1.02, x * 11), pt(.92, x * 8), pt(.66, x * .8)], M.espalda ? 'mu2' : 'mg')).join('');
      else s += [1, -1].map((x) => curva([pt(.95, x * 1), pt(.97, x * 9), pt(.86, x * 13.4), pt(.7, x * 10.4), pt(.67, x * 4), pt(.72, x * .9)], mu('pecho'))
        + [.2, .34, .48].map((a) => curva([pt(a, x * .7), pt(a, x * 4.6), pt(a + .11, x * 5), pt(a + .11, x * .7)], mu('abdomen'))).join('') + curva([pt(.22, x * 7), pt(.26, x * 9.6), pt(.56, x * 11.6), pt(.56, x * 7.4)], mu('abdomen') === 'mg' ? 'mg' : 'mu2')).join('');
      s += curva(esp([[-.12, 10], [.02, 13.4], [.17, 11.8]]), 'ro') + I.gluteo + R.gluteo + (D.a.hc ? '' : cabeza(J.c, g, at2 ? 'atras' : 'frente')) + I.brazo + R.brazo + (D.a.hc ? cabeza(J.c, g, 'atras') : '');
    }
    return at + s + ad;
  }
  const svg = (id, k = 1, c = '') => `<svg class="fig ${c}" viewBox="${caja(id).join(' ')}" aria-hidden="true">${cuerpo(id, k)}</svg>`;
  for (const id in F) F[id].id = id;
  const G = { F, svg, cuerpo, esqueleto, fase };
  if (typeof module !== 'undefined') module.exports = G; else root.G = G;
})(this);
