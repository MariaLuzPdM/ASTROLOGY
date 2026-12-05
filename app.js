// ===== Datos =====
const SIGNS = [
  { n: 'Aries', g: '♈', el: 'Fuego', mod: 'Cardinal', kw: 'con impulso, valentía y espíritu pionero' },
  { n: 'Tauro', g: '♉', el: 'Tierra', mod: 'Fijo', kw: 'con calma, constancia y búsqueda de seguridad' },
  { n: 'Géminis', g: '♊', el: 'Aire', mod: 'Mutable', kw: 'con curiosidad, ingenio y necesidad de variedad' },
  { n: 'Cáncer', g: '♋', el: 'Agua', mod: 'Cardinal', kw: 'con sensibilidad, protección y apego al hogar' },
  { n: 'Leo', g: '♌', el: 'Fuego', mod: 'Fijo', kw: 'con creatividad, orgullo y deseo de brillar' },
  { n: 'Virgo', g: '♍', el: 'Tierra', mod: 'Mutable', kw: 'con análisis, detalle y vocación de servicio' },
  { n: 'Libra', g: '♎', el: 'Aire', mod: 'Cardinal', kw: 'con armonía, diplomacia y sentido estético' },
  { n: 'Escorpio', g: '♏', el: 'Agua', mod: 'Fijo', kw: 'con intensidad, profundidad y poder de transformación' },
  { n: 'Sagitario', g: '♐', el: 'Fuego', mod: 'Mutable', kw: 'con optimismo, aventura y sed de sentido' },
  { n: 'Capricornio', g: '♑', el: 'Tierra', mod: 'Cardinal', kw: 'con disciplina, ambición y responsabilidad' },
  { n: 'Acuario', g: '♒', el: 'Aire', mod: 'Fijo', kw: 'con originalidad, independencia y visión de futuro' },
  { n: 'Piscis', g: '♓', el: 'Agua', mod: 'Mutable', kw: 'con empatía, imaginación y conexión espiritual' },
];
const EL_COLOR = { Fuego: '#e0703f', Tierra: '#9aa85f', Aire: '#a9c7d6', Agua: '#5b8fbf' };

const PLANETS = [
  { id: 'Sun', n: 'Sol', g: '☉', th: 'Tu identidad y tu forma de brillar se expresan' },
  { id: 'Moon', n: 'Luna', g: '☽', th: 'Tus emociones y lo que necesitas para sentirte a salvo se viven' },
  { id: 'Mercury', n: 'Mercurio', g: '☿', th: 'Piensas y te comunicas' },
  { id: 'Venus', n: 'Venus', g: '♀', th: 'Amas, disfrutas y valoras' },
  { id: 'Mars', n: 'Marte', g: '♂', th: 'Actúas, deseas y defiendes lo tuyo' },
  { id: 'Jupiter', n: 'Júpiter', g: '♃', th: 'Creces y encuentras suerte' },
  { id: 'Saturn', n: 'Saturno', g: '♄', th: 'Enfrentas tus límites y lecciones' },
  { id: 'Uranus', n: 'Urano', g: '♅', th: 'Tu generación busca romper moldes' },
  { id: 'Neptune', n: 'Neptuno', g: '♆', th: 'Tu generación sueña' },
  { id: 'Pluto', n: 'Plutón', g: '♇', th: 'Tu generación se transforma' },
];
// Fuerza los símbolos como texto en línea fina (sin esto, los celulares los muestran como emojis de color)
[...SIGNS, ...PLANETS].forEach(o => { o.g += '︎'; });

// Dioses del Olimpo asociados a cada planeta (pinturas de dominio público, Wikimedia Commons)
const GODS = {
  Sun: { dios: 'Apolo', gr: 'Ἀπόλλων', img: 'apolo.jpg', pos: '64% 35%', desc: 'Dios de la luz, la música y la profecía. Guía el carro del Sol.', art: 'Poussin · El Parnaso' },
  Moon: { dios: 'Selene', gr: 'Σελήνη', img: 'selene.jpg', pos: '68% 32%', desc: 'La Luna misma. Cada noche cruza el cielo en su carro de plata y vela el sueño de Endimión.', art: 'Gandolfi · Selene y Endimión' },
  Mercury: { dios: 'Hermes', gr: 'Ἑρμῆς', img: 'hermes.jpg', pos: '8% 30%', desc: 'Mensajero de los dioses, señor de la palabra y los caminos.', art: 'Bordone · Perseo armado por Mercurio y Minerva' },
  Venus: { dios: 'Afrodita', gr: 'Ἀφροδίτη', img: 'afrodita.jpg', pos: '50% 30%', desc: 'Nacida de la espuma del mar, diosa del amor y la belleza.', art: 'Bouguereau · El nacimiento de Venus' },
  Mars: { dios: 'Ares', gr: 'Ἄρης', img: 'marte.jpg', pos: '50% 18%', desc: 'Dios de la guerra y el coraje. Aquí descansa, pensativo, entre batalla y batalla.', art: 'Velázquez · Dios Marte' },
  Jupiter: { dios: 'Zeus', gr: 'Ζεύς', img: 'zeus.jpg', pos: '22% 20%', desc: 'Rey del Olimpo, señor del rayo y del cielo. Su águila vigila desde lo alto.', art: 'Paris Bordone · Júpiter e Ío' },
  Saturn: { dios: 'Cronos', gr: 'Κρόνος', img: 'cronos.jpg', pos: '50% 30%', desc: 'Titán del tiempo, padre de los dioses olímpicos.', art: 'Goya · Saturno' },
  Uranus: { dios: 'Urano', gr: 'Οὐρανός', img: 'urano-zodiaco.jpg', pos: '38% 25%', desc: 'El Cielo primordial que cubría a la Tierra. Aquí, el dios del cielo dentro de la rueda del zodíaco.', art: 'Mosaico romano de Aión y Tellus · s. III d.C.' },
  Neptune: { dios: 'Poseidón', gr: 'Ποσειδῶν', img: 'poseidon.jpg', pos: '24% 45%', desc: 'Señor de los mares, los terremotos y los caballos.', art: 'Poussin · El triunfo de Neptuno' },
  Pluto: { dios: 'Hades', gr: 'ᾍδης', img: 'hades.jpg', pos: '42% 50%', desc: 'Rey del inframundo, de mirada sombría y bidente en mano. Cerbero guarda sus puertas.', art: 'Caravaggio · Júpiter, Neptuno y Plutón' },
};


const ASPECTS = [
  { a: 0, n: 'Conjunción', g: '☌', orb: 8, t: 'neu', d: 'energías fusionadas' },
  { a: 60, n: 'Sextil', g: '⚹', orb: 5, t: 'arm', d: 'oportunidad y fluidez' },
  { a: 90, n: 'Cuadratura', g: '□', orb: 7, t: 'ten', d: 'tensión que impulsa a crecer' },
  { a: 120, n: 'Trígono', g: '△', orb: 7, t: 'arm', d: 'armonía natural' },
  { a: 180, n: 'Oposición', g: '☍', orb: 8, t: 'ten', d: 'polaridad a equilibrar' },
];

const norm = d => ((d % 360) + 360) % 360;
const signOf = lon => SIGNS[Math.floor(norm(lon) / 30)];
const fmtDeg = lon => {
  const d = norm(lon) % 30;
  return `${Math.floor(d)}°${String(Math.floor((d % 1) * 60)).padStart(2, '0')}'`;
};

// ===== Pestañas =====
// La portada muestra solo el título; cada sección se abre en una pantalla propia
const seccion = document.getElementById('seccion');
let tabAbierta = null;
document.querySelectorAll('.hero .tab').forEach(t => t.addEventListener('click', () => {
  if (t.dataset.tab === 'historia') return; // el Panteón tiene su propia pantalla
  document.querySelectorAll('.panel').forEach(e => e.classList.remove('active'));
  document.getElementById(t.dataset.tab).classList.add('active');
  if (t.dataset.tab === 'compat') reiniciarCompat();
  seccion.hidden = false; seccion.scrollTop = 0; tabAbierta = t;
  document.body.style.overflow = 'hidden';
  document.getElementById('seccion-cerrar').focus();
}));
function cerrarSeccion() {
  seccion.hidden = true; document.body.style.overflow = '';
  tabAbierta?.focus(); tabAbierta = null;
}
document.getElementById('seccion-cerrar').addEventListener('click', cerrarSeccion);
document.addEventListener('keydown', e => {
  // Si el Panteón está abierto encima, Escape cierra solo el Panteón
  if (e.key === 'Escape' && !seccion.hidden && panteon.hidden && document.getElementById('arcano-vista').hidden) cerrarSeccion();
});

// ===== Búsqueda de ciudad (Open-Meteo, sin API key) =====
const form = document.getElementById('natal-form');
const cityInput = form.city;
const results = document.getElementById('city-results');
let chosenCity = null, searchTimer;

