// Dibujos de los ejercicios: una figura articulada que va de la posición A a la B.
// Medidas en un plano con el piso en y=150. De lado mira a la derecha; t = inclinación del torso (0 de pie, 90 boca abajo, -90 boca arriba).
(function (root) {
  const P = typeof module !== 'undefined' ? require('./programa.js') : root.P;
  const F = {};
  const lado = (id, a, b, eq = [], o = {}) => (F[id] = { v: 'lado', a, b: { ...a, ...b }, eq, ...o });
  const frente = (id, a, b, eq = [], o = {}) => (F[id] = { v: 'frente', a, b: { ...a, ...b }, eq, ...o });
  // h cadera, m mano, m2 mano de atrás, r mano medida desde el hombro, p tobillo, p2 el de atrás, f y f2 inclinación del pie
  const pie = { h: [100, 75], t: 2, p: [100, 144] };
  const abajo = [105, 81];
  const piso = ['piso'];
  const disco = (en = 'm', x = 0, y = 0, r = 15) => ['disco', en, x, y, r];
  const mancH = ['manc', 'm', 0], mancV = ['manc', 'm', 90];

  /* Glúteo y femoral */
  lado('hip', { h: [96, 132], t: -50, p: [137, 144], m: [99, 121] }, { h: [102, 106], t: -90, m: [104, 96] }, [piso, ['caja', 30, 70, 114], disco('h', 3, -11)]);
  const pu = [{ h: [98, 140], t: -90, p: [130, 144], m: [97, 146] }, { h: [94, 122], t: -115 }];
  lado('puenteB', { ...pu[0], m: [99, 130] }, { ...pu[1], m: [97, 112] }, [piso, disco('h', 3, -11)]);
  lado('puente', ...pu, [piso]);
  lado('puente1', { ...pu[0], p2: [160, 116] }, { ...pu[1], p2: [153, 86] }, [piso], { dosP: 1 });
  lado('rdl', { ...pie, m: abajo }, { h: [82, 82], t: 72, m: [110, 115] }, [piso, disco()]);
  lado('rdlM', { ...pie, m: abajo }, { h: [82, 82], t: 72, m: [112, 115] }, [piso, mancH]);
  lado('pm', { h: [78, 106], t: 55, p: [100, 144], m: [111, 130] }, { ...pie, m: abajo }, [piso, disco('m', 0, 0, 18)]);
  lado('curlPolea', { h: [100, 75], t: 8, p: [106, 142], p2: [96, 144], m: [140, 62] }, { p: [69, 96], f: 100 }, [piso, ['torre', 158, 20], ['cable', 154, 140, 'p']], { dosP: 1 });
  lado('curlMaq', { h: [104, 104], t: 90, p: [35, 106], m: [150, 128], f: 90 }, { p: [66, 72], f: 200 }, [piso, ['banco', 62, 156, 114], ['rodillo', 'p', -1, -7]]);
  lado('curlDesliz', { h: [90, 131], t: -104, p: [152, 143], m: [92, 146], f: -70 }, { h: [88, 121], t: -116, p: [116, 143], f: -40 }, [piso, ['toalla', 'p']]);

  /* Zancadas */
  const zb = { h: [100, 108], t: 10, p: [120, 144], p2: [54, 137], f2: 65, m: [110, 115] };
  lado('zancAtras', { h: [114, 75], t: 2, p: [118, 144], p2: [112, 144], f2: 0, m: [117, 81] }, zb, [piso, mancH], { dosP: 1 });
  lado('zancCam', { h: [84, 75], t: 2, p: [88, 144], p2: [80, 144], f2: 0, m: [87, 81] }, zb, [piso, mancH], { dosP: 1 });
  lado('subidas', { h: [97, 81], t: 14, p: [124, 114], p2: [92, 144], m: [109, 88] }, { h: [122, 45], t: 2, p2: [116, 112], m: [125, 51] }, [piso, ['caja', 106, 152, 120], mancH], { dosP: 1 });

  /* Cuádriceps */
  lado('sentadilla', { h: [100, 75], t: 5, p: [100, 144], r: [5, -5] }, { h: [77, 111], t: 38, r: [7, -2] }, [piso, disco('s', -5, -5)]);
  lado('frontal', { h: [100, 75], t: 2, p: [100, 144], r: [7, -8] }, { h: [80, 112], t: 20, r: [8, -7] }, [piso, disco('s', 9, -5)]);
  lado('goblet', { h: [100, 75], t: 2, p: [100, 144], r: [16, 9] }, { h: [80, 112], t: 22, r: [18, 6] }, [piso, mancV]);
  lado('bulgara', { h: [100, 81], t: 6, p: [116, 144], p2: [46, 110], f2: 110, m: [106, 88] }, { h: [92, 109], t: 16, m: [106, 117] }, [piso, ['caja', 24, 58, 118], mancH], { dosP: 1 });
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
  frente('cruce', { h: [92, 75], pd: [102, 144], pi: [80, 144], d: [150, 14], i: [68, 74], ei: 1 }, { d: [102, 68] }, [piso, ['torre', 184, -8], ['cable', 180, -6, 'd'], ['agarre', 'd']]);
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
  lado('curlAlt', { ...pie, m: [107, 80], m2: [109, 80] }, { m: [118, 44] }, [piso, ['manc', 'm2', 0], mancH], { dosM: 1 });
  lado('martillo', { ...pie, m: [107, 80], m2: [109, 80] }, { m: [118, 44] }, [piso, ['manc', 'm2', 0], mancV], { dosM: 1 });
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
  lado('crunch', { h: [90, 110], t: 12, p: [62, 146], f: 175, m: [112, 52] }, { h: [84, 111], t: 74, c: 40, m: [138, 112] }, [piso, ['torre', 166, -8], ['cable', 134, -6, 'm'], ['agarre', 'm']]);
  lado('rueda', { h: [76, 109], t: 62, p: [40, 146], f: 175, m: [120, 134] }, { h: [100, 122], t: 82, m: [184, 138] }, [piso, ['rueda', 'm']]);
  lado('piernas', { h: [92, 140], t: -90, p: [161, 134], f: -60, m: [92, 146] }, { h: [90, 131], t: -102, p: [102, 62], f: -100 }, [piso]);
  lado('plancha', { h: [97, 119], t: 82, p: [29, 139], f: 80, m: [160, 145] }, { h: [97, 117.5] }, [piso]);
  frente('planchaLat', { h: [96, 131], t: 62, pd: [30, 146], pi: [30, 138], d: [160, 145], i: [92, 112], ed: -1, ei: 1 }, { h: [94, 116], t: 72 }, [piso]);

  /* Glúteo ligero */
  lado('patada', { h: [98, 76], t: 22, p: [104, 142], p2: [98, 144], m: [146, 70] }, { p: [46, 122], f: 40 }, [piso, ['torre', 160, 20], ['cable', 156, 140, 'p']], { dosP: 1 });
  frente('abduccion', { h: [100, 75], pd: [110, 142], pi: [92, 144], d: [122, 74], i: [54, 58], ed: -1 }, { pd: [150, 124] }, [piso, ['torre', 50, 10], ['cable', 54, 140, 'pd']]);

  /* ---------- dibujo ---------- */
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
  // Tramo del cuerpo: cápsula que se afina de r1 a r2
  function tramo(a, b, r1, r2, c) {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, x = dy / d, y = -dx / d;
    const q = (p, r, s) => n1(p[0] + x * r * s) + ' ' + n1(p[1] + y * r * s);
    return `<path class="${c}" d="M${q(a, r1, 1)}L${q(b, r2, 1)}A${r2} ${r2} 0 0 1 ${q(b, r2, -1)}L${q(a, r1, -1)}A${r1} ${r1} 0 0 1 ${q(a, r1, 1)}Z"/>`;
  }
  // Punto entre dos articulaciones, corrido hacia el frente (o hacia atrás si es negativo). a es la punta de abajo
  const en = (a, b, k, f) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; return [a[0] + dx * k - dy / d * f, a[1] + dy * k + dx / d * f]; };
  const cir = (p, r, c) => `<circle class="${c}" cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r}"/>`;
  const rec = (x, y, w, h, c, rx = 2, g) => `<rect class="${c}" x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${rx}"${g || ''}/>`;

  function esqueleto(D, k) {
    const q = {}; for (const x in { ...D.a, ...D.b }) q[x] = mez(D.a[x] ?? D.b[x], D.b[x], k);
    const t = rad(q.t || 0), L = q.L || 42, J = { h: q.h }, fal = [];
    const u = (A, B, l1, l2, s) => { const z = union(A, B, l1, l2, s); fal.push(z.falta); return z; };
    J.s = [q.h[0] + L * Math.sin(t), q.h[1] - L * Math.cos(t)];
    const th = t + rad(q.c || 0); J.c = q.hc ? [J.s[0] + q.hc[0], J.s[1] + q.hc[1]] : [J.s[0] + 18 * Math.sin(th), J.s[1] - 18 * Math.cos(th)];
    if (D.v === 'lado') {
      const m = q.r ? [J.s[0] + q.r[0], J.s[1] + q.r[1]] : q.m;
      let z = u(J.s, m, 25, 24, D.codo || -1); J.e = z.j; J.m = z.e;
      z = u(J.s, D.dosM ? q.m2 : m, 25, 24, D.codo || -1); J.e2 = z.j; J.m2 = z.e;
      z = u(J.h, q.p, 36, 35, 1); J.k = z.j; J.p = z.e;
      z = u(J.h, D.dosP ? q.p2 : q.p, 36, 35, 1); J.k2 = z.j; J.p2 = z.e;
      const punta = (p, f) => [p[0] + 12 * Math.cos(rad(f)), p[1] + 3 * Math.cos(rad(f)) + 12 * Math.sin(rad(f))];
      J.f = punta(J.p, q.f || 0); J.f2 = punta(J.p2, D.dosP ? q.f2 || 0 : q.f || 0);
    } else {
      const c = Math.cos(t), s = Math.sin(t), ka = q.ka || 1, kp = q.kp || 1;
      J.sd = [J.s[0] + 14 * c, J.s[1] + 14 * s]; J.si = [J.s[0] - 14 * c, J.s[1] - 14 * s];
      J.hd = [q.h[0] + 7 * c, q.h[1] + 7 * s]; J.hi = [q.h[0] - 7 * c, q.h[1] - 7 * s];
      let z = u(J.sd, q.d, 25 * ka, 24 * ka, D.a.ed || 1); J.ed = z.j; J.d = z.e;
      z = u(J.si, q.i, 25 * ka, 24 * ka, D.a.ei || -1); J.ei = z.j; J.i = z.e;
      z = u(J.hd, q.pd, 36 * kp, 35 * kp, 1); J.kd = recta(J.hd, z); J.pd = z.e;
      z = u(J.hi, q.pi, 36 * kp, 35 * kp, -1); J.ki = recta(J.hi, z); J.pi = z.e;
    }
    J.falta = Math.max(...fal); return J;
  }
  const recta = (H, z) => { const x = (H[0] + z.e[0]) / 2, y = (H[1] + z.e[1]) / 2; return [x + (z.j[0] - x) * .45, y + (z.j[1] - y) * .45]; };
  const cuadro = {};
  function caja(id) {
    if (cuadro[id]) return cuadro[id];
    const D = F[id], xs = [], ys = [], va = (x, y) => { xs.push(x); ys.push(y); };
    [0, 1].forEach((k) => { const J = esqueleto(D, k);
      for (const n in J) if (Array.isArray(J[n])) { const r = n === 'c' ? 11 : 9; va(J[n][0] - r, J[n][1] - r); va(J[n][0] + r, Math.min(J[n][1] + r, 156)); }
      D.eq.forEach((e) => { if (e[0] === 'disco') { const p = J[e[1]]; va(p[0] + e[2] - e[4] - 1, p[1] + e[3] - e[4] - 1); va(p[0] + e[2] + e[4] + 1, 150); } if (e[0] === 'cable') va(e[1] + 4, e[2]); if (e[0] === 'torre') va(e[1] + 4, 150); if (e[0] === 'caja' || e[0] === 'banco') { va(e[1], 150); va(e[2], 150); } if (e[0] === 'rueda') va(J.m[0] + 13, 150); }); });
    let x = Math.min(...xs) - 4, y = Math.min(...ys) - 4, w = Math.max(...xs) + 4 - x, h = Math.max(...ys) + 4 - y;
    const W = Math.max(w, h * 1.2, 130), H = W / 1.2; x -= (W - w) / 2; y -= H - h;
    return (cuadro[id] = [x, y, W, H].map(n1));
  }
  function equipo(e, J, B) {
    const [t, a, b, c, d] = e, p = J[a];
    switch (t) {
      case 'piso': return ['<path class="pi" d="M' + B[0] + ' 151H' + (B[0] + B[2]) + '"/>', ''];
      case 'disco': { const q = [p[0] + b, p[1] + c]; return ['', cir(q, d, 'di') + cir(q, d * .62, 'di2') + cir(q, 2.6, 'me')]; }
      case 'manc': return ['', `<g transform="translate(${n1(p[0])} ${n1(p[1])}) rotate(${b})">${rec(-8, -1.5, 16, 3, 'me')}${rec(-11, -5.5, 6, 11, 'di', 2)}${rec(5, -5.5, 6, 11, 'di', 2)}</g>`];
      case 'caja': return [rec(a, c, b - a, 7, 'ac', 3) + rec(a + 4, c + 7, 4, 143 - c, 'eq', 0) + rec(b - 8, c + 7, 4, 143 - c, 'eq', 0), ''];
      case 'banco': return [rec(a, c, b - a, 7, 'ac', 3) + rec(a + 8, c + 7, 4, 143 - c, 'eq', 0) + rec(b - 12, c + 7, 4, 143 - c, 'eq', 0), ''];
      case 'colchon': return [rec(a, c, b - a, d - c, 'ac', 6), ''];
      case 'respaldo': { const g = rad(c), s = Math.sin(g), k = -Math.cos(g), q = (l, f) => [a + l * s + k * f, b + l * k - s * f]; return [tramo(q(-2, 14), q(52, 14), 3.5, 3.5, 'ac'), '']; }
      case 'torre': return [rec(a - 3, b, 6, 150 - b, 'eq', 1), ''];
      case 'cable': { const q = J[c]; return [`<path class="ca" d="M${a} ${b}L${n1(q[0])} ${n1(q[1])}"/>` + cir([a, b], 4, 'me'), '']; }
      case 'agarre': return ['', cir(p, 4, 'me')];
      case 'rodillo': return ['', cir([p[0] + b, p[1] + c], 5.5, 'ac')];
      case 'placa': return [rec(p[0] + 6, p[1] - 22, 5, 36, 'eq'), ''];
      case 'placaF': return [rec(a, b, 5, c - b, 'eq'), ''];
      case 'toalla': return ['', rec(p[0] - 9, 147, 20, 3.5, 'ac', 1)];
      case 'rueda': return ['', cir([p[0], 139], 11, 'di') + cir([p[0], 139], 4, 'me')];
      case 'barraH': return [rec(a, c - 2.5, b - a, 5, 'eq'), ''];
      case 'barraF': return [rec(a - 14, b - 2, 32, 5, 'eq') + rec(a + 10, b, 5, c - b, 'eq', 0), ''];
    }
    return ['', ''];
  }
  const borde = (x) => x.replace(/class="cu"/g, 'class="bo"');
  function cuerpo(id, k) {
    const D = F[id], J = esqueleto(D, k), B = caja(id), M = P.E[id].m;
    const mu = (x) => (M[x] ? (M[x] === 1 ? 'mu' : 'mu2') : '');
    const eq = D.eq.map((e) => equipo(e, J, B)), at = eq.map((e) => e[0]).join(''), ad = eq.map((e) => e[1]);
    let s = '';
    if (D.v === 'lado') {
      const brazo = (e, m, c, v) => tramo(e, J.s, 4.4, 5.8, c) + tramo(m, e, 3, 4.4, c) + cir(m, 3.6, c)
        + (v && mu('biceps') ? tramo(en(e, J.s, .25, 1.6), en(e, J.s, .72, 1.8), 2.6, 3, mu('biceps')) : '') + (v && mu('triceps') ? tramo(en(e, J.s, .22, -1.6), en(e, J.s, .78, -1.8), 2.6, 3.2, mu('triceps')) : '');
      const pierna = (r, p, f, c, v) => tramo(r, J.h, 5.8, 8.6, c) + tramo(p, r, 3.4, 5.8, c) + tramo(p, f, 3.4, 2.4, c)
        + (v && mu('cuadriceps') ? tramo(en(r, J.h, .12, 2.6), en(r, J.h, .8, 4), 2.8, 4, mu('cuadriceps')) : '') + (v && mu('femoral') ? tramo(en(r, J.h, .12, -2.6), en(r, J.h, .72, -3.8), 2.6, 4, mu('femoral')) : '')
        + (v && mu('pantorrilla') ? tramo(en(p, r, .45, -1.6), en(p, r, .82, -2.2), 2.4, 3.2, mu('pantorrilla')) : '');
      // Brazo y pierna del otro lado, detrás y más oscuros
      s = brazo(J.e2, J.m2, 'cu2') + pierna(J.k2, J.p2, J.f2, 'cu2')
        + tramo(J.s, J.c, 4.5, 4.5, 'cu') + cir(J.c, 9, 'cu') + tramo(J.h, J.s, 9, 9.6, 'cu')
        + (mu('espalda') ? tramo(en(J.h, J.s, .4, -4), en(J.h, J.s, .92, -4.4), 3.6, 5, mu('espalda')) : '')
        + (mu('pecho') ? tramo(en(J.h, J.s, .7, 4.6), en(J.h, J.s, .94, 4.4), 4.4, 4.8, mu('pecho')) : '')
        + (mu('abdomen') ? tramo(en(J.h, J.s, .12, 4.6), en(J.h, J.s, .58, 5), 3.8, 4, mu('abdomen')) : '')
        + borde(pierna(J.k, J.p, J.f, 'cu')) + pierna(J.k, J.p, J.f, 'cu', true) + (mu('gluteo') ? cir(en(J.h, J.s, 0, -3.4), 6.4, mu('gluteo')) : '')
        + borde(brazo(J.e, J.m, 'cu')) + brazo(J.e, J.m, 'cu', true) + (mu('hombro') ? cir(J.s, 5.6, mu('hombro')) : '');
    } else {
      const lad = (z, sg) => { const S = J['s' + z], E = J['e' + z], M = J[z], H = J['h' + z], R = J['k' + z], T = J['p' + z];
        return tramo(R, H, 5.6, 7.6, 'cu') + tramo(T, R, 3.4, 5.4, 'cu') + tramo(T, [T[0] + sg * 3, T[1] + 3], 3.4, 3, 'cu')
          + tramo(E, S, 4.4, 5.8, 'cu') + tramo(M, E, 3, 4.4, 'cu') + cir(M, 3.6, 'cu')
          + (mu('biceps') ? tramo(en(E, S, .25, 0), en(E, S, .7, 0), 2.6, 3, mu('biceps')) : ''); };
      const pt = (a, f) => en(J.h, J.s, a, f), pol = (l, c) => `<path class="${c}" stroke-linejoin="round" d="M${l.map((q) => q.map(n1).join(' ')).join('L')}Z"/>`;
      s = tramo(J.s, J.c, 4.6, 4.6, 'cu') + lad('i', -1) + lad('d', 1)
        + tramo(J.si, J.sd, 6, 6, 'cu') + pol([pt(1, -16), pt(1, 16), pt(.35, 11.5), pt(0, 13), pt(0, -13), pt(.35, -11.5)], 'cu')
        + (mu('espalda') ? pol([pt(.96, -13), pt(.96, 13), pt(.4, 7), pt(.22, 0), pt(.4, -7)], mu('espalda')) : '')
        + (mu('pecho') ? tramo(pt(.8, -9), pt(.78, -4), 5, 4.4, mu('pecho')) + tramo(pt(.78, 4), pt(.8, 9), 4.4, 5, mu('pecho')) : '')
        + (mu('abdomen') ? tramo(pt(.12, 0), pt(.55, 0), 5, 5.6, mu('abdomen')) : '')
        + (mu('hombro') ? cir(J.sd, 6, mu('hombro')) + cir(J.si, 6, mu('hombro')) : '') + (mu('gluteo') ? cir(en(J.kd, J.hd, .97, 2), 5.6, mu('gluteo')) + cir(en(J.ki, J.hi, .97, -2), 5.6, mu('gluteo')) : '')
        + (D.a.hc ? cir(J.c, 9, 'bo') : '') + cir(J.c, 9, 'cu');
    }
    return at + s + ad.join('');
  }
  const svg = (id, k = 1, c = '') => `<svg class="fig ${c}" viewBox="${caja(id).join(' ')}" aria-hidden="true">${cuerpo(id, k)}</svg>`;
  const G = { F, svg, cuerpo, esqueleto };
  if (typeof module !== 'undefined') module.exports = G; else root.G = G;
})(this);
