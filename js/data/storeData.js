// Dados centralizados da B Móveis — Etapa 1 (HTML/CSS/JS Puro)
// Todas as informações comerciais confirmadas e dados demonstrativos claramente identificados.

export const COMPANY_INFO = {
  name: 'B Móveis',
  tagline: 'Sua casa. Seu estilo. Seu conforto.',
  description:
    'Empresa especializada na comercialização de móveis e eletrodomésticos, levando qualidade, conforto e atendimento próximo para sua casa.',
  whatsappNumber: '557988760020',
  whatsappDisplay: '+55 79 8876-0020',
  email: 'lojasbmoveis@gmail.com',
  instagramUrl: 'https://www.instagram.com/lojasbmoveis/',
  instagramHandle: '@lojasbmoveis',
  priceDisclaimer: 'Preço ilustrativo — sujeito à confirmação.',
  offerDisclaimer:
    'Valores e condições desta seção são demonstrativos e não representam campanhas oficiais confirmadas.'
};

export function getWhatsAppUrl(message) {
  const text = encodeURIComponent(
    message || 'Olá! Gostaria de conhecer os produtos da B Móveis.'
  );
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
}

export const DIFFERENTIALS = [
  {
    id: 'atendimento',
    title: 'Atendimento ao Cliente',
    description: 'Equipe preparada para orientar sua escolha com atenção e transparência.',
    icon: 'headset'
  },
  {
    id: 'pagamento',
    title: 'Condições Facilitadas',
    description: 'Opções pensadas para facilitar a realização dos seus planos.',
    icon: 'credit-card'
  },
  {
    id: 'entrega',
    title: 'Entrega',
    description: 'Logística organizada para levar seus móveis com segurança até você.',
    icon: 'truck'
  },
  {
    id: 'montagem',
    title: 'Montagem',
    description: 'Serviço de montagem para deixar seu ambiente pronto para uso.',
    icon: 'wrench'
  },
  {
    id: 'garantia',
    title: 'Garantia dos Produtos',
    description: 'Respaldo e tranquilidade para suas compras na B Móveis.',
    icon: 'shield-check'
  },
  {
    id: 'assistencia',
    title: 'Assistência Técnica',
    description: 'Suporte dedicado para cuidar do que faz parte da sua casa.',
    icon: 'settings'
  }
];

export const STORES = [
  {
    id: 'carira',
    name: 'Unidade Carira',
    city: 'Carira',
    state: 'SE',
    addressPlaceholder: 'Endereço completo a confirmar.',
    mapsUrl: null
  },
  {
    id: 'jeremoabo',
    name: 'Unidade Jeremoabo',
    city: 'Jeremoabo',
    state: 'BA',
    addressPlaceholder: 'Endereço completo a confirmar.',
    mapsUrl: null
  },
  {
    id: 'pedro-alexandre',
    name: 'Unidade Pedro Alexandre',
    city: 'Pedro Alexandre',
    state: 'BA',
    addressPlaceholder: 'Endereço completo a confirmar.',
    mapsUrl: null
  },
  {
    id: 'malhada-nova',
    name: 'Unidade Malhada Nova',
    city: 'Malhada Nova — Pedro Alexandre',
    state: 'BA',
    addressPlaceholder: 'Endereço completo a confirmar.',
    mapsUrl: null
  }
];

export const CATEGORIES = [
  {
    id: 'sala',
    name: 'Sala',
    description: 'Sofás, racks, painéis e mesas de centro para receber com conforto.',
    image: './assets/images/products/sofa.webp'
  },
  {
    id: 'quarto',
    name: 'Quarto',
    description: 'Camas, guarda-roupas e soluções para um descanso acolhedor.',
    image: './assets/images/products/cama.webp'
  },
  {
    id: 'cozinha',
    name: 'Cozinha',
    description: 'Armários, mesas de jantar e cristaleiras para reunir a família.',
    image: './assets/images/products/cozinha.webp'
  },
  {
    id: 'eletrodomesticos',
    name: 'Eletrodomésticos',
    description: 'Geladeiras, fogões e lavadoras para facilitar sua rotina.',
    image: './assets/images/products/eletro.webp'
  },
  {
    id: 'outros',
    name: 'Outros móveis',
    description: 'Peças versáteis e complementos para cada detalhe do seu lar.',
    image: './assets/images/products/cristaleira.webp'
  }
];

