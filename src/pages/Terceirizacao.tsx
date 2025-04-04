import { useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import TerceirizacaoForm from '../components/terceirizacao/TerceirizacaoForm';
import Chatbot from '../components/chatbot/Chatbot';
import { ArrowRight, CheckCircle } from 'lucide-react';
const Terceirizacao = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Terceirização - Grupo Caldeira';
  }, []);
  return <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <main className="flex-grow bg-gray-500">
        {/* Hero Section */}
        <section className="relative py-20 bg-caldeira-950">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-80 bg-slate-400"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold text-white mb-6">
                <span className="text-gold-500">Terceirização</span> de Cosméticos 
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Desenvolvemos produtos personalizados para sua marca brilhar no mercado. 
                Do conceito à entrega, cuidamos de todo o processo.
              </p>
            </div>
          </div>
        </section>

        {/* Serviços Section */}
        <section className="">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 my-[44px] bg-slate-50">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-slate-950">
                Nossos <span className="text-gold-500">Serviços</span>
              </h2>
              <p className="max-w-3xl mx-auto text-slate-950 text-lg font-normal">
                A Brasilian Dubai oferece serviços completos de terceirização para a indústria 
                de cosméticos, atendendo a diversas necessidades.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="rounded-lg p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 bg-gray-500">
                <h3 className="text-xl font-semibold text-gold-500 mb-4">Cosméticos Capilares</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-950 ">Shampoos para diferentes tipos de cabelo</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-950">Condicionadores e máscaras de hidratação</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-950">Tratamentos específicos (anti-queda, pós-química)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="font-normal text-slate-950">Leave-ins e finalizadores</span>
                  </li>
                </ul>
              </div>

              {/* Card 2 */}
              <div className="rounded-lg p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 bg-gray-500">
                <h3 className="text-xl font-semibold text-gold-500 mb-4">Dermocosméticos</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-950">Cremes faciais com ativos específicos</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-950">Produtos anti-idade e antissinais</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-950">Hidratantes corporais com tecnologia avançada</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-950">Produtos para pele sensível e tratamentos específicos</span>
                  </li>
                </ul>
              </div>

              {/* Card 3 */}
              <div className="rounded-lg p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 bg-gray-500">
                <h3 className="text-xl font-semibold text-gold-500 mb-4">Perfumaria</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-950">Perfumes de colônia e eau de parfum</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-950">Body sprays e desodorantes</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-950">Desenvolvimento de fragrâncias exclusivas</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-950">Home fragrances e difusores</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 bg-gray-500 my-[40px]">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                Por que <span className="text-gold-500">escolher</span> a Brasilian Dubai?
              </h2>
              <p className="text-slate-950 text-lg font-semibold">
                Entendemos que o sucesso da sua marca depende da qualidade dos produtos. 
                Oferecemos soluções completas e personalizadas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 items-center">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gold-500/10 rounded-full p-2">
                    <ArrowRight className="h-6 w-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Expertise no Mercado</h3>
                    <p className="text-slate-950">
                      Contamos com uma equipe de especialistas em desenvolvimento de produtos 
                      cosméticos e conhecemos profundamente o mercado.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gold-500/10 rounded-full p-2">
                    <ArrowRight className="h-6 w-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Processos Regulatórios</h3>
                    <p className="text-slate-950">
                      Cuidamos de toda a documentação e processos junto à ANVISA, 
                      garantindo que seus produtos atendam às exigências legais.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gold-500/10 rounded-full p-2">
                    <ArrowRight className="h-6 w-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Personalização Total</h3>
                    <p className="text-slate-950">
                      Desenvolvemos produtos totalmente personalizados para sua marca, 
                      desde a fórmula até a embalagem.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gold-500/10 rounded-full p-2">
                    <ArrowRight className="h-6 w-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Matérias-Primas Premium</h3>
                    <p className="text-slate-950">
                      Utilizamos apenas insumos de alta qualidade, selecionados 
                      rigorosamente para garantir produtos eficazes e seguros.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gold-500/10 rounded-full p-2">
                    <ArrowRight className="h-6 w-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Logística Integrada</h3>
                    <p className="text-slate-950">
                      Oferecemos opções de logística completa para seus produtos, 
                      permitindo que você se concentre apenas nas vendas.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gold-500/10 rounded-full p-2">
                    <ArrowRight className="h-6 w-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Suporte Contínuo</h3>
                    <p className="text-slate-950 py-0 mx-0 my-0">
                      Nossa equipe está sempre disponível para dar suporte em todas as 
                      etapas, desde o desenvolvimento até a pós-venda.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="my-0 py-[90px] bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-slate-950">
                Solicite um <span className="text-gold-500">Orçamento</span>
              </h2>
              <p className="text-slate-800">
                Preencha o formulário abaixo com os detalhes do seu projeto e entraremos 
                em contato para discutir as melhores soluções para sua marca.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <TerceirizacaoForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>;
};
export default Terceirizacao;