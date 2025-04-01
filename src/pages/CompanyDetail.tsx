
import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chatbot/Chatbot';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface CompanyInfo {
  name: string;
  fullName: string;
  slogan: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaLink: string;
}

const CompanyDetail = () => {
  const { companySlug } = useParams<{ companySlug: string }>();
  
  const companies: Record<string, CompanyInfo> = {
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
      ctaLink: '/terceirizacao',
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

  const company = companySlug ? companies[companySlug] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = company ? `${company.name} - Grupo Caldeira` : 'Empresa - Grupo Caldeira';
  }, [company]);

  if (!company) {
    return (
      <div className="flex flex-col min-h-screen bg-black">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-4">Empresa não encontrada</h1>
            <p className="text-gray-400 mb-8">
              A empresa que você está procurando não existe ou foi removida.
            </p>
            <Link to="/">
              <Button>Voltar para Home</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 bg-caldeira-950">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-80"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold text-white mb-4">
                <span className="text-gold-500">{company.name}</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                {company.slogan}
              </p>
            </div>
          </div>
        </section>

        {/* Company Info Section */}
        <section className="py-16 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="bg-caldeira-900 rounded-lg p-8 border border-gold-500/20">
                <h2 className="text-2xl font-bold text-white mb-6">
                  Sobre a {company.fullName}
                </h2>
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  {company.description}
                </p>
                
                <h3 className="text-xl font-semibold text-gold-500 mb-4">
                  O que oferecemos:
                </h3>
                <ul className="space-y-4 mb-8">
                  {company.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <ArrowRight className="h-5 w-5 text-gold-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-8 text-center">
                  <Link to={company.ctaLink}>
                    <Button className="bg-gold-500 text-black hover:bg-gold-600 px-6 py-2 text-lg">
                      {company.ctaText}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default CompanyDetail;
