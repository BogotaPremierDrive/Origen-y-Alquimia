(function () {
  window.OYA = window.OYA || {};

  window.OYA.WHATSAPP_NUMBER = "573023191311";

  window.OYA.SCROLLY_STEPS = [
    {
      id: "olor",
      num: "01",
      kicker: "Experiencia de olor",
      icon: "👃",
      title: "Respira altura y cacao puro",
      copy: "Destapa los frascos en barra y siente el aroma real de finca, sin químicos.",
      chips: ["Jazmín y miel", "Tostión fresca", "Cacao Samaná"],
      image: "Gemini_Generated_Image_ (11).png",
      alt: "Aroma fresco de café de origen en extracción"
    },
    {
      id: "degustacion",
      num: "02",
      kicker: "Degustación sin filtro",
      icon: "☕",
      title: "Pruébalo sin culpas",
      copy: "Cafés tan dulces que no piden azúcar y cacao 100% orgánico sin añadidos.",
      chips: ["Cero azúcar", "Origen colombiano", "Cata en barra"],
      image: "cacao tradicional.png",
      alt: "Cacao orgánico sin azúcar y café Pico Diamante"
    },
    {
      id: "combos",
      num: "03",
      kicker: "Combos con chispa",
      icon: "🎁",
      title: "Llévate descuento en ritual completo",
      copy: "Arma tu combo con café, cacao, método favorito y cajas de madera pintadas a mano.",
      chips: ["Prensa / V60 / Moka", "Cajas pintadas a mano", "Regalo listo"],
      image: "assets/feria/prensa-cajas-pintadas.jpg",
      alt: "Prensa francesa, café de origen y cajas de madera pintadas a mano"
    }
  ];

  // 6 segmentos de la ruleta mezclando degustación, descuentos, experiencia de olor y sorpresa
  window.OYA.WHEEL_SEGMENTS = [
    {
      id: "shot-barra",
      shortLabel: "Shot en Barra",
      color: "#5C3A21",
      textColor: "#F5EFE6",
      badge: "Degustación en Vivo",
      title: "Shot de Degustación en Barra",
      desc: "Pasa por la barra y prueba gratis nuestro origen estrella del día recién extraído.",
      discountTag: "Shot de Degustación Gratis",
      image: "pico_diamante_v60_vertical.png"
    },
    {
      id: "off-15-combo",
      shortLabel: "15% OFF Combo",
      color: "#D4A359",
      textColor: "#2A1C14",
      badge: "Descuento en Combo",
      title: "15% OFF en Combo Café + Cacao",
      desc: "Combina cualquier café de especialidad con nuestro Cacao Orgánico de Samaná.",
      discountTag: "15% OFF Combo Café + Cacao",
      image: "Gemini_Generated_Image_ (9).png"
    },
    {
      id: "cata-aromas",
      shortLabel: "Cata Aromas",
      color: "#2E3B2D",
      textColor: "#F5EFE6",
      badge: "Experiencia de Olor",
      title: "Cata de Aromas: 3 Orígenes en Vivo",
      desc: "Adivina notas frutales, florales y achocolatadas junto a nuestro barista en el stand.",
      discountTag: "Cata Sensorial de 3 Orígenes",
      image: "assets/feria/trio-suarez-origenes.jpg"
    },
    {
      id: "prueba-cacao",
      shortLabel: "Cacao Puro",
      color: "#EBE1D1",
      textColor: "#2A1C14",
      badge: "Degustación Ancestral",
      title: "Prueba de Cacao Ancestral",
      desc: "Descubre el verdadero sabor del cacao 100% orgánico sin azúcar de Samaná, Caldas.",
      discountTag: "Degustación Cacao Samaná",
      image: "clavos y canela.jpeg"
    },
    {
      id: "off-10k-caja",
      shortLabel: "$10k Caja Arte",
      color: "#7B4B2A",
      textColor: "#F5EFE6",
      badge: "Bono Arte en Madera",
      title: "$10.000 OFF en Caja Pintada a Mano",
      desc: "Aplica este bono en nuestras cajas de madera pintadas a mano o kits de regalo.",
      discountTag: "$10.000 OFF en Caja Madera / Regalo",
      image: "tiempo para ser feliz.png"
    },
    {
      id: "guia-10-off",
      shortLabel: "Guía + 10% OFF",
      color: "#D4A359",
      textColor: "#2A1C14",
      badge: "Premio Sorpresa",
      title: "Guía de Preparación + 10% OFF",
      desc: "Recibe nuestra guía rápida para tu método y 10% OFF en tu primera compra hoy.",
      discountTag: "Guía + 10% OFF 1ra Compra",
      image: "assets/feria/estacion-filo-bonito-v60.jpg"
    }
  ];

  // Catálogo Express con última lista de precios oficial + métodos + cajas pintadas a mano
  window.OYA.CATALOG = [
    {
      id: "pico-diamante",
      name: "Café Pico Diamante",
      category: "cafes",
      catLabel: "Café · Cucutilla",
      spark: "Jazmín silvestre, miel y chocolate cítrico.",
      image: "pico diamante.jpg",
      variants: [
        { label: "250 g", price: 30000 },
        { label: "500 g", price: 54500 }
      ]
    },
    {
      id: "koko-eunice",
      name: "Koko Cafeto La Eunice",
      category: "cafes",
      catLabel: "Café · Valle",
      spark: "Miel de caña, cacao y cero pasilla.",
      image: "koko caicedonia.png",
      variants: [
        { label: "500 g", price: 45000 }
      ]
    },
    {
      id: "filo-bonito",
      name: "Filo Bonito Borbón Rosado",
      category: "cafes",
      catLabel: "Café · Quindío",
      spark: "Melocotón, lulo dulce y jazmín blanco.",
      image: "20261015_112824.jpg_20261027231348.jpg",
      variants: [
        { label: "340 g", price: 57000 },
        { label: "500 g", price: 75000 }
      ]
    },
    {
      id: "suarez-geisha",
      name: "Café Suárez Geisha",
      category: "cafes",
      catLabel: "Café · Nariño",
      spark: "Floral de altura, bergamota y miel.",
      image: "geisha.jpg",
      variants: [
        { label: "250 g", price: 45000 }
      ]
    },
    {
      id: "suarez-wush",
      name: "Café Suárez Wush Wush",
      category: "cafes",
      catLabel: "Café · Tolima",
      spark: "Frutos del bosque y maracuyá dulce.",
      image: "wush wush.jpg",
      variants: [
        { label: "250 g", price: 54500 }
      ]
    },
    {
      id: "suarez-caturra",
      name: "Café Suárez Caturra",
      category: "cafes",
      catLabel: "Café · Nariño",
      spark: "Caramelo artesanal, nuez y chocolate.",
      image: "caturra.jpeg",
      variants: [
        { label: "250 g", price: 35000 }
      ]
    },
    {
      id: "kaphyk-1961",
      name: "Café Kaphyk 1961",
      category: "cafes",
      catLabel: "Café · Cauca",
      spark: "Panela dorada, caramelo y cuerpo suave.",
      image: "kaphyk 1961.jpeg",
      variants: [
        { label: "500 g", price: 35000 }
      ]
    },
    {
      id: "crossmi",
      name: "Café Crossmi",
      category: "cafes",
      catLabel: "Café · Intenso",
      spark: "Chocolate negro, almendra y carácter.",
      image: "crossmi.jpeg",
      variants: [
        { label: "250 g", price: 39500 }
      ]
    },
    {
      id: "brunnet",
      name: "Café Brunnet",
      category: "cafes",
      catLabel: "Café · Suave",
      spark: "Avellanas, vainilla y cuerpo sedoso.",
      image: "brunnet.jpeg",
      variants: [
        { label: "250 g", price: 39500 }
      ]
    },
    {
      id: "cacao-tradicional",
      name: "Cacao Orgánico Tradicional",
      category: "cacao",
      catLabel: "Cacao · 100% Puro",
      spark: "Sin azúcar ni aditivos. Puro grano de Samaná.",
      image: "cacao tradicional.png",
      variants: [
        { label: "500 g", price: 35000 }
      ]
    },
    {
      id: "cacao-clavos",
      name: "Cacao Clavos y Canela",
      category: "cacao",
      catLabel: "Cacao · Especiado",
      spark: "Sin azúcar, molido con canela y clavo real.",
      image: "clavos y canela.jpeg",
      variants: [
        { label: "500 g", price: 37000 }
      ]
    },
    {
      id: "termo-correa",
      name: "Termo Viajero con Correa",
      category: "termos",
      catLabel: "Termo · Con Correa",
      spark: "Acero térmico acabado mate con correa de mano y tapa hermética.",
      image: "termos/ahora_estos_termos_2d5e3011_2K.jpg",
      variants: [
        { label: "Crema", price: 45000 },
        { label: "Azul Gris", price: 45000 },
        { label: "Malva", price: 45000 },
        { label: "Verde Bosque", price: 45000 },
        { label: "Negro Mate", price: 45000 }
      ]
    },
    {
      id: "termo-manija",
      name: "Termo Térmico con Manija",
      category: "termos",
      catLabel: "Termo · Con Manija",
      spark: "Diseño ergonómico bicolor con asa lateral y boquilla segura.",
      image: "termos/ahora_con_esta_foto_a9d3eaa3_2K.jpg",
      variants: [
        { label: "Caramelo & Crema", price: 40000 },
        { label: "Negro & Crema", price: 40000 },
        { label: "Rosa & Menta", price: 40000 }
      ]
    },
    {
      id: "termo-pequeno",
      name: "Termo Térmico Pequeño",
      category: "termos",
      catLabel: "Termo · Compacto",
      spark: "Formato ligero doble pared para llevar tu café siempre caliente.",
      image: "termos/y_estos_7acd9f12_2K.jpg",
      variants: [
        { label: "Crema", price: 30000 },
        { label: "Blanco", price: 30000 },
        { label: "Lila", price: 30000 },
        { label: "Verde Oliva", price: 30000 },
        { label: "Azul Noche", price: 30000 }
      ]
    },
    {
      id: "termo-grande-negro",
      name: "Termo Grande Negro",
      category: "termos",
      catLabel: "Termo · Gran Capacidad",
      spark: "Acero térmico negro mate de alta capacidad con asa superior.",
      image: "termos/Productos_en_plano_general_108852e0_2K.jpg",
      variants: [
        { label: "Negro Mate Con Asa", price: 50000 }
      ]
    },
    {
      id: "pocillos-navidenos-x4",
      name: "Set Pocillos Navideños x4",
      category: "termos",
      catLabel: "Pocillos · Base Inox",
      spark: "4 pocillos apilables en cerámica + torre de acero inoxidable.",
      image: "termos/pocillos-navidenos-x4.jpg",
      variants: [
        { label: "Set x4 + Base", price: 75000 }
      ]
    },
    {
      id: "caja-tiempo-feliz",
      name: "Caja Pintada 'Tiempo Feliz'",
      category: "cajas",
      catLabel: "Caja Pintada + Café",
      spark: "Caja en madera pintada a mano + 2 orígenes.",
      image: "tiempo para ser feliz.png",
      variants: [
        { label: "Kit Completo", price: 115000 }
      ]
    },
    {
      id: "caja-toche-ancestral",
      name: "Cofre Pintado Alquimia",
      category: "cajas",
      catLabel: "Caja Pintada + Cacao",
      spark: "Arte a mano + Pico Diamante + Cacao Samaná.",
      image: "Gemini_Generated_Image_ (12).png",
      variants: [
        { label: "Cofre + Café + Cacao", price: 125000 }
      ]
    },
    {
      id: "estacion-v60",
      name: "Estación Barista + V60",
      category: "metodos",
      catLabel: "Método + Repisa",
      spark: "Repisa en madera, V60, vasos térmicos y café.",
      image: "assets/feria/estacion-filo-bonito-madera.jpg",
      variants: [
        { label: "Estación V60", price: 295000 }
      ]
    },
    {
      id: "estacion-molino",
      name: "Estación Filtrado + Molino",
      category: "metodos",
      catLabel: "Método + Molino",
      spark: "Repisa madera, dripper inox, molino y café.",
      image: "assets/feria/estacion-koko-eunice.jpg",
      variants: [
        { label: "Set Pro", price: 295000 }
      ]
    },
    {
      id: "kit-barista-casa",
      name: "Kit Barista en Casa",
      category: "metodos",
      catLabel: "Métodos · Dual",
      spark: "Chemex + Prensa Francesa + 2 cafés de finca.",
      image: "kitmetodosy cafes.png",
      variants: [
        { label: "Kit Dual", price: 240000 }
      ]
    },
    {
      id: "kit-master-barista",
      name: "Master Barista Station",
      category: "cajas",
      catLabel: "Estación Master",
      spark: "Repisa cedro + 3 métodos + 4 orígenes + cacao.",
      image: "Kit Master Barista Station.png",
      variants: [
        { label: "Full Station", price: 690000 }
      ]
    },
    {
      id: "combo-prensa-cajas",
      name: "Ritual Prensa & Arte Madera",
      category: "cajas",
      catLabel: "Combo Feria",
      spark: "Prensa, 2 vasos doble pared, café y cuadro.",
      image: "assets/feria/prensa-cajas-pintadas.jpg",
      variants: [
        { label: "Combo Feria", price: 145000 }
      ]
    }
  ];
})();