cityInput.addEventListener('input', () => {
  chosenCity = null;
  clearTimeout(searchTimer);
  const q = cityInput.value.trim();
  if (q.length < 2) { results.innerHTML = ''; return; }
  searchTimer = setTimeout(async () => {
    try {
      const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=es`);
      const data = await r.json();
      results.innerHTML = '';
      (data.results || []).forEach(c => {
        const li = document.createElement('li');
        li.textContent = [c.name, c.admin1, c.country].filter(Boolean).join(', ');
        li.onclick = () => { chosenCity = c; cityInput.value = li.textContent; results.innerHTML = ''; };
        results.appendChild(li);
      });
    } catch { results.innerHTML = ''; }
  }, 300);
});
document.addEventListener('click', e => { if (!e.target.closest('.city')) results.innerHTML = ''; });

// Convierte hora local de una zona IANA a Date UTC
function zonedToUtc(y, mo, d, h, mi, tz) {
  const target = Date.UTC(y, mo - 1, d, h, mi);
  let guess = target;
  for (let i = 0; i < 3; i++) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
    }).formatToParts(new Date(guess)).map(x => [x.type, +x.value]));
    const asLocal = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
    guess += target - asLocal;
  }
  return new Date(guess);
}

// ===== Cálculo de la carta =====
function computeChart(date, lat, lon) {
  const A = Astronomy;
  const planets = PLANETS.map(p => {
    let elon;
    if (p.id === 'Sun') elon = A.SunPosition(date).elon;
    else if (p.id === 'Moon') elon = A.EclipticGeoMoon(date).lon;
    else elon = A.Ecliptic(A.GeoVector(A.Body[p.id], date, true)).elon;
    // retrógrado: comparar con un día después
    let retro = false;
    if (!['Sun', 'Moon'].includes(p.id)) {
      const next = A.Ecliptic(A.GeoVector(A.Body[p.id], new Date(+date + 864e5), true)).elon;
      retro = norm(next - elon + 180) - 180 < 0;
    }
    return { ...p, lon: elon, retro };
  });

  // Ascendente y Medio Cielo
  const ramc = norm(A.SiderealTime(date) * 15 + lon) * Math.PI / 180;
  const eps = 23.4393 * Math.PI / 180;
  const phi = lat * Math.PI / 180;
  const asc = norm(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) * 180 / Math.PI);
  const mc = norm(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps)) * 180 / Math.PI);
  return { planets, asc, mc, date };
}

// ===== Asteroides y puntos matemáticos =====
const EXTRAS = [
  { id: 'Chiron', n: 'Quirón', g: '⚷', mito: 'el centauro sanador herido', th: 'Tu herida más honda, y el don de sanar que nace de ella, se viven' },
  { id: 'Ceres', n: 'Ceres', g: '⚳', mito: 'Deméter, la madre que nutre', th: 'Cuidas, nutres y atraviesas la pérdida y el reencuentro' },
  { id: 'Pallas', n: 'Palas', g: '⚴', mito: 'Palas Atenea, la sabiduría estratégica', th: 'Piensas con estrategia y creas' },
  { id: 'Juno', n: 'Juno', g: '⚵', mito: 'Hera, la diosa del compromiso', th: 'Te comprometes y buscas un vínculo de igual a igual' },
  { id: 'Vesta', n: 'Vesta', g: '⚶', mito: 'Hestia, el fuego sagrado del hogar', th: 'Cuidas tu fuego interior y te consagras a lo que amas' },
  { id: 'Lilith', n: 'Lilith', g: '⚸', mito: 'la Luna Negra, lo que no se deja domesticar', th: 'Tu deseo indómito y lo que te niegas a reprimir se expresan' },
  { id: 'Nodo', n: 'Nodo Norte', g: '☊', mito: 'la cabeza del dragón, el rumbo del alma', th: 'El camino hacia el que crece tu alma se recorre' },
  { id: 'Fortuna', n: 'Parte de la Fortuna', g: '⊗', mito: 'Tique, la diosa de la buena fortuna', th: 'Tu alegría y tu bienestar natural llegan' },
];
EXTRAS.forEach(o => { o.g += '\uFE0E'; });

// Posición de un asteroide: órbita de Kepler desde la época más cercana (JPL), vista desde la Tierra
function posAsteroide(id, date) {
  const A = Astronomy, t = A.MakeTime(date), jd = t.tt + 2451545;
  const fila = ORBITAS[id].reduce((m, f) => Math.abs(f[0] - jd) < Math.abs(m[0] - jd) ? f : m);
  const [ep, a, e, i, O, w, M0, n] = fila, rad = Math.PI / 180;
  const M = norm(M0 + n * (jd - ep)) * rad;
  let E = M;
  for (let k = 0; k < 30; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cO = Math.cos(O * rad), sO = Math.sin(O * rad), cw = Math.cos(w * rad), sw = Math.sin(w * rad), ci = Math.cos(i * rad), si = Math.sin(i * rad);
  const x = (cO * cw - sO * sw * ci) * xp + (-cO * sw - sO * cw * ci) * yp;
  const y = (sO * cw + cO * sw * ci) * xp + (-sO * sw + cO * cw * ci) * yp;
  const z = (sw * si) * xp + (cw * si) * yp;
  const ob = 23.4392911 * rad, tierra = A.HelioVector(A.Body.Earth, t);
  const v = new A.Vector(x - tierra.x, y * Math.cos(ob) - z * Math.sin(ob) - tierra.y, y * Math.sin(ob) + z * Math.cos(ob) - tierra.z, t);
  return A.Ecliptic(v).elon;
}

function computeExtras(date, chart, hasTime) {
  const T = Astronomy.MakeTime(date).tt / 36525;
  const out = ['Chiron', 'Ceres', 'Pallas', 'Juno', 'Vesta'].map(id => {
    const lon = posAsteroide(id, date);
    const retro = norm(posAsteroide(id, new Date(+date + 864e5)) - lon + 180) - 180 < 0;
    return { ...EXTRAS.find(x => x.id === id), lon, retro };
  });
  // Lilith media (apogeo lunar) y Nodo Norte medio, según Meeus
  out.push({ ...EXTRAS.find(x => x.id === 'Lilith'), lon: norm(83.3532465 + 4069.0137287 * T - 0.01032 * T * T + 180) });
  out.push({ ...EXTRAS.find(x => x.id === 'Nodo'), lon: norm(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T) });
  if (hasTime) {
    // Parte de la Fortuna: de día AC + Luna − Sol; de noche AC + Sol − Luna
    const sol = chart.planets[0].lon, luna = chart.planets[1].lon;
    const deDia = norm(sol - chart.asc) >= 180;
    out.push({ ...EXTRAS.find(x => x.id === 'Fortuna'), lon: norm(deDia ? chart.asc + luna - sol : chart.asc + sol - luna) });
  }
  return out;
}

// ===== Fase de la Luna natal (las 8 fases de la astrología humanista) =====
const FASES = [
  ['Luna Nueva', 'Vives hacia adelante, por instinto: eres semilla, impulso y comienzo, sembrando sin mirar atrás.'],
  ['Luna Creciente', 'Lo nuevo empuja contra el peso del pasado: tu vida es un esfuerzo por afirmarte y abrir camino.'],
  ['Cuarto Creciente', 'Crisis en la acción: construyes, decides y rompes estructuras viejas para que algo crezca.'],
  ['Gibosa Creciente', 'Buscas el sentido de lo que haces: afinas, perfeccionas y te preguntas para qué.'],
  ['Luna Llena', 'Plenitud y conciencia: ves con claridad, y el otro es el espejo donde te descubres.'],
  ['Luna Diseminante', 'Gibosa menguante: transmites lo que comprendiste y compartes una visión con los demás.'],
  ['Cuarto Menguante', 'Crisis de conciencia: sueltas las formas que ya no te representan para ser fiel a lo esencial.'],
  ['Luna Balsámica', 'Cierre y semilla: llevas una sabiduría antigua, te entregas y preparas lo que vendrá.'],
];
// La Luna del Planisferio lunar de John Russell (c. 1797) con la sombra exacta de la fase natal.
// La imagen mide 960 × 980 px y el disco está centrado en (490, 505) con radio 386.
function dibujarLuna(d) {
  const r = 50, c = Math.cos(d * Math.PI / 180), crece = d < 180, rx = Math.abs(c) * r;
  const fuera = crece ? 1 : 0, term = crece ? (c > 0 ? 0 : 1) : (c > 0 ? 1 : 0);
  const img = `<image href="img/luna-planisferio-russell.jpg" width="960" height="980" transform="scale(${r / 386}) translate(-490 -505)"/>`;
  return `<svg class="luna-fase" viewBox="-50 -50 100 100" role="img" aria-label="La Luna en su fase natal, sobre el planisferio lunar de John Russell">
    <defs><clipPath id="luna-disco"><circle r="${r}"/></clipPath>
      <clipPath id="luna-luz"><path d="M0 ${-r} A${r} ${r} 0 0 ${fuera} 0 ${r} A${rx} ${r} 0 0 ${term} 0 ${-r}z"/></clipPath></defs>
    <rect x="-50" y="-50" width="100" height="100" fill="#0e0c14"/>
    <g clip-path="url(#luna-disco)" opacity=".16">${img}</g>
    <g clip-path="url(#luna-luz)"><g class="luna-calida">${img}</g></g></svg>`;
}

function findAspects(planets) {
  const out = [];
  for (let i = 0; i < planets.length; i++)
    for (let j = i + 1; j < planets.length; j++) {
      let diff = Math.abs(norm(planets[i].lon - planets[j].lon));
      if (diff > 180) diff = 360 - diff;
      for (const a of ASPECTS) {
        const orb = Math.abs(diff - a.a);
        if (orb <= a.orb) out.push({ p1: planets[i], p2: planets[j], asp: a, orb });
      }
    }
  return out.sort((x, y) => x.orb - y.orb);
}

// ===== Rueda SVG =====
function drawWheel(chart, hasTime) {
  const svg = document.getElementById('wheel');
  // Radios más chicos que el lienzo: deja aire afuera para las etiquetas AC y MC
  const C = 250, R1 = 218, R2 = 178, R3 = 134;
  const ref = hasTime ? chart.asc : 0;
  const ang = L => (180 + (L - ref)) * Math.PI / 180;
  const pt = (L, r) => [C + r * Math.cos(ang(L)), C - r * Math.sin(ang(L))];
  const ORO = '#d4a94f', ROSA = 'rgba(220,170,181,', LAV = '#a99bd6';
  let h = `<circle cx="${C}" cy="${C}" r="${R1 + 6}" fill="none" stroke="${ROSA}.35)" stroke-width=".7"/>
           <circle cx="${C}" cy="${C}" r="${R1}" fill="rgba(23,17,13,.28)" stroke="${ORO}" stroke-width="1"/>
           <circle cx="${C}" cy="${C}" r="${R2}" fill="none" stroke="${ROSA}.5)" stroke-width=".8"/>
           <circle cx="${C}" cy="${C}" r="${R3}" fill="rgba(47,37,52,.45)" stroke="${ROSA}.35)" stroke-width=".7"/>`;

  SIGNS.forEach((s, i) => {
    const [x1, y1] = pt(i * 30, R2), [x2, y2] = pt(i * 30, R1);
    h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ROSA}.4)" stroke-width=".7"/>`;
    const [tx, ty] = pt(i * 30 + 15, (R1 + R2) / 2);
    h += `<text x="${tx}" y="${ty}" font-size="20" fill="${EL_COLOR[s.el]}" text-anchor="middle" dominant-baseline="central">${s.g}</text>`;
  });

  if (hasTime) {
    for (let i = 0; i < 12; i++) {
      const L = chart.asc + i * 30;
      const [x1, y1] = pt(L, R3), [x2, y2] = pt(L, R2);
      const main = i % 3 === 0;
      h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${main ? ORO : ROSA + '.3)'}" stroke-width="${main ? 1 : .6}"/>`;
      const [nx, ny] = pt(L + 15, R3 - 12);
      h += `<text x="${nx}" y="${ny}" font-size="10" fill="${ROSA}.75)" text-anchor="middle" dominant-baseline="central">${i + 1}</text>`;
    }
    // Ejes Ascendente–Descendente y Medio Cielo–Fondo, con su nombre afuera del círculo
    [[chart.asc, 'AC'], [chart.mc, 'MC']].forEach(([L, t]) => {
      const [x1, y1] = pt(L, R1 + 4), [x2, y2] = pt(L + 180, R1 + 4);
      h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ORO}" stroke-width=".8" stroke-opacity=".55"/>`;
      const [lx, ly] = pt(L, R1 + 20);
      h += `<text x="${lx}" y="${ly}" font-size="12" fill="${ORO}" letter-spacing="1" text-anchor="middle" dominant-baseline="central">${t}</text>`;
    });
  }

  // Líneas de aspectos
  findAspects(chart.planets).forEach(({ p1, p2, asp }) => {
    if (asp.a === 0) return;
    const [x1, y1] = pt(p1.lon, R3 - 30), [x2, y2] = pt(p2.lon, R3 - 30);
    const col = asp.t === 'arm' ? LAV : '#eda27c';
    h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-opacity=".55" stroke-width=".8"/>`;
  });

  // Planetas (separar los que se solapan)
  const placed = [...chart.planets].sort((a, b) => a.lon - b.lon).map(p => ({ p, d: p.lon }));
  for (let k = 0; k < 3; k++)
    for (let i = 1; i < placed.length; i++)
      if (placed[i].d - placed[i - 1].d < 8) placed[i].d = placed[i - 1].d + 8;
  placed.forEach(({ p, d }) => {
    const [x, y] = pt(d, R3 + 22);
    const [tx, ty] = pt(p.lon, R2), [tx2, ty2] = pt(p.lon, R2 - 8);
    h += `<line x1="${tx}" y1="${ty}" x2="${tx2}" y2="${ty2}" stroke="${ORO}" stroke-width=".8"/>
      <g class="planet" data-id="${p.id}"><title>${p.n} en ${signOf(p.lon).n} ${fmtDeg(p.lon)}</title>
      <circle cx="${x}" cy="${y}" r="13" fill="#2f2534" stroke="${ROSA}.6)" stroke-width=".8"/>
      <text x="${x}" y="${y}" font-size="15" fill="#f3ece0" text-anchor="middle" dominant-baseline="central">${p.g}</text></g>`;
  });
  svg.innerHTML = h;

  svg.querySelectorAll('.planet').forEach(g => g.addEventListener('click', () => {
    document.querySelectorAll('#planet-table tr').forEach(r => r.classList.toggle('hl', r.dataset.id === g.dataset.id));
    document.getElementById('interp-' + g.dataset.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));
}

// ===== Render del resultado =====
function renderChart(chart, hasTime, name) {
  const sun = chart.planets[0], moon = chart.planets[1];
  const items = [['Sol', sun.lon], ['Luna', moon.lon]];
  if (hasTime) items.push(['Ascendente', chart.asc]);
  document.getElementById('big3').innerHTML =
    `<div class="big3-tit">${name ? `<p class="greek">ΧΑΡΤΗΣ</p><h3>Carta de ${name}</h3>` : '<p class="greek">ΧΑΡΤΗΣ</p><h3>Tu carta</h3>'}</div>` +
    items.map(([k, L]) => {
      const s = signOf(L);
      return `<div class="item"><div class="k">${k}</div><div class="medallon"><span class="glyph" style="color:${EL_COLOR[s.el]}">${s.g}</span></div>
        <div class="v">${s.n}</div><div class="grado">${fmtDeg(L)}</div></div>`;
    }).join('');

  const house = L => hasTime ? Math.floor(norm(L - chart.asc) / 30) + 1 : '–';
  let rows = chart.planets.map(p => {
    const s = signOf(p.lon);
    return `<tr data-id="${p.id}"><td class="g">${p.g}</td><td>${p.n}${p.retro ? ' <span title="Retrógrado">℞</span>' : ''}</td>
      <td style="color:${EL_COLOR[s.el]}">${s.g} ${s.n}</td><td>${fmtDeg(p.lon)}</td><td>Casa ${house(p.lon)}</td></tr>`;
  }).join('');
  if (hasTime) rows += [['AC', 'Ascendente', chart.asc], ['MC', 'Medio Cielo', chart.mc]].map(([g, n, L]) =>
    `<tr><td class="g">${g}</td><td>${n}</td><td style="color:${EL_COLOR[signOf(L).el]}">${signOf(L).g} ${signOf(L).n}</td><td>${fmtDeg(L)}</td><td></td></tr>`).join('');
  const extras = computeExtras(chart.date, chart, hasTime);
  rows += '<tr class="tabla-sep"><td colspan="5">Asteroides y puntos</td></tr>' + extras.map(p => {
    const s = signOf(p.lon);
    return `<tr data-id="${p.id}"><td class="g">${p.g}</td><td>${p.n}${p.retro ? ' <span title="Retrógrado">℞</span>' : ''}</td>
      <td style="color:${EL_COLOR[s.el]}">${s.g} ${s.n}</td><td>${fmtDeg(p.lon)}</td><td>${hasTime ? 'Casa ' + house(p.lon) : ''}</td></tr>`;
  }).join('');
  document.getElementById('planet-table').innerHTML = rows;

  // Fase de la Luna natal
  const elong = norm(moon.lon - sun.lon), fase = FASES[Math.floor(elong / 45)];
  document.getElementById('luna-natal').innerHTML = `<h3>Naciste en ${fase[0]}</h3>
    <div class="luna-natal-in"><figure class="luna-pintura">${dibujarLuna(elong)}
      <figcaption><em>Planisferio lunar</em> · John Russell, c. 1797</figcaption></figure>
      <p>${fase[1]}<br><small>La Luna estaba a ${Math.round(elong)}° del Sol.</small></p></div>`;

  // Equilibrio de energías: cada uno de los 10 planetas suma lo mismo
  const cuenta = f => { const c = {}; chart.planets.forEach(p => { const k = f(signOf(p.lon)); c[k] = (c[k] || 0) + 1; }); return c; };
  const pct = (c, k) => Math.round((c[k] || 0) * 100 / chart.planets.length);
  const barras = (titulo, c, claves, color) => `<div class="eq-grupo"><h4>${titulo}</h4>${claves.map(k =>
    `<div class="eq-fila"><span>${k}</span><div class="eq-barra"><i style="width:${pct(c, k)}%;background:${color(k)}"></i></div><b>${pct(c, k)}%</b></div>`).join('')}</div>`;
  const el = cuenta(s => s.el), mod = cuenta(s => s.mod);
  const pol = cuenta(s => ['Fuego', 'Aire'].includes(s.el) ? 'Masculina' : 'Femenina');
  document.getElementById('equilibrio').innerHTML = '<h3>El equilibrio de tu cielo</h3>' +
    barras('Elementos', el, ['Fuego', 'Tierra', 'Aire', 'Agua'], k => EL_COLOR[k]) +
    barras('Modalidades', mod, ['Cardinal', 'Fijo', 'Mutable'], () => 'var(--oro)') +
    barras('Polaridad', pol, ['Femenina', 'Masculina'], k => k === 'Femenina' ? 'var(--reborde2)' : 'var(--reborde)') +
    '<p class="eq-nota">Según los signos que ocupan el Sol, la Luna y los ocho planetas.</p>';

  let interp = chart.planets.map(p => {
    const s = signOf(p.lon);
    const g = GODS[p.id];
    return `<div class="row" id="interp-${p.id}"><img class="portrait" src="img/${g.img}" style="object-position:${g.pos}" alt="${g.dios}"><div><b>${p.g} ${p.n} en ${s.n}</b> · <i>${g.dios}</i> (${s.el}, ${s.mod}) — ${p.th} ${s.kw}.${p.retro ? ' Al estar retrógrado, esta energía se vive de forma más interna y reflexiva.' : ''}</div></div>`;
  }).join('');
  if (hasTime) {
    const a = signOf(chart.asc);
    interp = `<div class="row"><b>AC Ascendente en ${a.n}</b> — Los demás te perciben ${a.kw}; es tu forma de presentarte al mundo.</div>` + interp;
  }
  interp += extras.map(p => {
    const s = signOf(p.lon);
    return `<div class="row"><div><b>${p.g} ${p.n} en ${s.n}</b> · <i>${p.mito}</i> — ${p.th} ${s.kw}.</div></div>`;
  }).join('');
  document.getElementById('interp').innerHTML = interp;

  const asp = findAspects(chart.planets).slice(0, 14);
  document.getElementById('aspects').innerHTML = asp.map(({ p1, p2, asp, orb }) =>
    `<li class="${asp.t}">${p1.g} ${p1.n} ${asp.g} ${p2.g} ${p2.n} — <b>${asp.n}</b><br><small>${asp.d} · orbe ${orb.toFixed(1)}°</small></li>`).join('') || '<li>Sin aspectos mayores.</li>';

  drawWheel(chart, hasTime);
  document.getElementById('natal-result').classList.remove('hidden');
  document.getElementById('natal-result').scrollIntoView({ behavior: 'smooth' });
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const msg = document.getElementById('natal-msg');
  msg.textContent = '';
  if (!form.date.value) { msg.textContent = 'Elige tu fecha de nacimiento.'; return; }
  if (typeof Astronomy === 'undefined') { msg.textContent = 'No se pudo cargar la librería astronómica (¿sin internet?).'; return; }
  try {
    if (!chosenCity) {
      const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityInput.value.trim())}&count=1&language=es`);
      chosenCity = (await r.json()).results?.[0];
      if (!chosenCity) { msg.textContent = 'No encontré esa ciudad. Prueba con otro nombre.'; return; }
    }
    const [y, mo, d] = form.date.value.split('-').map(Number);
    const hasTime = !form.notime.checked;
    const [h, mi] = hasTime ? form.time.value.split(':').map(Number) : [12, 0];
    const utc = zonedToUtc(y, mo, d, h, mi, chosenCity.timezone || 'UTC');
    renderChart(computeChart(utc, chosenCity.latitude, chosenCity.longitude), hasTime, form.name.value.trim());
  } catch (err) {
    console.error(err);
    msg.textContent = 'Ocurrió un error al calcular la carta.';
  }
});
form.notime.addEventListener('change', () => {
  document.getElementById('time-display').disabled = form.notime.checked;
  document.getElementById('reloj').classList.add('hidden');
});

