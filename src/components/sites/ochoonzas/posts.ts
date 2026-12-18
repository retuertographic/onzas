import { asset } from "./asset";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export interface PostOrder {
  label: string;
  category: string;
  product?: string;
}

export interface Post {
  slug: string;
  title: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  category: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  body: Block[];
  gallery?: { src: string; alt: string }[];
  orders?: PostOrder[];
}

const img = (file: string) => asset(`/sites/ochoonzas/blog/${file}`);

// Todos los artículos, del más reciente al más antiguo (incluidos los programados).
const allPosts: Post[] = [
  // --- Publicación quincenal programada (diciembre 2026 – abril 2027) ---
  {
    slug: "fruta-congelada-batidos-y-postres",
    title: "Fruta congelada: batidos y postres sin pelar ni cortar",
    date: "2027-04-17",
    category: "Congelados",
    excerpt:
      "Fresa, arándanos, moras, frambuesas, piña, papaya, mango y melón, listos para la batidora. Sacas lo que vas a usar y el resto sigue en el congelador.",
    cover: img("fruta-congelada.jpg"),
    coverAlt: "Frutos rojos congelados",
    body: [
      { type: "p", text: "La fruta congelada es de esas cosas que, cuando la pruebas, ya no sueltas. Viene limpia y cortada, y sacas solo la que vas a usar." },
      { type: "h2", text: "La que tienes en la tienda" },
      { type: "ul", items: ["Fresa, arándanos, moras y frambuesas.", "Piña, papaya y mango.", "Melón."] },
      { type: "h2", text: "Ideas para usarla" },
      {
        type: "ul",
        items: [
          "Batido: un puñado de fruta, leche o yogur y a la batidora. Al estar congelada, sale fresquito sin hielo.",
          "Postre rápido: frutos rojos por encima de un yogur o un helado.",
          "Para repostería: bizcochos, tartas y coberturas.",
        ],
      },
      { type: "p", text: "Pásate por la tienda o pídela por WhatsApp y te la tenemos preparada para recoger." },
      { type: "quote", text: "Congelado bien elegido, comida bien resuelta." },
    ],
    orders: [{ label: "Pedir fruta congelada", category: "fruta (congelados)" }],
  },
  {
    slug: "pollo-y-pavo-entero-o-en-piezas",
    title: "Pollo y pavo, entero o en piezas: como te venga mejor",
    date: "2027-04-02",
    category: "Del mostrador a tu cocina",
    excerpt:
      "Pechuga, muslo, jamoncito, alas, solomillos, hígados y mollejas. Te decimos qué pieza va mejor para el horno, la plancha o el caldo.",
    cover: img("pollo-pavo.jpg"),
    coverAlt: "Piezas de pollo crudo",
    body: [
      { type: "p", text: "El pollo es lo que más sale del mostrador, y con razón: rinde, gusta a todo el mundo y se hace de mil maneras. El truco es elegir bien la pieza." },
      { type: "h2", text: "Pollo" },
      {
        type: "ul",
        items: [
          "Entero: para el horno del domingo.",
          "Pechuga y solomillos: a la plancha, empanados o en tiras.",
          "Muslo y jamoncito: jugosos al horno o en guiso.",
          "Alas: para picar, al horno o fritas.",
          "Hígados y mollejas: para quien sabe lo que se pide.",
        ],
      },
      { type: "h2", text: "Pavo" },
      { type: "p", text: "Entero, pechuga, jamoncito o alas. La pechuga de pavo es una carne magra y muy agradecida a la plancha." },
      { type: "p", text: "Si lo quieres en filetes, troceado o deshuesado, dínoslo y te lo dejamos listo." },
    ],
    orders: [
      { label: "Pedir pollo", category: "pollo (frescos)" },
      { label: "Pedir pavo", category: "pavo (congelados)" },
    ],
  },
  {
    slug: "semana-santa-bacalao-y-pescado",
    title: "Semana Santa: bacalao y pescado para toda la semana",
    date: "2027-03-18",
    category: "Temporada",
    excerpt:
      "Bacalao, merluza, salmón, cantarero, sardinas o calamar: en Semana Santa el pescado manda en la mesa. Encárgalo con tiempo y te lo tenemos preparado.",
    cover: img("semana-santa-bacalao.jpg"),
    coverAlt: "Filete de pescado blanco con sal gruesa",
    body: [
      { type: "p", text: "En Semana Santa muchas casas cambian la carne por el pescado. Si es tu caso, en la tienda tienes de dónde elegir." },
      { type: "h2", text: "Lo que tienes en el congelador" },
      {
        type: "ul",
        items: [
          "Bacalao, merluza, salmón, tilapia y fogonero, en piezas.",
          "Cantarero, sardinas, caballas, abadejo, corvina y perca, enteros.",
          "Pota, potón, calamar, pulpo y choco.",
          "Y de precocinado: merluza empanada, rabas, calamares y buñuelos.",
        ],
      },
      { type: "h2", text: "Encárgalo con tiempo" },
      { type: "p", text: "Esa semana hay más movimiento. Escríbenos por WhatsApp qué quieres y para qué día, y lo recoges sin colas en la tienda de Los Realejos." },
    ],
    orders: [
      { label: "Pedir bacalao", category: "pescado en piezas (congelados)", product: "bacalao" },
      { label: "Pedir pescado", category: "pescado (congelados)" },
    ],
  },
  {
    slug: "vaca-plancha-horno-o-guiso",
    title: "Vaca: qué pedir para la plancha, el horno o el guiso",
    date: "2027-03-03",
    category: "Del mostrador a tu cocina",
    excerpt:
      "Entrecot, solomillo, aguja, espaldilla, falda, rabo, nalga o cuadril. Cada corte tiene su plato; dinos cuál es el tuyo y te lo cortamos.",
    cover: img("vaca-cortes.jpg"),
    coverAlt: "Filete de vaca crudo sobre papel de carnicería",
    body: [
      { type: "p", text: "Con la vaca, acertar con el corte es medio plato. Esta es la guía rápida que te damos en el mostrador." },
      { type: "h2", text: "Para la plancha y la brasa" },
      { type: "p", text: "Entrecot, solomillo y cuadril. Dinos el grosor que te gusta y te lo cortamos al momento." },
      { type: "h2", text: "Para el horno" },
      { type: "p", text: "Nalga o una buena pieza entera, para asados y para el redondo de toda la vida." },
      { type: "h2", text: "Para guisos y caldos" },
      { type: "p", text: "Aguja, espaldilla, falda y rabo: piezas que necesitan su tiempo y te lo devuelven en sabor." },
      { type: "p", text: "La carne fresca es producto local; la refrigerada la traemos de los mejores productores de Sudamérica." },
      { type: "quote", text: "Dinos el peso y el corte, y te lo dejamos listo." },
    ],
    orders: [{ label: "Pedir vaca", category: "vaca (frescos)" }],
  },
  {
    slug: "pescado-en-piezas-raciones-listas",
    title: "Pescado en piezas: raciones listas para la sartén",
    date: "2027-02-16",
    category: "Congelados",
    excerpt:
      "Merluza, bacalao, salmón, tilapia y fogonero, sin espinas que pelear ni escamas que limpiar. Sacas las raciones que necesitas y listo.",
    cover: img("pescado-en-piezas.jpg"),
    coverAlt: "Pieza de salmón crudo con limón",
    body: [
      { type: "p", text: "El pescado en piezas es la forma más fácil de comer pescado entre semana: viene limpio, en raciones y ultracongelado, así que conserva su sabor y su textura." },
      { type: "h2", text: "Las piezas que tienes" },
      { type: "ul", items: ["Merluza.", "Bacalao.", "Salmón.", "Tilapia.", "Fogonero."] },
      { type: "h2", text: "Cómo sacarle partido" },
      {
        type: "ul",
        items: [
          "Descongela en la nevera, de víspera.",
          "A la plancha, al horno con unas papas o en salsa: todas funcionan.",
          "Si tienes negocio, te lo troceamos a la medida de tu carta: raciones exactas y menos merma.",
        ],
      },
    ],
    orders: [{ label: "Pedir pescado en piezas", category: "pescado en piezas (congelados)" }],
  },
  {
    slug: "carnaval-precocinados-para-picar",
    title: "Carnaval: precocinados para picar en casa",
    date: "2027-02-01",
    category: "Temporada",
    excerpt:
      "Croquetas, rabas, calamares, nuggets, pollo frito o buñuelos: del congelador a la freidora y a la mesa, para cuando la fiesta es en casa.",
    cover: img("carnaval-precocinados.jpg"),
    coverAlt: "Bandeja de rabas, langostinos rebozados, croquetas y papas para picar",
    body: [
      { type: "p", text: "Llega el Carnaval y con él las reuniones en casa. Para esos días, los precocinados te salvan: los tienes listos en minutos y gustan a todos." },
      { type: "h2", text: "Del mar" },
      { type: "ul", items: ["Rabas.", "Calamares.", "Merluza empanada.", "Buñuelos."] },
      { type: "h2", text: "De la tierra" },
      { type: "ul", items: ["Croquetas.", "Nuggets y pollo frito.", "Crocantes de queso.", "Pizzas, papas y panes."] },
      { type: "p", text: "Y si sois muchos, llévate la caja entera, que tiene descuento. ¿Solo unos pocos? También te los ponemos por unidad." },
    ],
    orders: [
      { label: "Pedir precocinados del mar", category: "precocinados del mar (congelados)" },
      { label: "Pedir precocinados de la tierra", category: "precocinados de la tierra (congelados)" },
    ],
  },
  {
    slug: "cerdo-que-corte-para-cada-plato",
    title: "Cerdo: qué corte para cada plato",
    date: "2027-01-16",
    category: "Del mostrador a tu cocina",
    excerpt:
      "Costillar, chuletas de aguja, paleta, codillo, papada, bacon, solomillo, lomo, bondiola y falda. Te contamos para qué va cada uno.",
    cover: img("cerdo-cortes.jpg"),
    coverAlt: "Chuletas de cerdo crudas",
    body: [
      { type: "p", text: "El cerdo es de las carnes que más juego dan en la cocina. Estos son los cortes que tienes en el mostrador y para qué los recomendamos." },
      {
        type: "ul",
        items: [
          "Costillar: para la brasa o el horno. Tú pones la brasa, nosotros lo dejamos listo.",
          "Chuletas y chuletas de aguja: a la plancha, rápidas y sabrosas.",
          "Solomillo y lomo: para filetes, asados o rellenos.",
          "Bondiola y paleta: para piezas al horno con su tiempo.",
          "Jamón codillo: al horno, despacio.",
          "Papada, bacon/panceta y falda: para dar sabor a guisos y potajes, o para la plancha.",
        ],
      },
      { type: "p", text: "¿No sabes cuál coger? Dinos qué vas a cocinar y para cuántos, y te aconsejamos." },
    ],
    orders: [{ label: "Pedir cerdo", category: "cerdo (frescos)" }],
  },
  {
    slug: "cuesta-de-enero-comer-bien",
    title: "Cuesta de enero: comer bien sin pagar de más",
    date: "2027-01-02",
    category: "Así trabajamos",
    excerpt:
      "Después de las fiestas, toca cuidar el bolsillo sin renunciar a la buena mesa. Por caja, por pieza o por unidad: llévate justo lo que vas a usar.",
    cover: img("cuesta-de-enero.jpg"),
    coverAlt: "Guiso casero de judías y papas",
    body: [
      { type: "p", text: "Enero se hace largo. La buena noticia es que comer bien no tiene por qué ser caro si compras con cabeza." },
      { type: "h2", text: "Tres ideas para la cuesta" },
      {
        type: "ul",
        items: [
          "Compra solo lo que vas a usar: te lo vendemos por caja, por pieza o por unidad.",
          "Si gastas mucho de algo, llévate la caja entera: tiene descuento.",
          "Ten el congelador de tu parte: pescado en piezas, verdura y precocinados para los días sin tiempo.",
        ],
      },
      { type: "h2", text: "Piezas que rinden" },
      { type: "p", text: "Pollo entero, aguja, falda o costillar dan para varias comidas y para un buen caldo. Pregúntanos y te decimos cómo sacarles partido." },
      { type: "quote", text: "Lo bueno, a precio de barrio." },
    ],
    orders: [{ label: "Hacer un pedido", category: "compra de la semana" }],
  },
  {
    slug: "nochevieja-marisco-con-tiempo",
    title: "Nochevieja: tu marisco, encargado con tiempo",
    date: "2026-12-18",
    category: "Temporada",
    excerpt:
      "Langostinos salvajes, gambas, cigalas, nécoras, almejas o mejillones para despedir el año. Encárgalo ahora y lo recoges sin colas.",
    cover: img("nochevieja-marisco.jpg"),
    coverAlt: "Langostinos cocidos con limón",
    body: [
      { type: "p", text: "La última semana del año, el marisco vuela. Si lo quieres para Nochevieja, mejor encargarlo ahora." },
      { type: "h2", text: "Langostinos salvajes" },
      {
        type: "ul",
        items: [
          "N.º 1, a 22,98: los más grandes.",
          "N.º 2, a 21,98: para el aperitivo, a la plancha o cocidos.",
          "N.º 3, a 18,98: el de mejor precio.",
        ],
      },
      { type: "h2", text: "Y el resto del marisco" },
      { type: "p", text: "Gambas, cigalas, langosta, bogavante, nécoras, buey, navajas, mejillones, almejas, coquinas y zamburiñas." },
      { type: "h2", text: "Cómo encargarlo" },
      { type: "p", text: "Escríbenos por WhatsApp qué quieres, cuánto y para qué día. Te lo apartamos y lo recoges en la tienda de Los Realejos, de lunes a sábado de 9:00 a 20:30." },
      { type: "quote", text: "Tú pones la mesa; lo demás, déjanoslo a nosotros." },
    ],
    orders: [
      { label: "Encargar langostinos", category: "langostino salvaje de Nochevieja" },
      { label: "Encargar marisco", category: "marisco para Nochevieja" },
    ],
  },
  {
    slug: "langostinos-salvajes-navidad",
    title: "Ya están aquí los langostinos salvajes de Navidad",
    date: "2026-11-25",
    category: "Navidad",
    excerpt:
      "Tres calibres para elegir: N.º 1 a 22,98, N.º 2 a 21,98 y N.º 3 a 18,98. Pásate por Los Realejos y elige los tuyos antes de que vuelen.",
    cover: img("langostinos-navidad.jpg"),
    coverAlt: "Caja de langostinos salvajes congelados en la tienda de Ocho Onzas",
    body: [
      { type: "p", text: "Ya están en la tienda los langostinos salvajes de estas Navidades. Llegan en caja, bien colocados y listos para que elijas el calibre que mejor le va a tu mesa." },
      { type: "h2", text: "Elige tu calibre" },
      {
        type: "ul",
        items: [
          "N.º 1, a 22,98: los más grandes. Piezas que hablan por sí solas, para que la cena de Nochebuena luzca desde el primer plato.",
          "N.º 2, a 21,98: para el aperitivo. A la plancha o cocidos, el entrante de las fiestas ya está resuelto.",
          "N.º 3, a 18,98: el de mejor precio. Langostino salvaje para todas las mesas. Lo bueno, a precio de barrio.",
        ],
      },
      { type: "p", text: "¿No sabes cuál coger? Pregúntanos en la tienda y te decimos cuál le va mejor a tu menú y cuánto necesitas según los que seáis en la mesa." },
      { type: "h2", text: "En diciembre el marisco vuela" },
      { type: "p", text: "Si los quieres para Nochebuena o Nochevieja, encárgalos con tiempo. Dinos por WhatsApp qué calibre y cuántas cajas quieres, te los apartamos y los recoges sin colas en la tienda." },
      { type: "quote", text: "C. la Zamora, 12 · Los Realejos. De lunes a sábado, de 9:00 a 20:30. WhatsApp 629 52 92 20." },
    ],
    gallery: [
      { src: img("langostinos/01-ya-han-llegado.jpg"), alt: "Langostinos salvajes para estas Navidades: N.º 1 a 22,98, N.º 2 a 21,98 y N.º 3 a 18,98" },
      { src: img("langostinos/02-calibre-n1.jpg"), alt: "Langostino salvaje N.º 1, el calibre más grande, a 22,98" },
      { src: img("langostinos/03-calibre-n2.jpg"), alt: "Langostino salvaje N.º 2, para la mesa de Navidad, a 21,98" },
      { src: img("langostinos/04-calibre-n3.jpg"), alt: "Langostino salvaje N.º 3, lo bueno a precio de barrio, a 18,98" },
      { src: img("langostinos/05-elige-tu-calibre.jpg"), alt: "Elige tu calibre de langostino salvaje" },
      { src: img("langostinos/06-encarga-con-tiempo.jpg"), alt: "Encárgalos con tiempo y te los apartamos" },
    ],
    orders: [
      { label: "Pedir N.º 1", category: "langostino salvaje de Navidad", product: "calibre N.º 1" },
      { label: "Pedir N.º 2", category: "langostino salvaje de Navidad", product: "calibre N.º 2" },
      { label: "Pedir N.º 3", category: "langostino salvaje de Navidad", product: "calibre N.º 3" },
    ],
  },
  {
    slug: "encarga-tu-marisco-de-navidad",
    title: "La cena de Nochebuena empieza aquí: encarga tu marisco con tiempo",
    date: "2026-11-20",
    category: "Navidad",
    excerpt:
      "Gambas, langostinos, cigalas, langosta, bogavante y mucho más. Encarga con tiempo y te lo tenemos apartado para que lo recojas sin colas.",
    cover: img("marisco-navidad.jpg"),
    coverAlt: "Marisco preparado para una mesa de Navidad",
    body: [
      { type: "p", text: "Cada año pasa lo mismo: llega la última semana de diciembre y todo el mundo quiere marisco a la vez. Si lo encargas antes, te ahorras la carrera y te aseguras lo que quieres." },
      { type: "h2", text: "Lo que tienes en el mostrador" },
      {
        type: "ul",
        items: [
          "Gambas, langostinos y cigalas, para el aperitivo o la plancha.",
          "Langosta y bogavante, para la cena grande.",
          "Nécoras y buey, para quien disfruta pelando.",
          "Navajas, mejillones, almejas, coquinas y zamburiñas, para los entrantes y el arroz.",
        ],
      },
      { type: "h2", text: "Cómo encargarlo" },
      { type: "p", text: "Escríbenos por WhatsApp al 629 52 92 20: dinos qué quieres, cuánto y para qué día. Te lo apartamos y lo recoges en la tienda de Los Realejos, de lunes a sábado de 9:00 a 20:30." },
      { type: "quote", text: "Tú pones la mesa; lo demás, déjanoslo a nosotros." },
    ],
    orders: [{ label: "Encargar marisco", category: "marisco para Navidad" }],
  },
  {
    slug: "pota-poton-calamar-pulpo-choco",
    title: "Pota, potón, calamar, pulpo y choco: cuál elegir para cada plato",
    date: "2026-11-17",
    category: "Del mostrador a tu cocina",
    excerpt:
      "No es lo mismo un guiso que una plancha. Te contamos para qué va mejor cada cefalópodo que tienes en la tienda.",
    cover: img("cefalopodos.jpg"),
    coverAlt: "Calamares frescos en un plato",
    body: [
      { type: "p", text: "En la tienda tenemos cinco cefalópodos congelados y cada uno tiene su sitio en la cocina. Si dudas, pregúntanos y te decimos cuál le va a tu plato." },
      {
        type: "ul",
        items: [
          "Calamar: el clásico. En anillas, rebozado o a la plancha, siempre funciona.",
          "Pota y potón: más carnosos y de buen precio. Perfectos para guisos, arroces y salsas con tiempo de cocción.",
          "Pulpo: cocido, con unas papas y un buen aceite, no necesita mucho más.",
          "Choco: tierno a la plancha y muy agradecido en guisos y arroces.",
        ],
      },
      { type: "h2", text: "Un truco del mostrador" },
      { type: "p", text: "Descongélalos despacio, en la nevera y de víspera. Así mantienen mejor la textura y no sueltan tanta agua en la sartén." },
    ],
    orders: [{ label: "Pedir cefalópodos", category: "cefalópodos (congelados)" }],
  },
  {
    slug: "pedidos-por-whatsapp",
    title: "Haz tu pedido por WhatsApp desde la web",
    date: "2026-11-13",
    category: "Noticias",
    excerpt:
      "Cada producto y cada categoría de la web tiene ahora su botón de pedido. Lo pulsas, se abre WhatsApp con el mensaje ya escrito y solo tienes que decirnos cuánto quieres.",
    cover: img("pedidos-por-whatsapp.jpg"),
    coverAlt: "Mano escribiendo un mensaje en el móvil",
    body: [
      { type: "p", text: "Ya puedes hacernos el pedido sin llamar y sin esperar. En la página de productos, cada pieza y cada familia tienen un botón verde de WhatsApp." },
      { type: "h2", text: "Cómo funciona" },
      {
        type: "ul",
        items: [
          "Busca el producto o la categoría que quieres y pulsa «Pedir».",
          "Se abre WhatsApp con el mensaje ya escrito: qué producto es y de qué categoría.",
          "Completa la cantidad, el corte o la preparación y si lo recoges en tienda.",
          "Envíalo. Te lo preparamos y te avisamos cuando esté listo.",
        ],
      },
      { type: "p", text: "Y si no sabes muy bien qué quieres, usa la burbuja verde que tienes siempre abajo a la derecha: «¿Qué te ponemos?». Escríbenos y te aconsejamos." },
      { type: "quote", text: "WhatsApp 629 52 92 20. Recogida en la tienda de Los Realejos, de lunes a sábado de 9:00 a 20:30." },
    ],
  },
  {
    slug: "producto-local",
    title: "Lo de aquí: huevos, pan, bollería y carne fresca de producto local",
    date: "2026-11-10",
    category: "Producto local",
    excerpt:
      "Hay cosas que se compran cerca. Por eso los huevos, el pan, la bollería y la carne fresca que vendemos son siempre de producto local.",
    cover: img("producto-local.jpg"),
    coverAlt: "Huevos frescos y pan",
    body: [
      { type: "p", text: "En Ocho Onzas lo tenemos claro: los huevos, el pan, la bollería y la carne fresca son siempre de producto local. Es lo que más se nota en la mesa del día a día." },
      { type: "h2", text: "Carne fresca de aquí" },
      { type: "p", text: "La carne fresca es producto local. La refrigerada la traemos de los mejores productores de Sudamérica, para que tengas donde elegir según el plato y el bolsillo." },
      { type: "h2", text: "Para el desayuno y la merienda" },
      { type: "p", text: "Huevos, pan y bollería de aquí, para que no tengas que ir a otro sitio. Pásate por la tienda y llévate lo de la semana de una vez." },
      { type: "quote", text: "Comprar lo de aquí es comer mejor." },
    ],
  },
  {
    slug: "reparto-hosteleria",
    title: "¿Tienes bar, restaurante o guachinche? Te lo llevamos al local",
    date: "2026-11-06",
    category: "Hostelería",
    excerpt:
      "Repartimos a negocios por el norte, de Buenavista a Santa Cruz, los martes y viernes, a partir de 50 €. Con tarifa de negocio y cortes a tu medida.",
    cover: img("reparto-hosteleria.jpg"),
    coverAlt: "Cocina profesional de un restaurante",
    body: [
      { type: "p", text: "Si tienes un negocio de hostelería, no hace falta que bajes a la tienda. Te preparamos el pedido y te lo llevamos al local." },
      { type: "h2", text: "Cómo es el reparto" },
      {
        type: "ul",
        items: [
          "Solo para empresas y hostelería.",
          "Zona: norte de Tenerife, de Buenavista a Santa Cruz.",
          "Días: martes y viernes. Jueves y sábados, para algunos clientes, según la ruta.",
          "A partir de 50 €.",
        ],
      },
      { type: "h2", text: "Lo que te ofrecemos" },
      { type: "p", text: "Tarifa de negocio, descuento si te llevas la caja entera y cortes a la medida de tu carta: dinos el peso y la ración y te lo dejamos listo." },
      { type: "quote", text: "Cuéntanos tu carta y te preparamos propuesta." },
    ],
    orders: [{ label: "Pedir propuesta para mi negocio", category: "pedido para hostelería" }],
  },
  {
    slug: "por-caja-por-pieza-o-por-unidad",
    title: "Por caja, por pieza o por unidad: llévate lo que necesitas",
    date: "2026-11-03",
    category: "Así trabajamos",
    excerpt:
      "¿40 croquetas o solo las de la cena? Vendemos al por mayor y al por menor, y si te llevas la caja entera, tiene descuento.",
    cover: img("por-caja-o-por-unidad.jpg"),
    coverAlt: "Croquetas en una bandeja",
    body: [
      { type: "p", text: "En la tienda no te obligamos a llevarte más de lo que vas a usar. Puedes comprar por caja, por pieza o por unidad." },
      { type: "h2", text: "Un ejemplo" },
      { type: "p", text: "Si quieres 40 croquetas de pollo para una celebración, te las preparamos. Y si solo quieres las de la cena de hoy, también." },
      { type: "h2", text: "Al por mayor y al por menor" },
      {
        type: "ul",
        items: [
          "Si tienes un negocio, tienes tarifa de negocio, más ajustada.",
          "Si te llevas la caja entera, tiene descuento.",
          "Y si vienes a por lo de casa, te ponemos justo lo que necesitas.",
        ],
      },
      { type: "quote", text: "Comer bien no debería ser un lujo." },
    ],
    orders: [{ label: "Hacer un pedido", category: "productos por caja o por unidad" }],
  },
  {
    slug: "chistorra-cena-10-minutos",
    title: "¿Cena en 10 minutos? Chistorra, sartén y listo",
    date: "2026-10-27",
    category: "Recetas",
    excerpt:
      "Sartén sin aceite, fuego medio y vuelta y vuelta. Con pan y unas papas, cena resuelta.",
    cover: img("chistorra-10-minutos.jpg"),
    coverAlt: "Sartén con chorizo, huevos y papas",
    body: [
      { type: "p", text: "Hay noches en las que no apetece complicarse. Para esas, la chistorra fresca es una aliada." },
      { type: "h2", text: "Cómo hacerla" },
      {
        type: "ul",
        items: [
          "Pon la sartén a fuego medio, sin aceite: la chistorra suelta su propia grasa.",
          "Échala entera o en trozos y dale vuelta y vuelta hasta que esté dorada.",
          "Sácala sobre papel de cocina un momento.",
          "Sírvela con pan y unas papas. Cena resuelta.",
        ],
      },
      { type: "p", text: "La tienes fresca en la tienda, junto a las salchichas, los chorizos parrilleros y las morcillas." },
    ],
    orders: [{ label: "Pedir chistorra", category: "embutidos (frescos)", product: "chistorras" }],
  },
  {
    slug: "una-sola-tienda-los-realejos",
    title: "Ahora, una sola tienda: te esperamos en Los Realejos",
    date: "2026-10-20",
    category: "Noticias",
    excerpt:
      "A mediados de octubre traspasamos el puesto del Mercado Municipal del Puerto de la Cruz. Desde ahora nos encuentras en C. la Zamora, 12.",
    cover: img("una-sola-tienda.jpg"),
    coverAlt: "Mostrador de carnicería con cortes de carne",
    body: [
      { type: "p", text: "A mediados de octubre traspasamos los puestos 16 y 17 del Mercado Municipal del Puerto de la Cruz. Queremos dar las gracias a todos los que nos habéis comprado allí." },
      { type: "h2", text: "Dónde encontrarnos" },
      {
        type: "ul",
        items: [
          "Tienda de Los Realejos: C. la Zamora, 12, 38419 Los Realejos.",
          "Horario: de lunes a sábado, de 9:00 a 20:30. Domingo cerrado.",
          "Teléfono: 922 346 145. WhatsApp: 629 52 92 20.",
        ],
      },
      { type: "p", text: "Si venías al mercado, aquí tienes lo mismo y más: carnicería, congelados, conservas, bebidas y licores en una sola tienda. Y si quieres, encárgalo por WhatsApp y lo recoges sin colas." },
      { type: "quote", text: "Aquí te conocemos por tu nombre." },
    ],
  },
  {
    slug: "congelado-bien-elegido",
    title: "Congelado bien elegido, comida bien resuelta",
    date: "2026-10-13",
    category: "Congelados",
    excerpt:
      "Pescado, marisco, verdura, fruta y precocinados ultracongelados, para que conserven su sabor y su textura. Te contamos cómo sacarles partido.",
    cover: img("ultracongelado.jpg"),
    coverAlt: "Producto congelado",
    body: [
      { type: "p", text: "Todo lo que vendemos congelado está ultracongelado. Eso quiere decir que se congela muy rápido, y así mantiene las características propias del producto: su sabor, su textura y su aspecto." },
      { type: "h2", text: "Qué tienes en el congelador de la tienda" },
      {
        type: "ul",
        items: [
          "Pescado en piezas y entero: merluza, bacalao, salmón, cantarero, sardinas, caballas…",
          "Marisco y cefalópodos.",
          "Fruta y verdura, listas para batidos, postres y guarniciones.",
          "Precocinados del mar y de la tierra, para cuando no hay tiempo.",
        ],
      },
      { type: "h2", text: "Tres consejos de mostrador" },
      {
        type: "ul",
        items: [
          "Descongela en la nevera, de víspera, nunca a temperatura ambiente.",
          "Lo que ya has descongelado, no lo vuelvas a congelar.",
          "Los precocinados van directos del congelador a la sartén, el horno o la freidora.",
        ],
      },
    ],
    orders: [{ label: "Pedir congelados", category: "congelados" }],
  },
  {
    slug: "como-pedir-el-corte",
    title: "Para la plancha, el horno o la brasa: cómo pedir el corte",
    date: "2026-10-06",
    category: "Del mostrador a tu cocina",
    excerpt:
      "Dinos qué vas a cocinar y para cuántos, y te cortamos la pieza como la necesitas. Así sale bien a la primera.",
    cover: img("corte-a-tu-medida.jpg"),
    coverAlt: "Carnicero cortando carne en el mostrador",
    body: [
      { type: "p", text: "El mejor consejo que te podemos dar es sencillo: cuéntanos qué vas a hacer. Con eso, nosotros elegimos la pieza y el corte." },
      { type: "h2", text: "Lo que nos ayuda saber" },
      {
        type: "ul",
        items: [
          "Qué plato vas a preparar: plancha, horno, brasa, guiso o caldo.",
          "Para cuántas personas es.",
          "El grosor o el peso, si lo tienes claro.",
        ],
      },
      { type: "h2", text: "Algunas ideas" },
      {
        type: "ul",
        items: [
          "Entrecot o solomillo: para la plancha y la brasa. Dinos el grosor y te lo cortamos al momento.",
          "Costillar de cerdo: para la brasa del domingo. Tú pones la brasa, nosotros lo dejamos listo.",
          "Aguja, falda o rabo: para guisos y caldos con tiempo.",
          "Pollo entero o en piezas: como te venga mejor para el horno o la sartén.",
        ],
      },
      { type: "quote", text: "Dinos el peso y el corte, y te lo dejamos listo." },
    ],
    orders: [{ label: "Pedir carne fresca", category: "carne fresca" }],
  },
  {
    slug: "por-que-nos-llamamos-ocho-onzas",
    title: "¿Por qué nos llamamos Ocho Onzas?",
    date: "2026-10-01",
    category: "Nuestra historia",
    excerpt:
      "Antiguamente, 8 onzas de sal —unos 226 gramos— era el salario de los jornaleros. De ahí viene nuestro nombre.",
    cover: img("nombre-ocho-onzas.jpg"),
    coverAlt: "Sal gruesa",
    body: [
      { type: "p", text: "Mucha gente nos lo pregunta en el mostrador. La respuesta tiene que ver con la sal." },
      { type: "h2", text: "Ocho onzas de sal" },
      { type: "p", text: "Antiguamente, a los jornaleros se les pagaba con sal. Ocho onzas, unos 226 gramos, era el salario por su trabajo. Nos gustó la idea: lo justo por un trabajo bien hecho." },
      { type: "h2", text: "De 2014 a hoy" },
      { type: "p", text: "Ocho Onzas empezó hacia 2014 con la trayectoria de Ricardo Molini. Desde 2018 la lleva Manuel Molini, con la gestión renovada y la misma forma de tratar a la gente: con cercanía, con sinceridad y con buena relación calidad-precio." },
      { type: "quote", text: "Tu aliado en la mesa." },
    ],
  },
];

/** Fecha de hoy en Canarias (AAAA-MM-DD) en el momento de construir la web. */
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Atlantic/Canary" }).format(new Date());

/**
 * Artículos publicados: solo los que tienen fecha de hoy o anterior. Los programados se publican solos
 * cuando la tarea diaria de GitHub vuelve a construir la web. SHOW_SCHEDULED=1 los muestra todos para revisarlos.
 */
export const posts = process.env.SHOW_SCHEDULED ? allPosts : allPosts.filter((p) => p.date <= today);

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T12:00:00Z`),
  );
