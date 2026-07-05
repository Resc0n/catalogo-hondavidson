export type Brand = "naikidas" | "hondavidson"

export type ColorVariant = {
  id: string
  name: string
  /** cor aproximada para o swatch (dot de seleção) */
  hex: string
  image: string
}

export type Spec = {
  label: string
  value: string
}

export type Product = {
  id: string
  slug: string
  brand: Brand
  name: string
  tagline: string
  category: string
  price: number
  description: string
  specs: Spec[]
  features: string[]
  colors: ColorVariant[]
}

export const brandInfo: Record<
  Brand,
  { name: string; label: string; slogan: string }
> = {
  naikidas: {
    name: "NAIKIDAS",
    label: "Tênis",
    slogan: "Move. Perform. Dominate.",
  },
  hondavidson: {
    name: "HONDAVIDSON",
    label: "Motocicletas",
    slogan: "Nenhum destino está longe demais.",
  },
}

function img(slug: string, colorId: string) {
  return `/images/products/${slug}-${colorId}.png`
}

export const products: Product[] = [
  // ---------------- NAIKIDAS ----------------
  {
    id: "street-one",
    slug: "street-one",
    brand: "naikidas",
    name: "Street One",
    tagline: "Todo mundo merece conforto.",
    category: "Casual / Dia a dia",
    price: 229,
    description:
      "O Naikidas Street One foi criado para o dia a dia. Leve, respirável e resistente, combina o melhor das tecnologias de amortecimento com um design moderno que se adapta a qualquer rotina.",
    specs: [
      { label: "Cabedal", value: "Mesh respirável + Knit Flex" },
      { label: "Entressola", value: "CloudFoam Lite + Air Cell" },
      { label: "Solado", value: "Borracha FlexGrip" },
      { label: "Palmilha", value: "Memory Foam" },
      { label: "Peso", value: "245 g" },
      { label: "Drop", value: "8 mm" },
    ],
    features: ["Air Cell", "FlexKnit", "Heel Support", "Memory Foam"],
    colors: [
      { id: "triple-black", name: "Triple Black", hex: "#121212", image: img("street-one", "triple-black") },
      { id: "white-ice", name: "White Ice", hex: "#e8e8e8", image: img("street-one", "white-ice") },
      { id: "black-orange", name: "Black Orange", hex: "#e8722c", image: img("street-one", "black-orange") },
      { id: "grey-steel", name: "Grey Steel", hex: "#8a8d91", image: img("street-one", "grey-steel") },
    ],
  },
  {
    id: "daily-pro",
    slug: "daily-pro",
    brand: "naikidas",
    name: "Daily Pro",
    tagline: "O tênis que faz tudo.",
    category: "Versátil / Treino",
    price: 289,
    description:
      "O Naikidas Daily Pro foi desenvolvido para entregar conforto, estilo e desempenho em todas as situações do seu dia. Versátil, moderno e tecnológico, é perfeito para quem não para.",
    specs: [
      { label: "Cabedal", value: "PrimeMesh respirável" },
      { label: "Entressola", value: "BoostFlex + Air Pocket" },
      { label: "Solado", value: "Borracha FlexGrip" },
      { label: "Palmilha", value: "Comfort+" },
      { label: "Peso", value: "265 g" },
      { label: "Drop", value: "8 mm" },
    ],
    features: ["Air Pocket", "Dynamic Fit", "Heel Lock", "BoostFlex"],
    colors: [
      { id: "triple-black", name: "Triple Black", hex: "#141414", image: img("daily-pro", "triple-black") },
      { id: "white-grey", name: "White Grey", hex: "#d9d9d9", image: img("daily-pro", "white-grey") },
      { id: "navy-blue", name: "Navy Blue", hex: "#22314f", image: img("daily-pro", "navy-blue") },
      { id: "grey-green", name: "Grey Green", hex: "#6f7a4d", image: img("daily-pro", "grey-green") },
    ],
  },
  {
    id: "velocity",
    slug: "velocity",
    brand: "naikidas",
    name: "Velocity",
    tagline: "Corra além dos seus limites.",
    category: "Corrida / Performance",
    price: 699,
    description:
      "O Naikidas Velocity combina o melhor da performance com o máximo de conforto. Desenvolvido para corredores que buscam velocidade, estabilidade e retorno de energia em cada passo.",
    specs: [
      { label: "Cabedal", value: "Engineered Knit" },
      { label: "Entressola", value: "Zoom Boost X Dupla Densidade" },
      { label: "Solado", value: "FlexGrip Pro" },
      { label: "Palmilha", value: "Ortholite Performance" },
      { label: "Peso", value: "258 g" },
      { label: "Drop", value: "10 mm" },
    ],
    features: ["Air Zoom", "Boost Core", "Dynamic Cage", "Energy Return"],
    colors: [
      { id: "black-white", name: "Black White", hex: "#161616", image: img("velocity", "black-white") },
      { id: "white-silver", name: "White Silver", hex: "#e4e4e4", image: img("velocity", "white-silver") },
      { id: "navy-blue", name: "Navy Blue", hex: "#243352", image: img("velocity", "navy-blue") },
      { id: "black-neon", name: "Black Neon", hex: "#b6e021", image: img("velocity", "black-neon") },
    ],
  },
  {
    id: "street-x",
    slug: "street-x",
    brand: "naikidas",
    name: "Street X",
    tagline: "Clássico. Autêntico. Atemporal.",
    category: "Lifestyle / Streetwear",
    price: 799,
    description:
      "O Naikidas Street X combina o melhor do basquete retrô com o estilo das ruas. Inspirado em ícones que marcaram gerações, entrega conforto, resistência e personalidade em cada detalhe.",
    specs: [
      { label: "Cabedal", value: "Couro Premium" },
      { label: "Forro", value: "Tecido Respirável" },
      { label: "Entressola", value: "Impact Foam" },
      { label: "Solado", value: "Cupsole Rubber" },
      { label: "Peso", value: "340 g" },
      { label: "Drop", value: "9 mm" },
    ],
    features: ["Flex Support", "Vintage Leather", "Impact Foam", "Heel Lock System"],
    colors: [
      { id: "black-white", name: "Black White", hex: "#171717", image: img("street-x", "black-white") },
      { id: "white-grey", name: "White Grey", hex: "#dcdcdc", image: img("street-x", "white-grey") },
      { id: "navy-cream", name: "Navy Cream", hex: "#2a3450", image: img("street-x", "navy-cream") },
      { id: "brown-gum", name: "Brown Gum", hex: "#6b4a2f", image: img("street-x", "brown-gum") },
    ],
  },
  {
    id: "phantom",
    slug: "phantom",
    brand: "naikidas",
    name: "Phantom",
    tagline: "O futuro em cada passo.",
    category: "Lifestyle Premium",
    price: 999,
    description:
      "O Naikidas Phantom nasce da fusão entre design futurista e tecnologia avançada. Inspirado no movimento, criado para se destacar. Robustez, conforto e estilo em um nível que você nunca viu.",
    specs: [
      { label: "Cabedal", value: "PrimeKnit Fusion" },
      { label: "Entressola", value: "Boost Max Dupla Densidade" },
      { label: "Amortecimento", value: "Air 360° Full Length" },
      { label: "Solado", value: "RubberTech Ultra Grip" },
      { label: "Peso", value: "370 g" },
      { label: "Drop", value: "10 mm" },
    ],
    features: ["Air 360°", "Boost Max", "Adaptive Cage", "Heel Lock System"],
    colors: [
      { id: "phantom-black", name: "Phantom Black", hex: "#141414", image: img("phantom", "phantom-black") },
      { id: "grey-fog", name: "Grey Fog", hex: "#9a9a9a", image: img("phantom", "grey-fog") },
      { id: "sand-stone", name: "Sand Stone", hex: "#b39a7c", image: img("phantom", "sand-stone") },
      { id: "dark-olive", name: "Dark Olive", hex: "#4f5334", image: img("phantom", "dark-olive") },
    ],
  },
  {
    id: "trail-x",
    slug: "trail-x",
    brand: "naikidas",
    name: "Trail X",
    tagline: "Nenhum terreno é impossível.",
    category: "Trail / Outdoor",
    price: 1199,
    description:
      "Desenvolvido para máxima tração, proteção e estabilidade. A fusão entre tecnologia avançada e materiais premium que garante segurança, conforto e performance em qualquer aventura.",
    specs: [
      { label: "Cabedal", value: "Engineered Mesh + Ripstop Impermeável" },
      { label: "Entressola", value: "Boost Trail Dupla densidade" },
      { label: "Proteção", value: "Rock Plate" },
      { label: "Solado", value: "Continental Grip+ Alta tração" },
      { label: "Peso", value: "315 g" },
      { label: "Impermeabilidade", value: "IPX5" },
    ],
    features: ["Continental Grip+", "Rock Plate", "Water Shield", "Dynamic Support"],
    colors: [
      { id: "black-olive", name: "Black Olive", hex: "#3a3d2a", image: img("trail-x", "black-olive") },
      { id: "grey-rock", name: "Grey Rock", hex: "#7d7d7d", image: img("trail-x", "grey-rock") },
      { id: "sand-beige", name: "Sand Beige", hex: "#c2ad8c", image: img("trail-x", "sand-beige") },
      { id: "dark-navy", name: "Dark Navy", hex: "#1f2a40", image: img("trail-x", "dark-navy") },
    ],
  },
  {
    id: "elite",
    slug: "elite",
    brand: "naikidas",
    name: "Elite",
    tagline: "Criado para bater recordes.",
    category: "Competição",
    price: 1399,
    description:
      "A fusão definitiva entre inovação, velocidade e eficiência. Inspirado nos melhores, projetado para atletas que não aceitam limites. Placa de carbono integral e espuma ZoomX Boost.",
    specs: [
      { label: "Mistura", value: "Alphafly + Adios Pro" },
      { label: "Peso", value: "195 g" },
      { label: "Placa", value: "Carbono Integral" },
      { label: "Espuma", value: "ZoomX Boost" },
      { label: "Retorno de energia", value: "97%" },
      { label: "Cabedal", value: "AeroKnit" },
    ],
    features: ["AeroKnit", "ZoomX Boost", "Placa de Carbono", "Solado LightGrip"],
    colors: [
      { id: "white-lime", name: "Elite White Lime", hex: "#c6d84a", image: img("elite", "white-lime") },
      { id: "black-neon", name: "Elite Black Neon", hex: "#1a1a1a", image: img("elite", "black-neon") },
      { id: "solar-orange", name: "Elite Solar Orange", hex: "#e0642a", image: img("elite", "solar-orange") },
    ],
  },
  {
    id: "apex",
    slug: "apex",
    brand: "naikidas",
    name: "Apex X",
    tagline: "Dois ícones. Uma fusão para o futuro.",
    category: "Edição Especial",
    price: 1599,
    description:
      "Apex nasce da união entre o DNA lendário do Air Jordan 1 e a estrutura robusta do Forum 84. Mais suporte. Mais atitude. Mesmo legado. Novo nível.",
    specs: [
      { label: "Cabedal", value: "Couro Premium com sobreposições" },
      { label: "Fechamento", value: "Cinta Forum 84 com fivela metálica" },
      { label: "Estrutura", value: "Híbrida AJ1 + Forum 84" },
      { label: "Entressola", value: "Espuma Boost" },
      { label: "Peso", value: "430 g" },
      { label: "Drop", value: "10 mm" },
    ],
    features: ["Couro Premium", "Cinta Forum 84", "Suporte de tornozelo", "Palmilha Ortholite"],
    colors: [
      { id: "chicago", name: "Chicago", hex: "#c0392b", image: img("apex", "chicago") },
      { id: "bred", name: "Bred", hex: "#8e1a1a", image: img("apex", "bred") },
      { id: "panda", name: "Panda", hex: "#1c1c1c", image: img("apex", "panda") },
      { id: "royal", name: "Royal", hex: "#20356b", image: img("apex", "royal") },
    ],
  },

  // ---------------- HONDAVIDSON ----------------
  {
    id: "street-160",
    slug: "street-160",
    brand: "hondavidson",
    name: "Street 160",
    tagline: "O espírito custom para todos.",
    category: "Custom / Entrada",
    price: 18990,
    description:
      "A Street 160 combina o design clássico das customs com a confiabilidade e economia que só a engenharia japonesa oferece. Leve, ágil e estilosa, foi feita para o dia a dia e para a sua liberdade.",
    specs: [
      { label: "Motor", value: "Monocilíndrico 162,7 cm³ Flex" },
      { label: "Potência", value: "16 cv" },
      { label: "Torque", value: "15 Nm" },
      { label: "Câmbio", value: "5 marchas" },
      { label: "Consumo médio", value: "42 km/L" },
      { label: "Tanque", value: "14 litros" },
      { label: "Peso", value: "133 kg" },
      { label: "Freios", value: "Disco dianteiro com ABS" },
    ],
    features: ["Full LED", "Painel LCD Digital", "USB-C", "Baixo custo de manutenção"],
    colors: [
      { id: "black-orange", name: "Preto / Laranja", hex: "#e8722c", image: img("street-160", "black-orange") },
      { id: "black-graphite", name: "Preto / Grafite", hex: "#4a4a4a", image: img("street-160", "black-graphite") },
    ],
  },
  {
    id: "urban-bobber",
    slug: "urban-bobber",
    brand: "hondavidson",
    name: "Urban Bobber",
    tagline: "O primeiro passo para uma lenda.",
    category: "Bobber",
    price: 59990,
    description:
      "A Urban Bobber combina o visual clássico das bobbers americanas com a confiabilidade e a tecnologia da engenharia japonesa. Leve, estilosa e robusta, é perfeita para quem quer liberdade com personalidade.",
    specs: [
      { label: "Motor", value: "Bicilíndrico paralelo 885 cm³" },
      { label: "Potência", value: "58 cv" },
      { label: "Torque", value: "78 Nm" },
      { label: "Câmbio", value: "6 marchas" },
      { label: "Consumo médio", value: "24 km/L" },
      { label: "Tanque", value: "13 litros" },
      { label: "Peso", value: "225 kg" },
      { label: "Painel", value: 'TFT 5" Colorido' },
    ],
    features: ["Full LED", "Bluetooth", "USB-C", "Freios ABS"],
    colors: [
      { id: "matte-black", name: "Preto Fosco", hex: "#1a1a1a", image: img("urban-bobber", "matte-black") },
      { id: "dark-bronze", name: "Bronze Escuro", hex: "#6b5232", image: img("urban-bobber", "dark-bronze") },
    ],
  },
  {
    id: "hc1200",
    slug: "hc1200",
    brand: "hondavidson",
    name: "HC1200 Heritage Classic",
    tagline: "O legado nunca sai de moda.",
    category: "Cruiser Clássica",
    price: 124990,
    description:
      "A HC1200 combina o charme das clássicas cruisers americanas com a tecnologia e a confiabilidade da engenharia japonesa. Conforto, desempenho e personalidade em qualquer estrada.",
    specs: [
      { label: "Motor", value: "V-Twin 1.200 cm³ arrefecimento líquido" },
      { label: "Potência", value: "105 cv a 7.200 rpm" },
      { label: "Torque", value: "120 Nm a 4.500 rpm" },
      { label: "Câmbio", value: "6 marchas" },
      { label: "Consumo médio", value: "21 km/L" },
      { label: "Tanque", value: "20 litros" },
      { label: "Peso", value: "285 kg" },
      { label: "Painel", value: 'TFT 7" com conectividade' },
    ],
    features: ["Apple CarPlay / Android Auto", "Keyless", "Full LED adaptativa", "Freios Brembo ABS de curva"],
    colors: [
      { id: "wine-red", name: "Vinho Clássico", hex: "#4a1c1c", image: img("hc1200", "wine-red") },
      { id: "midnight-blue", name: "Azul Meia-noite", hex: "#1c2740", image: img("hc1200", "midnight-blue") },
    ],
  },
  {
    id: "adventure-x",
    slug: "adventure-x",
    brand: "hondavidson",
    name: "Adventure X",
    tagline: "Nenhum destino está longe demais.",
    category: "Big Trail / Adventure",
    price: 129990,
    description:
      "A Adventure X combina a robustez das motos adventure com o DNA das grandes estradeiras americanas e a tecnologia japonesa. Potência, controle e resistência para explorar qualquer caminho, do asfalto às trilhas mais desafiadoras.",
    specs: [
      { label: "Motor", value: "V-Twin 1.250 cc" },
      { label: "Potência", value: "145 cv" },
      { label: "Torque", value: "132 Nm" },
      { label: "Câmbio", value: "6 marchas" },
      { label: "Consumo médio", value: "21 km/L" },
      { label: "Tanque", value: "24 litros" },
      { label: "Peso", value: "248 kg" },
      { label: "Painel", value: 'TFT 7" Colorido' },
    ],
    features: ["Suspensão eletrônica", "Cornering ABS", "Modos de pilotagem", "Controle de cruzeiro adaptativo"],
    colors: [
      { id: "black-orange", name: "Preto / Laranja", hex: "#e8722c", image: img("adventure-x", "black-orange") },
      { id: "graphite-black", name: "Grafite / Preto", hex: "#4a4a4a", image: img("adventure-x", "graphite-black") },
    ],
  },
  {
    id: "grand-touring",
    slug: "grand-touring",
    brand: "hondavidson",
    name: "Grand Touring Deluxe",
    tagline: "O máximo da experiência sobre duas rodas.",
    category: "Luxo / Touring",
    price: 199990,
    description:
      "A Grand Touring é o ápice da Hondavidson. Criada para motociclistas que exigem o que há de melhor em luxo, tecnologia, desempenho e conforto. Presença VIP em qualquer lugar que passa.",
    specs: [
      { label: "Motor", value: "Boxer 6 cilindros 1.833 cc" },
      { label: "Potência", value: "130 cv" },
      { label: "Torque", value: "180 Nm" },
      { label: "Câmbio", value: "DCT 7 marchas" },
      { label: "Consumo médio", value: "17 km/L" },
      { label: "Tanque", value: "22 litros" },
      { label: "Peso", value: "375 kg" },
      { label: "Painel", value: 'TFT 10" Touchscreen' },
    ],
    features: ["Apple CarPlay / Android Auto", "Radar dianteiro e traseiro", "Cruzeiro adaptativo", "Sistema de som premium"],
    colors: [
      { id: "black-gold", name: "Preto / Dourado", hex: "#b08d3c", image: img("grand-touring", "black-gold") },
      { id: "gunmetal", name: "Chumbo Metálico", hex: "#3f4247", image: img("grand-touring", "gunmetal") },
    ],
  },
]

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getProductsByBrand(brand: Brand) {
  return products.filter((p) => p.brand === brand)
}

export function formatPrice(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
  })
}