// ===== Compatibilidad: el encuentro de dos cielos =====
// Cada signo con su astro regente: el encuentro de dos signos es el encuentro de dos dioses
const REGENTE = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Pluto', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];

const ELEMENTOS = {
  'Fuego-Fuego': { titulo: 'Dos hogueras', luz: 'Se encienden el uno al otro: coraje, entusiasmo y la sensación de que juntos todo es posible.', sombra: 'Dos llamas también compiten por el aire. Puede aparecer la pregunta de quién brilla más, y el vínculo consumirse en su propia intensidad.', trabajo: 'Aprender a dar calor sin quemar, y celebrar el brillo del otro sin sentirlo como una amenaza.' },
  'Tierra-Tierra': { titulo: 'Dos campos fértiles', luz: 'Construyen algo que dura: confianza, cuidado concreto y un ritmo compartido que da seguridad.', sombra: 'La tierra que no se remueve se endurece. La costumbre puede volverse rutina y la seguridad, miedo al cambio.', trabajo: 'Dejar entrar la sorpresa y recordar que también se cuida un vínculo jugando y soñando.' },
  'Aire-Aire': { titulo: 'Dos vientos', luz: 'Una conversación que nunca se agota: ideas, humor y la libertad de ser quien uno es.', sombra: 'Se puede hablar de todo menos de lo que duele. El vínculo corre el riesgo de quedarse en la cabeza y no bajar al cuerpo.', trabajo: 'Atreverse a sentir sin explicar, y quedarse cuando la conversación se vuelve emoción.' },
  'Agua-Agua': { titulo: 'Dos mareas', luz: 'Se comprenden sin palabras: ternura, intuición y una intimidad que parece venir de otra vida.', sombra: 'Dos aguas pueden ahogarse juntas. Se absorben las emociones del otro hasta no saber cuál es la propia.', trabajo: 'Poner orillas: cuidar al otro sin disolverse en él, y nombrar lo que se siente.' },
  'Aire-Fuego': { titulo: 'El viento aviva la llama', luz: 'El aire da ideas y el fuego las convierte en aventura. Se inspiran, se ríen y se empujan a crecer.', sombra: 'El viento también apaga, y la llama puede impacientarse con tanto pensar. Mucho movimiento y poca raíz.', trabajo: 'Darle al vínculo un lugar donde descansar: un hogar, un ritual, algo que no cambie.' },
  'Agua-Tierra': { titulo: 'El agua nutre la tierra', luz: 'Uno trae sensibilidad y el otro, cauce. Juntos hacen crecer las cosas: hijos, casas, proyectos, cuidados.', sombra: 'Demasiada agua vuelve la tierra barro; demasiada tierra estanca el agua. Puede aparecer el control o la dependencia.', trabajo: 'Respetar el ritmo del otro: la tierra no siente tan rápido, el agua no puede vivir sin sentir.' },
  'Fuego-Tierra': { titulo: 'El fuego en la fragua', luz: 'El fuego trae el impulso y la tierra, la forma. Bien encontrados, son el herrero y el metal: crean algo real.', sombra: 'Uno quiere correr y el otro construir. El fuego siente a la tierra como freno; la tierra siente al fuego como amenaza.', trabajo: 'Ver en la diferencia un oficio compartido: la paciencia también es fuerza, y el riesgo también es cuidado.' },
  'Agua-Fuego': { titulo: 'El vapor', luz: 'Una química intensa: la pasión del fuego y la profundidad del agua se atraen como opuestos verdaderos.', sombra: 'El agua apaga y el fuego evapora. Las heridas de uno pueden sentirse como ataques del otro.', trabajo: 'Bajar la temperatura antes de hablar, y aprender que la emoción del otro no es un juicio.' },
  'Aire-Tierra': { titulo: 'El viento sobre la piedra', luz: 'El aire abre horizontes y la tierra los hace posibles. Juntos pueden convertir una idea en una obra.', sombra: 'Ideas contra hechos. Uno siente al otro distante; el otro siente al uno pesado.', trabajo: 'Traducirse: el aire puede aterrizar sus sueños, la tierra puede permitirse imaginar.' },
  'Agua-Aire': { titulo: 'La niebla', luz: 'La emoción y la palabra se buscan. Uno enseña a sentir, el otro a comprender lo que se siente.', sombra: 'El aire analiza lo que el agua necesita que solo se abrace. El agua inunda lo que el aire necesita mirar con distancia.', trabajo: 'Encontrar un idioma común: nombrar sin enfriar, sentir sin desbordar.' },
};

