/* =========================================================
   MATEATE — todo lo que cambia está acá.
   Productos y precios tomados del catálogo de JULIO (PDF).
   Fotos: assets/productos/<id>-1.webp, -2.webp… (tools/fotos.py)
   ========================================================= */

const TIENDA = {
  nombre: "Mateate",
  whatsapp: "5492664260881",   // 266 426-0881
  instagram: "mateatesl",
  ciudad: "San Luis",
  cinta: [
    "Pedidos por WhatsApp",
    "Mates, termos, bombillas y materos",
    "Seguinos en Instagram: @mateatesl",
  ],
  // Cartel junto al título del catálogo (vacío = sin cartel)
  avisoPrecios: "Precios sujetos a cambio. Confirmamos stock por WhatsApp.",
  // Tres productos que se muestran en el bloque "¿es para regalar?"
  regalo: ["imperial-cintillo", "set-messi-plus", "termera"],
};

/* portada = producto cuya primera foto ilustra la categoría */
const CATEGORIAS = [
  { id: "mates", nombre: "Mates", portada: "imperial-cintillo" },
  { id: "bombillas", nombre: "Bombillas", portada: "bombillon-premium" },
  { id: "termos", nombre: "Termos", portada: "romania" },
  { id: "botellas", nombre: "Botellas térmicas", portada: "botella-710" },
  { id: "vasos", nombre: "Vasos térmicos", portada: "vaso-300" },
  { id: "materos", nombre: "Mochilas y materos", portada: "mochila-matelasse" },
  { id: "yerba", nombre: "Yerba y latas", portada: "latas-estampadas" },
  { id: "sets", nombre: "Sets y combos", portada: "set-messi-plus" },
  { id: "accesorios", nombre: "Accesorios", portada: "tapa-viento" },
];

/* variantes: { nombre, color (muestra redonda), precio (si cambia), foto (n.º de foto) }
   sinStock: true → se muestra pero se consulta por WhatsApp */
