import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chatbot/Chatbot';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users } from 'lucide-react';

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

  // Special case for Agora Sou - show the dedicated page
  if (companySlug === 'agora-sou') {
    return (
      <div className="flex flex-col min-h-screen bg-white">
        <Header />
        <main className="flex-grow">
          {/* Hero Banner */}
          <section className="w-full bg-gold-50 py-16 md:py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNFQzAwOEIiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0aDR2MWgtNHYtMXptMC0yaDF2NGgtMXYtNHptMTYgNGg0djFoLTR2LTF6bTAtMmgxdjRoLTF2LTR6bS0zMiAyaDR2MWgtNHYtMXptMC0yaDF2NGgtMXYtNHptMTYgNGg0djFoLTR2LTF6bTAtMmgxdjRoLTF2LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-10"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                    <span className="text-gold-500">Agora Sou</span> Cosméticos
                  </h1>
                  <p className="text-xl text-gray-600 mb-8">
                    Uma linha exclusiva com produtos feitos para realçar sua beleza natural,
                    com fórmulas inovadoras e resultados transformadores.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link to="#produtos">
                      <Button className="bg-gold-500 text-black hover:bg-gold-600 px-6 py-2 text-lg">
                        Conheça os Produtos
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                    <Link to="#seja-influencer">
                      <Button variant="outline" className="border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black px-6 py-2 text-lg">
                        Seja uma Influencer
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <div className="relative">
                    <img 
                      src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1187&q=80" 
                      alt="Produtos Agora Sou" 
                      className="rounded-lg shadow-xl"
                    />
                    <div className="absolute -bottom-4 -right-4 bg-white p-3 rounded-lg shadow-lg">
                      <span className="text-gold-500 font-bold text-xl">Resultados Reais</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Nossa Missão */}
          <section className="py-16 bg-white" id="missao">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossa Missão</h2>
                <p className="text-lg text-gray-600">
                  Desenvolver produtos que transformam vidas através da beleza, com fórmulas exclusivas 
                  que respeitam a diversidade de cada pessoa.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Qualidade Premium</h3>
                  <p className="text-gray-600">Ingredientes selecionados para garantir resultados excepcionais e duradouros.</p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Para Todos</h3>
                  <p className="text-gray-600">Produtos desenvolvidos para atender a diversidade de características e necessidades.</p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Compromisso Social</h3>
                  <p className="text-gray-600">Políticas sustentáveis e inclusivas que beneficiam pessoas e comunidades.</p>
                </div>
              </div>
            </div>
          </section>
          
          {/* Produtos */}
          <section className="py-16 bg-gray-50" id="produtos">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Produtos</h2>
                <p className="text-lg text-gray-600">
                  Conheça nossa linha exclusiva de produtos para cuidados pessoais
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-xl hover:-translate-y-1">
                    <div className="h-64 overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                      <p className="text-gray-600 mb-4">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-gold-500 font-bold text-xl">R$ {product.price.toFixed(2)}</span>
                        <Button className="bg-gold-500 text-black hover:bg-gold-600">Ver Detalhes</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-12">
                <Link to="/terceirizacao">
                  <Button className="bg-white border border-gold-500 text-gold-500 hover:bg-gold-50 px-6 py-2 text-lg">
                    Ver Catálogo Completo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </section>
          
          {/* Seja uma Influencer */}
          <section className="py-16 bg-white" id="seja-influencer">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-5xl mx-auto">
                <div className="bg-gradient-to-br from-gold-50 to-gold-100 rounded-2xl p-8 md:p-12 shadow-xl">
                  <div className="flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                      <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Torne-se uma <span className="text-gold-500">Influenciadora</span>
                      </h2>
                      <p className="text-gray-700 mb-6">
                        Junte-se ao nosso time de influenciadoras e tenha acesso a produtos exclusivos, 
                        comissões atrativas e um programa de relacionamento único.
                      </p>
                      <ul className="space-y-3 mb-6">
                        <li className="flex items-center">
                          <svg className="w-5 h-5 text-gold-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span>Produtos exclusivos para divulgação</span>
                        </li>
                        <li className="flex items-center">
                          <svg className="w-5 h-5 text-gold-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span>Códigos promocionais personalizados</span>
                        </li>
                        <li className="flex items-center">
                          <svg className="w-5 h-5 text-gold-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span>Comissões atrativas por vendas</span>
                        </li>
                        <li className="flex items-center">
                          <svg className="w-5 h-5 text-gold-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span>Treinamentos exclusivos</span>
                        </li>
                      </ul>
                      <Button className="bg-gold-500 text-black hover:bg-gold-600 px-6 py-2 text-lg">
                        <Users className="mr-2 h-5 w-5" />
                        Quero ser Influencer
                      </Button>
                    </div>
                    <div className="md:w-1/2">
                      <img 
                        src="https://images.unsplash.com/photo-1616091093714-c64882e9ab55?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1180&q=80" 
                        alt="Seja uma Influencer" 
                        className="rounded-lg shadow-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          
          {/* Depoimentos */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Depoimentos</h2>
                <p className="text-lg text-gray-600">
                  O que nossas clientes dizem sobre os produtos
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center mb-4">
                      <div className="mr-4">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold">{testimonial.name}</h3>
                        <div className="flex text-gold-500">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600">"{testimonial.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          
          {/* CTA - Call to Action */}
          <section className="py-16 bg-gold-500">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">Transforme-se com Agora Sou</h2>
                <p className="text-lg text-black/80 mb-8">
                  Descubra o poder dos nossos produtos e faça parte da nossa comunidade.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link to="#produtos">
                    <Button className="bg-black text-white hover:bg-black/80 px-6 py-2 text-lg">
                      Ver Produtos
                    </Button>
                  </Link>
                  <Link to="/contato">
                    <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white px-6 py-2 text-lg">
                      Fale Conosco
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <Chatbot />
      </div>
    );
  }

  // Regular company detail page for others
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

// Dados de exemplo para produtos
const products = [
  {
    id: 1,
    name: "Máscara Capilar Hidratação Intensiva",
    description: "Tratamento profundo que recupera e hidrata os fios danificados em até 3 minutos.",
    price: 59.90,
    image: "https://images.unsplash.com/photo-1626784215021-2e914faa9075?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  },
  {
    id: 2,
    name: "Óleo Reparador Multifuncional",
    description: "Óleo versátil para cabelos, corpo e rosto com 7 óleos essenciais para nutrição completa.",
    price: 89.90,
    image: "https://images.unsplash.com/photo-1643185450492-6ba77dea00f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1167&q=80"
  },
  {
    id: 3,
    name: "Sérum Anti-Frizz Protetor Térmico",
    description: "Controle instantâneo do frizz com proteção contra o calor de até 230°C.",
    price: 69.90,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  },
  {
    id: 4,
    name: "Shampoo Micelar Purificante",
    description: "Limpeza profunda sem ressecar, removendo impurezas e resíduos de produtos.",
    price: 49.90,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1974&q=80"
  },
  {
    id: 5,
    name: "Creme Reconstrutor Pós-Química",
    description: "Recuperação intensa para cabelos quimicamente tratados e danificados.",
    price: 75.90,
    image: "https://images.unsplash.com/photo-1611323593958-f9f9d6379379?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  },
  {
    id: 6,
    name: "Leave-in Multibeneficios",
    description: "10 benefícios em um único produto para cabelos perfeitos todos os dias.",
    price: 55.90,
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  }
];

// Dados de exemplo para depoimentos
const testimonials = [
  {
    name: "Ana Paula",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80",
    comment: "Uso a Máscara Capilar há 3 meses e meu cabelo está irreconhecível. Nunca tive um resultado tão rápido e duradouro!"
  },
  {
    name: "Carolina Silva",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1061&q=80",
    comment: "O Óleo Reparador é multiuso de verdade! Uso no cabelo, pele e até nas cutículas. O cheiro é maravilhoso e rende muito."
  },
  {
    name: "Fernanda Moreira",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=776&q=80",
    comment: "Sou influenciadora da marca há 6 meses e não só adoro os produtos como o suporte que recebo. Programa sério e lucrativo!"
  }
];

export default CompanyDetail;
