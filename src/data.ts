import { Excursion, Zone, QuizQuestion, RecommendationProfile } from './types';

export const EXCURSIONS: Excursion[] = [
  {
    id: 'circuito-chico',
    title: 'Circuito Chico',
    category: 'Terrestre',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop', // Panoramic snowy mountains and winter lake
    description: 'Es el recorrido más clásico e icónico de Bariloche, ideal para conocer sus alrededores en medio día y disfrutar de lagos y bosques nativos de coihues y cipreses. Bordeando el majestuoso lago Nahuel Huapi, se llega a la base del Cerro Campanario, donde los pasajeros tienen la opción de subir en la histórica aerosilla y apreciar una de las ocho mejores vistas panorámicas del mundo.',
    schedule: 'Diaria | Turno Mañana: 08:30 a 12:30 hs | Turno Tarde: 14:30 a 18:30 hs',
    days: 'Todos los días (Diaria)',
    highlights: [
      'Borde del lago Nahuel Huapi',
      'Punto Panorámico inigualable',
      'Paradas en Bahía López & Lago Moreno',
      'Vistas exclusivas del Gran Hotel Llao Llao',
      'Visita histórica a la Capilla San Eduardo'
    ],
    tips: [
      '¡Es el "tour de inducción" obligatorio del primer día! Ayuda al pasajero a ubicarse.',
      'Sugerir subir al Cerro Campanario: la vista de 360 grados es espectacular y genera gran satisfacción.',
      'Excelente relación costo-beneficio para vender junto con Cerro Catedral de tarde.'
    ],
    additionalInfo: [
      'Posibilidad de combinar con Cerro Catedral o navegación de Isla Victoria.',
      'Llevar dinero en efectivo (Pesos Argentinos) para el ascenso opcional del Cerro Campanario.',
      'No incluye el ticket de ascenso en aerosilla Cerro Campanario.'
    ],
    icon: 'Compass'
  },
  {
    id: 'cerro-catedral',
    title: 'Cerro Catedral',
    category: 'Nieve',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?q=80&w=1200&auto=format&fit=crop', // Snowy ski mountains
    description: 'Ubicado a tan solo 20 km del centro de la ciudad de Bariloche, se encuentra el centro y estación de esquí más importante y desarrollado de Sudamérica. Cuenta con una amplia, moderna y variada infraestructura de pistas y medios de elevación para la práctica de todos los deportes invernales.',
    schedule: 'Diaria | 13:00 hs a 17:00 hs',
    days: 'Todos los días (Diaria)',
    highlights: [
      'Centro de Esquí más importante del hemisferio sur',
      'Amplia oferta gastronómica y de paradores de montaña',
      'Espectaculares vistas de la Cordillera desde la altura',
      'Actividades para no esquiadores en la base de la montaña'
    ],
    tips: [
      'Recomendar a pasajeros llevar indumentaria impermeable o alquilarla de camino al cerro.',
      'Ideal para combinar con Circuito Chico de mañana para hacer un "día completo premium".',
      'Mencionar que el ascenso peatonal en teleférico permite disfrutar de nieve firme sin saber esquiar.'
    ],
    additionalInfo: [
      'No incluye ascenso en Teleférico o Cable Carril. Este se adquiere directamente en la boletería de la base del cerro al momento de la excursión.',
      'El funcionamiento de los medios de elevación está sujeto estrictamente a condiciones climáticas de viento fuerte.',
      'No incluye alquiler de ropa de nieve ni equipos de esquí/snowboard.'
    ],
    icon: 'Snowflake'
  },
  {
    id: 'cerro-tronador',
    title: 'Cerro Tronador y Ventisquero Negro',
    category: 'Terrestre',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop', // Spectacular snow-capped mountain range
    description: 'Una profunda expedición por la mítica Ruta Nacional 40 hacia el sur, bordeando las costas cristalinas de los lagos Gutiérrez y Mascardi. El camino se interna por un espectacular sendero de montaña cruzando el río Manso hasta llegar a Pampa Linda al pie del magnífico volcán inactivo Tronador, el pico más alto de la región.',
    schedule: 'Diaria | 09:00 hs a 18:30 hs',
    days: 'Todos los días (Diaria)',
    highlights: [
      'Contemplar el imponente Ventisquero Negro (Glaciar con sedimentos negros)',
      'Escuchar el estruendo de los desprendimientos de hielo del Glaciar Manso',
      'Almuerzo tradicional patagónico en el valle de Pampa Linda',
      'Inmersión profunda en el Parque Nacional Nahuel Huapi'
    ],
    tips: [
      'Vender como la excursión terrestre favorita para los amantes del paisajismo alpino y los detalles agrestes.',
      'Advertir que no hay ningún tipo de señal telefónica en un tramo de 6 horas, invitándolos a desconectarse.',
      'Es fundamental recordarles llevar dinero en efectivo para pagar el ingreso nacional y el almuerzo.'
    ],
    additionalInfo: [
      'No incluye el derecho de Ingreso obligatorio al Parque Nacional Nahuel Huapi.',
      'No hay señal de datos ni móvil durante gran parte del trayecto. Llevar efectivo en pesos argentinos.',
      'Excursión de día completo que requiere calzado cómodo para una caminata plana de baja dificultad.'
    ],
    icon: 'Trees'
  },
  {
    id: 'isla-victoria',
    title: 'Isla Victoria y Bosque de Arrayanes',
    category: 'Navegación',
    image: 'https://images.unsplash.com/photo-1517462964-21fdcec3f25b?q=80&w=1200&auto=format&fit=crop', // Enchanted winter snowy pine forest road
    description: 'Navegación exclusiva partiendo de Puerto Pañuelo. Tras cruzar las aguas azules del Lago Nahuel Huapi, se desembarca en la Península de Quetrihue para recorrer el legendario y único Bosque de Arrayanes, famoso por sus árboles de color canela y corteza fría. Posteriormente, se navega hacia la histórica Isla Victoria para descubrir senderos repletos de secuoyas gigantes, flora autóctona y la hermosa Playa del Toro.',
    schedule: 'Diaria | Traslado de hoteles: 12:30 hs | Presentación en Puerto: 13:00 hs | Zarpada: 14:00 hs | Retorno al puerto: 18:30 hs',
    days: 'Todos los días (Diaria)',
    highlights: [
      'Navegación en catamarán de última tecnología',
      'Sendero transitable sobre pasarelas de madera en Bosque de Arrayanes',
      'Secuoyas gigantes en Isla Victoria',
      'Playa del Toro con pinturas rupestres originales'
    ],
    tips: [
      'Ideal para todas las edades por el bajísimo impacto físico en pasarelas impecables.',
      'Mencionar la tarifa reducida al 50% para menores argentinos de 4 a 12 años y jubilados.',
      'La confitería en Isla Victoria es fantástica para disfrutar de una merienda antes del regreso.'
    ],
    additionalInfo: [
      'La tasa de embarque de puerto y la entrada al Parque Nacional NO están incluidas. Se abonan al ingresar al puerto.',
      'Documentos de identidad (DNI físico o Pasaporte original) son obligatorios para abordar.',
      'La excursión base no incluye traslado terrestre de ida y vuelta a Puerto Pañuelo (se puede cotizar opcional).'
    ],
    icon: 'Ship'
  },
  {
    id: 'ruta-7-lagos',
    title: 'Ruta de los 7 Lagos y San Martín de los Andes',
    category: 'Terrestre',
    image: 'https://images.unsplash.com/photo-1507163546647-4c442aaae459?q=80&w=1200&auto=format&fit=crop', // Spectacular snow-capped mountain range reflecting in calm lake
    description: 'Considerada una de las rutas escénicas y turísticas más bellas del continente americano. Se recorren más de 100 km de bosques, montañas y una sucesión ininterrumpida de siete majestuosos lagos de colores turquesas y esmeraldas (Espejo, Correntoso, Escondido, Villarino, Falkner, Hermoso y Machónico), culminando en la pintoresca ciudad de San Martín de los Andes a orillas de Lago Lácar.',
    schedule: 'Diaria | 08:00 hs a 19:00 hs',
    days: 'Todos los días (Diaria)',
    highlights: [
      'Recorrido completo de una de las mejores rutas escénicas del mundo',
      'Paradas fotográficas y miradores en lagos de aguas cristalinas',
      'Tiempo libre para almorzar y pasear en San Martín de los Andes',
      'Parada técnica en la villa de montaña Villa La Angostura'
    ],
    tips: [
      'Al ser una excursión de día completo ideal para pasajeros con estancias superiores a 4 días en Bariloche.',
      'Mencionar que el camino está totalmente pavimentado, garantizando un viaje suave y de máximo confort.',
      'Recomendar sentarse del lado izquierdo a la ida para tener excelentes tomas fotográficas de los lagos.'
    ],
    additionalInfo: [
      'No todos los lagos cuentan con miradores amplios aprobados para paradas del colectivo por motivos de seguridad vial.',
      'No incluye comidas ni bebidas. Hay una amplia oferta gastronómica en San Martín de los Andes para el almuerzo.'
    ],
    icon: 'Milestone'
  },
  {
    id: 'villa-la-angostura',
    title: 'Villa La Angostura y Cerro Bayo',
    category: 'Terrestre',
    image: 'https://images.unsplash.com/photo-1512273222628-4daea6e55abb?q=80&w=1200&auto=format&fit=crop', // Cozy snow-covered cabin under trees in winter village
    description: 'Disfrutá un día increíble combinando montaña alpina y una acogedera aldea lacustre. Primero se visita el Cerro Bayo, un centro de esquí boutique, donde los pasajeros disponen de tiempo libre para ascender en sus medios de elevación y contemplar espectaculares vistas del Lago Nahuel Huapi en la cumbre blanca. Por la tarde, recorremos la elegante Villa La Angostura, con su icónico centro comercial de madera.',
    schedule: 'Diaria | 08:00 hs a 18:30 hs',
    days: 'Todos los días (Diaria)',
    highlights: [
      'Visita al exclusivo centro de montaña Cerro Bayo',
      'Hermosas caminatas y centro comercial boutique',
      'Vistas inigualables de los brazos del Lago Nahuel Huapi',
      'Paisajes cordilleranos premium sumamente preservados'
    ],
    tips: [
      'Ideal para pasajeros que ya conocen Circuito Chico y desean conocer aldeas de montaña más preservadas.',
      'Una alternativa fabulosa para familias con niños pequeños que buscan jugar en la nieve de Cerro Bayo.'
    ],
    additionalInfo: [
      'No incluye los medios de elevación opcionales del Cerro Bayo ni alquiler de equipos.',
      'Los traslados terrestres incluidos cubren la recogida en hoteles hasta el Km 8.',
      'No se suspende por factores menores de mal clima lluvioso.'
    ],
    icon: 'Home'
  },
  {
    id: 'el-bolson',
    title: 'El Bolsón y Lago Puelo',
    category: 'Terrestre',
    image: 'https://images.unsplash.com/photo-1547989453-11e67ffb3885?q=80&w=1200&auto=format&fit=crop', // High snowy mountains and frosted pine trees
    description: 'Viajamos rumbo al sur por la pintoresca comarca andina hasta El Bolsón, un pintoresco valle productivo cobijado por el majestuoso Cerro Piltriquitrón. Famoso por su microclima ideal para el lúpulo y las frutas finas, así como su estilo de vida pacífico y bohemio. Visitamos la vibrante feria de artesanos en la Plaza Pagano, para luego continuar al hermoso Lago Puelo en la provincia de Chubut, con sus extraordinarias aguas de color turquesa esmeralda.',
    schedule: 'Jueves y Sábados | 08:30 hs a 18:30 hs',
    days: 'Jueves y Sábados (Feria Activa)',
    highlights: [
      'Feria de Artesanos auténticos en Plaza Pagano',
      'Degustación de cervezas artesanales locales de lúpulo fresco',
      'Paseo por el sendero "Bosque de las Sombras" en Lago Puelo',
      'Paisajes agrícolas de frutos rojos y plantaciones'
    ],
    tips: [
      '¡Vender exclusivamente los días de feria activa (jueves y sábados) para garantizar la mejor experiencia al pasajero!',
      'Mencionar que el microclima de El Bolsón suele ser 3 o 4 grados más templado que Bariloche en invierno.'
    ],
    additionalInfo: [
      'El ingreso al Parque Nacional Lago Puelo no está incluido en la tarifa de la excursión.',
      'Almuerzo no incluido; el destino cuenta con excelentes casas de té, cervecerías y restaurantes orgánicos.'
    ],
    icon: 'Sparkles'
  },
  {
    id: 'piedras-blancas',
    title: 'Piedras Blancas (Adrenalina en Trineos)',
    category: 'Nieve',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=1200&auto=format&fit=crop', // Adrenaline snow slide / sledding slope
    description: 'El complejo de trineos invernales definitivo de Bariloche, situado en las frondosas laderas del Cerro Otto. Ofrece un sistema único de telesillas para subir cómodamente a las pistas de nieve y bajar deslizándose a toda velocidad a través de divertidísimas curvas sinuosas, acumulando más de 3.000 metros de pistas preparadas con pura adrenalina.',
    schedule: 'Diaria | Turno Mañana: 08:30 a 14:30 hs | Turno Tarde: 10:00 a 16:00 hs',
    days: 'Todos los días en Invierno',
    highlights: [
      '6 pistas exclusivas de trineo sumando 3.000 metros de diversión',
      'Aerosillas exclusivas que evitan cansancio y esperas largas',
      'Actividades opcionales de Zipline (vuelo de montaña) y Tubing',
      'Cafeterías de montaña de madera tradicionales con repostería regional'
    ],
    tips: [
      '¡Producto número uno en ventas para adolescentes, familias completas y jóvenes que no esquían!',
      'Recordar que es obligatorio presentar el voucher físico o digital sellado generado en la oficina central.',
      'Sugerir ir bien abrigados, pues las bajadas a gran velocidad generan un gran impacto de viento helado.'
    ],
    additionalInfo: [
      'No incluye alquiler de indumentaria de nieve.',
      'No está permitido el ingreso de trineos ajenos a los provistos por la propia empresa operadora.',
      'Punto de encuentro y salida presencial exclusivo desde la Oficina Central en Villegas 222.'
    ],
    icon: 'Flame'
  },
  {
    id: 'bautismo-esqui',
    title: 'Ski Fun Day - Bautismo de Esquí',
    category: 'Nieve',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?q=80&w=1200&auto=format&fit=crop', // Premium ski learning in deep snow
    description: 'La experiencia perfecta para dar los primeros pasos en el esquí en un ambiente seguro y controlado. Incluye el traslado terrestre por la mítica Ruta 40 hasta el Cerro Perito Moreno en El Bolsón, 2 horas completas de clase grupal impartida por instructores certificados de montaña, pase peatonal a las pistas y equipo completo de esquí (tablas, botas y bastones).',
    schedule: 'Salidas a Consultar | 08:30 hs a 18:00 hs',
    days: 'A consultar según acumulación de nieve',
    highlights: [
      '2 horas de clase grupal de iniciación con instructores expertos',
      'Equipo completo de esquí de última generación incluido',
      'Traslado ida y vuelta en vehículos corporativos premium',
      'Ambiente amigable y pistas diseñadas exclusivamente para principiantes'
    ],
    tips: [
      'Es la mejor alternativa económica e integral frente a la base congestionada del Cerro Catedral.',
      'Ideal para pasajeros que nunca han visto la nieve de montaña y temen golpearse.'
    ],
    additionalInfo: [
      'Incluye: Traslado terrestre + coordinación + pase peatonal a pistas de aprendizaje + 2hs clase + equipo.',
      'No incluye ropa de nieve impermeable, anteojos de sol, protector solar ni almuerzo de montaña.'
    ],
    icon: 'Award'
  },
  {
    id: 'cabalgata-la-fragua',
    title: 'Cabalgata Histórica La Fragua',
    category: 'Aventura',
    image: 'https://images.unsplash.com/photo-1483168527879-c66136b56105?q=80&w=1200&auto=format&fit=crop', // Beautiful snow-covered winter valley road
    description: 'Una expedición de máxima tradición patagónica adentrándose 34 km en la legendaria estepa de Bariloche hacia la Estancia San Ramón. Seremos recibidos con un delicioso desayuno criollo (infusiones calientes con tortas fritas recién hechas y dulce casero) para luego realizar una histórica cabalgata guiada de 2 horas avistando ciervos, cóndores y guanacos. Concluye con un colosal almuerzo de asado criollo de ternera con bebida incluida.',
    schedule: 'Lunes a Sábado | 09:30 hs a 15:30 hs (Día de campo)',
    days: 'Lunes a Sábado',
    highlights: [
      'Cabalgata tranquila por la rústica estepa blanca andina',
      'Gran almuerzo de campo con asado criollo libre y vino tinto de autor',
      'Desayuno patagónico autóctono en el histórico puesto de estancia',
      'Avistaje de fauna autóctona en libertad absoluta'
    ],
    tips: [
      'Muy recomendado para pasajeros que huyen del viento frío extremo de la montaña y prefieren clima seco de estepa.',
      'Es un producto excelente para captar un perfil de turista gourmet internacional gracias al asado premium de primer nivel.'
    ],
    additionalInfo: [
      'Mujeres embarazadas o personas con cirugías severas de columna no montan el caballo (pueden pagar pase reducida de estancia).',
      'Menores de 2 años participan del día de campo sin abono especial.',
      'Disposición garantizada de menús alternativos vegetarianos y celíacos avisando previamente al reservar.'
    ],
    icon: 'Sprout'
  },
  {
    id: 'puerto-blest',
    title: 'Puerto Blest y Cascada de los Cántaros',
    category: 'Navegación',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1200&auto=format&fit=crop', // Snowy winter mountain fjord lake
    description: 'Zarpamos desde Puerto Pañuelo para adentrarnos en el Brazo Blest, la zona más húmeda y verde del parque nacional Nahuel Huapi, cubierta por una tupida Selva Valdiviana. Caminamos entre la imponente vegetación hasta el maravilloso mirador de la Cascada de los Cántaros bordeando el cristalino río de deshielo, para luego descansar en el emblemático albergue de Puerto Blest.',
    schedule: 'Diaria | Traslado de hoteles: 08:30 hs | Presentación: 09:00 hs | Zarpada: 10:00 hs | Arribo: 17:00 hs',
    days: 'Todos los días (Diaria)',
    highlights: [
      'Visita a la mágica Cascada de los Cántaros y su lago escondido',
      'Selva Valdiviana fría con su flora de alerces milenarios',
      'Navegación opcional adicional en el increíble e imponente Lago Frías de color esmeralda',
      'Acercamiento al límite fronterizo internacional con Chile en Puerto Frías'
    ],
    tips: [
      'Ideal para pasajeros que buscan máxima desconexión, sonidos de agua y amantes de la botánica.',
      'Es una de las mejores navegaciones para realizar en días templados o de lluvia suave, ya que la selva realza sus aromas.'
    ],
    additionalInfo: [
      'No incluye entrada al Parque Nacional ni tasa fiscal de embarque general.',
      'La excursión lacustre no incluye el traslado terrestre si el pasajero dispone de auto propio.',
      'Se requiere calzado con buen agarre para subir escalinatas de madera húmeda.'
    ],
    icon: 'Water'
  },
  {
    id: 'la-cueva',
    title: 'La Cueva Club & Restó de Montaña',
    category: 'Nocturna Premium',
    image: 'https://images.unsplash.com/photo-1489674262291-03612d4d98a0?q=80&w=1200&auto=format&fit=crop', // Warm ambient cozy winter cabin in snow forest
    description: 'Una experiencia nocturna inolvidable y exclusiva en las nevadas laderas del Cerro Catedral. Consiste en una mágica travesía en motos de nieve y cuatriciclos con orugas recorriendo caminos de montaña iluminados únicamente por la luna. El sendero nos guía hacia un refugio natural rocoso tallado en la montaña, donde se ofrece una cena gastronómica de cinco pasos de carnes a las brasas y deliciosas fondues.',
    schedule: 'Diaria | Dos Turnos: 17:30 a 21:30 hs / 20:30 a 00:30 hs',
    days: 'Todos los días en Temporada Alta',
    highlights: [
      'Conducir una potente moto de nieve biplaza bajo las estrellas',
      'Refugio alpino ultra premium empotrado de forma natural en la roca',
      'Espectacular cena gourmet de montaña con maridaje de vinos tintos seleccionados',
      'Traslado exclusivo privado puerta a puerta incluido en vehículos VIP'
    ],
    tips: [
      'Es la experiencia gastronómica y recreativa invernal de mayor prestigio y exclusividad de Bariloche.',
      'Sugerir especialmente a parejas celebrando aniversarios o incentivos corporativos ejecutivos.',
      'Presentar el producto como "Aventura Extrema fusionada con Placer de Alta Cocina".'
    ],
    additionalInfo: [
      'Capacidad máxima de dos pasajeros adultos por cada moto de nieve provista.',
      'Es estrictamente obligatorio el uso del casco de seguridad homologado provisto por los guías en todo el trayecto.',
      'Ropa de abrigo de nieve obligatoria no provista por la excursión.'
    ],
    icon: 'Moon'
  },
  {
    id: 'noche-nordica',
    title: 'Noche Nórdica (Bosque Encantado)',
    category: 'Nocturna Premium',
    image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=1200&auto=format&fit=crop', // Snowy forest bonfire night
    description: 'Una de las experiencias clásicas de Bariloche. Nos adentramos en un milenario bosque de lengas en Cerro Otto a bordo de potentes motos de nieve. Hacemos una parada rústica inolvidable en medio de los senderos nevados iluminados por antorchas y fogones, donde disfrutamos de vino caliente tradicional "Glühwein" y chocolate casero, culminando la noche en un refugio de montaña con una cena abundante.',
    schedule: 'Diaria | Tres Turnos: 19:00 a 22:30 hs | 20:30 a 00:00 hs | 22:00 a 01:30 hs',
    days: 'Todos los días en Invierno',
    highlights: [
      'Navegación nocturna en motos de nieve a través del bosque cubierto de nieve',
      'Fogón místico patagónico en medio de la naturaleza iluminado por calderos ardientes',
      'Vino caliente especiado patagónico tradicional',
      'Abundante cena regional en cabaña de madera rústica calefaccionada'
    ],
    tips: [
      'La noche nórdica destaca por su mística, es sumamente cálida y tiene una ambientación fantástica para fotos románticas.',
      'Al contar con tres turnos, ofrece gran flexibilidad horaria para los pasajeros nocturnos.'
    ],
    additionalInfo: [
      'No recomendado para menores de 3 años ni mujeres en avanzado estado de gestación.',
      'La excursión se realiza con o sin presencia de nieve firme utilizando vehículos UTV oruga adaptados.',
      'Requiere realizar las cancelaciones con un mínimo de 72 horas de anticipación.'
    ],
    icon: 'Flame'
  },
  {
    id: 'refugio-arelauquen',
    title: 'Refugio Arelauquen y Vistas Extraordinarias',
    category: 'Nocturna Premium',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop', // Mountain shelter overlooking lakes
    description: 'La travesía nocturna definitiva partiendo en potentes vehículos de defensa Land Rover Defender 4x4. Ascendemos por caminos rústicos serpenteantes en la ladera sur del Cerro Otto hasta alcanzar los 1.200 metros sobre el nivel del mar, donde tomamos las motos de nieve biplaza. La recompensa es el Refugio Arelauquen, donde disfrutamos de una icónica cena de fondue de quesos importados y fondue de chocolate, junto a un deck de madera con vistas a las luces de los lagos Nahuel Huapi y Gutiérrez.',
    schedule: 'Diaria | Turnos: 16:30 | 17:30 | 19:15 | 20:15 hs',
    days: 'Todos los días',
    highlights: [
      'Ascenso extremo off-road en camionetas Land Rover Defender 4x4',
      'La mejor vista aérea nocturna combinada de dos lagos gigantes de Bariloche',
      'Fondue suiza de quesos premium libre con bebidas de primera línea incluidas',
      'Motos de nieve biplaza rústicas en bosque de lengas alto'
    ],
    tips: [
      'Promocionarlo activamente para los amantes del buen comer: la fondue de quesos es libre y verdaderamente exquisita.',
      'Es ideal para realizar el primer turno de las 16:30 hs si se desea contemplar el atardecer cayendo sobre la cordillera.'
    ],
    additionalInfo: [
      'Duración aproximada total de la experiencia: 3 horas y media con traslados directos.',
      'Es obligatorio portar un documento de identidad para el registro en los portales privados del barrio.',
      'Llevar abrigo de montaña de alta exigencia para disfrutar del deck de observación al aire libre.'
    ],
    icon: 'Wine'
  }
];

