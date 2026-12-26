// Rutina: catálogo de ejercicios, bloques, calentamientos y finales.
(function (root) {
  // tipo: peso (kg), lastre (peso corporal + kg extra), reps (solo repeticiones), seg (segundos)
  // paso: lo que cambian los botones [-] [+]; sube: lo que sugiere aumentar; tope: límite del equipo
  const E = {};
  const add = (id, n, g, tipo, m, tip, o = {}) => {
    E[id] = Object.assign({ id, n, g, tipo, m, tip, paso: 2.5, sube: 2.5, tope: 999 }, o);
  };
  const barra = { tope: 100 };
  const manc = { paso: 1, sube: 2, tope: 24, nota: 'por mancuerna' };

  add('hip', 'Hip thrust', 'Glúteo principal', 'peso', { gluteo: 1, femoral: .5 }, 'Pausa de 1 segundo arriba. Mentón hacia el pecho y sin arquear la espalda.', barra);
  add('puenteB', 'Puente de glúteo con barra', 'Glúteo principal', 'peso', { gluteo: 1 }, 'Desde el piso. Aprieta arriba antes de bajar.', barra);

  add('rdl', 'Peso muerto rumano con barra', 'Bisagra de cadera', 'peso', { femoral: 1, gluteo: .5 }, 'Lleva la cadera atrás con la barra pegada a la pierna. Baja solo hasta donde la espalda siga recta.', barra);
  add('rdlM', 'Peso muerto rumano con mancuernas', 'Bisagra de cadera', 'peso', { femoral: 1, gluteo: .5 }, 'Baja en 3 segundos y siente el estiramiento atrás del muslo.', manc);
  add('pm', 'Peso muerto convencional', 'Bisagra de cadera', 'peso', { femoral: 1, gluteo: 1, espalda: .5 }, 'Abdomen firme antes de despegar la barra. Cansa mucho la zona lumbar: úsalo con medida.', barra);

  add('curlPolea', 'Curl femoral en polea', 'Femoral', 'peso', { femoral: 1 }, 'Cadera quieta. Sube fuerte y baja en 3 segundos.');
  add('curlMaq', 'Curl femoral en máquina', 'Femoral', 'peso', { femoral: 1 }, 'Solo cuando la máquina esté soldada y revisada.', { aviso: 'La máquina está rota. No la uses hasta que la soldadura esté revisada.' });
  add('curlDesliz', 'Curl femoral deslizante', 'Femoral', 'reps', { femoral: 1, gluteo: .5 }, 'Talones sobre una toalla en piso liso, cadera arriba todo el tiempo.');

  add('zancAtras', 'Zancadas atrás', 'Zancadas', 'peso', { gluteo: 1, cuadriceps: .5 }, 'Reps por pierna. Inclina un poco el torso para cargar más el glúteo.', manc);
  add('subidas', 'Subidas al banco', 'Zancadas', 'peso', { gluteo: 1, cuadriceps: .5 }, 'Reps por pierna. Empuja con el talón de arriba, sin impulsarte con el pie de abajo.', manc);
  add('zancCam', 'Zancadas caminando', 'Zancadas', 'peso', { gluteo: 1, cuadriceps: .5 }, 'Reps por pierna. Paso largo y rodilla estable.', manc);

  add('sentadilla', 'Sentadilla con barra', 'Cuádriceps', 'peso', { cuadriceps: 1, gluteo: .5 }, 'Usa los seguros de la jaula. Rodillas en la dirección de los pies.', barra);
  add('prensa', 'Prensa en multifunción', 'Cuádriceps', 'peso', { cuadriceps: 1, gluteo: .5 }, 'Baja sin despegar la cadera del asiento y no bloquees las rodillas.');
  add('bulgara', 'Sentadilla búlgara', 'Cuádriceps', 'peso', { cuadriceps: 1, gluteo: .5 }, 'Reps por pierna. Empieza ligero: el equilibrio cuesta las primeras semanas.', manc);
  add('frontal', 'Sentadilla frontal', 'Cuádriceps', 'peso', { cuadriceps: 1, gluteo: .5 }, 'Codos altos y torso vertical. Si la espalda se redondea, baja el peso.', barra);
  add('goblet', 'Goblet squat', 'Cuádriceps', 'peso', { cuadriceps: 1, gluteo: .5 }, 'Mancuerna pegada al pecho. Baja en 3 segundos.', { paso: 1, sube: 2 });
  add('extension', 'Extensión de cuádriceps', 'Extensión', 'peso', { cuadriceps: 1 }, 'Pausa de 1 segundo arriba y baja lento.', { tope: 60 });
  add('sissy', 'Sentadilla sissy con apoyo', 'Extensión', 'reps', { cuadriceps: 1 }, 'Agárrate de la jaula. Rango corto si la rodilla molesta.');

  add('talonPie', 'Talones de pie', 'Pantorrilla', 'peso', { pantorrilla: 1 }, 'Baja en 2 a 3 segundos y pausa arriba.', barra);
  add('talonSent', 'Talones sentado', 'Pantorrilla', 'peso', { pantorrilla: 1 }, 'Peso sobre los muslos, cerca de la rodilla. Recorrido completo.', barra);

  add('banca', 'Press banca con barra', 'Press de pecho', 'peso', { pecho: 1, triceps: .5 }, 'Pon los seguros de la jaula: entrenas solo. Escápulas juntas.', barra);
  add('bancaM', 'Press plano con mancuernas', 'Press de pecho', 'peso', { pecho: 1, triceps: .5 }, 'Baja hasta sentir estirar el pecho, sin forzar el hombro.', manc);
  add('inclinado', 'Press inclinado con mancuernas', 'Pecho', 'peso', { pecho: 1, hombro: .5, triceps: .5 }, 'Banco a unos 30 grados.', manc);
  add('fondos', 'Fondos con peso', 'Pecho', 'lastre', { pecho: 1, triceps: .5 }, 'Torso inclinado hacia adelante para cargar el pecho.');
  add('cruce', 'Cruce en polea', 'Pecho', 'peso', { pecho: 1 }, 'Con una polea: un lado y luego el otro. Aprieta 1 segundo al frente.');
  add('aperturas', 'Aperturas con mancuernas', 'Pecho', 'peso', { pecho: 1 }, 'Codos un poco doblados. No bajes de la línea del hombro.', manc);
  add('flexDecl', 'Flexiones declinadas', 'Pecho', 'reps', { pecho: 1, triceps: .5 }, 'Pies sobre el banco y cuerpo en línea.');

  add('triPolea', 'Extensión de tríceps en polea', 'Tríceps', 'peso', { triceps: 1 }, 'Codos pegados al cuerpo.');
  add('frances', 'Press francés', 'Tríceps', 'peso', { triceps: 1 }, 'Baja detrás de la cabeza con codos fijos.', barra);
  add('cerrado', 'Press cerrado', 'Tríceps', 'peso', { triceps: 1, pecho: .5 }, 'Manos al ancho de los hombros.', barra);
  add('triCabeza', 'Extensión sobre la cabeza', 'Tríceps', 'peso', { triceps: 1 }, 'Estira bien abajo, sin arquear la espalda.', { paso: 1, sube: 2 });

  add('dominadas', 'Dominadas', 'Espalda vertical', 'lastre', { espalda: 1, biceps: .5 }, 'Baja completo y lleva el pecho hacia la barra.');
  add('jalon', 'Jalón en polea', 'Espalda vertical', 'peso', { espalda: 1, biceps: .5 }, 'Lleva los codos hacia abajo, no solo las manos.');
  add('remoBarra', 'Remo con barra', 'Remo', 'peso', { espalda: 1, biceps: .5 }, 'Espalda recta y torso quieto. Sin impulso.', barra);
  add('remoPolea', 'Remo bajo en polea', 'Remo', 'peso', { espalda: 1, biceps: .5 }, 'Junta las escápulas 1 segundo al final.');
  add('remoMano', 'Remo a una mano', 'Remo', 'peso', { espalda: 1, biceps: .5 }, 'Reps por lado. Codo hacia la cadera.', manc);

  add('curlBarra', 'Curl con barra', 'Bíceps', 'peso', { biceps: 1 }, 'Codos quietos y sin balancear la espalda.', barra);
  add('curlAlt', 'Curl alterno con mancuernas', 'Bíceps', 'peso', { biceps: 1 }, 'Reps por brazo. Gira la palma al subir.', manc);
  add('martillo', 'Curl martillo', 'Bíceps', 'peso', { biceps: 1 }, 'Reps por brazo. Pulgares hacia arriba.', manc);
  add('concentrado', 'Curl concentrado', 'Bíceps', 'peso', { biceps: 1 }, 'Reps por brazo. Baja en 3 segundos.', manc);
  add('curlPoleaB', 'Curl de bíceps en polea', 'Bíceps', 'peso', { biceps: 1 }, 'Tensión constante, sin soltar abajo.');

  add('militar', 'Press militar', 'Hombro', 'peso', { hombro: 1, triceps: .5 }, 'Glúteos y abdomen firmes para no arquear la espalda.', barra);
  add('pressM', 'Press de hombro con mancuernas', 'Hombro', 'peso', { hombro: 1, triceps: .5 }, 'Sentado, con la espalda apoyada.', manc);
  add('latPolea', 'Laterales en polea', 'Laterales', 'peso', { hombro: 1 }, 'Reps por brazo. Sube hasta la altura del hombro.', { paso: 1, sube: 1 });
  add('lateral', 'Laterales con mancuernas', 'Laterales', 'peso', { hombro: 1 }, 'Mejor estricto y ligero que pesado con impulso.', manc);
  add('face', 'Face pull', 'Hombro posterior', 'peso', { hombro: .5, espalda: .5 }, 'Polea alta, hacia la frente, codos abiertos.');
  add('posterior', 'Elevaciones posteriores', 'Hombro posterior', 'peso', { hombro: 1 }, 'Torso inclinado y sin impulso.', manc);

  add('crunch', 'Crunch en polea', 'Abdomen', 'peso', { abdomen: 1 }, 'Enrolla la columna; no tires con los brazos.');
  add('rueda', 'Rueda abdominal', 'Abdomen', 'reps', { abdomen: 1 }, 'De rodillas. Llega solo hasta donde la espalda baja no se hunda.');
  add('piernas', 'Elevación de piernas', 'Abdomen', 'reps', { abdomen: 1 }, 'Lleva la cadera hacia arriba al final y baja lento.');
  add('plancha', 'Plancha', 'Abdomen', 'seg', { abdomen: 1 }, 'Aprieta glúteos y abdomen. Si se hunde la cadera, termina ahí.');
  add('planchaLat', 'Plancha lateral', 'Abdomen', 'seg', { abdomen: 1 }, 'Segundos por lado.');

  add('patada', 'Patada en polea', 'Glúteo ligero', 'peso', { gluteo: 1 }, 'Reps por pierna. Sin arquear la espalda.', { paso: 1, sube: 1 });
  add('abduccion', 'Abducción en polea', 'Glúteo ligero', 'peso', { gluteo: 1 }, 'Reps por pierna. Lento y sin inclinar el torso.', { paso: 1, sube: 1 });
  add('puente1', 'Puente a una pierna', 'Glúteo ligero', 'reps', { gluteo: 1 }, 'Reps por pierna. Pausa de 2 segundos arriba.');
  add('puente', 'Puente de glúteo sin peso', 'Glúteo ligero', 'reps', { gluteo: 1 }, 'Pausa de 2 segundos arriba.');

  // Sin registros propios, el peso inicial sale de un ejercicio parecido: [referencia, proporción prudente]
  const REF = {
    puenteB: ['hip', 1], pm: ['rdl', 1.2], curlMaq: ['curlPolea', 1], subidas: ['zancAtras', .8], zancCam: ['zancAtras', .9],
    bulgara: ['zancAtras', .75], frontal: ['sentadilla', .62], goblet: ['sentadilla', .3], talonSent: ['talonPie', .6],
    bancaM: ['inclinado', 1], aperturas: ['inclinado', .5], cerrado: ['banca', .55], triCabeza: ['frances', .7],
    martillo: ['curlAlt', 1], concentrado: ['curlAlt', .9], curlPoleaB: ['curlBarra', .7], latPolea: ['lateral', .45], posterior: ['lateral', .9],
    crunch: ['jalon', .5], patada: ['cruce', .6], abduccion: ['cruce', .5],
  };

  const it = (ex, s, lo, hi, d) => ({ ex, s, lo, hi, d });
  // Rango de los básicos según el bloque
  const R = [null, [8, 12, 120], [5, 8, 150], [10, 15, 90]];
  const bas = (ex, s, b) => it(ex, s, R[b][0], R[b][1], R[b][2]);
  const pick = (b, ...x) => x[b - 1];

  function dias(b) {
    return {
      lun: [bas('hip', 4, b), bas('rdl', 4, b), it('curlPolea', 3, 8, 12, 75),
        it(pick(b, 'zancAtras', 'subidas', 'zancCam'), 3, ...pick(b, [8, 12], [8, 10], [10, 15]), 90), it('talonPie', 4, 10, 15, 60)],
      mar: [bas('banca', 4, b),
        pick(b, it('inclinado', 3, 8, 12, 90), it('fondos', 3, 6, 10, 120), it('cruce', 4, 12, 15, 60)),
        pick(b, it('cruce', 3, 12, 15, 60), it('inclinado', 3, 8, 10, 90), it('flexDecl', 3, 10, 20, 60)),
        it('triPolea', 3, 10, 12, 60),
        it(pick(b, 'frances', 'cerrado', 'triCabeza'), 3, ...pick(b, [8, 12], [6, 8], [10, 15]), 75),
        pick(b, it('crunch', 3, 12, 15, 45), it('rueda', 3, 8, 12, 60), it('piernas', 3, 12, 20, 45))],
      mie: [pick(b, it('dominadas', 4, 6, 10, 120), it('dominadas', 4, 5, 8, 150), it('dominadas', 4, 8, 12, 90)),
        bas('remoBarra', 4, b),
        it(pick(b, 'remoPolea', 'remoMano', 'jalon'), 3, ...pick(b, [10, 12], [8, 10], [12, 15]), 75),
        it(pick(b, 'curlBarra', 'curlBarra', 'curlPoleaB'), 3, ...pick(b, [8, 12], [6, 8], [12, 15]), 75),
        it(pick(b, 'curlAlt', 'martillo', 'concentrado'), 3, ...pick(b, [10, 12], [8, 10], [12, 15]), 60)],
      jue: [bas('sentadilla', 4, b),
        it(pick(b, 'prensa', 'bulgara', 'frontal'), 3, ...pick(b, [10, 12], [8, 10], [10, 15]), 90),
        it('extension', 3, 10, 15, 60), it('curlPolea', 3, 10, 15, 60), it('talonSent', 4, 12, 15, 45)],
      vie: [pick(b, it('militar', 4, 8, 12, 90), it('pressM', 4, 6, 8, 120), it('latPolea', 4, 12, 15, 60)),
        pick(b, it('lateral', 3, 12, 15, 60), it('lateral', 3, 10, 12, 60), it('pressM', 3, 10, 15, 75)),
        it(pick(b, 'face', 'posterior', 'face'), 3, 12, 15, 60),
        it(pick(b, 'flexDecl', 'aperturas', 'inclinado'), 2, 10, 15, 60),
        it(pick(b, 'jalon', 'remoPolea', 'remoMano'), 2, 10, 15, 60),
        pick(b, it('crunch', 3, 12, 15, 45), it('rueda', 3, 8, 12, 60), it('piernas', 3, 12, 20, 45)),
        it(pick(b, 'plancha', 'planchaLat', 'plancha'), 3, 40, 60, 45)],
      sab: [pick(b, it('patada', 3, 12, 15, 45), it('abduccion', 3, 12, 15, 45), it('puente1', 3, 10, 15, 45)),
        it('puente', 2, 15, 25, 45), it('planchaLat', 2, 30, 45, 45)],
    };
  }
  // Sábado de glúteo en serio: solo si se activa la sugerencia del tercer día
  const sabFuerte = (b) => [it('puenteB', 4, 10, 15, 90), it(pick(b, 'patada', 'abduccion', 'patada'), 4, 12, 15, 45),
    it(pick(b, 'subidas', 'zancAtras', 'subidas'), 3, 10, 12, 75), it('puente1', 3, 10, 15, 45)];

  const DIAS = {
    lun: { n: 'Lunes', t: 'Pierna A', sub: 'Glúteo y femoral', pierna: true },
    mar: { n: 'Martes', t: 'Pecho y tríceps', sub: 'Con abdomen' },
    mie: { n: 'Miércoles', t: 'Espalda y bíceps', sub: 'Sin peso muerto' },
    jue: { n: 'Jueves', t: 'Pierna B', sub: 'Cuádriceps y femoral', pierna: true },
    vie: { n: 'Viernes', t: 'Hombro y repaso', sub: 'Con abdomen' },
    sab: { n: 'Sábado', t: 'Sábado a elección', sub: 'Opcional', pierna: true },
  };
  const ORDEN = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab'];
  const BLOQUES = [null,
    { n: 'Base', d: 'Básicos de 8 a 12 repeticiones' },
    { n: 'Fuerza', d: 'Básicos de 5 a 8 repeticiones' },
    { n: 'Volumen', d: 'Básicos de 10 a 15 repeticiones' }];

  const CAL = {
    pierna: ['3 a 4 min de cardio suave', 'Movilidad de cadera y tobillo', 'Puente de glúteo × 15', 'Sentadilla sin peso × 15', 'Barra sola × 15 y las series de aproximación del primer ejercicio'],
    mar: ['Rotaciones de hombro', 'Aperturas dinámicas', 'Flexiones escapulares × 10', 'Barra sola × 15 y las series de aproximación del primer ejercicio'],
    mie: ['Gato y camello × 10', 'Rotaciones de espalda alta', 'Separar banda × 15', 'Face pull ligero × 15', 'Remo ligero × 12'],
    vie: ['Rotaciones de hombro y codo', 'Separar banda × 15', 'Face pull ligero × 15', 'Primer ejercicio con la mitad del peso × 12'],
  };
  const FIN_SUAVE = [
    ['Estirar cadera', 'Flexor de cadera, 60 segundos por lado, dos vueltas. Respira lento.', 300],
    ['Piernas en la pared', 'Acostado con las piernas arriba. Inhala en 4 y exhala en 6.', 300],
    ['Femoral y pantorrilla', 'Estira cada lado 45 segundos, sin rebotes, dos vueltas.', 360],
    ['Paloma', 'Estira el glúteo 60 segundos por lado, dos vueltas.', 300],
    ['Caminata de vuelta a la calma', 'Camina suave y suelta los hombros.', 480],
    ['Sentadilla profunda con apoyo', 'Agárrate de la jaula y quédate abajo 30 segundos. Descansa 30 y repite.', 300],
  ];
  const FIN_FUERTE = [
    ['Circuito de abdomen', '30 s de plancha, 30 s de bicicleta, 30 s de piernas y 30 s de descanso. Repite hasta que suene.', 360],
    ['Reto de flexiones', 'Junta todas las flexiones que puedas en 5 minutos, con pausas cortas. Anota tu número.', 300],
    ['Serie con descansos cortos', 'Último ejercicio con 20 % menos de peso: 12 reps, 15 s de pausa, 5 reps, 15 s, 5 reps. Dos vueltas.', 360],
    ['Cargada de granjero', 'Camina con las mancuernas 40 segundos y descansa 40. Espalda recta.', 400],
    ['Escalera de abdomen', '2 elevaciones de piernas y 2 crunch, luego 4 y 4, luego 6 y 6. Sigue subiendo.', 300],
    ['Boxeo de sombra', '40 segundos rápidos y 20 suaves. Sin saltos si te molestan las rodillas.', 360],
    ['Escaladores', '20 segundos de escaladores y 40 de descanso.', 420],
  ];
  const SAB = [
    { id: 'gluteo', n: 'Glúteo ligero', d: 'Tres ejercicios cortos, unos 20 minutos.' },
    { id: 'caminata', n: 'Caminata', d: '30 a 60 minutos a buen paso.', min: 40 },
    { id: 'movilidad', n: 'Movilidad', d: 'Cadera, tobillos, espalda alta y hombros.', min: 20 },
    { id: 'video', n: 'Video de full body', d: 'El de YouTube que quieras, a ritmo cómodo.', min: 50 },
  ];
  const MUSC = { gluteo: 'Glúteo', femoral: 'Femoral', cuadriceps: 'Cuádriceps', pantorrilla: 'Pantorrilla', pecho: 'Pecho', espalda: 'Espalda', hombro: 'Hombro', biceps: 'Bíceps', triceps: 'Tríceps', abdomen: 'Abdomen' };

  const P = { E, REF, dias, sabFuerte, DIAS, ORDEN, BLOQUES, CAL, FIN_SUAVE, FIN_FUERTE, SAB, MUSC };
  if (typeof module !== 'undefined') module.exports = P; else root.P = P;
})(this);
