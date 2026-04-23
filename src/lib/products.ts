export type Spec = { label: string; value: string };
export type LengthRow = { length: string; weights: string[] };
export type ComplementaryPart = { name: string; description?: string };

export type Product = {
  slug: string;
  family: string;
  fullName: string;
  tagline: string;
  intro: string;
  idealUse: string;
  /** Book page for the cover image (public/pages/p-XXX.jpg) */
  coverPage: number;
  /** Range of catalog pages to show in the detail view */
  pageRange: [number, number];
  color: string; // tailwind background class for accents
  /** Columns for the weights table */
  weightColumns: string[]; // e.g. ["Peso nominal (kg)"] or ["6 mm", "8 mm"]
  lengths: LengthRow[];
  basicSpecs: Spec[];
  technicalSpecs: Spec[];
  fixation: string;
  complementary: string[];
  standards: string[];
  keywords: string[];
};

export const products: Product[] = [
  {
    slug: "vogatex",
    family: "Vogatex",
    fullName: "Telha Vogatex 4 mm",
    tagline: "Simples, resistente e fácil de montar.",
    intro:
      "Economia e resistência são as principais qualidades da telha Vogatex. Possui peso reduzido e simplicidade estrutural, exigindo o mínimo de mão de obra e madeiramento leve. Seu desenho consagrado acentua a funcionalidade de fixação, reduzindo sensivelmente o custo da cobertura.",
    idealUse:
      "Perfeita para coberturas mais simples, como residências, depósitos, estacionamentos, aviários, canteiros de obras, etc.",
    coverPage: 5,
    pageRange: [5, 10],
    color: "bg-brick-500",
    weightColumns: ["Peso nominal (kg)"],
    lengths: [
      { length: "1,22 m", weights: ["4,5"] },
      { length: "2,13 m", weights: ["7,8"] },
      { length: "2,44 m", weights: ["9,0"] },
    ],
    basicSpecs: [
      { label: "Espessura", value: "4 mm" },
      { label: "Peso médio em cobertura", value: "10 kg/m²" },
      { label: "Vão livre máximo", value: "1,10 m" },
      { label: "Balanço longitudinal máximo", value: "14 cm" },
      { label: "Balanço lateral máximo", value: "Não permitido" },
      { label: "Inclinação mínima", value: "15° (27%)" },
      { label: "Sobreposição longitudinal mínima", value: "14 cm" },
    ],
    technicalSpecs: [
      { label: "Composição básica", value: "Cimento Reforçado com Fios Sintéticos (CRFS)" },
      { label: "Condutibilidade térmica", value: "k = 0,31 W/m·°C (20 °C)" },
      { label: "Dilatação térmica", value: "0,01 mm/m·°C" },
      { label: "Dilatação por absorção de água", value: "2 mm/m (reversível)" },
      { label: "Peso específico", value: "γ = 1,6 g/cm³" },
      { label: "Resistência a agentes químicos", value: "Imune a gases secos e vapores úmidos (pH > 6)" },
      { label: "Resistência à flexão", value: "0,6 kN (60 kgf/m)" },
      { label: "Isolamento sonoro", value: "Bom, inerte a vibrações" },
    ],
    fixation:
      "Fixada com pregos zincados 18 × 27 e arruelas plásticas. A fixação é feita na segunda e na quinta onda, com pré-furação e distância mínima de 5 cm da extremidade da telha.",
    complementary: ["Cumeeira articulada", "Espigão"],
    standards: ["NBR 6123", "NBR 7196", "NBR 15210-1", "NBR 15210-2"],
    keywords: ["telha", "leve", "residencial", "deposito", "aviario", "canteiro", "obra simples"],
  },

  {
    slug: "olinda",
    family: "Olinda",
    fullName: "Telha Olinda 5 mm",
    tagline: "O charme e a originalidade da cor.",
    intro:
      "Sua cor é o maior diferencial, possibilitando um novo padrão estético para uso residencial. Alia um ótimo efeito visual à praticidade das telhas Eternit, combinando perfeitamente com as mais variadas soluções arquitetônicas.",
    idealUse: "Indicada para coberturas residenciais, comerciais e obras em geral.",
    coverPage: 11,
    pageRange: [11, 20],
    color: "bg-brick-400",
    weightColumns: ["Peso nominal (kg)"],
    lengths: [
      { length: "1,22 m", weights: ["5,60"] },
      { length: "1,53 m", weights: ["7,02"] },
      { length: "1,83 m", weights: ["8,40"] },
      { length: "2,44 m", weights: ["11,20"] },
    ],
    basicSpecs: [
      { label: "Espessura", value: "5 mm" },
      { label: "Peso médio em cobertura", value: "15 kg/m²" },
      { label: "Vão livre máximo", value: "1,10 m" },
      { label: "Balanço longitudinal máximo", value: "14 cm" },
      { label: "Balanço lateral máximo", value: "Não permitido" },
      { label: "Inclinação mínima", value: "15° (27%)" },
      { label: "Sobreposição longitudinal mínima", value: "14 cm" },
    ],
    technicalSpecs: [
      { label: "Composição básica", value: "Óxido de ferro + Cimento Reforçado com Fios Sintéticos (CRFS)" },
      { label: "Condutibilidade térmica", value: "k = 0,31 W/m·°C (20 °C)" },
      { label: "Dilatação térmica", value: "0,01 mm/m·°C" },
      { label: "Dilatação por absorção de água", value: "2 mm/m (reversível)" },
      { label: "Peso específico", value: "γ = 1,6 g/cm³" },
      { label: "Resistência a agentes químicos", value: "Imune a gases secos e vapores úmidos (pH > 6)" },
      { label: "Resistência à flexão", value: "1 kN (100 kgf/m)" },
      { label: "Isolamento sonoro", value: "Bom, inerte a vibrações" },
    ],
    fixation:
      "Fixada com prego helicoidal tipo telheiro, parafuso com rosca soberba (apoio de madeira), ou ganchos e pinos com rosca (apoios metálicos ou de concreto), na segunda crista de onda, com pré-furação.",
    complementary: [
      "Cumeeira normal",
      "Cumeeira universal",
      "Cumeeira articulada",
      "Espigão plano",
      "Espigão universal",
      "Rufo",
    ],
    standards: ["NBR 6123", "NBR 7196", "NBR 15210-1", "NBR 15210-2"],
    keywords: ["telha", "colorida", "residencial", "cor", "oxido de ferro"],
  },

  {
    slug: "tropical",
    family: "Tropical",
    fullName: "Telha Tropical 5 mm",
    tagline: "Economia e qualidade para as mais variadas coberturas.",
    intro:
      "Excelente opção para coberturas residenciais e comerciais. Oferece leveza e resistência com facilidade de manuseio. De fixação simples e estrutura de apoio simplificada, reduz o custo total do telhado.",
    idealUse:
      "Indicada para coberturas residenciais e aplicações de pequeno porte, como galpões, depósitos e edificações rurais.",
    coverPage: 21,
    pageRange: [21, 32],
    color: "bg-brick-500",
    weightColumns: ["Peso nominal (kg)"],
    lengths: [
      { length: "1,22 m", weights: ["13,5"] },
      { length: "1,53 m", weights: ["17,0"] },
      { length: "1,83 m", weights: ["20,3"] },
      { length: "2,13 m", weights: ["23,6"] },
      { length: "2,44 m", weights: ["27,1"] },
    ],
    basicSpecs: [
      { label: "Espessura", value: "5 mm" },
      { label: "Peso médio em cobertura", value: "15 kg/m²" },
      { label: "Vão livre máximo", value: "1,69 m" },
      { label: "Balanço longitudinal máximo", value: "40 cm" },
      { label: "Balanço lateral máximo", value: "10 cm" },
      { label: "Inclinação mínima", value: "10° (18%)" },
      { label: "Sobreposição longitudinal mínima", value: "14 cm" },
    ],
    technicalSpecs: [
      { label: "Composição básica", value: "Cimento Reforçado com Fios Sintéticos (CRFS)" },
      { label: "Condutibilidade térmica", value: "k = 0,31 W/m·°C (20 °C)" },
      { label: "Dilatação térmica", value: "0,01 mm/m·°C" },
      { label: "Dilatação por absorção de água", value: "2 mm/m (reversível)" },
      { label: "Peso específico", value: "γ = 1,6 g/cm³" },
      { label: "Resistência a agentes químicos", value: "Imune a gases secos e vapores úmidos (pH > 6)" },
      { label: "Resistência à flexão", value: "2,50 kN (250 kgf/m)" },
      { label: "Isolamento sonoro", value: "Bom, inerte a vibrações" },
    ],
    fixation:
      "Parafusos com rosca soberba (apoio de madeira), ganchos com rosca (apoio metálico) ou pinos com rosca (concreto). Fixação na 2ª e 5ª crista de onda; em regiões de ventos fortes, incluir também a 4ª crista.",
    complementary: [
      "Cumeeira normal",
      "Cumeeira universal",
      "Cumeeira articulada",
      "Espigão",
      "Rufo",
      "Placa de ventilação",
    ],
    standards: ["NBR 6123", "NBR 7196", "NBR 15210-1", "NBR 15210-2"],
    keywords: ["telha", "galpao", "rural", "residencial", "comercial", "leve"],
  },

  {
    slug: "ondulada",
    family: "Ondulada",
    fullName: "Telha Ondulada 6 e 8 mm",
    tagline: "Versatilidade e resistência a toda prova.",
    intro:
      "Produto de grande versatilidade para coberturas e fechamentos laterais em obras de qualquer porte. Vence grandes áreas de telhado com rapidez de montagem e fixação, com estrutura de apoio simplificada.",
    idealUse:
      "Coberturas residenciais, galpões, depósitos e obras em geral. Pode ser utilizada para fechamentos laterais.",
    coverPage: 33,
    pageRange: [33, 52],
    color: "bg-ink-700",
    weightColumns: ["6 mm (kg)", "8 mm (kg)"],
    lengths: [
      { length: "1,22 m", weights: ["16,3", "21,7"] },
      { length: "1,53 m", weights: ["20,4", "27,2"] },
      { length: "1,83 m", weights: ["24,4", "32,5"] },
      { length: "2,13 m", weights: ["28,4", "37,9"] },
      { length: "2,44 m", weights: ["32,5", "43,4"] },
      { length: "3,05 m", weights: ["40,7", "54,0"] },
      { length: "3,66 m", weights: ["48,8", "65,0"] },
    ],
    basicSpecs: [
      { label: "Espessura", value: "6 mm e 8 mm" },
      { label: "Peso médio em cobertura (6 mm)", value: "18 kg/m²" },
      { label: "Peso médio em cobertura (8 mm)", value: "24 kg/m²" },
      { label: "Vão livre máximo (6 mm)", value: "1,69 m" },
      { label: "Vão livre máximo (8 mm)", value: "1,99 m" },
      { label: "Balanço longitudinal máximo", value: "40 cm" },
      { label: "Balanço lateral máximo", value: "10 cm" },
      { label: "Inclinação mínima", value: "5° (9%)" },
      { label: "Sobreposição longitudinal mínima", value: "14 cm" },
    ],
    technicalSpecs: [
      { label: "Composição básica", value: "Cimento Reforçado com Fios Sintéticos (CRFS)" },
      { label: "Condutibilidade térmica", value: "k = 0,31 W/m·°C (20 °C)" },
      { label: "Dilatação térmica", value: "0,01 mm/m·°C" },
      { label: "Dilatação por absorção de água", value: "2 mm/m (reversível)" },
      { label: "Peso específico", value: "γ = 1,6 g/cm³" },
      { label: "Resistência a agentes químicos", value: "Imune a gases secos e vapores úmidos (pH > 6)" },
      { label: "Resistência à flexão (6 mm)", value: "3,30 kN (330 kgf/m)" },
      { label: "Resistência à flexão (8 mm)", value: "4,25 kN (425 kgf/m)" },
      { label: "Isolamento sonoro", value: "Bom, inerte a vibrações" },
    ],
    fixation:
      "Parafusos ou ganchos com rosca, com vedação por arruelas e buchas, fixando na 2ª e 5ª onda.",
    complementary: [
      "Cumeeira normal",
      "Cumeeira universal",
      "Cumeeira shed",
      "Cumeeira articulada (rebaixada e de ventilação)",
      "Domo de ventilação",
      "Espigão normal",
      "Espigão plano",
      "Peça terminal",
      "Placa de ventilação",
      "Cantoneira",
      "Aresta",
      "Rufo",
      "Telha de claraboia",
      "Telha de ventilação",
      "Veneziana plana com abas",
    ],
    standards: ["NBR 6123", "NBR 7196", "NBR 15210-1", "NBR 15210-2"],
    keywords: ["telha", "galpao", "industrial", "fechamento lateral", "grande area", "versatil"],
  },

  {
    slug: "etermax",
    family: "Etermax",
    fullName: "Telha Etermax 6 e 8 mm",
    tagline: "Qualidade aliada à versatilidade.",
    intro:
      "Atende às mais variadas soluções arquitetônicas, vencendo grandes vãos livres com segurança e resistência. Mais leve que os demais perfis estruturais, é versátil em coberturas e fechamentos laterais.",
    idealUse: "Obras residenciais, comerciais e industriais dos mais variados portes.",
    coverPage: 53,
    pageRange: [53, 62],
    color: "bg-ink-700",
    weightColumns: ["6 mm (kg)", "8 mm (kg)"],
    lengths: [
      { length: "3,00 m", weights: ["41,0", "55,0"] },
      { length: "3,30 m", weights: ["45,0", "60,0"] },
      { length: "3,70 m", weights: ["51,0", "67,0"] },
      { length: "4,10 m", weights: ["56,0", "75,0"] },
      { length: "4,60 m", weights: ["63,0", "84,0"] },
    ],
    basicSpecs: [
      { label: "Espessura", value: "6 mm e 8 mm" },
      { label: "Peso médio em cobertura (6 mm)", value: "17 kg/m²" },
      { label: "Peso médio em cobertura (8 mm)", value: "23 kg/m²" },
      { label: "Recobrimento longitudinal", value: "200 mm" },
      { label: "Recobrimento lateral", value: "44 mm" },
    ],
    technicalSpecs: [
      { label: "Composição básica", value: "Cimento Reforçado com Fios Sintéticos (CRFS)" },
      { label: "Condutibilidade térmica", value: "k = 0,31 W/m·°C (20 °C)" },
      { label: "Dilatação térmica", value: "0,01 mm/m·°C" },
      { label: "Dilatação por absorção de água", value: "2 mm/m (reversível)" },
      { label: "Peso específico", value: "γ = 1,6 g/cm³" },
      { label: "Resistência à flexão (6 mm)", value: "2,75 kN (275 kgf) no centro do vão" },
      { label: "Resistência à flexão (8 mm)", value: "3,70 kN (370 kgf) no centro do vão" },
      { label: "Resistência a agentes químicos", value: "Imune a gases secos e vapores úmidos (pH > 6)" },
    ],
    fixation:
      "Grande vão livre reduz estrutura de apoio. Fixação sobre apoios de madeira, metálicos ou de concreto, conforme os detalhes técnicos indicados no catálogo.",
    complementary: [
      "Cumeeira normal",
      "Cumeeira articulada",
      "Cumeeira lanternim",
      "Cumeeira shed",
      "Rufo",
      "Terminal",
      "Telha de claraboia",
      "Pingadeira plástica",
      "Placa de ventilação",
    ],
    standards: ["NBR 6123", "NBR 7196", "NBR 15210-1", "NBR 15210-2"],
    keywords: ["telha estrutural", "vao livre", "industrial", "comercial", "grande porte"],
  },

  {
    slug: "modulada",
    family: "Modulada",
    fullName: "Telha Modulada 8 mm",
    tagline: "Elegância e beleza valorizando o projeto arquitetônico.",
    intro:
      "Contribui de forma marcante para compor a harmonia dos telhados residenciais. Funcional, resistente e econômica, com estrutura de apoio simplificada e total liberdade de projeto graças à sua linha de peças complementares.",
    idealUse: "Arquitetura residencial, além de escolas, clubes e outras edificações.",
    coverPage: 63,
    pageRange: [63, 76],
    color: "bg-brick-600",
    weightColumns: ["Peso nominal (kg)"],
    lengths: [
      { length: "1,85 m", weights: ["18"] },
      { length: "2,30 m", weights: ["22"] },
      { length: "3,20 m", weights: ["31"] },
      { length: "3,70 m", weights: ["36"] },
      { length: "4,10 m", weights: ["40"] },
      { length: "4,60 m", weights: ["45"] },
    ],
    basicSpecs: [
      { label: "Espessura", value: "8 mm" },
      { label: "Peso médio em cobertura", value: "25 kg/m²" },
      { label: "Vão livre máximo", value: "3 m" },
      { label: "Balanço longitudinal máximo", value: "1 m" },
      { label: "Inclinação mínima", value: "5° (9%)" },
      { label: "Sobreposição longitudinal mínima", value: "20 cm" },
    ],
    technicalSpecs: [
      { label: "Composição básica", value: "Cimento Reforçado com Fios Sintéticos (CRFS)" },
      { label: "Condutibilidade térmica", value: "k = 0,31 W/m·°C (20 °C)" },
      { label: "Dilatação térmica", value: "0,01 mm/m·°C" },
      { label: "Dilatação por absorção de água", value: "2 mm/m (reversível)" },
      { label: "Peso específico", value: "γ = 1,6 g/cm³" },
      { label: "Resistência à flexão", value: "1,8 kN (180 kgf) no centro do vão" },
      { label: "Resistência a agentes químicos", value: "Imune a gases secos e vapores úmidos (pH > 6)" },
    ],
    fixation:
      "Parafusos com vedação por arruelas metálicas e de borracha, conforme detalhamento técnico.",
    complementary: [
      "Cumeeira normal",
      "Cumeeira articulada",
      "Rufo",
      "Espigão",
      "Pingadeira plástica",
    ],
    standards: ["NBR 5639", "NBR 6123", "NBR 7196", "NBR 15210-1", "NBR 15210-2"],
    keywords: ["telha", "residencial", "escola", "clube", "elegante", "arquitetonica"],
  },

  {
    slug: "canalete-49",
    family: "Canalete 49",
    fullName: "Telha Canalete 49 8 mm",
    tagline: "O perfil estrutural inteligente.",
    intro:
      "Peça estrutural capaz de proporcionar grandes vãos livres com menor estrutura de apoio. Seu perfil de linhas retas confere classe e beleza às coberturas e fechamentos laterais, possibilitando telhados horizontais de alta resistência e durabilidade.",
    idealUse: "Coberturas residenciais, industriais e comerciais.",
    coverPage: 77,
    pageRange: [77, 88],
    color: "bg-ink-800",
    weightColumns: ["1 aba (kg)", "2 abas (kg)"],
    lengths: [
      { length: "2,00 m", weights: ["21,5", "24,7"] },
      { length: "2,50 m", weights: ["26,9", "30,9"] },
      { length: "3,00 m", weights: ["32,3", "37,1"] },
      { length: "3,60 m", weights: ["38,8", "44,5"] },
      { length: "4,00 m", weights: ["43,1", "49,4"] },
      { length: "4,50 m", weights: ["48,5", "56,0"] },
      { length: "5,00 m", weights: ["54,0", "62,0"] },
      { length: "5,50 m", weights: ["59,0", "68,0"] },
      { length: "6,00 m", weights: ["65,0", "74,0"] },
      { length: "6,50 m", weights: ["70,0", "80,0"] },
      { length: "7,20 m", weights: ["78,0", "89,0"] },
    ],
    basicSpecs: [
      { label: "Espessura", value: "8,0 mm" },
      { label: "Peso médio em cobertura", value: "24 kg/m²" },
      { label: "Vão livre máximo", value: "5,00 m" },
      { label: "Balanço longitudinal máximo", value: "1,20 m" },
      { label: "Inclinação mínima com recobrimento", value: "5° (9%)" },
      { label: "Sobreposição longitudinal mínima", value: "20 cm" },
    ],
    technicalSpecs: [
      { label: "Composição básica", value: "Cimento Reforçado com Fios Sintéticos (CRFS)" },
      { label: "Condutibilidade térmica", value: "k = 0,31 W/m·°C (20 °C)" },
      { label: "Dilatação térmica", value: "0,01 mm/m·°C" },
      { label: "Dilatação por absorção de água", value: "2 mm/m (reversível)" },
      { label: "Peso específico", value: "γ = 1,6 g/cm³" },
      { label: "Resistência à flexão", value: "1,8 kN (180 kgf) no centro do vão" },
      { label: "Resistência a agentes químicos", value: "Imune a gases secos e vapores úmidos (pH > 6)" },
    ],
    fixation:
      "Parafusos ou ganchos com rosca e trava, com vedação através de arruelas e buchas. No recobrimento longitudinal é indispensável o uso de afastador, massa de vedação, trava e corte de canto.",
    complementary: [
      "Cumeeira normal",
      "Cumeeira normal de extremidade",
      "Cumeeira articulada",
      "Placa de ventilação",
      "Rufo",
      "Tampão",
      "Pingadeira plástica",
    ],
    standards: ["NBR 6123", "NBR 7196", "NBR 15210-1", "NBR 15210-2"],
    keywords: ["canalete", "estrutural", "grandes vaos", "telhado horizontal", "industrial"],
  },

  {
    slug: "canalete-90",
    family: "Canalete 90",
    fullName: "Telha Canalete 90 8 mm",
    tagline: "Tecnologia avançada para obras de grande porte.",
    intro:
      "Perfil ideal para coberturas e fechamentos laterais com segurança e durabilidade. Permite vãos livres arrojados e amplos beirais, com design moderno e funcional que facilita as composições arquitetônicas.",
    idealUse: "Projetos industriais, comerciais e institucionais de grande porte.",
    coverPage: 89,
    pageRange: [89, 106],
    color: "bg-ink-900",
    weightColumns: ["Peso nominal (kg)"],
    lengths: [
      { length: "3,00 m", weights: ["55"] },
      { length: "3,70 m", weights: ["67"] },
      { length: "4,60 m", weights: ["83"] },
      { length: "6,00 m", weights: ["109"] },
      { length: "6,70 m", weights: ["122"] },
      { length: "7,40 m", weights: ["134"] },
      { length: "8,20 m", weights: ["149"] },
      { length: "9,20 m", weights: ["167"] },
    ],
    basicSpecs: [
      { label: "Espessura", value: "8,0 mm" },
      { label: "Peso médio em cobertura", value: "24 kg/m²" },
      { label: "Vão livre máximo", value: "6,5 m" },
      { label: "Balanço longitudinal máximo", value: "2 m" },
      { label: "Inclinação mínima com recobrimento", value: "5° (9%)" },
      { label: "Sobreposição longitudinal mínima", value: "20 cm" },
      { label: "Largura útil", value: "900 mm" },
      { label: "Largura total", value: "1.000 mm" },
    ],
    technicalSpecs: [
      { label: "Composição básica", value: "Cimento Reforçado com Fios Sintéticos (CRFS)" },
      { label: "Condutibilidade térmica", value: "k = 0,31 W/m·°C (20 °C)" },
      { label: "Dilatação térmica", value: "0,01 mm/m·°C" },
      { label: "Dilatação por absorção de água", value: "2 mm/m (reversível)" },
      { label: "Peso específico", value: "γ = 1,6 g/cm³" },
      { label: "Resistência à flexão", value: "3,7 kN (370 kgf) no centro do vão" },
      { label: "Resistência a agentes químicos", value: "Imune a gases secos e vapores úmidos (pH > 6)" },
    ],
    fixation:
      "Parafusos ou ganchos com rosca, tirantes, fixadores e travas, com vedação através de arruelas e buchas. Exige pequenas inclinações, praticamente na horizontal.",
    complementary: [
      "Cumeeira normal",
      "Cumeeira terminal",
      "Cumeeira articulada",
      "Cumeeira shed",
      "Terminal de aba plana",
      "Rufo",
      "Tampão",
      "Placa pingadeira",
      "Placa de ventilação",
      "Placa de vedação",
      "Pingadeira plástica",
    ],
    standards: ["NBR 6123", "NBR 7196", "NBR 15210-1", "NBR 15210-2"],
    keywords: ["canalete", "industrial", "grande porte", "institucional", "comercial", "horizontal"],
  },

  {
    slug: "superonda",
    family: "Superonda",
    fullName: "Telha Superonda 4 mm",
    tagline: "O charme e a originalidade.",
    intro:
      "Alia efeito visual diferenciado à praticidade das telhas Eternit, combinando com soluções arquitetônicas variadas. Qualidade Eternit testada e aprovada em rigoroso controle.",
    idealUse: "Coberturas residenciais, comerciais e obras em geral.",
    coverPage: 107,
    pageRange: [107, 116],
    color: "bg-brick-500",
    weightColumns: ["Peso nominal (kg)"],
    lengths: [
      { length: "1,22 m", weights: ["5,60"] },
      { length: "1,53 m", weights: ["7,02"] },
      { length: "1,83 m", weights: ["8,40"] },
      { length: "2,44 m", weights: ["11,20"] },
    ],
    basicSpecs: [
      { label: "Espessura", value: "4 mm" },
      { label: "Peso médio em cobertura", value: "15 kg/m²" },
      { label: "Vão livre máximo", value: "1,10 m" },
      { label: "Balanço longitudinal máximo", value: "14 cm" },
      { label: "Balanço lateral máximo", value: "Não permitido" },
      { label: "Inclinação mínima", value: "15° (27%)" },
      { label: "Sobreposição longitudinal mínima", value: "14 cm" },
      { label: "Largura útil", value: "450 mm" },
      { label: "Largura total", value: "500 mm" },
    ],
    technicalSpecs: [
      { label: "Composição básica", value: "Óxido de ferro + Cimento Reforçado com Fios Sintéticos (CRFS)" },
      { label: "Condutibilidade térmica", value: "k = 0,31 W/m·°C (20 °C)" },
      { label: "Dilatação térmica", value: "0,01 mm/m·°C" },
      { label: "Dilatação por absorção de água", value: "2 mm/m (reversível)" },
      { label: "Peso específico", value: "γ = 1,6 g/cm³" },
      { label: "Resistência à flexão", value: "1 kN (100 kgf/m)" },
      { label: "Resistência a agentes químicos", value: "Imune a gases secos e vapores úmidos (pH > 6)" },
    ],
    fixation:
      "Pregos, parafusos ou ganchos com rosca e vedação com arruelas e buchas, na segunda onda.",
    complementary: [
      "Cumeeira normal",
      "Cumeeira universal",
      "Cumeeira articulada",
      "Espigão plano",
      "Espigão universal",
      "Rufo",
    ],
    standards: ["NBR 6123", "NBR 7196", "NBR 15210-1", "NBR 15210-2"],
    keywords: ["telha", "residencial", "colorida", "cor", "comercial"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function pageImage(page: number) {
  const n = String(page).padStart(3, "0");
  return `/pages/p-${n}.jpg`;
}