export const ZONES: Zone[] = [
  {
    id: 'centro',
    name: 'Centro de Bariloche',
    hotels: ['NH Edelweiss', 'Crans Montana', 'Panamericano', 'Kent Montana', 'Tres Reyes'],
    commercialTips: [
      '¡Zona comercial y neurálgica!',
      'Cercanía inmediata a chocolaterías artesanales y restaurantes importantes de la ciudad.',
      'El punto del centro principal para salidas sin traslados es nuestra oficina en Villegas 222.'
    ],
    distance: '0 km',
    time: 'Punto de partida',
    coordinates: { x: 52, y: 70 }
  },
  {
    id: 'bustillo',
    name: 'Av. Bustillo (Km 1 al 7)',
    hotels: ['Design Suites', 'Villa Huinid Resorts', 'Alma del Lago', 'La Cascade', 'Rochester'],
    commercialTips: [
      'Zona costera residencial de excelente nivel hotelero.',
      'La mayoría de las excursiones terrestres realizan la búsqueda puerta a puerta de forma gratuita por encontrarse de paso.',
      'Vender excelentes vistas al Lago Nahuel Huapi.'
    ],
    distance: '1 a 7 km',
    time: '5 a 15 min',
    coordinates: { x: 50, y: 48 }
  },
  {
    id: 'km-8-10',
    name: 'Zona Intermedia (Km 8 al 10)',
    hotels: ['Nido del Cóndor', 'Lirolay Apartments', 'Cacique Inacayal Loft', 'Bustillo Flats'],
    commercialTips: [
      'Ubicación estratégica equilibrada entre el Centro Urbano y Puerto Pañuelo/Circuito Chico.',
      'Perfecto para pasajeros que buscan máxima tranquilidad sin aislarse por completo.',
      'Chequear siempre el límite de recogidas gratuitas y coordinar puntos de encuentro céntricos.'
    ],
    distance: '8 a 10 km',
    time: '15 a 20 min',
    coordinates: { x: 74, y: 55 }
  },
  {
    id: 'km-11-15',
    name: 'Zona Residencial (Km 11 al 15)',
    hotels: ['El Casco Art Hotel', 'Cabañas del Sol', 'Apart del Lago', 'Peninsula Tower'],
    commercialTips: [
      'Altas vistas boscosas con playas de arena volcánica preciosas.',
      'Zona ideal para parejas con auto alquilado.',
      'Informar al pasajero que algunos tours de tarde de medio día requieren presentarse o acercarse al Km 8 para agilizar el traslado del grupo.'
    ],
    distance: '11 a 15 km',
    time: '20 a 25 min',
    coordinates: { x: 86, y: 42 }
  },
  {
    id: 'llao-llao',
    name: 'Zona Extrema & Llao Llao (Km 20 al 25)',
    hotels: ['Llao Llao Resort & Golf-Spa', 'Hotel Tunquelén', 'Aldebaran Patagonian', 'Cortes de Llao Llao'],
    commercialTips: [
      'El polo de súper lujo exclusivo de San Carlos de Bariloche.',
      'Puerto Pañuelo (salida de todas las navegaciones) se encuentra en esta zona.',
      'Vender navegaciones y experiencias exclusivas. Recomendar traslados privados para cenas ejecutivas en el centro.'
    ],
    distance: '20 a 25 km',
    time: '35 a 45 min',
    coordinates: { x: 26, y: 15 }
  },
  {
    id: 'catedral',
    name: 'Zona Cerro Catedral',
    hotels: ['Pire Hue Ski Resort', 'Galileo Boutique Hotel', 'La Posada del Catedral', 'Club Catedral lofts'],
    commercialTips: [
      'Polo de alojamiento invernal por excelencia, ideal para esquiadores fanáticos.',
      'Vender paquetes completos que incluyan Bautismo de Esquí o La Cueva, ya que están situados directamente en su base de residencia.',
      'Recordarles a los pasajeros que de noche disminuye drásticamente el transporte público al centro.'
    ],
    distance: '20 km',
    time: '30 min',
    coordinates: { x: 83, y: 22 }
  },
  {
    id: 'aeropuerto',
    name: 'Aeropuerto Internacional Bariloche',
    hotels: ['Área de Ingress - Sin hoteles principales, zona de terminal de transporte'],
    commercialTips: [
      'Puerta de entrada de todos los recursos turísticos.',
      'Siempre ofrecer de forma inicial el servicio de Traslado de Entrada y de Salida privado o regular de Grupo Summa.',
      'La primera gran oportunidad de venta sugestiva y fidelización al arribar al país.'
    ],
    distance: '14 km al este',
    time: '25 min',
    coordinates: { x: 58, y: 90 }
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: '¿Cuál es la recomendación comercial fundamental al vender la excursión "Circuito Chico"?',
    options: [
      'Que asistan con tablas de esquí profesional.',
      'Que se venda como el tour obligatorio del primer día de estadía para orientar e inducir al destino.',
      'Venderla únicamente a pasajeros que viajen solos sin niños.',
      'Aconsejar llevar comida pesada para una larga caminata de montaña extrema.'
    ],
    correctAnswer: 1,
    explanation: 'Circuito Chico se cataloga como la excursión introductoria obligatoria de Bariloche. Ayuda a orientar geográficamente al pasajero, presenta las opciones icónicas del entorno y tiene una excelente relación costo-beneficio para el primer día.'
  },
  {
    id: 2,
    question: '¿Qué servicios diferenciales incluye la experiencia nocturna premium "Refugio Arelauquen"?',
    options: [
      'Únicamente el acceso al bosque a pie con carpas térmicas.',
      'Una sesión de esquí libre nocturno con instructores extranjeros.',
      'Traslado en Land Rover Defender 4x4, motos de nieve biplaza y una espectacular cena gourmet de fondue libre con bebidas incluidas.',
      'Navegación en canoas neumáticas y un sándwich frío de ciervo.'
    ],
    correctAnswer: 2,
    explanation: 'Refugio Arelauquen es una experiencia premium única que combina un vertiginoso ascenso en camionetas seguidas por motos de nieve biplaza, coronando la velada con una fondue de quesos libre de alta gama en un deck con vistas espectaculares de los lagos.'
  },
  {
    id: 3,
    question: 'Pasajero con familia pequeña (niños de 5 y 7 años) busca nieve, diversión extrema sin saber esquiar de forma técnica. ¿Qué excursión le recomiendas vender?',
    options: [
      'Cerro Tronador extremo sin almuerzo.',
      'Piedras Blancas, destacado por sus telesillas y 3.000 metros de vertiginosas pistas para trineos.',
      'Kayak de invierno completo en Lago Gutiérrez.',
      'Travesía a San Martín de los Andes de 12 horas consecutivas.'
    ],
    correctAnswer: 1,
    explanation: 'Piedras Blancas es el producto líder absoluto para familias con niños por su diversión instantánea en trineos, alta seguridad y nula exigencia técnica de esquí en un entorno controlado.'
  },
  {
    id: 4,
    question: '¿Cuál es una condición obligatoria para los pasajeros antes de abordar en la excursión lacustre "Isla Victoria"?',
    options: [
      'Poseer equipo impermeable de nieve obligatorio de competición.',
      'Presentar de forma obligatoria su Documento de Identidad (DNI físico o Pasaporte original) para el despacho de prefectura naval.',
      'Saber nadar en aguas heladas abiertas.',
      'Haber contratado obligatoriamente la cena de 5 pasos en La Cueva.'
    ],
    correctAnswer: 1,
    explanation: 'Al ser una navegación sobre aguas nacionales controlada por Prefectura Argentina, todos los pasajeros mayores y menores deben portar obligatoriamente su identificación original física (DNI o Pasaporte) para abordar el catamarán.'
  },
  {
    id: 5,
    question: '¿Qué días se opera tradicionalmente la excursión "El Bolsón y Lago Puelo" y por qué se privilegia esos días?',
    options: [
      'Los domingos por ser el día de silencio absoluto de montaña.',
      'Los lunes por mayor frecuencia de ómnibus de línea.',
      'Jueves y sábados, ya que son los días designados para la mítica Feria Temática de Artesanos regionales activos en Plaza Pagano.',
      'Se realiza únicamente los martes de lluvia fuerte.'
    ],
    correctAnswer: 2,
    explanation: 'Vender El Bolsón los jueves y sábados asegura que los pasajeros experimenten el máximo esplendor de la famosa feria andina de artesanías, cervezas artesanales y frutos locales cultivados de Plaza Pagano.'
  }
];

