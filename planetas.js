// ===== La energía de cada planeta =====
// Textos propios, escritos siguiendo el enfoque de la astrología humanista de José Millán
// (los planetas como funciones de la psique, con su mito, su luz y su sombra).
// No son citas textuales. Fuente de referencia: su serie "Los Planetas con José Millán" en YouTube.
//
// Cada planeta tiene:
//   esencia: qué función cumple en nosotros
//   luz:     su energía alta, cuando está integrado
//   sombra:  su energía baja, cuando no lo trabajamos
//   trabajo: una propuesta concreta para integrarlo
//   video:   el video de José Millán sobre ese planeta (si existe)

const ENERGIAS = {
  Sun: {
    esencia: 'El Sol es tu manera de estar en el mundo, el centro desde el que todo lo demás cobra sentido. Los demás planetas personales trabajan a su servicio: son sus ministros, las herramientas con las que tu Sol se hace visible.',
    luz: 'Saber quién eres y animarte a brillar a tu manera. Un Sol integrado no necesita compararse: irradia, crea y da calor a lo que toca.',
    sombra: 'Vivir a la sombra de los demás o, al revés, creer que todo gira a tu alrededor. También ocurre cuando el Sol no encuentra a su Luna: puedes saber quién eres, pero no dónde quieres estar.',
    trabajo: 'Pregúntate qué te hace sentir vivo de verdad y dedícale tiempo cada semana, aunque nadie te aplauda.',
    video: null,
  },
  Moon: {
    esencia: 'La Luna es tu refugio: lo que necesitas para sentirte a salvo, tu zona de confort, la manera en que te vinculas con tus emociones. Si el Sol es el ser, la Luna es el estar.',
    luz: 'Saber cuidarte y cuidar, crear un hogar interior al que siempre puedes volver. Una Luna madura se convierte en su propia madre: ya no espera que otro le haga de Luna.',
    sombra: 'Quedarte encerrado en lo conocido, exigir que tu pareja o tu familia adivinen lo que necesitas, o huir del dolor emocional: racionalizándolo en las Lunas de aire, fusionándote con el otro en las de agua.',
    trabajo: 'Identifica qué te da seguridad y date eso tú mismo, sin delegarlo. Y de vez en cuando, sal de tu zona de confort a propósito.',
    video: 'https://www.youtube.com/watch?v=e2nz1uGUwsM',
  },
  Mercury: {
    esencia: 'Mercurio es Hermes, el mensajero que va y viene entre el Olimpo, la tierra y el inframundo. Es tu forma de pensar, de aprender, de hablar y de unir los opuestos. Y tiene algo de mago: lo que nombras, de alguna manera, lo creas.',
    luz: 'Una mente curiosa y ágil que sabe cambiar de mirada. Mercurio te enseña que no siempre puedes cambiar el mundo, pero sí cómo lo miras, y que eso cambia por completo cómo lo vives.',
    sombra: 'Perderte en laberintos mentales, contar verdades a medias, juzgar desde la etiqueta o confundir el mapa con el territorio: creer que lo que piensas de algo es ese algo.',
    trabajo: 'En el área donde está tu Mercurio, prueba conscientemente a ver la misma situación desde otro ángulo y ponle un nombre nuevo, más amable.',
    video: 'https://www.youtube.com/watch?v=lTnsEB8d8Dc',
  },
  Venus: {
    esencia: 'Venus es lo que eliges, lo que te gusta y lo que valoras. Tus gustos te hacen único: a través de ellos te separas de la masa y construyes tu propia identidad. Las relaciones son su espejo: en cada vínculo descubres algo de ti.',
    luz: 'Quererte a ti mismo y desde ahí amar al otro tal como es, sin querer convertirlo en un objeto. Es también la mirada que aprecia y embellece lo que hay, aquí y ahora.',
    sombra: 'Delegar tus elecciones en otros, proyectar en tu pareja toda la belleza de tu vida, perderte en la fusión, o caer en la insatisfacción permanente: comprar, desear y conquistar sin llegar nunca a disfrutar.',
    trabajo: 'Practica elegir: no aceptes "cualquier cosa" en lo pequeño. Prueba, compara y arma tu propia escala de valores. Y rinde tributo a tu cuerpo como fuente de placer.',
    video: 'https://www.youtube.com/watch?v=2Hzk2_Z9AwQ',
  },
  Mars: {
    esencia: 'Marte es el brazo ejecutor del Sol: la energía que pasa a la acción. Se expresa de tres maneras: luchar cuando hay que defenderse, cortar lo que ya no sirve e iniciar lo nuevo. Es tu potencia, tu deseo y tu capacidad de decir "esto quiero".',
    luz: 'Defender tu territorio, tomar la iniciativa, animarte a la confrontación sana y abrir camino. Un Marte integrado es el guardaespaldas de toda tu carta.',
    sombra: 'El Marte reprimido o "embotellado": la energía que no sale hacia afuera y se vuelve contra ti como apatía o tristeza, o que estalla de golpe. También la culpa por desear, o dejar que otros decidan por ti.',
    trabajo: 'Dale a tu Marte un espacio donde correr libre: deporte, un proyecto propio, una conversación pendiente. Mira en qué área de tu vida te cuesta luchar, cortar o empezar.',
    video: 'https://www.youtube.com/watch?v=Iy5JPlPRU7U',
  },
  Jupiter: {
    esencia: 'Júpiter es Zeus, el dios proveedor. Es la función que busca sentido, que abre la mente y que incorpora el mundo: viajar, estudiar, conocer otras culturas. Es lo que une los fragmentos de la vida en un mapa que tiene sentido.',
    luz: 'La confianza en la vida y la capacidad de darle sentido incluso a lo más duro, transformando el abono en fruto. Es la diferencia entre resignarse y aceptar: "esto es lo que hay, ¿qué puedo sacar de aquí?".',
    sombra: 'El exceso: no saber nunca cuándo es suficiente, acumular, prometer más de lo que se puede cumplir, el optimismo ciego o creerse elegido y querer imponer a todos la propia verdad.',
    trabajo: 'Ponte las "gafas de turista" en tu vida cotidiana. Y recuerda que Júpiter necesita a Saturno: cada gran idea necesita aterrizar en la realidad.',
    video: 'https://www.youtube.com/watch?v=5qxjyyGexrw',
  },
  Saturn: {
    esencia: 'Saturno es el sembrador: recogemos lo que sembramos. Es el tiempo, la estructura, la responsabilidad (la capacidad de responder por nuestros actos) y los límites. Es el esqueleto sobre el que se sostiene toda tu vida.',
    luz: 'Los límites sanos que crean espacios de libertad. Saturno contiene la energía de los demás planetas y la vuelve productiva: donde está, con paciencia, te conviertes en maestro. Es el plomo que se transforma en oro.',
    sombra: 'El Cronos que devora a sus hijos: el miedo a perder el control, la voz interior que dice "no vas a poder", la rigidez del "siempre se hizo así" y confundir los límites con fines, cuando son solo medios.',
    trabajo: 'Revisa cuáles de tus reglas protegen valores que de verdad son tuyos y cuáles heredaste y ya no sirven. Hay que saber ponerle límites al que pone límites.',
    video: 'https://www.youtube.com/watch?v=CnyxYwQ9Xac',
  },
  Uranus: {
    esencia: 'Urano es el despertador: el rayo que cae en medio de la noche y de golpe deja ver lo que no queríamos ver. Te muestra la realidad alternativa, lo nuevo que pide entrar. Es la creatividad sin límites y el fuego robado de Prometeo.',
    luz: 'La libertad, la originalidad, la capacidad de innovar y de incluir lo distinto. Sus crisis, aunque sacuden, son profundamente liberadoras: te devuelven a tu camino auténtico.',
    sombra: 'El desapego frío, el perfeccionismo radical que exige que el mundo sea ideal, proyectar en "el raro" lo que uno no se anima a ser, las relaciones de encendido y apagado, y el autosabotaje justo cuando un proyecto está por hacerse real.',
    trabajo: 'Urano necesita a Saturno: canaliza tu chispa en algo concreto, con rutinas y un cuerpo que la sostenga. Pregúntate qué parte de tu vida pide un cambio que vienes postergando.',
    video: 'https://www.youtube.com/watch?v=GTcelWhacbE',
  },
  Neptune: {
    esencia: 'Neptuno es el anhelo de redención: la nostalgia de un paraíso del que venimos y al que volveremos, ese estado de unidad con el todo. Disuelve los límites de tiempo y espacio que pone Saturno. Es el mar, el arte, la mística y el enamoramiento.',
    luz: 'La fe entendida como confianza en la vida: dejarte llevar por la tormenta sabiendo que te dejará en la playa que te corresponde. Es la inspiración, la compasión y la capacidad de ver la magia en lo cotidiano. Hay muchos mundos, pero todos están en este.',
    sombra: 'Buscar la redención afuera: en un gurú, un amor salvador, una sustancia, una pantalla o un líder mesiánico. Delegar la propia vida y quedar atrapado en el juego de víctima y salvador, con su inevitable desilusión.',
    trabajo: 'Para navegar el océano necesitas un barco: construye un yo con límites claros. Y busca tus momentos de redención en lo simple: la música, el arte, un atardecer, una caminata.',
    video: 'https://www.youtube.com/watch?v=IZLPf3grDdk',
  },
  Pluto: {
    esencia: 'Plutón es Hades: el principio de realidad último. No deja escapatoria: te desnuda de todo lo que no eres para que encuentres tu centro invulnerable, ese que nada puede tocar. Es la muerte que hace posible el renacimiento.',
    luz: 'La capacidad de soltar, de transformarte y de renacer más fértil. Un Plutón bien vivido da un poder enorme, el de acompañar a otros en su propio infierno, siempre que ese poder se entregue y no se retenga.',
    sombra: 'Aferrarte a lo que ya murió, negar el duelo o quedarte con el poder: manipular, controlar, dominar. Quien intenta retener a Plutón termina quemado por él.',
    trabajo: 'Cuando la vida te quite algo, no patalees: flota. Vive el dolor, pide ayuda y pregúntate qué está naciendo en ti. Y a veces, soltar es la decisión más sabia.',
    video: 'https://www.youtube.com/watch?v=B-Qs6e1Lcic',
  },
};
