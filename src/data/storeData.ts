import { Product, StoreReview, TikTokVideo } from '../types';

export const STORE_INFO = {
  name: "Leslie Store",
  tagline: "Streetwear & Ropa Urbana Exclusiva",
  subtitle: "Drops Exclusivos, Camisetas Oversize, Conjuntos & Accesorios",
  phone: "7194 9843",
  phoneFormatted: "+506 7194 9843",
  whatsappUrl: "https://wa.me/50671949843",
  sinpePhone: "7194-9843",
  sinpeHolder: "Leslie Store / Puntarenas",
  address: "Frente al CTP de Puntarenas, El Roble, Provincia de Puntarenas, El Progreso, 60108, Costa Rica",
  shortAddress: "Frente al CTP de Puntarenas, El Roble",
  plusCode: "X7H9+4J El Roble, Provincia de Puntarenas",
  mapsUrl: "https://maps.google.com/?q=Leslie+Store+El+Roble+Puntarenas",
  wazeUrl: "https://waze.com/ul?q=CTP+Puntarenas+El+Roble",
  tiktokHandle: "@lesliestore08",
  tiktokUrl: "https://www.tiktok.com/@lesliestore08",
  instagramHandle: "@lesliestore08",
  instagramUrl: "https://www.instagram.com/lesliestore08",
  rating: 5.0,
  reviewsCount: 28,
  googleRating: "5,0 (2 reseñas)",
  followersTikTok: "9.7K+",
  likesTikTok: "36.3K+",
  schedule: {
    weekdays: "Lunes a Sábado: 9:00 AM – 7:00 PM",
    sunday: "Domingo: 10:00 AM – 5:00 PM",
    openingHour: 9,
    closingHour: 19
  },
  shippingOptions: [
    {
      id: 'tienda',
      name: 'Retiro en Tienda (Gratis)',
      description: 'Recoge tu pedido en El Roble, frente al CTP de Puntarenas.',
      costCRC: 0,
      time: 'Listo en 30 minutos'
    },
    {
      id: 'express_ptas',
      name: 'Envío Express Puntarenas / El Roble',
      description: 'Entrega rápida a domicilio en El Roble, Chacarita, Barranca y Centro.',
      costCRC: 2000,
      time: 'Mismo día (1-3 horas)'
    },
    {
      id: 'correos_cr',
      name: 'Correos de Costa Rica (Todo el país)',
      description: 'Envío seguro con número de guía a cualquier provincia de Costa Rica.',
      costCRC: 3000,
      time: '24 a 48 horas hábiles'
    },
    {
      id: 'encomienda',
      name: 'Encomienda de Autobús (GAM / Provincias)',
      description: 'Envío por Empresarios Unidos, Tralapa, Alfaro, Pulmitan o Caribeños.',
      costCRC: 2500,
      time: 'Entrega el mismo día según ruta'
    }
  ]
};