export const PRODUCTS = [
  {
    id: 'sofa-retratil-premium',
    name: 'Sofá Retrátil Confort',
    categoryId: 'sala',
    categoryName: 'Sala',
    price: 2499.0,
    oldPrice: 2899.0,
    isOffer: true,
    isFeatured: true,
    isNew: true,
    image: './assets/images/products/sofa.webp',
    gallery: ['./assets/images/products/sofa.webp', './assets/images/products/sofa-dois-lugares.webp'],
    description:
      'Sofá retrátil e reclinável com revestimento macio e estrutura reforçada, ideal para salas de estar modernas.',
    specs: [
      'Estrutura demonstrativa em madeira de reflorestamento',
      'Assento retrátil com espuma de alta densidade',
      'Encosto reclinável em múltiplos estágios',
      'Especificações finais sujeitas à confirmação na loja'
    ]
  },
  {
    id: 'sofa-dois-lugares-compacto',
    name: 'Sofá 2 Lugares Compacto',
    categoryId: 'sala',
    categoryName: 'Sala',
    price: 1599.0,
    oldPrice: null,
    isOffer: false,
    isFeatured: true,
    isNew: false,
    image: './assets/images/products/sofa-dois-lugares.webp',
    gallery: ['./assets/images/products/sofa-dois-lugares.webp', './assets/images/products/sofa.webp'],
    description:
      'Design equilibrado para ambientes compactos, unindo conforto e elegância no dia a dia.',
    specs: [
      'Capacidade demonstrativa para 2 lugares',
      'Tecido de toque suave',
      'Pés resistentes com acabamento moderno'
    ]
  },
  {
    id: 'rack-painel-sala',
    name: 'Rack com Painel Ripado',
    categoryId: 'sala',
    categoryName: 'Sala',
    price: 1399.0,
    oldPrice: 1649.0,
    isOffer: true,
    isFeatured: true,
    isNew: true,
    image: './assets/images/products/rack-painel.webp',
    gallery: ['./assets/images/products/rack-painel.webp'],
    description:
      'Conjunto de rack e painel com visual contemporâneo para organizar eletrônicos e valorizar a sala.',
    specs: [
      'Nichos organizadores para aparelhos',
      'Passagem discreta para cabos',
      'Acabamento amadeirado ilustrativo'
    ]
  },
  {
    id: 'mesa-centro-moderna',
    name: 'Mesa de Centro Moderna',
    categoryId: 'sala',
    categoryName: 'Sala',
    price: 499.0,
    oldPrice: null,
    isOffer: false,
    isFeatured: false,
    isNew: true,
    image: './assets/images/products/mesa-centro.webp',
    gallery: ['./assets/images/products/mesa-centro.webp'],
    description:
      'Complemento sofisticado para a sala de estar, perfeito para apoiar objetos decorativos.',
    specs: [
      'Tampo amplo de fácil limpeza',
      'Base estável com design atual'
    ]
  },
  {
    id: 'cama-casal-estofada',
    name: 'Cama de Casal Acolhedora',
    categoryId: 'quarto',
    categoryName: 'Quarto',
    price: 1899.0,
    oldPrice: 2199.0,
    isOffer: true,
    isFeatured: true,
    isNew: true,
    image: './assets/images/products/cama.webp',
    gallery: ['./assets/images/products/cama.webp'],
    description:
      'Cama de casal com cabeceira elegante e base firme para noites de descanso tranquilas.',
    specs: [
      'Tamanho casal padrão (demonstrativo)',
      'Cabeceira estofada de toque agradável',
      'Estrutura resistente'
    ]
  },
  {
    id: 'guarda-roupa-casal',
    name: 'Guarda-Roupa 6 Portas',
    categoryId: 'quarto',
    categoryName: 'Quarto',
    price: 2299.0,
    oldPrice: null,
    isOffer: false,
    isFeatured: true,
    isNew: false,
    image: './assets/images/products/guarda-roupa.webp',
    gallery: ['./assets/images/products/guarda-roupa.webp', './assets/images/products/roupeiro-caribe.webp'],
    description:
      'Amplo espaço interno com divisórias inteligentes, cabideiros e gavetas para organização completa.',
    specs: [
      'Divisão interna funcional',
      'Gavetas com corrediças suaves',
      'Acabamento contemporâneo'
    ]
  },
  {
    id: 'roupeiro-caribe',
    name: 'Roupeiro Caribe 3 Portas',
    categoryId: 'quarto',
    categoryName: 'Quarto',
    price: 1499.0,
    oldPrice: 1750.0,
    isOffer: true,
    isFeatured: false,
    isNew: false,
    image: './assets/images/products/roupeiro-caribe.webp',
    gallery: ['./assets/images/products/roupeiro-caribe.webp'],
    description:
      'Solução prática e elegante para quartos que precisam de organização sem ocupar muito espaço.',
    specs: [
      'Portas com puxadores modernos',
      'Prateleiras internas espaçosas'
    ]
  },
  {
    id: 'quarto-infantil-completo',
    name: 'Conjunto Quarto Infantil',
    categoryId: 'quarto',
    categoryName: 'Quarto',
    price: 1999.0,
    oldPrice: null,
    isOffer: false,
    isFeatured: false,
    isNew: true,
    image: './assets/images/products/quarto-infantil.webp',
    gallery: ['./assets/images/products/quarto-infantil.webp'],
    description:
      'Ambiente pensado para acompanhar o crescimento com segurança, praticidade e charme.',
    specs: [
      'Cantos suaves e acabamento seguro',
      'Espaço para roupas e brinquedos'
    ]
  },
  {
    id: 'armario-cozinha-modulado',
    name: 'Armário de Cozinha Modulado',
    categoryId: 'cozinha',
    categoryName: 'Cozinha',
    price: 2199.0,
    oldPrice: 2599.0,
    isOffer: true,
    isFeatured: true,
    isNew: true,
    image: './assets/images/products/cozinha.webp',
    gallery: ['./assets/images/products/cozinha.webp'],
    description:
      'Cozinha planejada modular com excelente aproveitamento de espaço para utensílios e mantimentos.',
    specs: [
      'Múltiplos compartimentos e nichos',
      'Superfície resistente e fácil de limpar'
    ]
  },
  {
    id: 'mesa-jantar-6-lugares',
    name: 'Mesa de Jantar 6 Lugares',
    categoryId: 'cozinha',
    categoryName: 'Cozinha',
    price: 1899.0,
    oldPrice: null,
    isOffer: false,
    isFeatured: true,
    isNew: false,
    image: './assets/images/products/mesa-jantar.webp',
    gallery: ['./assets/images/products/mesa-jantar.webp', './assets/images/products/mesa-imperatriz.webp'],
    description:
      'Conjunto de mesa com cadeiras estofadas para tornar as refeições em família ainda mais especiais.',
    specs: [
      'Tampo espaçoso para 6 pessoas',
      'Cadeiras confortáveis com encosto ergonômico'
    ]
  },
  {
    id: 'mesa-imperatriz',
    name: 'Mesa de Jantar Imperatriz',
    categoryId: 'cozinha',
    categoryName: 'Cozinha',
    price: 2399.0,
    oldPrice: 2699.0,
    isOffer: true,
    isFeatured: false,
    isNew: true,
    image: './assets/images/products/mesa-imperatriz.webp',
    gallery: ['./assets/images/products/mesa-imperatriz.webp'],
    description:
      'Acabamento refinado e presença marcante para salas de jantar sofisticadas.',
    specs: [
      'Design premium com base estruturada',
      'Ideal para ambientes integrados'
    ]
  },
  {
    id: 'eletro-linha-branca',
    name: 'Linha Eletrodomésticos',
    categoryId: 'eletrodomesticos',
    categoryName: 'Eletrodomésticos',
    price: 3299.0,
    oldPrice: 3699.0,
    isOffer: true,
    isFeatured: true,
    isNew: true,
    image: './assets/images/products/eletro.webp',
    gallery: ['./assets/images/products/eletro.webp'],
    description:
      'Geladeiras, fogões e lavadoras selecionados para oferecer eficiência e praticidade no dia a dia.',
    specs: [
      'Modelos disponíveis sob consulta nas lojas',
      'Eficiência e durabilidade para sua casa'
    ]
  },
  {
    id: 'cristaleira-decorativa',
    name: 'Cristaleira Elegante',
    categoryId: 'outros',
    categoryName: 'Outros móveis',
    price: 1299.0,
    oldPrice: null,
    isOffer: false,
    isFeatured: false,
    isNew: true,
    image: './assets/images/products/cristaleira.webp',
    gallery: ['./assets/images/products/cristaleira.webp'],
    description:
      'Peça versátil para exibir taças, louças e objetos especiais com sofisticação.',
    specs: [
      'Portas com detalhe translúcido',
      'Prateleiras internas bem distribuídas'
    ]
  }
];
