// Catálogo de ejemplo. Editá, agregá o borrá productos y categorías libremente.
// `imagen` es opcional: si no ponés una foto en /public/productos y la referenciás
// acá, la tarjeta muestra un ícono de reemplazo con el color de la categoría.

export type Producto = {
  nombre: string;
  descripcion: string;
  precio?: string; // ej: "$3.200" — dejalo vacío si todavía no lo definiste
  imagen?: string; // ej: "/productos/pan-frances.jpg"
  ajuste?: "cover" | "contain"; // "contain" para fotos de envases/packaging sobre fondo blanco, que no deben recortarse
};

export type Categoria = {
  slug: string;
  nombre: string;
  icono: string;
  productos: Producto[];
};

export const categorias: Categoria[] = [
  {
    slug: "panificados",
    nombre: "Panificados",
    icono: "🥖",
    productos: [
      {
        nombre: "Pan francés",
        descripcion: "De corteza crocante, horneado varias veces al día.",
      },
      {
        nombre: "Pan lactal con semillas",
        descripcion: "Miga tierna con mix de semillas, ideal para sándwiches.",
        imagen: "/panlactal.jpeg",
      },
      {
        nombre: "Pan de papa con queso",
        descripcion: "Pan de papa tierno, relleno de queso y horneado al momento.",
        imagen: "/pandepapa.jpeg",
      },
      {
        nombre: "Pan de campo",
        descripcion: "Hogaza grande de miga densa, para toda la semana.",
      },
    ],
  },
  {
    slug: "facturas",
    nombre: "Facturas",
    icono: "🥐",
    productos: [
      {
        nombre: "Medialunas de manteca",
        descripcion: "Las clásicas, dulces y hojaldradas.",
      },
      {
        nombre: "Vigilantes",
        descripcion: "Hojaldre relleno de dulce de membrillo.",
      },
      {
        nombre: "Sacramentos",
        descripcion: "Rellenos de crema pastelera.",
      },
    ],
  },
  {
    slug: "tortas-y-pasteleria",
    nombre: "Tortas y pastelería",
    icono: "🍰",
    productos: [
      {
        nombre: "Torta de cumpleaños",
        descripcion: "A pedido, personalizada en tamaño y relleno.",
      },
      {
        nombre: "Lemon pie",
        descripcion: "Base de masa dulce, crema de limón y merengue.",
      },
      {
        nombre: "Budín de naranja",
        descripcion: "Esponjoso, con glaseado cítrico.",
      },
    ],
  },
  {
    slug: "salados",
    nombre: "Salados",
    icono: "🥟",
    productos: [
      {
        nombre: "Empanadas de carne",
        descripcion: "Masa casera, horneadas de a docena.",
      },
      {
        nombre: "Pizza al corte",
        descripcion: "Muzzarella abundante, disponible toda la tarde.",
      },
      {
        nombre: "Tarta de jamón y queso",
        descripcion: "Por porción o entera, para llevar.",
      },
    ],
  },
  {
    slug: "linea-envasada",
    nombre: "Línea envasada",
    icono: "📦",
    productos: [
      {
        nombre: "Grissines",
        descripcion: "Grisines clásicos, crocantes.",
        imagen: "/productos/grissines.png",
        ajuste: "contain",
      },
      {
        nombre: "Galletitas malteadas sabor queso",
        descripcion: "Galletitas saladas, doradas, sabor queso.",
        imagen: "/productos/galletitas-malteadas-queso.png",
        ajuste: "contain",
      },
      {
        nombre: "Pan de sándwich",
        descripcion: "Pan de miga blanco, en fetas, para sándwiches.",
        imagen: "/productos/pan-sandwich.png",
        ajuste: "contain",
      },
      {
        nombre: "Pan de sándwich salvado",
        descripcion: "Pan de sándwich integral, con salvado.",
        imagen: "/productos/pan-sandwich-salvado.png",
        ajuste: "contain",
      },
      {
        nombre: "Pre pizza",
        descripcion: "Bases de pre pizza, 2 unidades por paquete.",
        imagen: "/productos/pre-pizza.png",
        ajuste: "contain",
      },
      {
        nombre: "Pan para hamburguesas (sliders)",
        descripcion: "Pan con sésamo para hamburguesas chicas, 6 unidades.",
        imagen: "/productos/sliders.png",
        ajuste: "contain",
      },
      {
        nombre: "Tablitas",
        descripcion: "Tablitas crocantes tipo grisín, saborizadas.",
        imagen: "/productos/tablitas.png",
        ajuste: "contain",
      },
    ],
  },
];
