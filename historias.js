// ===== Un poco de historia =====
// Relatos mitológicos, personaje por personaje.
// Para agregar una historia: escribe cada párrafo como un texto entre comillas dentro de `historia`.
// Para agregar un personaje nuevo: copia un bloque, cambia los datos y pon su pintura en la carpeta img/.
// `img` es el retrato; `fondo` (opcional) es la pintura completa que aparece como marca de agua en su historia.

const HISTORIAS = [
  { id: 'zeus', nombre: 'Zeus', gr: 'Ζεύς', titulo: 'Rey del Olimpo', img: 'zeus.jpg', pos: '22% 20%', obra: 'Paris Bordone · Júpiter e Ío',
    historia: [] },
  { id: 'hera', nombre: 'Hera', gr: 'Ἥρα', titulo: 'Reina de los dioses', img: 'hera.jpg', pos: '45% 35%', obra: 'Amigoni · Juno recibe la cabeza de Argos',
    historia: [] },
  { id: 'poseidon', nombre: 'Poseidón', gr: 'Ποσειδῶν', titulo: 'Señor de los mares', img: 'poseidon.jpg', pos: '24% 45%', obra: 'Poussin · El triunfo de Neptuno',
    historia: [] },
  { id: 'hades', nombre: 'Hades', gr: 'ᾍδης', titulo: 'Rey del inframundo', img: 'hades.jpg', fondo: 'hades-completo.jpg', pos: '42% 50%', obra: 'Caravaggio · Júpiter, Neptuno y Plutón (detalle)',
    historia: [] },
  { id: 'persefone', nombre: 'Perséfone', gr: 'Περσεφόνη', titulo: 'Reina del inframundo', img: 'persefone.jpg', pos: '50% 25%', obra: 'Rossetti · Proserpina',
    historia: [] },
  { id: 'apolo', nombre: 'Apolo', gr: 'Ἀπόλλων', titulo: 'Dios de la luz y la música', img: 'apolo.jpg', pos: '64% 35%', obra: 'Poussin · El Parnaso',
    historia: [] },
  { id: 'artemisa', nombre: 'Artemisa', gr: 'Ἄρτεμις', titulo: 'Diosa de la caza', img: 'artemisa.jpg', pos: '50% 25%', obra: 'Seignac · Diana cazadora',
    historia: [] },
  { id: 'selene', nombre: 'Selene', gr: 'Σελήνη', titulo: 'La Luna', img: 'selene.jpg', pos: '68% 32%', obra: 'Gandolfi · Selene y Endimión',
    historia: [] },
  { id: 'hermes', nombre: 'Hermes', gr: 'Ἑρμῆς', titulo: 'Mensajero de los dioses', img: 'hermes.jpg', pos: '8% 30%', obra: 'Bordone · Perseo armado por Mercurio y Minerva',
    historia: [] },
  { id: 'afrodita', nombre: 'Afrodita', gr: 'Ἀφροδίτη', titulo: 'Diosa del amor', img: 'afrodita.jpg', pos: '50% 30%', obra: 'Bouguereau · El nacimiento de Venus',
    historia: [] },
  { id: 'ares', nombre: 'Ares', gr: 'Ἄρης', titulo: 'Dios de la guerra', img: 'marte.jpg', fondo: 'ares.jpg', pos: '50% 18%', obra: 'Velázquez · Dios Marte (c. 1640)',
    historia: [] },
  { id: 'cronos', nombre: 'Cronos', gr: 'Κρόνος', titulo: 'Titán del tiempo', img: 'cronos.jpg', pos: '50% 30%', obra: 'Goya · Saturno',
    historia: [] },
  { id: 'urano', nombre: 'Urano', gr: 'Οὐρανός', titulo: 'El Cielo primordial', img: 'urano-zodiaco.jpg', pos: '38% 25%', obra: 'Mosaico de Aión y Tellus, Sentinum (c. 200-250 d.C.), Gliptoteca de Múnich',
    historia: [] },
  { id: 'atlas', nombre: 'Atlas', gr: 'Ἄτλας', titulo: 'El titán que sostiene el cielo', img: 'atlas-farnese.jpg', pos: '50% 20%', obra: 'Atlas Farnese · s. II d.C.',
    historia: [] },
];

// El reparto del mundo: encuadre de cada hermano en el cuadro de Caravaggio (en % horizontal/vertical)
const REPARTO = {
  img: 'tres-hermanos.jpg',
  obra: 'Caravaggio · Júpiter, Neptuno y Plutón (c. 1597), Villa Ludovisi, Roma',
  texto: 'Tras vencer a los Titanes, los tres hijos de Cronos echaron suertes para repartirse el mundo. En el centro, la esfera del universo que se dividieron.',
  hermanos: [
    { id: 'zeus', x: 55, y: 6, reino: 'El cielo', detalle: 'Zeus obtuvo el cielo y el trono del Olimpo. Aquí vuela sobre su águila.' },
    { id: 'poseidon', x: 62, y: 82, reino: 'El mar', detalle: 'Poseidón recibió los mares, junto a su caballo marino.' },
    { id: 'hades', x: 20, y: 74, reino: 'El inframundo', detalle: 'Hades heredó el reino de los muertos, con Cerbero a sus pies.' },
  ],
};
