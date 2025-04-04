
export interface CompanyInfo {
  name: string;
  fullName: string;
  slogan: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaLink: string;
}

export const companies: Record<string, CompanyInfo> = {
  'brasilian-dubai': {
    name: 'Brasilian Dubai',
    fullName: 'Brasilian Dubai',
    slogan: 'Especialista em terceirização de cosméticos',
    description: 'A Brasilian Dubai é a principal empresa do Grupo Caldeira, especializada em terceirização completa para cosméticos capilares, dermocosméticos e perfumaria. Oferecemos um serviço integral, desde a concepção do produto até a entrega final, permitindo que nossos clientes foquem apenas na venda e no crescimento de suas marcas.',
    features: [
      'Terceirização completa de produtos cosméticos',
      'Notificação e regularização junto à ANVISA',
      'Desenvolvimento de formulações exclusivas',
      'Seleção de embalagens personalizadas',
      'Controle de qualidade rigoroso',
      'Opções de logística integrada',
    ],
    ctaText: 'Solicitar Orçamento',
    ctaLink: '/terceirizacao',
  },
  'bicosmetico': {
    name: 'Bicosmético',
    fullName: 'Bicosmético',
    slogan: 'Inovação em produtos naturais e orgânicos',
    description: 'A Bicosmético se dedica ao desenvolvimento de formulações inovadoras que combinam ciência e ingredientes naturais. Focamos na criação de produtos que respeitam o meio ambiente e oferecem resultados eficazes para cuidados pessoais, atendendo à crescente demanda por cosméticos sustentáveis e livres de componentes agressivos.',
    features: [
      'Produtos com ingredientes naturais e orgânicos',
      'Formulações livres de parabenos e sulfatos',
      'Opções veganas e cruelty-free',
      'Embalagens ecologicamente responsáveis',
      'Certificações de sustentabilidade',
      'Linhas especiais para peles sensíveis',
    ],
    ctaText: 'Conhecer Produtos',
    ctaLink: '/terceirizacao',
  },
  'agora-sou': {
    name: 'Agora Sou',
    fullName: 'Agora Sou Cosméticos',
    slogan: 'Transforme-se com nossa linha exclusiva',
    description: 'A Agora Sou Cosméticos é nossa linha própria de produtos para cuidados pessoais, com fórmulas exclusivas desenvolvidas para atender às necessidades específicas de diferentes tipos de cabelo e pele. Oferecemos produtos premium que combinam ativos poderosos e tecnologia avançada para resultados transformadores.',
    features: [
      'Linha completa para todos os tipos de cabelo',
      'Produtos faciais com ativos de alta performance',
      'Tratamentos corporais hidratantes e rejuvenescedores',
      'Fragrâncias exclusivas e duradouras',
      'Resultados profissionais para uso doméstico',
      'Produtos testados e aprovados dermatologicamente',
    ],
    ctaText: 'Ver Catálogo',
    ctaLink: '#produtos',
  },
  'like': {
    name: 'Like',
    fullName: 'Like Perfumaria',
    slogan: 'Aromas que revelam personalidade',
    description: 'A Like Perfumaria é especializada na criação de fragrâncias exclusivas e memoráveis. Nossa expertise está em desenvolver perfumes que capturam a essência e personalidade de cada marca, utilizando matérias-primas de alta qualidade para criar aromas únicos e duradouros que conquistam os consumidores.',
    features: [
      'Fragrâncias exclusivas e personalizadas',
      'Desenvolvimento de famílias olfativas específicas',
      'Perfumes de colônia e eau de parfum',
      'Home fragrances e difusores de ambiente',
      'Fragrâncias para linhas de produtos',
      'Consultoria em identidade olfativa para marcas',
    ],
    ctaText: 'Desenvolver Fragrância',
    ctaLink: '/terceirizacao',
  },
};