// La distancia entre los signos dibuja un aspecto: la geometría del encuentro
const ASPECTO_DE = [
  { n: 'Conjunción', gr: 'Σύνοδος', clase: 'fusion', texto: 'Comparten signo: es mirarse en un espejo. Se reconocen al instante, con todo lo que cada uno ama y lo que todavía no acepta de sí.' },
  { n: 'Semisextil', gr: 'Ἡμιεξάγωνον', clase: 'tension', texto: 'Signos vecinos, muy distintos pese a estar tan cerca. Cada uno tiene justo lo que al otro le falta, y eso a veces incomoda.' },
  { n: 'Sextil', gr: 'Ἑξάγωνον', clase: 'armonia', texto: 'Un sextil: amistad fácil, estímulo mutuo. Las puertas están abiertas, pero hay que decidir atravesarlas.' },
  { n: 'Cuadratura', gr: 'Τετράγωνον', clase: 'tension', texto: 'Una cuadratura: atracción con fricción. No es un error del destino, es el roce que obliga a crecer.' },
  { n: 'Trígono', gr: 'Τρίγωνον', clase: 'armonia', texto: 'Un trígono: todo fluye. Su riesgo es la comodidad; su regalo, un vínculo donde descansar.' },
  { n: 'Quincuncio', gr: 'Πεντάγωνον', clase: 'tension', texto: 'Un quincuncio: no se ven del todo. Cada encuentro pide un pequeño ajuste, y en esos ajustes se aprende a amar lo extraño.' },
  { n: 'Oposición', gr: 'Διάμετρον', clase: 'polaridad', texto: 'Una oposición: el otro tiene lo que uno no se permite ser. Se atraen como imanes, y el vínculo los invita a integrar su mitad.' },
];

const RITMO = (a, b) => a.mod === b.mod
  ? `Los dos son de ritmo ${a.mod.toLowerCase()}: se entienden en la forma de moverse, pero si ninguno cede, el vínculo se estanca.`
  : `${a.mod} y ${b.mod}: ${[a.mod, b.mod].includes('Cardinal') ? 'uno inicia' : 'uno sostiene'} y el otro ${[a.mod, b.mod].includes('Mutable') ? 'adapta' : 'sostiene'}. Sus ritmos se complementan.`;

const PREGUNTA = {
  fusion: '¿Qué de mí estoy viendo en ti?',
  armonia: '¿Qué podemos crear juntos con esta facilidad?',
  tension: '¿Qué me enseña de mí lo que me cuesta de ti?',
  polaridad: '¿Qué parte de mí vive en ti, esperando que la reconozca?',
};

