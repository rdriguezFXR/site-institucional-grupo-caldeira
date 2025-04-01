
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chatbot/Chatbot';
import { Button } from '@/components/ui/button';
import { CheckCircle, ArrowRight } from 'lucide-react';

const Revendedores = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Revendedores - Grupo Caldeira';
  }, []);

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
                Seja um <span className="text-gold-500">Revendedor</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Faça parte da nossa rede de vendedores e tenha acesso a produtos exclusivos 
                com preços especiais e suporte completo.
              </p>
              <Link to="/login">
                <Button className="bg-gold-500 text-black hover:bg-gold-600 px-8 py-6 text-lg">
                  Cadastre-se Agora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                <span className="text-gold-500">Vantagens</span> para Revendedores
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto">
                Oferecemos um programa completo para que você possa crescer e ter sucesso nas vendas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                  <span className="text-gold-500 text-xl font-bold">1</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Preços Especiais</h3>
                <p className="text-gray-400 mb-4">
                  Tenha acesso a preços diferenciados com margens atrativas para revenda.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Até 40% de desconto no preço sugerido</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Promoções exclusivas para revendedores</span>
                  </li>
                </ul>
              </div>

              {/* Card 2 */}
              <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                  <span className="text-gold-500 text-xl font-bold">2</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Suporte e Treinamento</h3>
                <p className="text-gray-400 mb-4">
                  Receba todo o suporte necessário para desenvolver suas vendas.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Treinamentos sobre produtos e vendas</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Material de marketing profissional</span>
                  </li>
                </ul>
              </div>

              {/* Card 3 */}
              <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                  <span className="text-gold-500 text-xl font-bold">3</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Dashboard Exclusivo</h3>
                <p className="text-gray-400 mb-4">
                  Acesse uma plataforma completa para gerenciar suas vendas.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Acompanhamento de pedidos em tempo real</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Relatórios de desempenho e comissões</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 bg-caldeira-950">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                Como <span className="text-gold-500">Funciona</span>
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto">
                Tornar-se um revendedor é simples e rápido. Siga os passos abaixo e 
                comece a vender nossos produtos.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="relative pl-10 pb-10">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500 to-gold-500/30"></div>
                
                <div className="absolute left-0 top-0 bg-black z-10">
                  <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center">
                    <span className="text-black font-bold">1</span>
                  </div>
                </div>
                
                <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Cadastro
                  </h3>
                  <p className="text-gray-400">
                    Preencha o formulário de cadastro com seus dados pessoais e informações 
                    para contato. O processo é rápido e seguro.
                  </p>
                </div>
              </div>

              <div className="relative pl-10 pb-10">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500 to-gold-500/30"></div>
                
                <div className="absolute left-0 top-0 bg-black z-10">
                  <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center">
                    <span className="text-black font-bold">2</span>
                  </div>
                </div>
                
                <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Aprovação
                  </h3>
                  <p className="text-gray-400">
                    Nossa equipe analisará seu cadastro e, após aprovação, 
                    você receberá um email com suas credenciais de acesso.
                  </p>
                </div>
              </div>

              <div className="relative pl-10 pb-10">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500 to-gold-500/30"></div>
                
                <div className="absolute left-0 top-0 bg-black z-10">
                  <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center">
                    <span className="text-black font-bold">3</span>
                  </div>
                </div>
                
                <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Treinamento
                  </h3>
                  <p className="text-gray-400">
                    Participe do treinamento online sobre nossos produtos e 
                    técnicas de vendas eficientes para maximizar seus resultados.
                  </p>
                </div>
              </div>

              <div className="relative pl-10">
                <div className="absolute left-0 top-0 bg-black z-10">
                  <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center">
                    <span className="text-black font-bold">4</span>
                  </div>
                </div>
                
                <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Comece a Vender
                  </h3>
                  <p className="text-gray-400">
                    Acesse o catálogo completo, faça seus pedidos e comece 
                    a vender produtos de alta qualidade com excelentes margens.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-caldeira-900 rounded-lg p-10 border border-gold-500/20 text-center">
              <h2 className="text-3xl font-bold text-white mb-6">
                Pronto para <span className="text-gold-500">começar?</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Junte-se à nossa rede de revendedores e descubra o potencial 
                dos nossos produtos para impulsionar seus negócios.
              </p>
              <Link to="/login">
                <Button className="bg-gold-500 text-black hover:bg-gold-600 px-8 py-6 text-lg">
                  Cadastre-se como Revendedor
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <p className="text-gray-400 mt-4">
                Já é revendedor? <Link to="/login" className="text-gold-500 hover:underline">Faça login aqui</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Revendedores;