export const RECOMMENDATIONS: RecommendationProfile[] = [
  {
    id: 'familias',
    title: 'Viaje en Familia',
    description: 'Buscando diversión para niños y actividades seguras y confortables para todas las edades.',
    icon: 'Users',
    excursionIds: ['circuito-chico', 'piedras-blancas', 'isla-victoria', 'cabalgata-la-fragua'],
    salesPitch: 'Para familias, Bariloche ofrece la dosis perfecta de juegos mágicos con nieve, paseos didácticos sencillos donde los niños no se agotan, y entornos seguros controlados. Asegurá diversión inolvidable y confort vendiendo Piedras Blancas para trineos y la increíble cabalgata con asado patagónico.'
  },
  {
    id: 'parejas',
    title: 'Escapada Romántica / Parejas',
    description: 'Buscando paisajes imperdibles de postal, noches exclusivas a la luz de las velas y total privacidad.',
    icon: 'Heart',
    excursionIds: ['la-cueva', 'refugio-arelauquen', 'noche-nordica', 'ruta-7-lagos'],
    salesPitch: 'Para parejas, el verdadero diferencial son nuestras experiencias nocturnas de lujo. Conducir una potente moto de nieve bajo un manto estrellado y cenar en la cima de la montaña una fondue gourmet es el recuerdo definitivo de Bariloche. Sumale la clásica Ruta de los Siete Lagos para conseguir fotos perfectas.'
  },
  {
    id: 'jovenes',
    title: 'Jóvenes y Aventureros',
    description: 'Buscando liberar adrenalina, interactuar cara a cara con la nieve y sumergirse en travesías dinámicas.',
    icon: 'Zap',
    excursionIds: ['cerro-catedral', 'bautismo-esqui', 'piedras-blancas', 'la-cueva'],
    salesPitch: 'Para pasajeros jóvenes y deportistas, la velocidad es la clave. El Bautismo de Esquí completo en cerro alpino les da estatus de aprendizaje rápido, mientras que Piedras Blancas les inyecta pura adrenalina en la nieve. Coronado con travesías extremas en cuatriciclos con orugas nocturnos.'
  },
  {
    id: 'seniors',
    title: 'Seniors / Adulto Mayor',
    description: 'Buscando traslados suaves, vistas de contemplación de alto impacto visual y un andar relajado con calidez.',
    icon: 'Sparkles',
    excursionIds: ['circuito-chico', 'isla-victoria', 'puerto-blest', 'ruta-7-lagos'],
    salesPitch: 'Nuestros pasajeros senior eligen relax de primer nivel. Ofrecé las imponentes navegaciones en catamarán como Isla Victoria o Puerto Blest, donde los senderos son pasarelas impecables y confortables sin desniveles rigurosos. Complementá con paseos terrestres de contemplación paisajística.'
  }
];