// Los nombres griegos de las constelaciones; en español al pasar el mouse
const SIGNO_GR = ['Κριός', 'Ταῦρος', 'Δίδυμοι', 'Καρκίνος', 'Λέων', 'Παρθένος', 'Ζυγός', 'Σκορπίος', 'Τοξότης', 'Αἰγόκερως', 'Ὑδροχόος', 'Ἰχθύες'];
const rueda = document.getElementById('rueda');
const ruedaCentro = document.getElementById('rueda-centro');
const ruedaGuia = document.getElementById('rueda-guia');
const ruedaLinea = document.getElementById('rueda-linea');
// Aries a la izquierda y los signos en sentido antihorario, como en la carta natal
const angulo = i => Math.PI + i * Math.PI / 6 + Math.PI / 12;
// Los glifos como texto, no como emoji de color
// Los signos dibujados a mano en línea fina dorada, como la lira y la medialuna (no los emojis del sistema)
const SIGNO_TRAZO = [
  'M12 21V9M12 9C12 5 9.5 3.2 7 3.5S3.2 6.3 4 8.6M12 9c0-4 2.5-5.8 5-5.5s3.8 2.8 3 5.1',
  'M6.5 15a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0M4 3.5c1 3.5 4 5.5 8 5.5s7-2 8-5.5',
  'M5 4c4 1.5 10 1.5 14 0M5 20c4-1.5 10-1.5 14 0M9 5.2v13.6M15 5.2v13.6',
  'M4 9.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M6.5 7C9 4.5 15.5 4.5 20 8.5M15 14.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M17.5 17C15 19.5 8.5 19.5 4 15.5',
  'M4.5 15.5a3 3 0 1 0 6 0a3 3 0 1 0-6 0M10.5 15.5C10.5 11 8 9 8.5 6.5S11 2.5 13.5 2.5s4 1.8 4 4.3c0 3.2-3 6-3 9.7 0 3 1.5 4.5 3.2 4.5s2.8-1.2 2.8-2.6',
  'M3 7c1.5 0 2.5 1 2.5 3v9M5.5 10c0-2 1-3 2.5-3s2.5 1 2.5 3v9M10.5 10c0-2 1-3 2.5-3s2.5 1 2.5 3v7c0 2 1 3 3 3M15.5 14c1.5-2.2 4.5-2.2 4.5.8S17.5 19.8 14 21',
  'M3 20h18M3 16h5.2A5 5 0 1 1 15.8 16H21',
  'M3 7c1.5 0 2.5 1 2.5 3v9M5.5 10c0-2 1-3 2.5-3s2.5 1 2.5 3v9M10.5 10c0-2 1-3 2.5-3s2.5 1 2.5 3v8c0 1 .5 1.5 1.5 1.5H21M19 17.5l2 2-2 2',
  'M4 20L20 4M13 4h7v7M7.5 11.5l5 5',
  'M3 6c1.5 0 2.5 1.5 2.5 3.5V19M5.5 9.5c1-3 2.8-3.8 4-3.8s2.5 1 2.5 4v6c0 2 1.5 3.5 3.5 3.5s3.5-1.5 3.5-3.5-1.5-3.5-3.5-3.5S12 14 11.5 17.5C11.2 20 10 21 8.5 21',
  'M3 10c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0 3 2 4.5 0M3 15.5c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0 3 2 4.5 0',
  'M6.5 3c4 4 4 14 0 18M17.5 3c-4 4-4 14 0 18M4 12h16',
];
const glifo = s => `<svg class="signo-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="${SIGNO_TRAZO[SIGNS.indexOf(s)]}"/></svg>`;
document.getElementById('rueda-radios').innerHTML = SIGNS.map((_, i) => {
  const a = Math.PI + i * Math.PI / 6;
  return `<line x1="${112 * Math.cos(a)}" y1="${-112 * Math.sin(a)}" x2="${196 * Math.cos(a)}" y2="${-196 * Math.sin(a)}"/>`;
}).join('');
rueda.insertAdjacentHTML('beforeend', SIGNS.map((s, i) => {
  const x = 50 + 42.75 * Math.cos(angulo(i)), y = 50 - 42.75 * Math.sin(angulo(i));
  return `<button class="rueda-signo" data-i="${i}" style="left:${x}%;top:${y}%;--el:${EL_COLOR[s.el]}" aria-pressed="false">
    <span class="rs-glifo">${glifo(s)}</span><span class="rs-nombre">${SIGNO_GR[i]}</span></button>`;
}).join(''));

// El anillo interior: los nombres en español giran y se encienden uno a uno, como una inscripción de fuego
const anillo = document.getElementById('anillo');
const R_NOMBRE = 126;
document.getElementById('anillo-caminos').innerHTML = SIGNS.map((_, i) => {
  const c = angulo(i), a1 = c + Math.PI / 12, a2 = c - Math.PI / 12;
  const p = a => `${(R_NOMBRE * Math.cos(a)).toFixed(1)} ${(-R_NOMBRE * Math.sin(a)).toFixed(1)}`;
  // Arriba se escribe en sentido horario; abajo, al revés, para que nunca quede cabeza abajo
  return Math.sin(c) > 0
    ? `<path id="anillo-${i}" d="M ${p(a1)} A ${R_NOMBRE} ${R_NOMBRE} 0 0 1 ${p(a2)}"/>`
    : `<path id="anillo-${i}" d="M ${p(a2)} A ${R_NOMBRE} ${R_NOMBRE} 0 0 0 ${p(a1)}"/>`;
}).join('');
// Rueda de luz: una cabeza brillante gira por el anillo y deja una estela que se apaga despacio
const HUECO = 2.5; // espacio entre un nombre y el siguiente, medido en letras
let posLetra = 0;
anillo.innerHTML = SIGNS.map((s, i) => `<text class="anillo-nombre" data-i="${i}" dy="${Math.sin(angulo(i)) > 0 ? 4 : 2}"><textPath href="#anillo-${i}" startOffset="50%" text-anchor="middle">${
  (() => {
    // la luz avanza en el sentido de los signos, también en los nombres de arriba
    const arriba = Math.sin(angulo(i)) > 0, n = s.n.length, base = posLetra; posLetra += n + HUECO;
    return [...s.n].map((ch, k) => `<tspan data-k="${base + (arriba ? n - 1 - k : k)}">${ch}</tspan>`).join('');
  })()
}</textPath></text>`).join('');
(() => {
  const letras = [...anillo.querySelectorAll('tspan')].map(t => ({ t, k: +t.dataset.k }));
  const vuelta = posLetra, VELOCIDAD = 8; // letras por segundo
  const OSCURO = [122, 92, 46], CLARO = [255, 243, 204];
  const color = f => `rgb(${OSCURO.map((o, j) => Math.round(o + (CLARO[j] - o) * f)).join(',')})`;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { letras.forEach(({ t }) => { t.style.fill = color(.5); }); return; }
  const girar = ms => {
    const cabeza = (ms / 1000 * VELOCIDAD) % vuelta;
    for (const { t, k } of letras) {
      let d = cabeza - k; if (d < 0) d += vuelta;          // cuánto hace que pasó la luz
      const f = d < 1.5 ? 1 - d / 1.5 * .15              // la cabeza: casi blanca
        : d > vuelta - 3 ? (3 - (vuelta - d)) / 3 * .85 // se enciende poco a poco antes de llegar
        : Math.max(0, .85 * Math.exp(-(d - 1.5) / 7));   // la estela: se apaga despacio
      t.style.fill = color(f);
    }
    requestAnimationFrame(girar);
  };
  requestAnimationFrame(girar);
})();
const encender = i => anillo.querySelectorAll('.anillo-nombre').forEach(t => t.classList.toggle('activo', +t.dataset.i === i || elegidos.includes(+t.dataset.i)));
rueda.addEventListener('mouseover', e => { const b = e.target.closest('.rueda-signo'); if (b) encender(+b.dataset.i); });
rueda.addEventListener('focusin', e => { const b = e.target.closest('.rueda-signo'); if (b) encender(+b.dataset.i); });
rueda.addEventListener('mouseleave', () => encender(-1));

const elegidos = [];
// Cada vez que se entra a la sección, la rueda vuelve a empezar
function reiniciarCompat() {
  elegidos.length = 0; pintarRueda(); encender(-1);
  document.getElementById('compat-result').hidden = true;
}
rueda.addEventListener('click', e => {
  const b = e.target.closest('.rueda-signo'); if (!b) return;
  if (elegidos.length === 2) elegidos.length = 0;
  elegidos.push(+b.dataset.i);
  pintarRueda();
  encender(+b.dataset.i);
  if (elegidos.length === 2) showCompat(elegidos[0], elegidos[1]);
});

function pintarRueda() {
  rueda.querySelectorAll('.rueda-signo').forEach(b => {
    const i = +b.dataset.i;
    b.classList.toggle('uno', elegidos[0] === i);
    b.classList.toggle('dos', elegidos[1] === i);
    b.setAttribute('aria-pressed', elegidos.includes(i));
  });
  const punto = i => [112 * Math.cos(angulo(i)), -112 * Math.sin(angulo(i))];
  ruedaLinea.classList.remove('visible', 'fusion', 'armonia', 'tension', 'polaridad');
  if (elegidos.length === 2) {
    const [x1, y1] = punto(elegidos[0]), [x2, y2] = punto(elegidos[1]);
    ruedaLinea.setAttribute('x1', x1); ruedaLinea.setAttribute('y1', y1);
    ruedaLinea.setAttribute('x2', x2); ruedaLinea.setAttribute('y2', y2);
    const d = Math.min(Math.abs(elegidos[0] - elegidos[1]), 12 - Math.abs(elegidos[0] - elegidos[1]));
    ruedaLinea.classList.add(ASPECTO_DE[d].clase);
    requestAnimationFrame(() => ruedaLinea.classList.add('visible'));
  }
  if (elegidos.length === 0) { ruedaCentro.innerHTML = ''; ruedaGuia.textContent = 'Elige el primer signo'; }
  if (elegidos.length === 1) {
    const s = SIGNS[elegidos[0]];
    ruedaCentro.innerHTML = `<span class="rc-glifo uno">${glifo(s)}</span>`;
    ruedaGuia.textContent = `${s.n}… ahora elige el segundo signo (puede ser el mismo)`;
  }
  if (elegidos.length === 2) {
    const [a, b] = elegidos.map(i => SIGNS[i]);
    const d = Math.min(Math.abs(elegidos[0] - elegidos[1]), 12 - Math.abs(elegidos[0] - elegidos[1]));
    ruedaCentro.innerHTML = `<span class="rc-glifo uno">${glifo(a)}</span><span class="rc-asp">${ASPECTO_DE[d].gr}</span><span class="rc-glifo dos">${glifo(b)}</span>`;
    ruedaGuia.textContent = 'Toca otro signo para empezar de nuevo';
  }
}
pintarRueda();