export const STORE_BRANDS = [
  { name: "Amiri", logo: "AMIRI" },
  { name: "Leslie Store", logo: "LESLIE STORE" },
  { name: "Clemont", logo: "CLEMONT" },
  { name: "Rough Play", logo: "ROUGH PLAY" },
  { name: "Majestik", logo: "MAJESTIK" },
  { name: "Rhude", logo: "RHUDE" },
  { name: "Hellstar", logo: "HELLSTAR" },
  { name: "Gallery Dept", logo: "GALLERY DEPT." },
  { name: "Off-White", logo: "OFF-WHITE" },
  { name: "Burberry", logo: "BURBERRY" },
  { name: "Moschino", logo: "MOSCHINO" },
  { name: "Dolce & Gabbana", logo: "DOLCE & GABBANA" }
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Camiseta Oversize 'Neon Face' Red Trim",
    brand: "Majestik",
    category: "camisetas",
    priceCRC: 18500,
    priceUSD: 36,
    originalPriceCRC: 22000,
    image: "/images/neon-face.webp",
    galleryImages: ["/images/neon-face.webp"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro / Rojo"],
    description: "Camiseta oversize negra con gran gráfico de rostro futurista en tonos cian y violeta, acabado distressed y ribetes rojos en mangas y ruedo.",
    features: [
      "Corte oversize / boxy",
      "Gráfico frontal de gran formato",
      "Ribetes rojos de contraste",
      "Estética streetwear futurista"
    ],
    tag: "Nuevo Drop",
    inStock: true,
    stockCount: 4,
    rating: 5.0,
    reviewsCount: 14,
    isFeatured: true,
    isViral: true,
    isNew: true
  },
  {
    id: "prod-2",
    name: "Camiseta Oversize 'Battle Wounds' Blue Skull",
    brand: "Rough Play",
    category: "camisetas",
    priceCRC: 19500,
    priceUSD: 38,
    originalPriceCRC: 24000,
    image: "/images/white-skull.webp",
    galleryImages: ["/images/white-skull.webp"],
    sizes: ["M", "L", "XL"],
    colors: ["Blanco Heavy"],
    description: "Camiseta blanca pesada con diseño frontal 'Band Aid for the Battle Wounds' con calavera oscura y rayos láser rojos de alto contraste. Incluye parche en manga.",
    features: [
      "Estampado frontal y en mangas",
      "Cuello reforzado 3cm anti-deformación",
      "Streetwear Drop Limitado",
      "Tacto suave y transpirable"
    ],
    tag: "Drop Exclusivo 💀",
    inStock: true,
    stockCount: 3,
    rating: 5.0,
    reviewsCount: 9,
    isFeatured: true,
    isNew: true
  },
  {
    id: "prod-3",
    name: "Camiseta Oversize 'Purple Manga'",
    brand: "Majestik",
    category: "camisetas",
    priceCRC: 18900,
    priceUSD: 37,
    image: "/images/purple-anime.webp",
    galleryImages: ["/images/purple-anime.webp"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro / Morado"],
    description: "Camiseta oversize negra con ilustración manga de alto contraste en morado, blanco y crema, con tipografía gótica y composición gráfica de gran formato.",
    features: [
      "Ilustración manga frontal",
      "Paleta morado y blanco",
      "Corte oversize relajado",
      "Diseño gráfico de alto impacto"
    ],
    tag: "Edición Manga",
    inStock: true,
    stockCount: 5,
    rating: 5.0,
    reviewsCount: 11,
    isFeatured: true
  },
  {
    id: "prod-4",
    name: "Conjunto Hoodie Cream + Short 1977",
    brand: "Leslie Store",
    category: "conjuntos",
    priceCRC: 29500,
    priceUSD: 58,
    originalPriceCRC: 35000,
    image: "/images/hoodie-1977.webp",
    galleryImages: ["/images/hoodie-1977.webp"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Crema / Azul Marino"],
    description: "Conjunto urbano con hoodie crema Leslie Store y short azul marino 1977. Un look cómodo, limpio y fácil de combinar con gorra o tenis.",
    features: [
      "Hoodie crema de fit relajado",
      "Short deportivo 1977",
      "Cordones ajustables",
      "Conjunto casual streetwear"
    ],
    tag: "Outfit Completo",
    inStock: true,
    stockCount: 6,
    rating: 5.0,
    reviewsCount: 18,
    isFeatured: true,
    isViral: true
  },
  {
    id: "prod-5",
    name: "Tenis Chunky Crystal Beige",
    brand: "Leslie Store",
    category: "calzado",
    priceCRC: 16500,
    priceUSD: 32,
    originalPriceCRC: 19000,
    image: "/images/sneaker.webp",
    galleryImages: ["/images/sneaker.webp"],
    sizes: ["37", "38", "39", "40", "41", "42", "43"],
    colors: ["Beige / Cristal"],
    description: "Tenis chunky en tono beige con acabado brillante tipo cristal, paneles superpuestos y suela robusta para un look streetwear premium.",
    features: [
      "Silueta chunky",
      "Detalles brillantes tipo cristal",
      "Suela de alto volumen",
      "Acabado beige metálico"
    ],
    tag: "Calzado Destacado",
    inStock: true,
    stockCount: 5,
    rating: 5.0,
    reviewsCount: 8,
    isFeatured: true
  },
  {
    id: "prod-6",
    name: "Camiseta 'Rough Play' Distressed Graphic",
    brand: "Rough Play",
    category: "camisetas",
    priceCRC: 26000,
    priceUSD: 51,
    originalPriceCRC: 32000,
    image: "/images/rough-play.webp",
    galleryImages: ["/images/rough-play.webp"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro Vintage / Rojo / Verde"],
    description: "Camiseta negra oversize con gráfico Rough Play de estética distressed, letras rojas y verdes y composición urbana de inspiración racing.",
    features: [
      "Gráfico Rough Play frontal",
      "Acabado vintage distressed",
      "Corte oversize",
      "Paleta rojo, verde y negro"
    ],
    tag: "Rough Play Drop",
    inStock: true,
    stockCount: 4,
    rating: 5.0,
    reviewsCount: 12,
    isFeatured: true
  },
  {
    id: "prod-7",
    name: "Gorra Black Stars Red/Silver",
    brand: "Majestik",
    category: "gorras",
    priceCRC: 12500,
    priceUSD: 24,
    image: "/images/cap-stars.webp",
    galleryImages: ["/images/cap-stars.webp"],
    sizes: ["Ajustable (Snapback)"],
    colors: ["Negro / Rojo / Plata"],
    description: "Gorra negra de visera curva con bordados gráficos blancos y rojos y aplicaciones laterales de estrellas en plata y rojo.",
    features: [
      "Bordado frontal gráfico",
      "Parches de estrellas laterales",
      "Visera curva",
      "Talla ajustable"
    ],
    tag: "Gorra Destacada",
    inStock: true,
    stockCount: 8,
    rating: 5.0,
    reviewsCount: 15,
    isFeatured: true
  },
  {
    id: "prod-8",
    name: "Combo Leslie Store Cream 1977 + Gorra",
    brand: "Leslie Store Pack",
    category: "combos",
    priceCRC: 39900,
    priceUSD: 78,
    originalPriceCRC: 47500,
    image: "/images/hoodie-1977.webp",
    galleryImages: ["/images/hoodie-1977.webp"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Combo Personalizado"],
    description: "Arma tu outfit urbano completo: 1 Camiseta Oversize a elección + 1 Short Streetwear (Rhude o Clemont) + 1 Gorra Trucker 3D + Sticker oficial del Lobo Leslie Store. ¡Ahorra más de ₡7,500!",
    features: [
      "Outfit completo listo para salir",
      "Descuento especial por paquete",
      "Eliges los modelos que más te gusten",
      "Incluye stickers exclusivos Leslie Store"
    ],
    tag: "Ahorro Especial ⭐",
    inStock: true,
    stockCount: 10,
    rating: 5.0,
    reviewsCount: 22,
    isFeatured: true,
    isViral: true
  },
  {
    id: "prod-9",
    name: "Camiseta Oversize 'DUAA' Retro Car",
    brand: "Amiri",
    category: "camisetas",
    priceCRC: 18500,
    priceUSD: 36,
    image: "/images/duaa.webp",
    galleryImages: ["/images/duaa.webp"],
    sizes: ["M", "L", "XL"],
    colors: ["Crema"],
    description: "Camiseta oversize color crema con gráfico retro DUAA, paisaje al atardecer y automóvil clásico rojo en una composición de inspiración vintage.",
    features: [
      "Base crema vintage",
      "Gráfico retro multicolor",
      "Automóvil clásico ilustrado",
      "Corte oversize"
    ],
    tag: "Retro Drop",
    inStock: true,
    stockCount: 4,
    rating: 5.0,
    reviewsCount: 6
  },
  {
    id: "prod-10",
    name: "Camiseta Graphic Neon Face Black",
    brand: "Leslie Store",
    category: "camisetas",
    priceCRC: 19500,
    priceUSD: 38,
    image: "/images/neon-face.webp",
    galleryImages: ["/images/neon-face.webp"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro / Rojo"],
    description: "Camiseta negra gráfica con rostro futurista en cian y violeta, detalles tipo spray y ribetes rojos para un acabado urbano de alto contraste.",
    features: [
      "Gráfico neón de gran formato",
      "Ribetes rojos",
      "Corte relajado",
      "Look urbano nocturno"
    ],
    tag: "Street Graphic",
    inStock: true,
    stockCount: 5,
    rating: 5.0,
    reviewsCount: 7
  },
  {
    id: "prod-11",
    name: "Gorra AMIRI Embroidered Black",
    brand: "Amiri",
    category: "gorras",
    priceCRC: 12500,
    priceUSD: 24,
    image: "/images/amiri-cap.webp",
    galleryImages: ["/images/amiri-cap.webp"],
    sizes: ["Ajustable"],
    colors: ["Negro / Blanco"],
    description: "Gorra negra de visera plana con bordado AMIRI en blanco y parches laterales multicolor, fotografiada en la estética real de boutique de Leslie Store.",
    features: [
      "Bordado frontal en relieve",
      "Parches laterales decorativos",
      "Visera plana",
      "Talla ajustable"
    ],
    tag: "Accesorio Premium",
    inStock: true,
    stockCount: 6,
    rating: 5.0,
    reviewsCount: 9
  },
  {
    id: "prod-12",
    name: "Camiseta White Skull Laser Edition",
    brand: "Hellstar",
    category: "camisetas",
    priceCRC: 18900,
    priceUSD: 37,
    image: "/images/white-skull.webp",
    galleryImages: ["/images/white-skull.webp"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blanco / Azul"],
    description: "Camiseta blanca oversize con calavera azul de gran formato y rayos rojos desde los ojos, con estética gráfica agresiva y contemporánea.",
    features: [
      "Gráfico calavera azul",
      "Detalles láser rojos",
      "Corte oversize",
      "Impresión frontal de gran formato"
    ],
    tag: "Skull Edition",
    inStock: true,
    stockCount: 4,
    rating: 5.0,
    reviewsCount: 10
  }
];

export const STORE_REVIEWS: StoreReview[] = [
  {
    id: "rev-1",
    author: "Aaron González Gutiérrez",
    rating: 5,
    date: "Hace 5 meses",
    comment: "Excelente atención y la mejor ropa streetwear de todo Puntarenas. Los estilos son únicos y la calidad 10/10. Muy fácil de llegar frente al CTP de El Roble.",
    verified: true,
    source: "Google Maps"
  },
  {
    id: "rev-2",
    author: "Allen Valenciano",
    rating: 5,
    date: "Hace 5 meses",
    comment: "Súper recomendado, la ropa está a otro nivel. Las camisetas oversize y los conjuntos Clemont están brutales. Atención rápida por WhatsApp y entrega inmediata.",
    verified: true,
    source: "Google Maps"
  },
  {
    id: "rev-3",
    author: "Kendall F. (Puntarenas)",
    rating: 5,
    date: "Hace 2 semanas",
    comment: "La mejor tienda de ropa de la zona sin duda. Pedí por WhatsApp y en menos de una hora me lo llevaron por express. La tela de las camisetas es pesada y los detalles de strass no se caen.",
    verified: true,
    source: "TikTok"
  },
  {
    id: "rev-4",
    author: "Bryan Salazar M.",
    rating: 5,
    date: "Hace 1 mes",
    comment: "Los jeans rotos con bandana y los shorts Rhude están impecables. Pagué por SINPE y me enviaron número de guía por Correos de CR al toque.",
    verified: true,
    source: "Google Maps"
  }
];

export const TIKTOK_VIDEOS: TikTokVideo[] = [
  {
    id: "tt-1",
    title: "Llegó el nuevo DROP de camisetas Oversize y Conjuntos Clemont 🔥",
    views: "146.7K",
    likes: "18.2K",
    thumbnail: "/images/neon-face.webp",
    url: "https://www.tiktok.com/@lesliestore08",
    tag: "Viral",
    duration: "0:28"
  },
  {
    id: "tt-2",
    title: "Streetwear exclusivo en Puntarenas frente al CTP de El Roble 🐺",
    views: "132.7K",
    likes: "15.4K",
    thumbnail: "/images/white-skull.webp",
    url: "https://www.tiktok.com/@lesliestore08",
    tag: "Anclado",
    duration: "0:35"
  },
  {
    id: "tt-3",
    title: "¿Cómo llegar a Leslie Store? Guía rápida desde la carretera principal 📍",
    views: "81.5K",
    likes: "9.8K",
    thumbnail: "/images/rough-play.webp",
    url: "https://www.tiktok.com/@lesliestore08",
    tag: "Ubicación",
    duration: "0:42"
  },
  {
    id: "tt-4",
    title: "Combos de Camiseta + Short + Gorra disponibles para envío a todo CR 🇨🇷",
    views: "54.2K",
    likes: "6.7K",
    thumbnail: "/images/hoodie-1977.webp",
    url: "https://www.tiktok.com/@lesliestore08",
    tag: "Promoción",
    duration: "0:25"
  }
];

export const FAQ_ITEMS = [
  {
    q: "¿Cómo realizo un pedido por WhatsApp?",
    a: "Puedes seleccionar tus prendas favoritas en nuestra web, elegir tu talla y hacer clic en 'Hacer Pedido por WhatsApp'. Se abrirá un chat directo con nuestro número oficial (7194-9843) con el resumen exacto de tu pedido y total."
  },
  {
    q: "¿Cuáles son los métodos de pago disponibles?",
    a: "Aceptamos SINPE Móvil al número 7194-9843 a nombre de Leslie Store, pago en efectivo al retirar en tienda o contra entrega express en Puntarenas, y transferencias bancarias (BAC, Banco Nacional, BCR)."
  },
  {
    q: "¿Hacen envíos a todo Costa Rica?",
    a: "¡Sí! Realizamos envíos a todo el país a través de Correos de Costa Rica (tarifa fija de ₡3,000 con número de seguimiento en 24-48 horas) y encomiendas de autobuses directas desde Puntarenas."
  },
  {
    q: "¿Dónde están ubicados exactamente?",
    a: "Estamos ubicados en El Roble de Puntarenas, exactamente frente al CTP (Colegio Técnico Profesional) de Puntarenas. Nuestro letrero con el logo del Lobo te dará la bienvenida."
  },
  {
    q: "¿Tienen cambios de talla?",
    a: "Sí, si la prenda no te queda de la manera deseada, dispones de 7 días naturales para realizar cambio de talla presentando la prenda en perfecto estado con sus etiquetas originales."
  }
];
