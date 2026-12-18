// Datos del mapa: una entrada por lugar.
// Para añadir un lugar, copia una entrada, cambia sus datos y guarda.
// "era" debe ser una de las claves de ERAS.
// "imprescindible: true" muestra el marcador grande con el nombre siempre visible.

window.ERAS = {
  "ibera-romana": { nombre: "Íberos y romanos", color: "#b5651d" },
  "islamica": { nombre: "Laqant islámica", color: "#2e8b57" },
  "medieval-moderna": { nombre: "Castilla, Aragón y la Edad Moderna", color: "#8b2252" },
  "siglo-xix": { nombre: "Siglo XIX", color: "#1f5fa8" },
  "guerra-civil": { nombre: "Guerra Civil", color: "#555555" },
  "siglo-xx": { nombre: "Siglo XX", color: "#d4a017" }
};

window.LUGARES = [
  {
    id: "lucentum",
    nombre: "Lucentum (Tossal de Manises)",
    era: "ibera-romana",
    fecha: "s. V a. C. – s. III d. C.",
    lat: 38.3636, lng: -0.4407,
    imprescindible: true,
    emoji: "🏛️",
    historia: [
      "Antes de que existiera Alicante, sobre esta pequeña colina junto a la Albufereta hubo un poblado ibérico amurallado, levantado hacia el siglo V antes de Cristo. Después llegaron los cartagineses y, tras ellos, Roma.",
      "En tiempos del emperador Augusto el lugar se convirtió en Lucentum, una pequeña ciudad romana con foro, termas, calles empedradas y casas con patio. Era modesta pero estaba viva, abierta al mar por la antigua laguna de la Albufereta, que le servía de puerto natural.",
      "A partir del siglo III la vida se fue apagando y la gente se marchó poco a poco. Hoy es un yacimiento que se puede visitar: al pasear entre sus muros estás pisando la ciudad cuyo nombre latino suele considerarse el origen del nombre de Alicante."
    ],
    buscar: "Lucentum Tossal de Manises"
  },
  {
    id: "benacantil",
    nombre: "El Benacantil y la Cara del Moro",
    era: "islamica",
    fecha: "Siglos VIII – XIII",
    lat: 38.3484, lng: -0.4766,
    emoji: "⛰️",
    historia: [
      "La montaña que domina la ciudad es el Benacantil, un nombre de origen árabe. Durante cerca de cinco siglos, desde el siglo VIII, Alicante fue Laqant, una pequeña ciudad musulmana que vivía a los pies de esta montaña, del mar, la pesca y las huertas.",
      "En lo alto ya había una fortaleza que vigilaba la costa: es el origen del castillo que ves hoy.",
      "Fíjate en la roca que mira al mar. Mucha gente ve en ella el perfil de un rostro: la Cara del Moro. Las leyendas cuentan historias de reyes y princesas para explicarla, pero quien la ha esculpido de verdad es el viento."
    ],
    buscar: "Benacantil Cara del Moro"
  },
  {
    id: "santa-barbara",
    nombre: "Castillo de Santa Bárbara",
    era: "medieval-moderna",
    fecha: "1248 · 1709",
    lat: 38.3490, lng: -0.4781,
    imprescindible: true,
    emoji: "🏰",
    historia: [
      "El castillo debe su nombre a un día concreto: el 4 de diciembre de 1248, fiesta de Santa Bárbara, las tropas castellanas del infante Alfonso, el futuro Alfonso X el Sabio, tomaron la fortaleza musulmana. En 1296 la ciudad pasó a la Corona de Aragón con Jaime II.",
      "Durante siglos el castillo fue creciendo hasta tener tres recintos escalonados. Su episodio más dramático llegó en la Guerra de Sucesión: en 1709 las tropas borbónicas, que sitiaban a la guarnición inglesa, excavaron una mina bajo la roca y la hicieron estallar. La explosión mató al gobernador inglés, el general Richards, y a muchos de sus oficiales.",
      "Hoy se puede subir en ascensor desde la playa del Postiguet, y desde arriba se ve toda la bahía."
    ],
    buscar: "Castillo de Santa Bárbara Alicante"
  },
  {
    id: "santa-cruz",
    nombre: "Barrio de Santa Cruz",
    era: "medieval-moderna",
    fecha: "Barrio histórico",
    lat: 38.3471, lng: -0.4800,
    emoji: "🏘️",
    historia: [
      "Colgado de la ladera del Benacantil, Santa Cruz es uno de los barrios más antiguos de la ciudad: calles estrechas, escaleras, casas blancas y macetas en cada balcón.",
      "Fue un barrio humilde, de pescadores y trabajadores, y conserva el trazado irregular de la vieja Alicante, adaptado a la pendiente de la montaña. Su pequeña ermita de Santa Cruz le da nombre.",
      "Cada Miércoles Santo vive su momento más famoso: los costaleros bajan a hombros el paso por escalinatas empinadísimas, entre una multitud que llena cada rincón. Es una de las imágenes más queridas de la Semana Santa alicantina."
    ],
    buscar: "Barrio de Santa Cruz Alicante"
  },
  {
    id: "santa-maria",
    nombre: "Basílica de Santa María",
    era: "medieval-moderna",
    fecha: "s. XIV – XVIII",
    lat: 38.3456, lng: -0.4795,
    emoji: "⛪",
    historia: [
      "Es la iglesia más antigua de Alicante y se levantó donde estaba la mezquita mayor de Laqant, como pasó en muchas ciudades tras la conquista cristiana.",
      "El templo es gótico, construido sobre todo entre los siglos XIV y XVI. Lo que más llama la atención desde fuera es su fachada barroca del siglo XVIII y sus dos torres, de épocas distintas.",
      "Durante siglos fue el corazón religioso de la villa, a un paso del mar y a los pies del castillo."
    ],
    buscar: "Basílica de Santa María Alicante"
  },
  {
    id: "san-nicolas",
    nombre: "Concatedral de San Nicolás",
    era: "medieval-moderna",
    fecha: "1616 – 1662",
    lat: 38.3455, lng: -0.4829,
    emoji: "⛪",
    historia: [
      "San Nicolás de Bari es el patrón de Alicante, y su iglesia es hoy la concatedral de la diócesis de Orihuela-Alicante.",
      "Se construyó en el siglo XVII, entre 1616 y 1662, con un estilo sobrio y monumental heredero de El Escorial. Su gran cúpula es una de las siluetas del casco antiguo, y dentro guarda un claustro tranquilo en mitad de la ciudad.",
      "Fue elevada a concatedral en 1959, cuando la diócesis pasó a llamarse Orihuela-Alicante."
    ],
    buscar: "Concatedral de San Nicolás Alicante"
  },
  {
    id: "ayuntamiento",
    nombre: "Ayuntamiento y la cota cero",
    era: "medieval-moderna",
    fecha: "s. XVIII",
    lat: 38.3453, lng: -0.4808,
    emoji: "📏",
    historia: [
      "El Ayuntamiento es un palacio barroco del siglo XVIII, con dos torres y una fachada llena de detalles en piedra.",
      "Su secreto está en la escalera principal: allí hay una pequeña placa que marca la cota cero, el punto de referencia que se ha usado en España para medir la altitud sobre el nivel del mar. Cuando lees que una montaña mide tantos metros, en cierto modo la cuenta empieza aquí.",
      "Se eligió Alicante por la calma de su bahía, donde la marea apenas se nota."
    ],
    buscar: "Ayuntamiento de Alicante cota cero"
  },
  {
    id: "portal-elche",
    nombre: "Portal de Elche",
    era: "medieval-moderna",
    fecha: "Murallas de la ciudad",
    lat: 38.3449, lng: -0.4842,
    emoji: "🚪",
    historia: [
      "Esta plaza recuerda en su nombre una de las puertas de la antigua muralla: la que se abría hacia el camino de Elche.",
      "Durante siglos Alicante fue una ciudad amurallada, encerrada entre el castillo, el mar y sus puertas, que se cerraban de noche. Cuando la ciudad creció en el siglo XIX, las murallas se derribaron y quedaron solo los nombres.",
      "Hoy es una plaza con enormes ficus centenarios y un quiosco, uno de los rincones con más sombra del centro."
    ],
    buscar: "Portal de Elche Alicante"
  },
  {
    id: "santa-faz",
    nombre: "Monasterio de la Santa Faz",
    era: "medieval-moderna",
    fecha: "1489",
    lat: 38.3895, lng: -0.4425,
    emoji: "🙏",
    historia: [
      "A unos cinco kilómetros del centro, este monasterio guarda la reliquia más venerada de Alicante: la Santa Faz, un lienzo que según la tradición conserva el rostro de Cristo.",
      "La tradición cuenta que llegó a la zona en 1489 y que, durante una procesión para pedir lluvia en plena sequía, del rostro del lienzo brotó una lágrima. Es el llamado Milagro de la Lágrima, y alrededor de la reliquia se levantó el monasterio.",
      "Cada primavera, poco después de Semana Santa, decenas de miles de personas caminan hasta aquí desde el centro en la Peregrina, una de las fiestas más multitudinarias de la ciudad."
    ],
    buscar: "Monasterio de la Santa Faz Alicante"
  },
  {
    id: "san-fernando",
    nombre: "Castillo de San Fernando",
    era: "siglo-xix",
    fecha: "1808 – 1813",
    lat: 38.3508, lng: -0.4918,
    emoji: "🏯",
    historia: [
      "El otro castillo de Alicante, más pequeño y menos conocido, corona el monte Tossal.",
      "Se construyó deprisa durante la Guerra de la Independencia, entre 1808 y 1813, para defender la ciudad de las tropas de Napoleón. Alicante no llegó a caer en manos francesas y el castillo apenas entró en combate, así que se ganó fama de fortaleza que nunca hizo falta.",
      "Hoy está rodeado de un parque y tiene buenas vistas sobre la ciudad y el castillo de Santa Bárbara."
    ],
    buscar: "Castillo de San Fernando Alicante"
  },
  {
    id: "teatro-principal",
    nombre: "Teatro Principal",
    era: "siglo-xix",
    fecha: "1847",
    lat: 38.3469, lng: -0.4862,
    emoji: "🎭",
    historia: [
      "En el siglo XIX Alicante crecía gracias al comercio de su puerto, y su burguesía quiso tener un gran teatro a la altura de esa prosperidad.",
      "El Teatro Principal se inauguró en 1847, con una fachada neoclásica de columnas que todavía impone. Por su escenario han pasado ópera, zarzuela, teatro y conciertos durante más de siglo y medio.",
      "Sigue siendo el teatro de referencia de la ciudad."
    ],
    buscar: "Teatro Principal de Alicante"
  },
  {
    id: "estacion-madrid",
    nombre: "Estación de Madrid: llega el tren",
    era: "siglo-xix",
    fecha: "1858",
    lat: 38.3446, lng: -0.4955,
    emoji: "🚂",
    historia: [
      "En mayo de 1858 la reina Isabel II llegó a Alicante para inaugurar la línea de tren que unía la ciudad con Madrid.",
      "Fue un cambio enorme: el puerto alicantino se convirtió en la salida al mar más cercana a la capital, y por aquí pasaron mercancías y viajeros de media España. De esa época viene el apodo de Alicante como «la playa de Madrid».",
      "La estación sigue en el mismo lugar, aunque muy transformada."
    ],
    buscar: "Estación de Alicante-Terminal historia 1858"
  },
  {
    id: "postiguet",
    nombre: "Playa del Postiguet",
    era: "siglo-xix",
    fecha: "Finales del s. XIX",
    lat: 38.3471, lng: -0.4760,
    emoji: "🏖️",
    historia: [
      "El Postiguet es la playa de la ciudad, a los pies del castillo. Su nombre viene de un postigo, una pequeña puerta de la antigua muralla que daba a esta playa.",
      "A finales del siglo XIX llegaron los baños de mar: se pusieron de moda los balnearios de madera sobre el agua, y muchos veraneantes, sobre todo de Madrid, venían en tren a pasar el verano.",
      "Hoy sigue siendo la playa urbana por excelencia, con el castillo vigilando desde arriba."
    ],
    buscar: "Playa del Postiguet historia"
  },
  {
    id: "explanada",
    nombre: "Explanada de España",
    era: "siglo-xx",
    fecha: "s. XIX – 1958",
    lat: 38.3423, lng: -0.4830,
    imprescindible: true,
    emoji: "🌴",
    historia: [
      "Antes de ser el paseo más famoso de Alicante, esta franja junto al mar quedaba fuera de las murallas. Cuando se derribaron, en el siglo XIX, se ganó terreno al mar y nació un paseo con palmeras frente al puerto.",
      "Su aspecto actual llegó a mediados del siglo XX con el famoso suelo de mosaico: millones de teselas de mármol rojo, negro y crema que dibujan ondas, como si el mar se hubiera metido en la ciudad.",
      "Aquí paseaban las familias los domingos, se escuchaba música en el templete y se sigue paseando hoy bajo las palmeras."
    ],
    buscar: "Explanada de España Alicante historia"
  },
  {
    id: "casa-carbonell",
    nombre: "Casa Carbonell",
    era: "siglo-xx",
    fecha: "1925",
    lat: 38.3428, lng: -0.4842,
    emoji: "🏛️",
    historia: [
      "Este edificio blanco con cúpulas frente al mar es uno de los más fotografiados de Alicante. Lo terminó en 1925 el arquitecto Juan Vidal para el industrial textil Enrique Carbonell.",
      "Cuenta la leyenda que Carbonell llegó a Alicante enfermo para reponerse y que en un hotel de la Explanada lo trataron con desprecio por su aspecto. Entonces juró construir justo al lado el edificio más bonito de la ciudad.",
      "Sea cierta o no la historia, el edificio marcó para siempre la imagen del paseo marítimo."
    ],
    buscar: "Casa Carbonell Alicante"
  },
  {
    id: "luceros",
    nombre: "Plaza de los Luceros y las Hogueras",
    era: "siglo-xx",
    fecha: "1928 · 1930",
    lat: 38.3460, lng: -0.4907,
    emoji: "🔥",
    historia: [
      "La fuente de los Luceros, con sus caballos, es de 1930, obra del escultor Daniel Bañuls, y es uno de los símbolos de la ciudad.",
      "Muy cerca de esa fecha nació la gran fiesta de Alicante: en 1928 se celebraron las primeras Hogueras de San Juan oficiales, impulsadas por José María Py. Desde entonces, cada junio la ciudad llena sus calles de monumentos que arden la noche del 24.",
      "Esta plaza es el escenario de las mascletàs: durante las fiestas, cada día a las dos de la tarde, miles de personas se reúnen aquí para sentir el estruendo de la pólvora."
    ],
    buscar: "Plaza de los Luceros Hogueras de San Juan historia"
  },
  {
    id: "mercado",
    nombre: "Mercado Central y el bombardeo de 1938",
    era: "guerra-civil",
    fecha: "25 de mayo de 1938",
    lat: 38.3486, lng: -0.4878,
    emoji: "🕯️",
    historia: [
      "El Mercado Central, de estilo modernista, se inauguró en 1922 junto a donde pasaban las antiguas murallas. Es un edificio para disfrutar: su cúpula, sus azulejos y sus puestos de fruta, pescado y salazones.",
      "Pero su plaza guarda la memoria del día más trágico de la ciudad. La mañana del 25 de mayo de 1938, en plena Guerra Civil, aviones italianos al servicio del bando franquista bombardearon la zona mientras estaba llena de gente haciendo la compra. Murieron alrededor de 300 personas.",
      "Junto al mercado, en la plaza que hoy se llama del 25 de Mayo, un monumento recuerda a las víctimas."
    ],
    buscar: "Bombardeo del Mercado de Alicante 1938"
  },
  {
    id: "refugio-seneca",
    nombre: "Refugio antiaéreo de la plaza de Séneca",
    era: "guerra-civil",
    fecha: "1937 – 1939",
    lat: 38.3448, lng: -0.4926,
    emoji: "🛡️",
    historia: [
      "Alicante fue una de las ciudades más bombardeadas de la retaguardia republicana. Para protegerse, sus vecinos construyeron decenas de refugios bajo calles y plazas.",
      "Bajo la plaza de Séneca se conserva uno de ellos, recuperado como espacio de memoria. Al bajar sus escaleras puedes imaginar las sirenas, las familias apretadas en los túneles y la espera hasta que pasaba el peligro.",
      "Es pequeño, pero ayuda mucho a entender cómo se vivió la guerra en la ciudad. Confirma los horarios de visita antes de ir."
    ],
    buscar: "Refugio antiaéreo plaza Séneca Alicante"
  },
  {
    id: "puerto-stanbrook",
    nombre: "El puerto y el Stanbrook",
    era: "guerra-civil",
    fecha: "28 de marzo de 1939",
    lat: 38.3395, lng: -0.4810,
    imprescindible: true,
    emoji: "🚢",
    historia: [
      "En los últimos días de la Guerra Civil, el puerto de Alicante fue la última esperanza de miles de republicanos que intentaban huir por mar.",
      "El 28 de marzo de 1939 el carguero británico Stanbrook, al mando del capitán Archibald Dickson, zarpó de aquí rumbo a Orán con unas 2.600 personas a bordo, muchas más de las que podía llevar. Fue uno de los últimos barcos en salir.",
      "Miles de personas se quedaron en los muelles esperando barcos que nunca llegaron. Al entrar las tropas franquistas fueron detenidas y llevadas a campos como el de los Almendros. Es uno de los episodios más tristes del final de la guerra."
    ],
    buscar: "Stanbrook Alicante 1939"
  }
];