function showCompat(ia, ib) {
  const a = SIGNS[ia], b = SIGNS[ib];
  const d = Math.min(Math.abs(ia - ib), 12 - Math.abs(ia - ib));
  const asp = ASPECTO_DE[d];
  const el = ELEMENTOS[[a.el, b.el].sort().join('-')];
  const ga = GODS[REGENTE[ia]], gb = GODS[REGENTE[ib]];
  const idDe = g => (HISTORIAS.find(h => h.nombre === g.dios) || {}).id;
  const dios = (g, s, cual) => `<button class="encuentro-dios ${cual}" data-id="${idDe(g) || ''}">
      <span class="ed-arco"><img src="img/${g.img}" alt="" style="object-position:${g.pos}"></span>
      <span class="ed-signo">${glifo(s)} ${s.n}</span><span class="ed-nombre">${g.dios}</span><span class="ed-gr">${g.gr}</span>
    </button>`;
  const titulo = ga === gb ? `${ga.dios} frente a sí misma` : `${ga.dios} y ${gb.dios} se encuentran`;
  const res = document.getElementById('compat-result');
  res.innerHTML = `
    <div class="encuentro-dioses">${dios(ga, a, 'uno')}<span class="ed-y" aria-hidden="true">❦</span>${dios(gb, b, 'dos')}</div>
    <h3 class="encuentro-titulo">${ga === gb ? `${ga.dios} frente a ${/a$/.test(ga.dios) ? 'sí misma' : 'sí mismo'}` : titulo}</h3>
    <p class="encuentro-aspecto"><span>${asp.gr} · ${asp.n}</span>${asp.texto}</p>
    <div class="encuentro-bloque">
      <h4>${a.el} y ${b.el} · ${el.titulo}</h4>
      <div class="lst">
        <div class="lst-item luz"><b>Luz</b><p>${el.luz}</p></div>
        <div class="lst-item sombra"><b>Sombra</b><p>${el.sombra}</p></div>
        <div class="lst-item trabajo"><b>Trabajo</b><p>${el.trabajo}</p></div>
      </div>
    </div>
    <p class="encuentro-ritmo"><b>El ritmo.</b> ${RITMO(a, b)}</p>
    <p class="encuentro-pregunta">${PREGUNTA[asp.clase]}</p>
    <p class="encuentro-nota">Esto habla del Sol de cada uno. Un vínculo real se lee en la carta completa de ambos: la Luna, Venus y Marte cuentan otra parte de la historia.</p>`;
  res.hidden = false;
  res.querySelectorAll('.encuentro-dios').forEach(btn => btn.addEventListener('click', () => btn.dataset.id && abrirPanteon(btn.dataset.id)));
  res.classList.remove('aparecer'); void res.offsetWidth; res.classList.add('aparecer');
  if (matchMedia('(max-width: 900px)').matches) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== El Panteón =====
// Al tocar "El Panteón" se abre una pantalla aparte con todos los personajes para elegir.
const histView = document.getElementById('hist-view');
const panteon = document.getElementById('panteon');
const panteonGaleria = panteon.querySelector('.panteon-galeria');
const panteonHistoria = panteon.querySelector('.panteon-historia');
const histArt = (h, cls) => h.img
  ? `<img class="${cls}" src="img/${h.img}" alt="${h.nombre}" style="object-position:${h.pos || '50% 30%'}" loading="lazy">`
  : `<div class="${cls} hist-empty">${h.gr.charAt(0)}</div>`;

const GRUPOS = [
  { id: 'primordiales', gr: 'ΠΡΩΤΟΓΟΝΟΙ', nombre: 'Los dioses primordiales' },
  { id: 'titanes', gr: 'ΤΙΤΑΝΕΣ', nombre: 'Los titanes' },
  { id: 'olimpicos', gr: 'ΟΛΥΜΠΙΟΙ', nombre: 'Los dioses del Olimpo' },
  { id: 'divinidades', gr: 'ΘΕΑΙ', nombre: 'Otras divinidades' },
  { id: 'semidioses', gr: 'ΗΡΩΕΣ', nombre: 'Héroes y semidioses' },
  { id: 'mortales', gr: 'ΘΝΗΤΟΙ', nombre: 'Mortales y criaturas' },
];
// Los diez dioses que dan nombre a los planetas llevan su astro y la descripción de su carta
const ASTRO_DE = {};
PLANETS.forEach(p => {
  const h = HISTORIAS.find(x => x.nombre === GODS[p.id].dios);
  if (h) ASTRO_DE[h.id] = { p, g: GODS[p.id] };
});
// Carta de cada personaje: pintura en arco con la sobrepantalla del nombre (Uiverse.io, Smit-Prajapati, MIT),
// pedestal con su nombre en griego, su astro, una frase y la obra
const cartaDios = h => {
  const astro = ASTRO_DE[h.id];
  return `<button class="panteon-item god" data-id="${h.id}">
    <span class="arch">${h.img ? `<img src="img/${h.img}" alt="" style="object-position:${h.pos || '50% 30%'}" loading="lazy">` : ''}
      <span class="ov" aria-hidden="true">
        <span class="ov-border"></span>
        <span class="ov-content">
          <span class="ov-logo"><span class="ov-name"><span class="ov-ini">${h.nombre[0]}</span>${h.nombre.slice(1)}</span><span class="ov-trail"></span></span>
          <span class="ov-sub">${h.gr}</span>
        </span>
        <span class="ov-bottom">${astro ? astro.p.g + ' ' + astro.p.n : 'Leer su historia'}</span>
      </span>
    </span>
    <span class="plinth"><span class="name">${h.nombre}</span><span class="gr">${h.gr}</span></span>
    ${astro ? `<span class="planet-tag">${astro.p.g} ${astro.p.n}</span>` : ''}
    <span class="desc">${astro ? astro.g.desc : h.titulo}</span>
    ${h.obra ? `<span class="art">${h.obra}</span>` : ''}
  </button>`;
};
document.getElementById('panteon-grupos').innerHTML = GRUPOS.map(g => {
  const miembros = HISTORIAS.filter(h => h.grupo === g.id);
  if (!miembros.length && !g.pronto) return '';
  return `<section class="panteon-grupo">
    <h3><span class="greek">${g.gr}</span>${g.nombre}</h3>
    ${miembros.length ? `<div class="gods panteon-grid">${miembros.map(cartaDios).join('')}</div>` : `<p class="hist-soon">${g.pronto}</p>`}
  </section>`;
}).join('');

// Al volver de una historia, la galería se queda donde estaba (no salta al principio)
let posGaleria = 0;
let panteonOrigen = null; // botón desde el que se abrió, para devolverle el foco
function abrirPanteon(id, volver) {
  if (panteon.hidden) panteonOrigen = document.activeElement;
  panteon.hidden = false;
  requestAnimationFrame(medirNombres);
  document.body.style.overflow = 'hidden';
  if (id) { showHistoria(id); return; }
  panteonHistoria.hidden = true;
  panteonGaleria.hidden = false;
  panteon.scrollTop = volver ? posGaleria : 0;
}
function cerrarPanteon() {
  panteon.hidden = true;
  // Si se abrió desde una sección (p. ej. Compatibilidad), esa sigue abierta y el fondo sigue quieto
  if (seccion.hidden) document.body.style.overflow = '';
  panteonOrigen?.focus(); panteonOrigen = null;
}
panteon.querySelector('.panteon-cerrar').addEventListener('click', cerrarPanteon);
panteon.querySelector('.panteon-volver').addEventListener('click', () => abrirPanteon(null, true));
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || panteon.hidden) return;
  if (!panteonHistoria.hidden) abrirPanteon(null, true); else cerrarPanteon();
});
document.getElementById('panteon-grupos').addEventListener('click', e => {
  const b = e.target.closest('.panteon-item');
  if (b) showHistoria(b.dataset.id);
});
document.querySelector('.tab[data-tab="historia"]').addEventListener('click', () => abrirPanteon());
document.querySelector('.panteon-abrir').addEventListener('click', () => abrirPanteon());

const histTexto = h => h.historia.length
  ? h.historia.map(p => `<p>${p}</p>`).join('')
  : '<p class="hist-soon">Esta historia aún no ha sido contada… Pronto las Musas la cantarán.</p>';

// Cada historia se abre con su pintura completa en grande, como portada, y el texto debajo.
function showHistoria(id) {
  const h = HISTORIAS.find(x => x.id === id);
  if (!panteonGaleria.hidden) posGaleria = panteon.scrollTop;
  panteonGaleria.hidden = true;
  panteonHistoria.hidden = false;
  panteon.scrollTop = 0;
  histView.innerHTML = `
    <div class="hist-portada" style="background-image:url('img/${h.portada || h.fondo || h.img}');background-position:${h.posPortada || (h.portada || h.fondo ? 'center 30%' : h.pos) || 'center 30%'}">
      <div class="hist-portada-tit"><p class="greek">${h.gr}</p><h3>${h.nombre}</h3><p class="hist-title">${h.titulo}</p></div>
    </div>
    ${(h.obraPortada || h.obra) ? `<figcaption>${h.obraPortada || h.obra}</figcaption>` : ''}
    <div class="hist-text">${histTexto(h)}</div>`;
}

