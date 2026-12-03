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
    historia: [
      'Hades fue el primer hijo varón de Cronos y Rea, y también el primero en ser tragado por su padre. Pasó su infancia en la oscuridad del vientre de Cronos, y quizá por eso la oscuridad nunca le dio miedo: fue su primera casa.',
      'Cuando Zeus liberó a sus hermanos y juntos vencieron a los Titanes, los Cíclopes le regalaron a Hades un casco que lo volvía invisible. Después, los tres hermanos echaron suertes: a Zeus le tocó el cielo, a Poseidón el mar y a Hades el inframundo, el reino de lo que no se ve.',
      'Su reino no era un infierno de castigo, sino el lugar al que todo regresa. Para llegar había que cruzar la laguna Estigia en la barca de Caronte, y por eso los griegos enterraban a sus muertos con monedas: nadie entra en el reino de Hades sin pagar un precio. En la puerta, Cerbero, el perro de tres cabezas, vigilaba que nadie saliera.',
      'Los romanos lo llamaron Plutón, «el rico», porque bajo la tierra están las semillas, los minerales y las riquezas escondidas. Y curiosamente, fue el único gran dios al que no se le levantaban templos. Se decía que no hacía falta: cada día vivido es un día de vida que le entregamos, un tributo que todos le pagamos sin darnos cuenta.',
      'Hades casi nunca salía de su reino. La vez más famosa fue para raptar a Perséfone, que recogía flores en un prado. La tierra se abrió y él se la llevó en su carro negro. Ella entró al inframundo siendo una niña, Core, y salió convertida en reina. Esa es la lección de Hades: a veces la vida nos arrastra a donde no queríamos ir, y es allí abajo donde nos transformamos.',
      'En astrología, Plutón es esa fuerza. Cuando toca un planeta personal, se siente como un rapto: algo se rompe, algo muere, y patalear solo hace que nos hundamos más. Lo que nos pide es entregarnos, soltar lo viejo y dejar que nazca una percepción nueva. Como decía Don Juan, el chamán: vivir cada momento como si la muerte estuviera sentada a nuestro lado. No para temerla, sino para vivir con profundidad.',
    ] },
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
