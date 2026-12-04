// Catálogo de ejemplo. Editá, agregá o borrá productos y categorías libremente.
// `imagen` es opcional: si no ponés una foto en /public/productos y la referenciás
// acá, la tarjeta muestra un ícono de reemplazo con el color de la categoría.

export type Producto = {
  nombre: string;
  descripcion: string;
  precio?: string; // ej: "$3.200" — dejalo vacío si todavía no lo definiste
  imagen?: string; // ej: "/productos/pan-frances.jpg"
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
];