// El reparto del mundo: la pintura grande de fondo y los textos que bajan con un desplazamiento propio.
// Al avanzar, el encuadre recorre el cuadro: del cielo de Zeus al mar de Poseidón y al inframundo de Hades.
document.getElementById('reparto').innerHTML = `
  <div class="reparto-scroll" tabindex="0" aria-label="El reparto del mundo">
    <div class="reparto-fondo" style="background-image:url('img/${REPARTO.img}')"></div>
    <div class="paso" data-x="50" data-y="38">
      <div class="paso-caja">
        <p class="greek">Ὁ ΚΛΗΡΟΣ</p>
        <h3>El reparto del mundo</h3>
        <p>${REPARTO.texto}</p>
        <p class="desliza">Desliza hacia abajo ↓</p>
      </div>
    </div>
    ${REPARTO.hermanos.map((r, i) => {
      const h = HISTORIAS.find(x => x.id === r.id);
      return `<div class="paso" data-x="${r.x}" data-y="${r.y}">
        <button class="paso-caja reino" data-id="${r.id}">
          <span class="pin-n">${'ΑΒΓ'[i]}</span>
          <span><b>${h.nombre}</b> · ${r.reino}<br><small>${r.detalle}</small><br><em class="leer">Leer su historia →</em></span>
        </button>
      </div>`;
    }).join('')}
  </div>
  <p class="reparto-obra">${REPARTO.obra}</p>`;
{
  const caja = document.querySelector('.reparto-scroll');
  const fondo = caja.querySelector('.reparto-fondo');
  const pasos = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    caja.querySelectorAll('.paso').forEach(p => p.classList.toggle('activo', p === e.target));
    fondo.style.backgroundPosition = `${e.target.dataset.x}% ${e.target.dataset.y}%`;
  }), { root: caja, threshold: 0.6 });
  caja.querySelectorAll('.paso').forEach(p => pasos.observe(p));
}
document.getElementById('reparto').addEventListener('click', e => {
  const b = e.target.closest('[data-id]');
  if (b) abrirPanteon(b.dataset.id);
});

// ===== La historia de los dioses (relato ilustrado) =====
const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];
document.getElementById('mitos-indice').innerHTML = MITOLOGIA.map((c, i) =>
  `<a href="#cap-${c.id}"><span>${ROMANOS[i]}</span>${c.titulo}</a>`).join('');

let lado = 0;
document.getElementById('mitos-libro').innerHTML = MITOLOGIA.map((c, i) => {
  const cuerpo = c.parrafos.map((p, k) => {
    const pinturas = c.pinturas.filter(x => x.despues === k).map(x => {
      const cls = x.alta ? 'pintura alta' : `pintura ${lado++ % 2 ? 'der' : 'izq'}`;
      return `<figure class="${cls} revelar"><img src="img/${x.img}" alt="${x.obra}" loading="lazy"><figcaption>${x.obra}</figcaption></figure>`;
    }).join('');
    return `<p>${p}</p>${pinturas}`;
  }).join('');
  return `<article class="capitulo" id="cap-${c.id}">
    <header class="cap-head revelar">
      <span class="cap-num">Capítulo ${ROMANOS[i]}</span>
      <span class="greek">${c.gr}</span>
      <h3>${c.titulo}</h3>
    </header>
    <div class="cap-cuerpo">${cuerpo}</div>
    ${c.astro ? `<aside class="astro revelar"><b>✦ Lo que este mito nos dice en la carta</b><p>${c.astro}</p></aside>` : ''}
    <div class="cap-fin">✦ ✦ ✦</div>
  </article>`;
}).join('');

// Las pinturas y títulos aparecen suavemente al bajar
const revelador = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); revelador.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll('.revelar').forEach(el => revelador.observe(el));
document.getElementById('mitos-indice').addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return;
  e.preventDefault();
  document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
});

// ===== Calendario propio con estilo griego (reemplaza al del navegador) =====
(() => {
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const DIAS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];
  const display = document.getElementById('date-display');
  const hidden = form.date;
  const cal = document.getElementById('cal');
  const hoy = new Date();
  let vista = new Date(1990, 0, 1);
  let elegido = null;
  const pad = n => String(n).padStart(2, '0');

  function render() {
    const y = vista.getFullYear(), m = vista.getMonth();
    const primero = (new Date(y, m, 1).getDay() + 6) % 7; // lunes = 0
    const dias = new Date(y, m + 1, 0).getDate();
    let celdas = '';
    for (let i = 0; i < primero; i++) celdas += '<span></span>';
    for (let d = 1; d <= dias; d++) {
      const sel = elegido && elegido.y === y && elegido.m === m && elegido.d === d;
      const esHoy = hoy.getFullYear() === y && hoy.getMonth() === m && hoy.getDate() === d;
      celdas += `<button type="button" class="dia${sel ? ' sel' : ''}${esHoy ? ' hoy' : ''}" data-d="${d}">${d}</button>`;
    }
    let anios = '';
    for (let a = hoy.getFullYear(); a >= 1900; a--) anios += `<option ${a === y ? 'selected' : ''}>${a}</option>`;
    cal.innerHTML = `
      <div class="cal-head">
        <button type="button" class="cal-nav" data-mov="-1" aria-label="Mes anterior">‹</button>
        <select class="cal-mes">${MESES.map((n, i) => `<option value="${i}" ${i === m ? 'selected' : ''}>${n}</option>`).join('')}</select>
        <select class="cal-anio">${anios}</select>
        <button type="button" class="cal-nav" data-mov="1" aria-label="Mes siguiente">›</button>
      </div>
      <div class="cal-dias">${DIAS.map(d => `<span>${d}</span>`).join('')}</div>
      <div class="cal-grid">${celdas}</div>
      <div class="cal-pie"><button type="button" data-acc="borrar">Borrar</button><button type="button" data-acc="hoy">Hoy</button></div>`;
  }

  function elegir(y, m, d) {
    elegido = { y, m, d };
    hidden.value = `${y}-${pad(m + 1)}-${pad(d)}`;
    display.value = `${d} de ${MESES[m]} de ${y}`;
    cerrar();
  }
  const abrir = () => { if (elegido) vista = new Date(elegido.y, elegido.m, 1); render(); cal.classList.remove('hidden'); };
  const cerrar = () => cal.classList.add('hidden');

  display.addEventListener('click', () => cal.classList.contains('hidden') ? abrir() : cerrar());
  display.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); } });
  cal.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.d) elegir(vista.getFullYear(), vista.getMonth(), +b.dataset.d);
    else if (b.dataset.mov) { vista.setMonth(vista.getMonth() + +b.dataset.mov); render(); }
    else if (b.dataset.acc === 'hoy') elegir(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    else if (b.dataset.acc === 'borrar') { elegido = null; hidden.value = ''; display.value = ''; cerrar(); }
  });
  cal.addEventListener('change', e => {
    if (e.target.classList.contains('cal-mes')) vista.setMonth(+e.target.value);
    if (e.target.classList.contains('cal-anio')) vista.setFullYear(+e.target.value);
    render();
  });
  document.addEventListener('click', e => { if (!e.target.closest('.datepick')) cerrar(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
})();

// ===== Selector de hora con estilo griego (reemplaza al del navegador) =====
(() => {
  const display = document.getElementById('time-display');
  const hidden = form.time;
  const reloj = document.getElementById('reloj');
  const pad = n => String(n).padStart(2, '0');
  let [h, m] = hidden.value.split(':').map(Number);

  const columna = (tipo, total, actual) =>
    `<div class="reloj-col" data-tipo="${tipo}">${Array.from({ length: total }, (_, i) =>
      `<button type="button" class="dia${i === actual ? ' sel' : ''}" data-v="${i}">${pad(i)}</button>`).join('')}</div>`;

  function render() {
    reloj.innerHTML = `
      <div class="reloj-titulos"><span>Hora</span><span>Minutos</span></div>
      <div class="reloj-cols">${columna('h', 24, h)}<div class="reloj-sep">:</div>${columna('m', 60, m)}</div>
      <div class="cal-pie"><button type="button" data-acc="mediodia">12:00</button><button type="button" data-acc="listo">Listo ✦</button></div>`;
    reloj.querySelectorAll('.reloj-col .sel').forEach(b => b.parentElement.scrollTop = b.offsetTop - b.parentElement.clientHeight / 2 + b.clientHeight / 2);
  }
  function actualizar() {
    hidden.value = display.value = `${pad(h)}:${pad(m)}`;
    reloj.querySelectorAll('.reloj-col').forEach(col => {
      const v = col.dataset.tipo === 'h' ? h : m;
      col.querySelectorAll('button').forEach(b => b.classList.toggle('sel', +b.dataset.v === v));
    });
  }
  const cerrar = () => reloj.classList.add('hidden');

  display.addEventListener('click', () => {
    if (display.disabled) return;
    if (reloj.classList.contains('hidden')) { reloj.classList.remove('hidden'); render(); } else cerrar();
  });
  display.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); display.click(); } });
  reloj.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.v) { b.closest('.reloj-col').dataset.tipo === 'h' ? h = +b.dataset.v : m = +b.dataset.v; actualizar(); }
    else if (b.dataset.acc === 'mediodia') { h = 12; m = 0; actualizar(); render(); }
    else if (b.dataset.acc === 'listo') cerrar();
  });
  document.addEventListener('click', e => { if (!e.target.closest('.timepick')) cerrar(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
})();

// Ancho del nombre en la sobrepantalla: empieza mostrando la inicial y se despliega completo al pasar el mouse
function medirNombres() {
  document.querySelectorAll('.ov-logo').forEach(l => {
    l.style.setProperty('--w0', l.querySelector('.ov-ini').offsetWidth + 'px');
    l.style.setProperty('--w', l.querySelector('.ov-name').scrollWidth + 'px');
  });
}
(document.fonts ? document.fonts.ready : Promise.resolve()).then(medirNombres);

// ===== Sonido de arpa al pasar el mouse por las pinturas del Panteón =====
// Se genera en el navegador (Web Audio), sin archivos. Cada dios es una nota del modo dórico griego.
(() => {
  const DORICO = [293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 698.46]; // Re dórico
  let ctx = null;
  let activa = true;
  try { activa = localStorage.getItem('lira') !== 'off'; } catch {}
  const boton = document.getElementById('lira-toggle');
  const pintar = () => {
    boton.querySelector('.arpa-estado').textContent = activa ? 'activada' : 'en silencio';
    boton.setAttribute('aria-pressed', activa);
    boton.setAttribute('aria-label', activa ? 'Sonido de arpa activado' : 'Sonido de arpa silenciado');
  };
  pintar();
  boton.addEventListener('click', () => {
    activa = !activa; pintar();
    try { localStorage.setItem('lira', activa ? 'on' : 'off'); } catch {}
    if (activa) pulsar(440);
  });

  // Eco suave compartido, como el de un templo de piedra
  let eco = null;
  function crearEco() {
    const entrada = ctx.createGain();
    const delay = ctx.createDelay(1);
    const retro = ctx.createGain();
    const tono = ctx.createBiquadFilter();
    const mezcla = ctx.createGain();
    delay.delayTime.value = 0.23;
    retro.gain.value = 0.35;
    tono.type = 'lowpass'; tono.frequency.value = 1800;
    mezcla.gain.value = 0.3;
    entrada.connect(delay).connect(tono).connect(retro).connect(delay);
    tono.connect(mezcla).connect(ctx.destination);
    return entrada;
  }

  // Arpa muy suave: notas redondas (senoidales), ataque delicado y caída larga
  function pulsar(freq) {
    if (!activa) return;
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    eco = eco || crearEco();
    const t = ctx.currentTime;
    const salida = ctx.createGain();
    salida.gain.setValueAtTime(0.0001, t);
    salida.gain.exponentialRampToValueAtTime(0.07, t + 0.02);
    salida.gain.exponentialRampToValueAtTime(0.0001, t + 3.5);
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'lowpass';
    filtro.frequency.setValueAtTime(freq * 4, t);
    filtro.frequency.exponentialRampToValueAtTime(freq * 1.2, t + 2);
    filtro.connect(salida);
    salida.connect(ctx.destination);
    salida.connect(eco);
    // Cuerda de arpa: fundamental + octava + quinta brillante muy tenue, apenas desafinadas para dar calidez
    [[1, 1, 1], [1.003, 1, 0.5], [2, 1, 0.22], [3, 1, 0.06]].forEach(([mult, , vol]) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq * mult;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.5 / Math.max(1, mult * 0.8));
      osc.connect(g).connect(filtro);
      osc.start(t);
      osc.stop(t + 3.6);
    });
  }

  // Los navegadores solo permiten sonido después de una interacción: se habilita con el primer clic o tecla
  const desbloquear = () => {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
  };
  ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, desbloquear, { once: true }));

  document.querySelectorAll('.god .arch').forEach((arch, i) => {
    arch.addEventListener('mouseenter', () => pulsar(DORICO[i % DORICO.length]));
    arch.closest('.panteon-item')?.addEventListener('focus', () => pulsar(DORICO[i % DORICO.length]));
  });
})();

