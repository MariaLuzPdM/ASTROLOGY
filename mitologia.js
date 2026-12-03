// ===== La historia de los dioses =====
// Relato continuo de la mitología griega, capítulo por capítulo, con pinturas reales intercaladas.
// Inspirado en el enfoque de la astrología humanista de José Millán: cada mito como una historia
// viva que habla de procesos de la psique, leída a través de los planetas.
//
// Cada capítulo tiene:
//   parrafos: el relato (un texto por párrafo)
//   pinturas: { img, obra, despues } → la pintura aparece después del párrafo número `despues` (empieza en 0)
//   astro:    la lectura astrológica del mito

const MITOLOGIA = [
  {
    id: 'origen', gr: 'Χάος', titulo: 'En el principio fue el Caos',
    parrafos: [
      'Antes de que existiera cualquier cosa, solo había Caos: un vacío inmenso, oscuro y sin forma. De él surgió Gea, la Tierra de amplio pecho, firme asiento de todo lo que vendría. Y de Gea, sin ayuda de nadie, nació Urano, el Cielo estrellado, para cubrirla por completo.',
      'Urano y Gea se unieron, y de ese abrazo nacieron los doce Titanes, los Cíclopes de un solo ojo y los Hecatónquiros, gigantes de cien brazos. Pero Urano temía a sus hijos. No soportaba lo que había creado, y cada vez que uno nacía, lo empujaba de nuevo a las profundidades de la Tierra.',
      'Gea, dolida y sofocada por los hijos que guardaba en su vientre, forjó una hoz de acero y pidió ayuda. Solo uno se atrevió: Cronos, el menor de los Titanes. Esa noche, cuando Urano descendió para cubrir a la Tierra, Cronos lo atacó con la hoz y lo separó para siempre de ella. Desde entonces, el Cielo quedó arriba y la Tierra abajo.',
      'De la sangre de Urano que cayó sobre la tierra nacieron las Erinias, las vengadoras. Y de lo que cayó al mar se formó una espuma blanca, de la que más tarde surgiría la diosa más hermosa de todas.',
    ],
    pinturas: [
      { img: 'mito-urano.jpg', obra: 'Giorgio Vasari y Cristofano Gherardi · La mutilación de Urano por Saturno (c. 1560)', despues: 2 },
    ],
    astro: 'Urano es el planeta de la ruptura, de lo inesperado y de lo nuevo que no pide permiso. Pero el mito también muestra su sombra: el padre que crea y no tolera lo creado. Donde Urano está en tu carta hay chispas de genialidad, y también la tentación de cortar con todo antes de comprometerte con lo que nace.',
  },
  {
    id: 'cronos', gr: 'Κρόνος', titulo: 'Cronos, el padre que devoraba a sus hijos',
    parrafos: [
      'Cronos se convirtió en el señor del universo y tomó por esposa a su hermana Rea. Fue un tiempo de abundancia que los poetas llamaron la Edad de Oro. Pero una profecía lo perseguía: así como él había derrocado a su padre, uno de sus hijos lo derrocaría a él.',
      'Para evitarlo, Cronos hizo algo terrible. Cada vez que Rea daba a luz, él tomaba al recién nacido y se lo tragaba entero. Así desaparecieron Hestia, Deméter, Hera, Hades y Poseidón, vivos dentro del vientre de su propio padre.',
    ],
    pinturas: [
      { img: 'cronos.jpg', obra: 'Francisco de Goya · Saturno devorando a su hijo (1819-1823)', despues: 1 },
    ],
    astro: 'Cronos es Saturno: el tiempo, la estructura, la responsabilidad y los límites. En su lado luminoso nos enseña a madurar y a construir con paciencia. En su sombra es el miedo a perder el control, que nos lleva a "devorar" lo nuevo antes de que crezca. Saturno en tu carta señala dónde sientes la exigencia y dónde, con los años, puedes llegar a ser maestro.',
  },
  {
    id: 'zeus-nace', gr: 'Ζεύς', titulo: 'El niño escondido en Creta',
    parrafos: [
      'Cuando Rea esperaba a su sexto hijo, no quiso perderlo también. Con la ayuda de Gea huyó a la isla de Creta y dio a luz en secreto, dentro de una cueva. Luego envolvió una piedra en pañales y se la entregó a Cronos, que la tragó sin sospechar nada.',
      'El niño se llamó Zeus. Lo criaron las ninfas del monte Ida y lo alimentó con su leche la cabra Amaltea. Para que Cronos no oyera su llanto, los Curetes danzaban alrededor de la cueva golpeando sus escudos con las lanzas.',
      'Ya adulto, Zeus volvió. Con la ayuda de la sabia Metis le dio a Cronos una bebida que le hizo vomitar a todos sus hermanos, primero la piedra y después a cada uno de ellos, sanos y salvos. Había llegado la hora de enfrentarse a los Titanes.',
    ],
    pinturas: [
      { img: 'mito-amaltea.jpg', obra: 'Nicolas Poussin · La infancia de Júpiter (c. 1640)', despues: 1 },
    ],
    astro: 'Júpiter es el planeta de la expansión, la fe y la confianza en la vida. Su mito empieza con una madre que se atreve a desafiar al tiempo para proteger lo que nace. Allí donde Júpiter está en tu carta hay algo que pide crecer y que la vida protege, incluso cuando todo parece en contra. Pero Júpiter también tiene su energía baja: el exceso. Es el Zeus que no conoce límites, que lo quiere todo y salta de una conquista a otra sin hacerse cargo. En la carta se vive como exageración, promesas que no se cumplen, optimismo ciego, derroche o la soberbia de creerse siempre en lo cierto y dar lecciones a los demás. El desafío de Júpiter no es crecer más, sino crecer con sentido.',
  },
  {
    id: 'titanomaquia', gr: 'Τιτανομαχία', titulo: 'La guerra contra los Titanes',
    parrafos: [
      'Durante diez años, los dioses jóvenes, desde el monte Olimpo, lucharon contra los Titanes, que se defendían desde el monte Otris. La tierra temblaba y el mar hervía. Ningún bando lograba vencer.',
      'Entonces Zeus bajó al Tártaro y liberó a los Cíclopes y a los gigantes de cien brazos, que Urano y Cronos habían encerrado. En agradecimiento, los Cíclopes forjaron tres regalos: el rayo para Zeus, el tridente para Poseidón y el casco de la invisibilidad para Hades.',
      'Con esas armas, la guerra terminó. Los Titanes fueron arrojados al Tártaro, lo más profundo del mundo. Atlas, que había guiado a los Titanes en la batalla, recibió un castigo eterno: sostener el cielo sobre sus hombros, en el extremo occidental de la Tierra.',
    ],
    pinturas: [
      { img: 'mito-titanes.jpg', obra: 'Cornelis van Haarlem · La caída de los Titanes (1588-1590)', despues: 0 },
      { img: 'atlas-farnese.jpg', obra: 'Atlas Farnese · copia romana de un original griego (s. II d.C.)', despues: 2 },
    ],
    astro: 'Es el paso de un orden antiguo a uno nuevo. En la carta, los grandes tránsitos de Saturno o de Plutón suelen vivirse así: una lucha larga entre lo que fuimos y lo que pugna por nacer. Atlas nos recuerda el precio de cargar con todo: hay pesos que no nos corresponde sostener solos.',
  },
  {
    id: 'reparto', gr: 'Ὁ Κλῆρος', titulo: 'El reparto del mundo',
    parrafos: [
      'Tras la victoria, los tres hermanos varones echaron suertes en un casco para repartirse el universo. A Zeus le tocó el cielo, y con él el gobierno de dioses y hombres. A Poseidón le tocó el mar, con sus tormentas y sus profundidades. Y a Hades, el inframundo, el reino invisible de los muertos.',
      'La Tierra y el monte Olimpo quedaron como territorio común. Zeus se convirtió en el rey de los dioses, pero nunca pudo ordenar nada a sus hermanos dentro de sus propios dominios.',
    ],
    pinturas: [
      { img: 'tres-hermanos.jpg', obra: 'Caravaggio · Júpiter, Neptuno y Plutón (c. 1597)', despues: 0, alta: true },
    ],
    astro: 'Júpiter, Neptuno y Plutón son tres formas de lo inmenso. Júpiter, la grandeza visible y el sentido. Neptuno, el océano de lo emocional, los sueños y lo espiritual, donde los límites se disuelven. Plutón, lo oculto, la muerte y el renacer. Juntos describen los tres reinos que todos habitamos: lo que mostramos, lo que sentimos y lo que guardamos en lo profundo.',
  },
  {
    id: 'olimpo', gr: 'Ὄλυμπος', titulo: 'Los dioses del Olimpo',
    parrafos: [
      'Zeus tomó por esposa a su hermana Hera, reina de los dioses y protectora del matrimonio. Su unión fue tormentosa: Zeus amaba a muchas diosas y mortales, y Hera, orgullosa y celosa, perseguía a sus rivales. Una vez puso al gigante Argos, de cien ojos, a vigilar a Ío, una amante de Zeus. Cuando Hermes lo mató, Hera colocó sus ojos en la cola de su ave sagrada, el pavo real.',
      'Pero el Olimpo era mucho más que celos. Allí vivían Atenea, la sabiduría; Apolo, la luz y la música; Artemisa, la caza y la libertad; Hermes, el mensajero; Ares, la guerra; Hefesto, el fuego de la fragua; y Afrodita, el amor.',
      'Afrodita no tenía padre ni madre como los demás. Era la hija de aquella espuma que se formó en el mar cuando cayó la sangre de Urano. Emergió de las olas sobre una concha, desnuda y radiante, y el viento la llevó hasta la isla de Chipre. Allí donde pisaba, brotaban flores.',
      'Afrodita se casó con Hefesto, el más feo de los dioses, pero amó a Ares, el más fogoso. Juntos son la eterna pareja del deseo y la acción, de la belleza y la fuerza.',
    ],
    pinturas: [
      { img: 'hera.jpg', obra: 'Jacopo Amigoni · Juno recibe la cabeza de Argos (c. 1730)', despues: 0 },
      { img: 'afrodita.jpg', obra: 'William-Adolphe Bouguereau · El nacimiento de Venus (1879)', despues: 2 },
      { img: 'ares.jpg', obra: 'Sandro Botticelli · Venus y Marte (c. 1485)', despues: 3 },
    ],
    astro: 'Venus y Marte son la gran pareja de la carta: lo que nos atrae y cómo vamos a buscarlo. Venus habla de nuestro modo de amar y de lo que valoramos; Marte, de nuestro deseo y nuestra forma de actuar. Y es significativo que Venus nazca de la ruptura de Urano: a veces, la belleza llega justo después de una herida.',
  },
  {
    id: 'luz', gr: 'Φῶς', titulo: 'El Sol, la Luna y el mensajero',
    parrafos: [
      'Leto, amada por Zeus, fue perseguida por Hera, que prohibió a toda tierra firme darle refugio para el parto. Solo la isla flotante de Delos la acogió. Allí nacieron los mellizos: primero Artemisa, que ayudó a su madre a dar a luz a su hermano, y después Apolo.',
      'Apolo se convirtió en el dios de la luz, la música, la poesía y la profecía. En su oráculo de Delfos estaba grabada la frase más famosa de Grecia: "Conócete a ti mismo". Con el tiempo, los griegos lo unieron a Helios, el Sol que cada día cruza el cielo en su carro de fuego.',
      'Artemisa eligió la libertad. Pidió a Zeus permanecer siempre independiente y vivir en los bosques, con su arco de plata, rodeada de ninfas y animales salvajes. Como su hermano con el Sol, ella quedó unida a la Luna.',
      'Pero la Luna misma era Selene, hermana de Helios. Cada noche recorría el cielo en su carro de plata. Una noche vio al pastor Endimión dormido en una cueva y se enamoró de él. Pidió a Zeus que le concediera un sueño eterno, para poder visitarlo cada noche y contemplarlo para siempre.',
      'Y entre todos ellos iba y venía Hermes, el hijo de Zeus y de la ninfa Maya. El mismo día en que nació robó el ganado de Apolo, y para hacerse perdonar inventó la lira y se la regaló. Fue el mensajero de los dioses, el guía de los viajeros y el único que podía entrar y salir del mundo de los muertos.',
    ],
    pinturas: [
      { img: 'apolo.jpg', obra: 'Nicolas Poussin · Apolo y las Musas en el Parnaso (c. 1631)', despues: 1 },
      { img: 'artemisa.jpg', obra: 'Guillaume Seignac · Diana cazadora', despues: 2 },
      { img: 'selene.jpg', obra: 'Ubaldo Gandolfi · Selene y Endimión (c. 1770)', despues: 3 },
      { img: 'hermes.jpg', obra: 'Paris Bordone · Perseo armado por Mercurio y Minerva (c. 1545)', despues: 4 },
    ],
    astro: 'El Sol es Apolo: la identidad, lo que vinimos a hacer brillar, ese "conócete a ti mismo". La Luna es Selene y Artemisa: nuestro mundo emocional, lo que necesitamos para sentirnos a salvo, lo que cuidamos en la noche. Y Mercurio es Hermes: la mente, la palabra, el que une lo de arriba con lo de abajo. Sol, Luna y Mercurio son, juntos, el núcleo de cómo somos, sentimos y pensamos.',
  },
  {
    id: 'prometeo', gr: 'Προμηθεύς', titulo: 'Prometeo y el fuego robado',
    parrafos: [
      'Prometeo era un Titán que no luchó contra Zeus. Su nombre significa "el que piensa antes". Según el mito, modeló a los primeros humanos con barro y sintió compasión por ellos: estaban desnudos, temblaban de frío y vivían en la oscuridad.',
      'Zeus les había negado el fuego. Pero Prometeo subió al Olimpo, robó una brasa del fuego divino, la escondió en el tallo hueco de una caña y se la entregó a los hombres. Con el fuego llegaron la cocina, el calor, los metales y las artes: llegó la civilización.',
      'El castigo fue terrible. Zeus lo encadenó a una roca del Cáucaso, y cada día un águila venía a devorarle el hígado, que volvía a crecer cada noche. Así sufrió durante siglos, hasta que el héroe Heracles mató al águila y lo liberó.',
      'Para los humanos, Zeus preparó otro castigo: Pandora, la primera mujer, a quien cada dios dio un don. Llevaba consigo una jarra que no debía abrir. Pero la curiosidad pudo más: la abrió, y de ella escaparon todos los males del mundo. Cuando logró cerrarla, solo quedó dentro la esperanza.',
      'Zeus también se llevó al Olimpo a un mortal: Ganímedes, el joven más bello de Troya. Transformado en águila, lo raptó para que fuera el copero de los dioses. Ganímedes, el portador del agua, quedó en el cielo como la constelación de Acuario.',
    ],
    pinturas: [
      { img: 'mito-prometeo.jpg', obra: 'Peter Paul Rubens · Prometeo encadenado (1611-1618)', despues: 2 },
      { img: 'mito-pandora.jpg', obra: 'John William Waterhouse · Pandora (1896)', despues: 3 },
      { img: 'mito-ganimedes.jpg', obra: 'Peter Paul Rubens · El rapto de Ganímedes (1636-1638)', despues: 4 },
    ],
    astro: 'Prometeo es el espíritu de Urano y de Acuario: el que trae el fuego del conocimiento para todos, aunque eso tenga un precio. Ganímedes completa la imagen de Acuario: alguien elevado por encima de lo común para servir al conjunto, con el agua de la conciencia. Y Pandora nos deja la enseñanza más humana: aun cuando todo se escapa, queda la esperanza.',
  },
  {
    id: 'persefone', gr: 'Περσεφόνη', titulo: 'Perséfone y el origen de las estaciones',
    parrafos: [
      'Perséfone era la hija de Deméter, diosa de la tierra fértil y las cosechas. Un día, mientras recogía flores en un prado, la tierra se abrió a sus pies. Hades surgió en su carro negro, la tomó en sus brazos y se la llevó al inframundo para hacerla su reina.',
      'Deméter la buscó por toda la tierra con una antorcha en la mano. En su dolor dejó de cuidar los campos: nada crecía, los árboles se secaban y los humanos morían de hambre. Ni los dioses recibían ya ofrendas.',
      'Zeus tuvo que intervenir y envió a Hermes a buscarla. Hades aceptó dejarla ir, pero antes le ofreció a Perséfone unos granos de granada. Ella comió seis, y quien prueba el alimento de los muertos queda unido a su reino para siempre.',
      'Así se llegó a un acuerdo: Perséfone pasaría una parte del año con Hades y la otra con su madre. Cuando regresa, Deméter se alegra y la tierra florece: es la primavera. Cuando desciende, la tierra se viste de duelo: es el invierno.',
    ],
    pinturas: [
      { img: 'persefone.jpg', obra: 'Dante Gabriel Rossetti · Proserpina (1874)', despues: 2 },
      { img: 'mito-persefone.jpg', obra: 'Frederic Leighton · El regreso de Perséfone (1891)', despues: 3 },
    ],
    astro: 'Es el mito de Plutón y de Escorpio: el descenso a lo profundo que nos transforma. Perséfone baja siendo una niña y vuelve siendo reina. Los procesos plutonianos de la carta, como las pérdidas, las crisis o los finales, se parecen a ese invierno: parecen una muerte, pero llevan dentro la semilla de una primavera.',
  },
  {
    id: 'epilogo', gr: 'Ἐπίλογος', titulo: 'Los dioses viven en tu carta',
    parrafos: [
      'Los griegos miraban el cielo y veían a sus dioses moviéndose entre las estrellas. Por eso los planetas llevan sus nombres. Siglos después, la astrología sigue contando esas mismas historias: no como algo que nos sucede desde afuera, sino como fuerzas que viven dentro de cada uno de nosotros.',
      'Todos llevamos un Urano que quiere romper, un Saturno que teme perder, un Júpiter que confía, una Venus que ama y una Perséfone que alguna vez desciende para volver transformada. Conocer los mitos es, en el fondo, conocernos a nosotros mismos, tal como estaba escrito en el templo de Apolo.',
    ],
    pinturas: [
      { img: 'hesperides.jpg', obra: 'Frederic Leighton · El jardín de las Hespérides (1892)', despues: 0 },
    ],
    astro: '',
  },
];
