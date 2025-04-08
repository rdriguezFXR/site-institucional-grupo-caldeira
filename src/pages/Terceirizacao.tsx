
import { useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import TerceirizacaoVisualForm from '../components/terceirizacao/TerceirizacaoVisualForm';
import Chatbot from '../components/chatbot/Chatbot';
import { motion } from 'framer-motion';
import { CheckCircle, ChevronRight, ArrowRight, Info } from 'lucide-react';

const ProcessStep = ({ number, title, description, delay = 0 }: { number: string; title: string; description: string; delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: delay * 0.2 }}
    viewport={{ once: true }}
    className="relative flex flex-col items-center text-center p-6 bg-caldeira-900 rounded-lg border border-gold-500/20"
  >
    <div className="absolute -top-6 bg-gold-500 rounded-full w-12 h-12 flex items-center justify-center text-black font-bold text-xl">
      {number}
    </div>
    <h3 className="mt-6 text-xl font-semibold text-gold-500 mb-3">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const Terceirizacao = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Terceirização - Grupo Caldeira';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-28 bg-caldeira-950 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556227702-d1e4e7b5c232?q=80&w=1740')] bg-cover bg-center opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black"></div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
          >
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                <span className="text-gold-500 block mb-2">Terceirização</span> 
                de Cosméticos Profissionais
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Transforme suas ideias em produtos de alta qualidade. Nossa estrutura completa 
                cuida de todo o processo, da formulação à entrega.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <a href="#solicitar-orcamento" className="px-8 py-3 bg-gold-500 text-black font-semibold rounded-md hover:bg-gold-600 transition-colors flex items-center">
                  Solicitar Orçamento <ArrowRight className="ml-2 h-5 w-5" />
                </a>
                <a href="#processo" className="px-8 py-3 bg-transparent border border-white text-white font-semibold rounded-md hover:bg-white/10 transition-colors flex items-center">
                  Conhecer o Processo <ChevronRight className="ml-2 h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* O Que É Section */}
        <section className="py-20 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">
                  O que é <span className="text-gold-500">Terceirização de Cosméticos?</span>
                </h2>
                <p className="text-lg text-gray-300 mb-6">
                  A terceirização de cosméticos permite que sua marca lance produtos no mercado 
                  sem a necessidade de investimento em infraestrutura industrial, equipe técnica 
                  especializada ou processos regulatórios complexos.
                </p>
                <p className="text-lg text-gray-300">
                  Trabalhamos como extensão do seu negócio, desenvolvendo produtos que atendam às 
                  suas especificações, mantendo total confidencialidade e exclusividade de fórmulas.
                </p>
                <div className="mt-8 flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 bg-gold-500/10 rounded-full p-1">
                      <CheckCircle className="h-5 w-5 text-gold-500" />
                    </div>
                    <p className="text-gray-300">
                      <span className="font-medium text-white">Formulações exclusivas</span> desenvolvidas para sua marca
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 bg-gold-500/10 rounded-full p-1">
                      <CheckCircle className="h-5 w-5 text-gold-500" />
                    </div>
                    <p className="text-gray-300">
                      <span className="font-medium text-white">Suporte regulatório</span> para registro na ANVISA
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 bg-gold-500/10 rounded-full p-1">
                      <CheckCircle className="h-5 w-5 text-gold-500" />
                    </div>
                    <p className="text-gray-300">
                      <span className="font-medium text-white">Flexibilidade de produção</span> com pedidos a partir de 100 unidades
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-gold-500/5 rounded-full blur-3xl"></div>
                <img 
                  src="https://images.unsplash.com/photo-1615799998603-7c6270a45196?q=80&w=1604" 
                  alt="Laboratório de cosméticos" 
                  className="rounded-lg shadow-xl w-full h-[400px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Serviços Section */}
        <section className="py-16 bg-caldeira-950 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-30"></div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-30"></div>
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-white mb-4">
                Nossos <span className="text-gold-500">Serviços</span>
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto">
                A Brasilian Dubai oferece serviços completos de terceirização para a indústria 
                de cosméticos, atendendo a diversas necessidades.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Card 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 group"
              >
                <h3 className="text-xl font-semibold text-gold-500 mb-4 group-hover:translate-x-1 transition-transform">Cosméticos Capilares</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Shampoos para diferentes tipos de cabelo</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Condicionadores e máscaras de hidratação</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Tratamentos específicos (anti-queda, pós-química)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Leave-ins e finalizadores</span>
                  </li>
                </ul>
              </motion.div>

              {/* Card 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 group"
              >
                <h3 className="text-xl font-semibold text-gold-500 mb-4 group-hover:translate-x-1 transition-transform">Dermocosméticos</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Cremes faciais com ativos específicos</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Produtos anti-idade e antissinais</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Hidratantes corporais com tecnologia avançada</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Produtos para pele sensível e tratamentos específicos</span>
                  </li>
                </ul>
              </motion.div>

              {/* Card 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 group"
              >
                <h3 className="text-xl font-semibold text-gold-500 mb-4 group-hover:translate-x-1 transition-transform">Perfumaria</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Perfumes de colônia e eau de parfum</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Body sprays e desodorantes</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Desenvolvimento de fragrâncias exclusivas</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Home fragrances e difusores</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Process Section with Steps */}
        <section id="processo" className="py-24 bg-black relative">
          <div className="absolute top-0 left-1/2 w-px h-full bg-gold-500/20"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-16 relative z-10"
            >
              <span className="bg-gold-500/10 text-gold-500 text-sm font-medium px-4 py-1 rounded-full inline-block mb-4">
                PASSO A PASSO
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Como funciona o processo de <span className="text-gold-500">terceirização</span>
              </h2>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                Nosso processo é estruturado para garantir qualidade e eficiência, 
                desde o briefing inicial até a entrega do produto final.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-20">
              <ProcessStep 
                number="1" 
                title="Briefing e Conceituação"
                description="Entendemos suas necessidades e objetivos para o produto. Definimos o conceito, público-alvo e características desejadas."
                delay={0.1}
              />
              
              <ProcessStep 
                number="2" 
                title="Desenvolvimento de Fórmula"
                description="Nossa equipe técnica desenvolve uma formulação exclusiva que atenda aos requisitos funcionais e sensoriais do seu produto."
                delay={0.2}
              />
              
              <ProcessStep 
                number="3" 
                title="Testes e Aprovação"
                description="Realizamos testes de estabilidade, eficácia e segurança. Você recebe amostras para aprovação antes da produção em escala."
                delay={0.3}
              />
              
              <ProcessStep 
                number="4" 
                title="Processo Regulatório"
                description="Cuidamos de toda a documentação necessária para registro do produto junto à ANVISA e outros órgãos reguladores."
                delay={0.4}
              />
              
              <ProcessStep 
                number="5" 
                title="Produção em Escala"
                description="Com a fórmula aprovada, iniciamos a produção na escala solicitada, seguindo rigorosos protocolos de qualidade."
                delay={0.5}
              />
              
              <ProcessStep 
                number="6" 
                title="Envase e Entrega"
                description="Realizamos o envase nas embalagens escolhidas, aplicação de rótulos e preparação para entrega conforme logística definida."
                delay={0.6}
              />
            </div>

            <div className="mt-16 text-center">
              <div className="inline-block bg-caldeira-900 border border-gold-500/20 p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-gold-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-300 text-left">
                    Todo o processo pode levar de <span className="text-white font-medium">45 a 90 dias</span>, dependendo da complexidade do produto 
                    e dos requisitos regulatórios específicos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 bg-caldeira-950">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-white mb-4">
                Por que <span className="text-gold-500">escolher</span> a Brasilian Dubai?
              </h2>
              <p className="text-gray-400">
                Entendemos que o sucesso da sua marca depende da qualidade dos produtos. 
                Oferecemos soluções completas e personalizadas.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {/* Feature 1 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/30"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-gold-500/20 rounded-full p-3 mr-4">
                    <CheckCircle className="h-6 w-6 text-gold-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Expertise no Mercado</h3>
                </div>
                <p className="text-gray-300 ml-16">
                  Contamos com uma equipe de especialistas em desenvolvimento de produtos 
                  cosméticos e conhecemos profundamente o mercado.
                </p>
              </motion.div>

              {/* Feature 2 */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/30"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-gold-500/20 rounded-full p-3 mr-4">
                    <CheckCircle className="h-6 w-6 text-gold-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Processos Regulatórios</h3>
                </div>
                <p className="text-gray-300 ml-16">
                  Cuidamos de toda a documentação e processos junto à ANVISA, 
                  garantindo que seus produtos atendam às exigências legais.
                </p>
              </motion.div>

              {/* Feature 3 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/30"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-gold-500/20 rounded-full p-3 mr-4">
                    <CheckCircle className="h-6 w-6 text-gold-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Personalização Total</h3>
                </div>
                <p className="text-gray-300 ml-16">
                  Desenvolvemos produtos totalmente personalizados para sua marca, 
                  desde a fórmula até a embalagem.
                </p>
              </motion.div>

              {/* Feature 4 */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/30"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-gold-500/20 rounded-full p-3 mr-4">
                    <CheckCircle className="h-6 w-6 text-gold-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Matérias-Primas Premium</h3>
                </div>
                <p className="text-gray-300 ml-16">
                  Utilizamos apenas insumos de alta qualidade, selecionados 
                  rigorosamente para garantir produtos eficazes e seguros.
                </p>
              </motion.div>

              {/* Feature 5 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                viewport={{ once: true }}
                className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/30"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-gold-500/20 rounded-full p-3 mr-4">
                    <CheckCircle className="h-6 w-6 text-gold-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Logística Integrada</h3>
                </div>
                <p className="text-gray-300 ml-16">
                  Oferecemos opções de logística completa para seus produtos, 
                  permitindo que você se concentre apenas nas vendas.
                </p>
              </motion.div>

              {/* Feature 6 */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                viewport={{ once: true }}
                className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/30"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-gold-500/20 rounded-full p-3 mr-4">
                    <CheckCircle className="h-6 w-6 text-gold-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Suporte Contínuo</h3>
                </div>
                <p className="text-gray-300 ml-16">
                  Nossa equipe está sempre disponível para dar suporte em todas as 
                  etapas, desde o desenvolvimento até a pós-venda.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section id="solicitar-orcamento" className="py-20 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-white mb-4">
                Solicite um <span className="text-gold-500">Orçamento</span>
              </h2>
              <p className="text-gray-400">
                Selecione as opções abaixo para seu produto e entraremos 
                em contato para discutir as melhores soluções para sua marca.
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <TerceirizacaoVisualForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Terceirizacao;