// El reparto del mundo: avanza solo, paso a paso, sin barra de desplazamiento.
// Se detiene mientras el mouse está encima y retoma al salir.
{
  const caja = document.querySelector('.reparto-scroll');
  const pasos = [...caja.querySelectorAll('.paso')];
  const puntos = document.createElement('div');
  puntos.className = 'reparto-puntos';
  puntos.innerHTML = pasos.map((_, i) => `<button type="button" aria-label="Paso ${i + 1}" data-i="${i}"></button>`).join('');
  caja.after(puntos);
  let actual = 0, pausa = false;
  const ir = i => {
    actual = (i + pasos.length) % pasos.length;
    caja.scrollTo({ top: pasos[actual].offsetTop, behavior: 'smooth' });
    puntos.querySelectorAll('button').forEach((b, k) => b.classList.toggle('activo', k === actual));
  };
  puntos.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ir(+b.dataset.i); });
  caja.addEventListener('mouseenter', () => pausa = true);
  caja.addEventListener('mouseleave', () => pausa = false);
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  ir(0);
  if (!quieto) setInterval(() => {
    if (!pausa && caja.offsetParent !== null) ir(actual + 1); // solo si la pestaña está visible
  }, 6000);
}

// ===== Los Arcanos: los 22 Arcanos Mayores ilustrados con pinturas griegas =====
const NUM_ARCANO = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
const arcanoVista = document.getElementById('arcano-vista');
const cartaArcano = (a, grande) => `
  <div class="carta${grande ? ' carta-grande' : ''}">
    <span class="carta-num">${NUM_ARCANO[a.n]}</span>
    <img src="img/${a.img}" alt="" style="object-position:${a.pos}" loading="lazy">
    <span class="carta-astro" title="${a.astroNombre}">${a.astro}</span>
    <span class="carta-nombre">${a.nombre}</span>
  </div>`;

document.getElementById('arcanos-grid').innerHTML = ARCANOS.map(a =>
  `<button class="arcano-item" data-n="${a.n}" aria-label="${a.nombre}">${cartaArcano(a)}</button>`).join('');

function abrirArcano(n) {
  const a = ARCANOS[n];
  document.getElementById('arcano-contenido').innerHTML = `
    ${cartaArcano(a, true)}
    <div class="arcano-texto">
      <p class="greek">Arcano ${NUM_ARCANO[a.n]}</p>
      <h3 id="arcano-nombre">${a.nombre}</h3>
      <p class="arcano-corresp"><span>${a.astro} ${a.astroNombre}</span><span>Mito: ${a.mito}</span></p>
      <p class="arcano-clave">${a.clave}</p>
      <p>${a.texto}</p>
      <p><b class="luz">Luz:</b> ${a.luz}</p>
      <p><b class="sombra">Sombra:</b> ${a.sombra}</p>
      <nav class="arcano-nav">
        <button class="panteon-btn" data-ir="${(n + 21) % 22}">← ${ARCANOS[(n + 21) % 22].nombre}</button>
        <button class="panteon-btn" data-ir="${(n + 1) % 22}">${ARCANOS[(n + 1) % 22].nombre} →</button>
      </nav>
    </div>`;
  arcanoVista.hidden = false;
  document.body.style.overflow = 'hidden';
  arcanoVista.querySelector('.arcano-cerrar').focus();
}
function cerrarArcano() {
  arcanoVista.hidden = true;
  document.body.style.overflow = '';
}
document.getElementById('arcanos-grid').addEventListener('click', e => {
  const b = e.target.closest('.arcano-item');
  if (b) abrirArcano(+b.dataset.n);
});
arcanoVista.addEventListener('click', e => {
  if (e.target === arcanoVista || e.target.closest('.arcano-cerrar')) return cerrarArcano();
  const ir = e.target.closest('[data-ir]');
  if (ir) abrirArcano(+ir.dataset.ir);
});
document.addEventListener('keydown', e => {
  if (arcanoVista.hidden) return;
  if (e.key === 'Escape') cerrarArcano();
  const actual = ARCANOS.findIndex(a => a.nombre === document.getElementById('arcano-nombre').textContent);
  if (e.key === 'ArrowRight') abrirArcano((actual + 1) % 22);
  if (e.key === 'ArrowLeft') abrirArcano((actual + 21) % 22);
});

// ===== Buscador del Panteón: dice ΑΝΑΖΗΤΗΣΙΣ («búsqueda») y al tocarlo habla en español =====
{
  const q = document.getElementById('panteon-q');
  const quitarTildes = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const sinResultados = document.createElement('p');
  sinResultados.className = 'hist-soon panteon-nada';
  sinResultados.hidden = true;
  sinResultados.textContent = 'Ningún dios responde a ese nombre… Prueba con otro.';
  document.getElementById('panteon-grupos').after(sinResultados);
  // Texto donde buscar: nombre, nombre griego, título y la historia completa
  const textoDe = id => {
    const h = HISTORIAS.find(x => x.id === id);
    return quitarTildes([h.nombre, h.gr, h.titulo, ...h.historia].join(' '));
  };

  q.addEventListener('focus', () => { q.placeholder = q.dataset.es; });
  q.addEventListener('blur', () => { if (!q.value) q.placeholder = q.dataset.gr; });
  q.addEventListener('input', () => {
    if (panteonGaleria.hidden) abrirPanteon();
    const t = quitarTildes(q.value.trim());
    let total = 0;
    panteon.querySelectorAll('.panteon-grupo').forEach(g => {
      let visibles = 0;
      g.querySelectorAll('.panteon-item').forEach(b => {
        const ok = !t || textoDe(b.dataset.id).includes(t);
        b.hidden = !ok;
        if (ok) visibles++;
      });
      g.hidden = t ? visibles === 0 : false;
      total += visibles;
    });
    sinResultados.hidden = !t || total > 0;
  });
  q.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const primero = panteon.querySelector('.panteon-item:not([hidden])');
    if (primero && q.value.trim()) showHistoria(primero.dataset.id);
  });
}
