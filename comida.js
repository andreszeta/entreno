// Menú de dos semanas y lista de compras. Cantidades por persona, en crudo salvo que se diga.
(function (root) {
  // Alimento: nombre, sección, [kcal, proteína, carbohidratos, grasa] por 100 g o por unidad (u), y cómo se compra
  // c: { lb } se compra por libras; { u: gramos útiles por unidad, n, p }; { paq: gramos, n } dura varias semanas
  const F = {};
  const f = (id, n, sec, v, c, o) => (F[id] = Object.assign({ id, n, sec, v, c }, o));
  const LB = { lb: 1 };
  f('huevo', 'Huevo', 'Huevos y lácteos', [72, 6.3, .4, 4.8], { u: 1, n: 'huevo', p: 'huevos' }, { u: 1, s: 'huevo', p: 'huevos' });
  f('clara', 'Clara', 'Huevos y lácteos', [17, 3.6, .2, 0], null, { u: 1, s: 'clara', p: 'claras', como: 'huevo' });
  f('leche', 'Leche semidescremada', 'Huevos y lácteos', [47, 3.3, 4.8, 1.6], { u: 1000, n: 'litro', p: 'litros' }, { ml: 1 });
  f('yogur', 'Yogur griego natural sin azúcar', 'Huevos y lácteos', [75, 9, 4, 2.5], { g: 100 });
  f('queso', 'Queso fresco', 'Huevos y lácteos', [260, 17, 3, 20], { g: 50 });
  f('pollo', 'Pechuga de pollo sin piel', 'Carnes', [114, 22.5, 0, 2.2], LB);
  f('pierna', 'Pierna de pollo sin piel ni hueso', 'Carnes', [120, 19.5, 0, 4.3], LB);
  f('res', 'Carne de res magra (pulpa o lomo)', 'Carnes', [135, 21.5, 0, 5], LB);
  f('molida', 'Carne molida magra', 'Carnes', [160, 20.5, 0, 8.5], LB);
  f('cerdo', 'Lomo de cerdo sin grasa', 'Carnes', [140, 21.5, 0, 5.5], LB);
  f('atun', 'Atún en agua', 'Carnes', [130, 28, 0, 1.2], { u: 1, n: 'lata', p: 'latas' }, { u: 1, s: 'lata escurrida', p: 'latas escurridas' });
  f('albacora', 'Albacora para encebollado', 'Carnes', [130, 28, 0, 1.5], LB);
  f('arroz', 'Arroz', 'Granos y harinas', [360, 7, 79, .7], LB);
  f('quinua', 'Quinua', 'Granos y harinas', [368, 14, 64, 6], LB);
  f('lenteja', 'Lenteja seca', 'Granos y harinas', [352, 24.6, 63, 1], LB);
  f('frejol', 'Fréjol seco', 'Granos y harinas', [333, 22, 60, 1], LB);
  f('chochos', 'Chochos listos para comer', 'Granos y harinas', [119, 15.6, 10, 2.9], LB);
  f('mote', 'Mote cocido', 'Granos y harinas', [120, 3, 25, 1], LB);
  f('avena', 'Avena en hojuelas', 'Granos y harinas', [380, 13, 67, 7], { paq: 500, n: 'funda' });
  f('pan', 'Pan integral', 'Granos y harinas', [75, 3.5, 13, 1.1], { u: 14, n: 'paquete', p: 'paquetes' }, { u: 1, s: 'rebanada', p: 'rebanadas' });
  f('papa', 'Papa chola', 'Verduras y tubérculos', [77, 2, 17.5, .1], LB);
  f('camote', 'Camote', 'Verduras y tubérculos', [86, 1.6, 20, .1], LB);
  f('yuca', 'Yuca', 'Verduras y tubérculos', [160, 1.4, 38, .3], LB);
  f('melloco', 'Mellocos', 'Verduras y tubérculos', [62, 1.1, 14, .1], LB);
  f('choclo', 'Choclo desgranado', 'Verduras y tubérculos', [96, 3.4, 21, 1.5], LB);
  f('verde', 'Plátano verde', 'Verduras y tubérculos', [122, 1.3, 32, .4], { u: 170, n: 'verde', p: 'verdes' });
  f('tomate', 'Tomate riñón', 'Verduras y tubérculos', [18, .9, 3.9, .2], { u: 110, n: 'tomate', p: 'tomates' });
  f('cebolla', 'Cebolla paiteña', 'Verduras y tubérculos', [40, 1.1, 9.3, .1], { u: 110, n: 'cebolla', p: 'cebollas' });
  f('pimiento', 'Pimiento', 'Verduras y tubérculos', [26, 1, 6, .3], { u: 120, n: 'pimiento', p: 'pimientos' });
  f('zanahoria', 'Zanahoria', 'Verduras y tubérculos', [41, .9, 9.6, .2], { u: 80, n: 'zanahoria', p: 'zanahorias' });
  f('brocoli', 'Brócoli', 'Verduras y tubérculos', [34, 2.8, 6.6, .4], { u: 300, n: 'brócoli', p: 'brócolis' });
  f('vainita', 'Vainitas', 'Verduras y tubérculos', [31, 1.8, 7, .2], LB);
  f('espinaca', 'Espinaca', 'Verduras y tubérculos', [23, 2.9, 3.6, .4], { u: 250, n: 'atado', p: 'atados' });
  f('col', 'Col', 'Verduras y tubérculos', [25, 1.3, 5.8, .1], { u: 700, n: 'col', p: 'coles' });
  f('lechuga', 'Lechuga', 'Verduras y tubérculos', [15, 1.4, 2.9, .2], { u: 300, n: 'lechuga', p: 'lechugas' });
  f('pepinillo', 'Pepinillo', 'Verduras y tubérculos', [15, .7, 3.6, .1], { u: 250, n: 'pepinillo', p: 'pepinillos' });
  f('zapallo', 'Zapallo', 'Verduras y tubérculos', [26, 1, 6.5, .1], LB);
  f('aguacate', 'Aguacate', 'Frutas', [160, 2, 8.5, 14.7], { u: 150, n: 'aguacate', p: 'aguacates' });
  f('guineo', 'Guineo', 'Frutas', [98, 1.2, 25, .4], { u: 1, n: 'guineo', p: 'guineos' }, { u: 1, s: 'guineo', p: 'guineos' });
  f('manzana', 'Manzana', 'Frutas', [80, .4, 21, .2], { u: 1, n: 'manzana', p: 'manzanas' }, { u: 1, s: 'manzana', p: 'manzanas' });
  f('naranja', 'Naranja', 'Frutas', [62, 1.2, 15, .2], { u: 1, n: 'naranja', p: 'naranjas' }, { u: 1, s: 'naranja', p: 'naranjas' });
  f('papaya', 'Papaya', 'Frutas', [43, .5, 11, .3], { u: 800, n: 'papaya mediana', p: 'papayas medianas' });
  f('frutilla', 'Frutillas', 'Frutas', [32, .7, 7.7, .3], LB);
  f('mora', 'Moras', 'Frutas', [43, 1.4, 9.6, .5], LB);
  f('pina', 'Piña', 'Frutas', [50, .5, 13, .1], { u: 900, n: 'piña', p: 'piñas' });
  f('nueces', 'Nueces', 'Despensa', [654, 15, 14, 65], { paq: 200, n: 'funda' });
  f('mani', 'Maní tostado sin sal', 'Despensa', [567, 26, 16, 49], { paq: 200, n: 'funda' });
  f('chia', 'Chía', 'Despensa', [486, 17, 42, 31], { paq: 200, n: 'funda' });
  f('aceite', 'Aceite de oliva', 'Despensa', [884, 0, 0, 100], { paq: 500, n: 'botella' });

  // Desayunos y medias tardes se repiten; almuerzos y cenas cambian todos los días
  const D = {
    avena: { n: 'Avena con guineo y huevo', i: { avena: 50, leche: 200, guineo: 1, huevo: 1, clara: 3 }, p: 'Cocina la avena con la leche y canela, sin azúcar. El huevo y las claras, revueltos aparte.' },
    tortilla: { n: 'Tortilla de verde con huevo', i: { verde: 150, queso: 30, huevo: 1, clara: 3, tomate: 80, cebolla: 20, aceite: 5, papaya: 150 }, p: 'Cocina y maja el verde, rellena con el queso y dora en sartén con poco aceite. Acompaña con huevo revuelto, tomate y papaya.' },
    yogur: { n: 'Yogur con frutillas y avena', i: { yogur: 250, avena: 45, frutilla: 150, chia: 10, nueces: 10, huevo: 1 }, p: 'Mezcla el yogur con la avena, la fruta, la chía y las nueces. El huevo, cocido.' },
    pan: { n: 'Pan integral con huevo y aguacate', i: { pan: 2, huevo: 2, clara: 2, aguacate: 50, papaya: 200 }, p: 'Tuesta el pan, unta el aguacate y pon encima los huevos.' },
    mote: { n: 'Mote pillo', i: { mote: 180, huevo: 2, clara: 2, leche: 50, cebolla: 30, aceite: 5, naranja: 1 }, p: 'Sofríe cebolla y achiote, agrega el mote, la leche y los huevos. Termina con cebollín.' },
  };
  const M = {
    yogur: { n: 'Yogur griego con mora', i: { yogur: 200, mora: 100, nueces: 15 }, p: 'Sin azúcar. Si te hace falta dulce, agrega canela.' },
    chochos: { n: 'Chochos con tomate y limón', i: { chochos: 160, tomate: 80, cebolla: 20, manzana: 1 }, p: 'Mezcla con limón, cilantro y sal. La manzana, aparte.' },
    sanduche: { n: 'Sánduche de atún', i: { atun: 1, pan: 2, tomate: 50, lechuga: 30 }, p: 'Atún con limón y cebolla picada, sin mayonesa.' },
    fruta: { n: 'Manzana, maní y yogur', i: { manzana: 1, mani: 15, yogur: 150 }, p: 'Una cucharada y media de maní, no la funda entera.' },
  };
  const ens = { tomate: 80, pepinillo: 80, lechuga: 50 };
  const A = {
    seco: { n: 'Seco de pollo con arroz', i: { pierna: 190, arroz: 75, aguacate: 50, tomate: 80, cebolla: 40, pimiento: 30, lechuga: 50, aceite: 5 }, p: 'Refrito de cebolla, pimiento, tomate y cilantro; cocina ahí el pollo sin piel. Sirve con ensalada y aguacate.' },
    menestra: { n: 'Menestra de lenteja con carne asada', i: { lenteja: 50, res: 160, arroz: 60, ...ens, cebolla: 30, pimiento: 30, aceite: 8 }, p: 'Lenteja con refrito y sin tocino. Carne a la plancha.' },
    jugo: { n: 'Carne al jugo con papas', i: { res: 180, papa: 300, brocoli: 120, tomate: 60, cebolla: 50, aguacate: 40, aceite: 5 }, p: 'Tiras de carne con cebolla y tomate en su jugo. Papas cocinadas, no fritas.' },
    chocho: { n: 'Ceviche de chochos con pollo', i: { chochos: 180, pollo: 110, tomate: 120, cebolla: 50, choclo: 80, aguacate: 60, verde: 60 }, p: 'Chochos con tomate, cebolla curtida, limón y naranja; el pollo cocinado y picado. El verde, al horno.' },
    encebollado: { n: 'Encebollado', i: { albacora: 180, yuca: 220, cebolla: 60, tomate: 80, verde: 60, aceite: 5 }, p: 'Con bastante cebolla y limón. Cambia los chifles de funda por verde al horno.' },
    aji: { n: 'Pollo a la plancha con quinua', i: { pollo: 180, quinua: 75, zanahoria: 60, vainita: 80, aguacate: 60, aceite: 5 }, p: 'Quinua graneada con zanahoria y vainitas. Pollo con ajo, comino y limón.' },
    estofado: { n: 'Estofado de carne con arroz', i: { res: 180, arroz: 75, zanahoria: 60, papa: 80, tomate: 60, cebolla: 40, aceite: 5, lechuga: 50, pepinillo: 80 }, p: 'Cocina lento con zanahoria, papa y tomate. La papa del guiso es poca; no agregues más.' },
    frejol: { n: 'Menestra de fréjol con pollo', i: { frejol: 50, pollo: 160, arroz: 60, ...ens, cebolla: 30, pimiento: 30, aguacate: 40, aceite: 5 }, p: 'Fréjol con refrito y sin tocino. Pollo asado con ajo y comino.' },
    hornado: { n: 'Cerdo al horno con mote y agrio', i: { cerdo: 180, mote: 220, tomate: 80, cebolla: 40, lechuga: 60, aguacate: 40 }, p: 'Lomo adobado con ajo, comino y naranja, al horno y sin cuero. Agrio de tomate y cebolla con limón.' },
    relleno: { n: 'Arroz relleno con pollo', i: { arroz: 80, pollo: 170, huevo: 1, zanahoria: 60, vainita: 60, pimiento: 40, cebolla: 40, aceite: 8 }, p: 'Saltea primero las verduras y el pollo; agrega el arroz ya cocinado. Más verdura que arroz.' },
    ensAtun: { n: 'Ensalada de papa, choclo y atún', i: { atun: 1, huevo: 1, papa: 250, choclo: 80, tomate: 80, cebolla: 30, lechuga: 60, aguacate: 60, aceite: 5 }, p: 'Todo frío, con limón, cilantro y mostaza. Sin mayonesa.' },
    locro: { n: 'Pollo al jugo con camote', i: { pierna: 200, camote: 300, brocoli: 120, tomate: 80, cebolla: 40, aceite: 5 }, p: 'Pollo sin piel en salsa de tomate y cebolla. Camote al horno o cocinado.' },
  };
  const C = {
    resMelloco: { n: 'Carne a la plancha con mellocos', i: { res: 170, melloco: 250, tomate: 100, cebolla: 30, aguacate: 60, aceite: 5 }, p: 'Mellocos cocinados, en ensalada con tomate, cebolla y limón.' },
    polloChoclo: { n: 'Pollo con choclo y brócoli', i: { pollo: 180, choclo: 150, brocoli: 150, queso: 20, aceite: 8 }, p: 'Pollo a la plancha. Choclo cocinado y brócoli al vapor.' },
    sopaQuinua: { n: 'Sopa de quinua con pollo', i: { quinua: 50, pollo: 160, papa: 120, zanahoria: 60, col: 60, queso: 20, aceite: 8 }, p: 'Sopa espesa con refrito de cebolla y ajo. Sirve el pollo desmechado.' },
    cerdoCamote: { n: 'Lomo de cerdo con camote', i: { cerdo: 180, camote: 280, vainita: 120, zanahoria: 50, aceite: 5 }, p: 'Lomo a la plancha con ajo y comino. Camote al horno.' },
    espinaca: { n: 'Tortilla de espinaca con papa', i: { huevo: 2, clara: 3, espinaca: 120, queso: 30, papa: 220, tomate: 100, aceite: 5 }, p: 'Bate los huevos con la espinaca salteada y el queso. Papa cocinada y ensalada de tomate.' },
    saltado: { n: 'Pollo salteado con verduras', i: { pollo: 190, arroz: 50, pimiento: 80, brocoli: 100, zanahoria: 50, cebolla: 40, aceite: 8 }, p: 'Fuego alto y poco aceite, con ajo y un toque de salsa de soya.' },
    caldo: { n: 'Caldo de pollo con yuca', i: { pierna: 200, yuca: 130, zanahoria: 60, col: 80, choclo: 80 }, p: 'Quita la grasa que sube al enfriar. Sirve con cilantro y cebollín.' },
    molida: { n: 'Carne molida con papa y ensalada', i: { molida: 170, papa: 280, tomate: 100, zanahoria: 50, cebolla: 30, lechuga: 60 }, p: 'Guiso con tomate, zanahoria y comino. No hace falta aceite: la carne suelta el suyo.' },
    zapallo: { n: 'Crema de zapallo con pollo', i: { zapallo: 300, papa: 100, leche: 100, pollo: 190, aguacate: 60, aceite: 5 }, p: 'Licúa el zapallo con la papa y la leche. Pollo a la plancha aparte.' },
    resCol: { n: 'Lomo salteado con ensalada de col', i: { res: 180, papa: 220, col: 100, zanahoria: 50, tomate: 80, cebolla: 50, aceite: 5 }, p: 'Tiras de carne con cebolla y tomate. Papas al horno en vez de fritas.' },
  };
  const FUERA = { n: 'Almuerzo libre', libre: 1, i: {}, p: 'Lo que quieras, en familia o fuera: un plato y, si quieres, un postre o una bebida. Sin repetir.' };
  const dia = (d, a, m, c) => [['Desayuno', '9:00', D[d]], ['Almuerzo', '14:00', a ? A[a] : FUERA], ['Media tarde', '17:30', M[m]], ['Cena', '20:00', C[c]]].map(([t, h, x]) => ({ t, h, ...x }));
  const ORDEN = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'];
  const sem = (l) => Object.fromEntries(ORDEN.map((k, i) => [k, dia(...l[i])]));
  const MENU = {
    1: sem([['avena', 'seco', 'yogur', 'resMelloco'], ['pan', 'menestra', 'chochos', 'polloChoclo'], ['yogur', 'aji', 'sanduche', 'espinaca'], ['tortilla', 'jugo', 'yogur', 'sopaQuinua'], ['avena', 'chocho', 'fruta', 'cerdoCamote'], ['mote', 'encebollado', 'yogur', 'saltado'], ['pan', null, 'fruta', 'caldo']]),
    2: sem([['avena', 'estofado', 'yogur', 'zapallo'], ['pan', 'frejol', 'chochos', 'molida'], ['yogur', 'locro', 'sanduche', 'polloChoclo'], ['tortilla', 'relleno', 'yogur', 'resCol'], ['avena', 'hornado', 'fruta', 'sopaQuinua'], ['mote', 'ensAtun', 'yogur', 'cerdoCamote'], ['pan', null, 'fruta', 'caldo']]),
  };
  const suma = (platos) => platos.reduce((t, p) => { for (const k in p.i) { const x = F[k], m = p.i[k] / (x.u ? 1 : 100); x.v.forEach((v, j) => (t[j] += v * m)); } return t; }, [0, 0, 0, 0]);
  const frac = (n) => { const e = Math.floor(n), r = n - e; return (e || !r ? e : '') + (r ? '½' : ''); };
  const cant = (k, q) => { const x = F[k]; return x.u ? `${q} ${q === 1 ? x.s : x.p}` : `${q} ${x.ml ? 'ml' : 'g'}`; };
  // Lo que hay que comprar para una semana de una persona, por sección
  function compras(s) {
    const t = {};
    ORDEN.forEach((d) => MENU[s][d].forEach((p) => { for (const k in p.i) { const b = F[k].como || k; t[b] = (t[b] || 0) + p.i[k]; } }));
    const out = {};
    Object.keys(F).filter((k) => t[k]).forEach((k) => {
      const { c, n, sec } = F[k], g = t[k]; let q;
      if (c.lb) { const l = Math.ceil(g / 227 - .05) / 2; q = l === .5 ? '½ libra' : `${frac(l)} ${l === 1 ? 'libra' : 'libras'}`; }
      else if (c.g) { const r = Math.ceil(g / c.g) * c.g; q = r >= 1000 ? `${String(r / 1000).replace('.', ',')} kg` : `${r} g`; }
      else if (c.paq) { const u = Math.ceil(g / c.paq); q = `${u} ${c.n}${u > 1 ? 's' : ''}`; }
      else { const u = Math.max(1, Math.ceil(g / c.u - .1)); q = `${u} ${u === 1 ? c.n : c.p}`; }
      (out[sec] = out[sec] || []).push({ k, n, q, dura: !!c.paq });
    });
    out.Despensa.push(...[['cond', 'Ajo, cilantro, cebolla blanca y limones'], ['esp', 'Comino, achiote, orégano, canela y sal']].map(([k, n]) => ({ k, n, q: 'para la semana' })));
    return out;
  }
  const MEDIDAS = [['Arroz, 75 g crudo', '1 taza ya cocinado'], ['Quinua, 75 g cruda', '1 taza ya cocinada'], ['Lenteja o fréjol, 50 g secos', '¾ de taza ya cocinados'], ['Avena, 50 g', '½ taza'], ['Carne o pollo, 180 g crudos', 'la palma de tu mano y un poco más, de 2 cm de alto'], ['Papa, 300 g', '2 medianas'], ['Yogur, 200 g', '¾ de taza'], ['Aguacate, 50 g', 'un tercio'], ['Aceite, 5 g', '1 cucharadita'], ['Nueces o maní, 15 g', '1 cucharada y media']];
  const REGLAS = ['Agua en cada comida. Gaseosas, jugos con azúcar y cerveza, solo en el almuerzo libre.', 'Un carbohidrato por plato: arroz, papa, yuca, mote o verde. No dos porciones completas.', 'Plancha, horno, vapor o estofado. Frito, solo en el almuerzo libre.', 'Si sales a comer: plato fuerte con ensalada, sin arroz doble y con agua.', 'Si te quedas con hambre, repite ensalada o verdura.', 'Mide tu cintura una vez por semana. Si en 3 semanas no baja nada, quita un tercio del arroz o la papa de la cena.', 'Si bajas más de 0,7 kg por semana o pierdes fuerza, come un guineo o media taza más de arroz al día.'];
  const CAMBIOS = [['180 g de pollo', '180 g de res magra o cerdo sin grasa, 1½ latas de atún, o 2 huevos con 6 claras'], ['75 g de arroz crudo', '75 g de quinua, 350 g de papa, 300 g de camote, 170 g de yuca, 220 g de mote o 220 g de verde'], ['50 g de lenteja', '50 g de fréjol o 150 g de chochos'], ['Una fruta', '1 taza de papaya, piña, frutilla o mora']];
  const semanaDe = (n) => (Math.floor((n + 3) / 7) % 2) + 1;
  const api = { F, MENU, ORDEN, suma, cant, compras, MEDIDAS, REGLAS, CAMBIOS, semanaDe };
  if (typeof module !== 'undefined') module.exports = api; else root.C = api;
})(this);