const PRODUCTOS = [
  // ---------- MATES ----------
  {
    id: "imperial-cintillo", cat: "mates", destacado: true,
    nombre: "Mate imperial cintillo cincelado",
    desc: "Realizado de alpaca con virola lisa de acero inoxidable.",
    precio: 45000,
  },
  {
    id: "imperial-virola", cat: "mates", destacado: true,
    nombre: "Mate imperial premium virola cincelada",
    desc: "Realizado de alpaca con virola y cintillo cincelado, color marrón.",
    precio: 55000,
  },
  {
    id: "imperial-base", cat: "mates", destacado: true,
    nombre: "Mate imperial premium con base",
    desc: "Realizado de alpaca, con cintillo y base cincelada y virola lisa de acero inoxidable.",
    precio: 60000,
  },
  {
    id: "torpedo", cat: "mates",
    nombre: "Mate torpedo",
    desc: "Cuero vaqueta con virola de alpaca cincelada.",
    precio: 50000,
    variantes: [{ nombre: "Negro", color: "#1f1c1a" }, { nombre: "Marrón", color: "#6b3f24" }],
  },
  {
    id: "torpedo-base", cat: "mates",
    nombre: "Mate torpedo + base",
    desc: "Repujado completo, labrado, con base canasta.",
    precio: 55000,
    variantes: [{ nombre: "Negro", color: "#1f1c1a" }, { nombre: "Marrón", color: "#6b3f24" }],
  },
  {
    id: "camionero", cat: "mates",
    nombre: "Mate camionero",
    desc: "Repujado completo con base canasta.",
    precio: 50000,
    variantes: [{ nombre: "Negro", color: "#1f1c1a", foto: 1 }, { nombre: "Marrón", color: "#6b3f24", foto: 2 }],
  },
  {
    id: "ranchero", cat: "mates",
    nombre: "Mate ranchero",
    desc: "Mate artesanal hecho en algarrobo, pintado, con cruz en metal. Blanco y negro.",
    precio: 55000,
  },
  {
    id: "ceramica", cat: "mates",
    nombre: "Mate de cerámica",
    desc: "100% cerámica, con base externa de madera. Incluye bombilla.",
    precio: 25000,
    variantes: [
      { nombre: "Rosa", color: "#e7c9cf", foto: 1 },
      { nombre: "Negro", color: "#1f1c1a", foto: 2 },
      { nombre: "Verde", color: "#5d7a5a" },
    ],
  },
  {
    id: "madera", cat: "mates",
    nombre: "Mate de madera cintillo cincelado",
    desc: "Elaborado de madera, con cintillo cincelado y virola lisa de acero inoxidable.",
    precio: 25000,
  },
  {
    id: "acero", cat: "mates",
    nombre: "Mate de acero",
    desc: "Mate de acero inoxidable, disponible solo en color negro.",
    precio: 15000,
  },

  // ---------- BOMBILLAS ----------
  {
    id: "bombillon-premium", cat: "bombillas", destacado: true,
    nombre: "Bombillón premium",
    desc: "Elaborado 100% de alpaca, con cuerpo cincelado y apliques de bronce. Elegí el modelo.",
    precio: 40000,
    variantes: [
      { nombre: "Modelo 1", precio: 45000, foto: 1 },
      { nombre: "Modelo 2", precio: 45000, foto: 2 },
      { nombre: "Modelo 3", precio: 40000, foto: 3 },
      { nombre: "Modelo 4", precio: 45000, foto: 4 },
      { nombre: "Modelo 5", precio: 40000, foto: 5 },
    ],
  },
  {
    id: "bombillon", cat: "bombillas",
    nombre: "Bombillón de alpaca",
    desc: "Elaborado 100% de alpaca, con cuerpo cincelado.",
    precio: 20000,
  },
  {
    id: "pico-loro", cat: "bombillas",
    nombre: "Bombilla pico de loro",
    desc: "Bombilla pico de loro torneada, 100% acero inoxidable.",
    precio: 14000,
  },

  // ---------- TERMOS ----------
  {
    id: "romania", cat: "termos", destacado: true,
    nombre: "Termo Romania 1,2 L",
    desc: "Termo de 1,2 L con pico cebador.",
    precio: 53000,
    variantes: [
      { nombre: "Negro", color: "#1f1c1a" },
      { nombre: "Verde", color: "#4f7a64" },
      { nombre: "Rosa", color: "#efc6c4" },
    ],
  },
  {
    id: "autocebante", cat: "termos",
    nombre: "Termo autocebante",
    desc: "Termo 2 en 1: tiene pico cebador y además es autocebante, con filtro y bombilla. Ideal para viajes, trabajo o estudio. Consultá colores disponibles.",
    precio: 39000,
    variantes: [{ nombre: "500 ml", precio: 39000 }, { nombre: "750 ml", precio: 45000 }],
  },
  {
    id: "media-manija", cat: "termos",
    nombre: "Termo media manija 1 L",
    desc: "Termo de 1 L con tapa y pico cebador.",
    precio: 26000,
    variantes: [{ nombre: "Negro", color: "#1f1c1a" }, { nombre: "Acero", color: "#c9cccd" }],
  },
  {
    id: "termo-750", cat: "termos",
    nombre: "Termo 750 ml",
    desc: "Termo de 750 ml con tapa y pico cebador.",
    precio: 28000,
    variantes: [{ nombre: "Negro", color: "#1f1c1a" }, { nombre: "Fucsia", color: "#d63b8a" }],
  },
  {
    id: "termo-bala-1l", cat: "termos",
    nombre: "Termo bala 1 L",
    desc: "Termo de 1 L en acero inoxidable, con tapa y pico cebador.",
    precio: 22500,
  },
  {
    id: "termo-bala-500", cat: "termos", sinStock: true,
    nombre: "Termo bala 500 ml",
    desc: "Termo de 500 ml con tapa y pico cebador.",
    precio: 0,
    variantes: [{ nombre: "Negro", color: "#1f1c1a" }, { nombre: "Acero", color: "#c9cccd" }],
  },
  {
    id: "termo-engomado", cat: "termos", sinStock: true,
    nombre: "Termo engomado 1 L",
    desc: "Acero inoxidable con exterior engomado. Su tapa también se usa como mate: 2 en 1 para llevar a cualquier lado.",
    precio: 0,
  },

  // ---------- BOTELLAS ----------
  {
    id: "botella-710", cat: "botellas",
    nombre: "Botella térmica 710 ml",
    desc: "Doble pico: bombilla integrada y pico tradicional. Para bebidas frías o calientes.",
    precio: 32000,
    variantes: [{ nombre: "Verde musgo", color: "#9fb5a2", foto: 1 }, { nombre: "Beige", color: "#ece6da", foto: 2 }],
  },
  {
    id: "botella-800", cat: "botellas",
    nombre: "Botella térmica 800 ml",
    desc: "Acero inoxidable.",
    precio: 32000,
  },
  {
    id: "botella-manija", cat: "botellas",
    nombre: "Botella con manija 1 L",
    desc: "Acero inoxidable, para frío o calor. Color negro.",
    precio: 35000,
  },
  {
    id: "botella-750", cat: "botellas",
    nombre: "Botella térmica 750 ml",
    desc: "Acero inoxidable. Color negro.",
    precio: 30000,
  },
  {
    id: "botella-termo", cat: "botellas",
    nombre: "Botella termo",
    desc: "Acero inoxidable, para frío o calor. Color negro.",
    precio: 27000,
  },
  {
    id: "botella-termica", cat: "botellas",
    nombre: "Botella térmica",
    desc: "Acero inoxidable.",
    precio: 25000,
    variantes: [{ nombre: "Negro", color: "#1f1c1a" }, { nombre: "Plateada", color: "#c9cccd" }],
  },
  {
    id: "botella-engomada", cat: "botellas",
    nombre: "Botella engomada 500 ml",
    desc: "Acero inoxidable, para frío o calor. Color gris.",
    precio: 25000,
  },

  // ---------- VASOS ----------
  {
    id: "vaso-300", cat: "vasos",
    nombre: "Vaso térmico 300 ml",
    desc: "Acero inoxidable con cinta decorativa.",
    precio: 30000,
    variantes: [
      { nombre: "Beige", color: "#e6dcc8", foto: 1 },
      { nombre: "Verde", color: "#9aab6c", foto: 2 },
      { nombre: "Gris", color: "#a5b0b5", foto: 3 },
    ],
  },
  {
    id: "vaso-350", cat: "vasos",
    nombre: "Vaso térmico 350 ml con temperatura",
    desc: "Acero inoxidable, negro, con lector de temperatura en la tapa y cinta decorativa.",
    precio: 32000,
  },
  {
    id: "vaso-doble-500", cat: "vasos",
    nombre: "Vaso doble tapa 500 ml",
    desc: "Acero inoxidable.",
    precio: 28000,
    variantes: [{ nombre: "Negro", color: "#1f1c1a" }, { nombre: "Crema", color: "#ece3cf" }],
  },
  {
    id: "vaso-negro", cat: "vasos",
    nombre: "Vaso doble tapa negro",
    desc: "Acero inoxidable, color negro.",
    precio: 26000,
  },
  {
    id: "vaso-750", cat: "vasos",
    nombre: "Vaso doble tapa 750 ml",
    desc: "Acero inoxidable, con sorbete.",
    precio: 33000,
    variantes: [{ nombre: "Crema", color: "#ece3cf", foto: 1 }, { nombre: "Celeste", color: "#b9d3df", foto: 2 }],
  },
  {
    id: "vaso-900", cat: "vasos",
    nombre: "Vaso doble tapa 900 ml",
    desc: "Acero inoxidable, con manija.",
    precio: 35000,
  },

  // ---------- MOCHILAS Y MATEROS ----------
  {
    id: "mochila-matelasse", cat: "materos", destacado: true,
    nombre: "Mochila matera matelassé",
    desc: "Dos compartimientos: el principal muy espacioso, con divisiones para termo, yerbero, azucarero y mate. Bolsillo frontal y porta notebook acolchado atrás. Correa intercambiable.",
    precio: 75000,
    variantes: [
      { nombre: "Beige", color: "#d9d0bd", foto: 1 },
      { nombre: "Azul", color: "#2f4a78", foto: 2 },
      { nombre: "Fucsia", color: "#d23a76", foto: 3 },
    ],
  },
  {
    id: "mochila-pu", cat: "materos",
    nombre: "Mochila matera waterproof",
    desc: "PU engomado resistente al agua, interior forrado. Divisiones para termo y mate, sujetador de bombilla, porta notebook anti impacto, correas acolchadas y correa larga desmontable. Aprox. 42 × 30 × 15 cm.",
    precio: 75000,
    variantes: [
      { nombre: "Negro", color: "#1f1c1a", foto: 1 },
      { nombre: "Bordó", color: "#7c2846", foto: 2 },
      { nombre: "Verde", color: "#3f5a45" },
    ],
  },
  {
    id: "mochila-reflectiva", cat: "materos",
    nombre: "Mochila matera tres compartimientos",
    desc: "Tres compartimientos muy amplios (porta notebook y mate), laterales regulables, bolsillo en solapa y tira reflectiva frontal.",
    precio: 90000,
    variantes: [{ nombre: "Verde", color: "#4a5a4e", foto: 1 }, { nombre: "Magenta", color: "#b23a7c", foto: 2 }],
  },
  {
    id: "mochila-cordura", cat: "materos",
    nombre: "Mochila matera de cordura",
    desc: "Tela cordura bordada, con tapa y correa intercambiable. Gris y negro.",
    precio: 30000,
  },
  {
    id: "termera", cat: "materos", destacado: true,
    nombre: "Termera de cuero",
    desc: "Cuero de alta calidad, para llevar el termo de forma segura y cómoda. Marrón o negra.",
    precio: 65000,
    variantes: [{ nombre: "Calada", precio: 95000, foto: 1 }, { nombre: "Lisa", precio: 65000, foto: 2 }],
  },
  {
    id: "termera-premium", cat: "materos",
    nombre: "Termera premium",
    desc: "Negra combinada con crudo. Materiales de alta calidad, elegante y resistente.",
    precio: 100000,
  },
  {
    id: "cartera-suela", cat: "materos",
    nombre: "Cartera matera premium suela",
    desc: "Cartera matera de cuero, amplia y resistente, con espacio para mate, termo y accesorios. También sirve como cartera de todos los días.",
    precio: 100000,
  },
  {
    id: "cartera-natural", cat: "materos",
    nombre: "Cartera matera premium natural",
    desc: "Cartera matera de cuero, amplia y resistente, con espacio para mate, termo y accesorios. También sirve como cartera de todos los días.",
    precio: 80000,
  },
  {
    id: "canasto-cuero", cat: "materos",
    nombre: "Canasto matero de cuero",
    desc: "100% cuero vaqueta.",
    precio: 50000,
    variantes: [{ nombre: "Marrón", color: "#7a3a26", foto: 1 }, { nombre: "Negro", color: "#1f1c1a", foto: 2 }],
  },
  {
    id: "canasto-tela", cat: "materos",
    nombre: "Canasto matero de tela",
    desc: "Tela cordura.",
    precio: 60000,
    variantes: [{ nombre: "Verde", color: "#5a6b45" }, { nombre: "Negro", color: "#1f1c1a" }],
  },
  {
    id: "almohadon", cat: "materos",
    nombre: "Almohadón matero",
    desc: "Tres orificios para mate, termo y recipiente. Dos telas combinadas y cierre para sacar el relleno y lavarlo.",
    precio: 35000,
    variantes: [{ nombre: "Beige", color: "#e8dfcf", foto: 1 }, { nombre: "Negro", color: "#2b2a2a", foto: 2 }],
  },
  {
    id: "porta-mate", cat: "materos",
    nombre: "Porta mate de cuero",
    desc: "100% cuero, para llevar el mate a todos lados. También se engancha en la palanca de cambios del auto. Rojo.",
    precio: 20000,
  },

  // ---------- YERBA Y LATAS ----------
  {
    id: "yerba-centenaria", cat: "yerba",
    nombre: "Yerba Centenaria",
    desc: "Disponible en 500 g y 1 kg.",
    precio: 4800,
    variantes: [{ nombre: "500 g", precio: 4800 }, { nombre: "1 kg", precio: 9000 }],
  },
  {
    id: "yerba-pindare", cat: "yerba",
    nombre: "Yerba Pindaré",
    desc: "Disponible en 500 g y 1 kg.",
    precio: 5000,
    variantes: [{ nombre: "500 g", precio: 5000 }, { nombre: "1 kg", precio: 9600 }],
  },
  {
    id: "yerba-baldo", cat: "yerba",
    nombre: "Yerba Baldo",
    desc: "Disponible en 500 g y 1 kg.",
    precio: 8400,
    variantes: [{ nombre: "500 g", precio: 8400 }, { nombre: "1 kg", precio: 15000 }],
  },
  {
    id: "yerba-reiverde", cat: "yerba",
    nombre: "Yerba Rei Verde",
    desc: "Disponible en 500 g y 1 kg.",
    precio: 7500,
    variantes: [{ nombre: "500 g", precio: 7500 }, { nombre: "1 kg", precio: 14000 }],
  },
  {
    id: "latas-estampadas", cat: "yerba",
    nombre: "Lata yerbera estampada 1 kg",
    desc: "Capacidad de 1 kg, con detalles en dorado. Elegí el diseño.",
    precio: 12000,
    variantes: [
      { nombre: "Hojas negra", foto: 1 },
      { nombre: "Hojas blanca", foto: 2 },
      { nombre: "Geométrica negra", foto: 3 },
      { nombre: "Geométrica blanca", foto: 4 },
      { nombre: "Monstera negra", foto: 5 },
    ],
  },
  {
    id: "latas-chicas", cat: "yerba",
    nombre: "Latas yerbera y azucarera",
    desc: "Par de latas chicas: yerbera y azucarera.",
    precio: 10000,
    variantes: [
      { nombre: "Negras", precio: 12000, foto: 1 },
      { nombre: "Blancas", precio: 10000, foto: 2 },
      { nombre: "AFA", precio: 15000, foto: 3 },
    ],
  },
  {
    id: "yerbero", cat: "yerba",
    nombre: "Yerbero de cuero gamuzado",
    desc: "500 g en beige, negro y verde. 1/4 kg en beige, negro, suela y verde. Contanos el color en el pedido.",
    precio: 9000,
    variantes: [{ nombre: "500 g", precio: 12000 }, { nombre: "1/4 kg", precio: 9000 }],
  },

  // ---------- SETS Y COMBOS ----------
  {
    id: "set-messi-plus", cat: "sets", destacado: true,
    nombre: "Set Messi Plus",
    desc: "Latas, mate, bombilla y termo de 1 L de acero inoxidable grabados con la temática de la Selección, más almohadón matero. Set negro; almohadón negro o beige.",
    precio: 85000,
  },
  {
    id: "set-messi", cat: "sets",
    nombre: "Set Messi",
    desc: "Latas, mate, bombilla y termo de 1 L de acero inoxidable grabados con la temática de la Selección. Color negro.",
    precio: 55000,
  },
  {
    id: "set-afa", cat: "sets",
    nombre: "Set AFA 1 L",
    desc: "Mate y termo de acero inoxidable. Mismo termo, dos diseños de grabado para elegir.",
    precio: 45000,
    variantes: [{ nombre: "Diseño 1", foto: 1 }, { nombre: "Diseño 2", foto: 2 }],
  },
  {
    id: "set-mate-termo", cat: "sets",
    nombre: "Set mate y termo verde",
    desc: "Mate y termo de acero inoxidable, de excelente calidad. Disponible en verde.",
    precio: 50000,
  },
  {
    id: "combo-mateate", cat: "sets",
    nombre: "Combo Mateate",
    desc: "Yerbero, azucarero y porta mate de tela cordura, resistente y liviano, para llevar la yerba y el azúcar a cualquier lado.",
    precio: 25000,
  },

  // ---------- ACCESORIOS ----------
  {
    id: "tapa-viento", cat: "accesorios",
    nombre: "Tapa viento de alpaca",
    desc: "Con delicado diseño labrado. Protege la yerba del viento y ayuda a mantener la temperatura.",
    precio: 15000,
  },
  {
    id: "bombillero", cat: "accesorios",
    nombre: "Bombillero de cuero",
    desc: "Cuero gamuzado, compacto, para guardar y llevar la bombilla protegida y limpia.",
    precio: 4500,
    variantes: [
      { nombre: "Negro", color: "#1f1c1a", foto: 1 },
      { nombre: "Verde", color: "#4b5235", foto: 2 },
      { nombre: "Beige", color: "#d8c9a8" },
      { nombre: "Suela", color: "#9a6236" },
    ],
  },
];
