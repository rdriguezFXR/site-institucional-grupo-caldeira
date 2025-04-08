
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chatbot/Chatbot';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  ArrowRight, 
  Users, 
  Medal, 
  TrendingUp, 
  HandshakeIcon
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

// Mock data for sales team
const salesTeam = [
  {
    id: 1,
    name: 'Ana Silva',
    role: 'Gerente de Vendas',
    region: 'São Paulo',
    photo: 'https://i.pravatar.cc/150?img=1',
    achievements: 'Vendedor do Ano 2023',
    description: 'Especialista em produtos cosméticos premium com mais de 10 anos de experiência no setor.'
  },
  {
    id: 2,
    name: 'Carlos Santos',
    role: 'Representante Regional',
    region: 'Rio de Janeiro',
    photo: 'https://i.pravatar.cc/150?img=3',
    achievements: 'Maior Volume de Vendas',
    description: 'Forte experiência em desenvolvimento de novos mercados e expansão de territórios de vendas.'
  },
  {
    id: 3,
    name: 'Mariana Costa',
    role: 'Consultora de Vendas',
    region: 'Minas Gerais',
    photo: 'https://i.pravatar.cc/150?img=5',
    achievements: 'Melhor Relacionamento com Clientes',
    description: 'Especializada em treinamento e desenvolvimento de novos vendedores.'
  },
  {
    id: 4,
    name: 'Ricardo Oliveira',
    role: 'Representante Comercial',
    region: 'Nordeste',
    photo: 'https://i.pravatar.cc/150?img=8',
    achievements: 'Maior Crescimento 2023',
    description: 'Focado em desenvolvimento de mercado e abertura de novos canais de distribuição.'
  }
];

const Revendedores = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Vendedores - Grupo Caldeira';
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
                Nossa Equipe de <span className="text-gold-500">Vendedores</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Conheça os profissionais que representam o Grupo Caldeira e 
                descubra como fazer parte da nossa equipe de sucesso.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#team">
                  <Button variant="outline" className="border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black px-6 py-6 text-lg">
                    Conhecer a Equipe
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
                <a href="#join">
                  <Button className="bg-gold-500 text-black hover:bg-gold-600 px-6 py-6 text-lg">
                    Tornar-se Vendedor
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="py-16 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                <span className="text-gold-500">Vendedores</span> Destaque
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto">
                Nossa equipe de vendedores é formada por profissionais apaixonados, 
                dedicados a fornecer o melhor atendimento e conhecimento sobre nossos produtos.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {salesTeam.map((member) => (
                <div key={member.id} className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 flex flex-col items-center">
                  <Avatar className="w-24 h-24 border-2 border-gold-500 mb-4">
                    <AvatarImage src={member.photo} alt={member.name} />
                    <AvatarFallback className="bg-gold-500/20 text-gold-500">{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-semibold text-white mb-1 text-center">{member.name}</h3>
                  <p className="text-gold-500 mb-1 text-center">{member.role}</p>
                  <p className="text-gray-400 mb-3 text-center">{member.region}</p>
                  <div className="bg-caldeira-800/50 rounded-md px-3 py-1 mb-3 inline-flex items-center">
                    <Medal className="h-4 w-4 text-gold-500 mr-2" />
                    <span className="text-sm text-gray-300">{member.achievements}</span>
                  </div>
                  <p className="text-gray-400 text-center text-sm">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Join Section */}
        <section className="py-16 bg-caldeira-950">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                Por Que <span className="text-gold-500">Ser Vendedor</span>
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto">
                Oferecemos excelentes oportunidades para profissionais ambiciosos que desejam 
                crescer em um mercado dinâmico e em constante expansão.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-gold-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Crescimento Profissional</h3>
                <p className="text-gray-400 mb-4">
                  Programa de carreira estruturado com oportunidades de crescimento e desenvolvimento contínuo.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Treinamentos especializados</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Plano de carreira definido</span>
                  </li>
                </ul>
              </div>

              <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                  <Medal className="h-6 w-6 text-gold-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Remuneração Competitiva</h3>
                <p className="text-gray-400 mb-4">
                  Sistema de remuneração baseado em resultados com premiações e comissões atrativas.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Comissões crescentes</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Bônus por desempenho</span>
                  </li>
                </ul>
              </div>

              <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-gold-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Ambiente Colaborativo</h3>
                <p className="text-gray-400 mb-4">
                  Faça parte de uma equipe dinâmica e colaborativa que compartilha conhecimento e estratégias.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Eventos e workshops</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Cultura de cooperação</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How to Join Section */}
        <section id="join" className="py-16 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                Como se <span className="text-gold-500">Juntar a Nós</span>
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto">
                O processo para se tornar um vendedor do Grupo Caldeira é simples e transparente. 
                Siga os passos abaixo e inicie sua jornada de sucesso conosco.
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
                    Envie seu Currículo
                  </h3>
                  <p className="text-gray-400">
                    Envie seu currículo atualizado através do formulário de candidatura. 
                    Inclua suas experiências anteriores em vendas e quais regiões você poderia atender.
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
                    Entrevista e Avaliação
                  </h3>
                  <p className="text-gray-400">
                    Após análise do currículo, candidatos selecionados serão convidados para uma entrevista 
                    com nossa equipe de recrutamento e gestores comerciais.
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
                    Treinamento Inicial
                  </h3>
                  <p className="text-gray-400">
                    Os candidatos aprovados passarão por um programa de treinamento abrangente sobre 
                    nossos produtos, técnicas de vendas e processos internos.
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
                    Início das Atividades
                  </h3>
                  <p className="text-gray-400">
                    Após concluir o treinamento com sucesso, você receberá seu território de vendas, 
                    catálogo de produtos e todo o suporte necessário para iniciar sua jornada.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-caldeira-950">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                O Que Nossos <span className="text-gold-500">Vendedores Dizem</span>
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto">
                Conheça as experiências de quem faz parte da nossa equipe de vendas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-caldeira-900 rounded-lg p-8 border border-gold-500/10 relative">
                <div className="text-gold-500 text-5xl font-serif absolute top-4 left-4 opacity-30">"</div>
                <p className="text-gray-300 mb-6 relative z-10">
                  "Trabalhar como vendedor no Grupo Caldeira transformou minha carreira. O treinamento e 
                  suporte que recebo me permitiram superar minhas metas consistentemente e crescer profissionalmente."
                </p>
                <div className="flex items-center">
                  <Avatar className="h-12 w-12 mr-4 border border-gold-500/30">
                    <AvatarImage src="https://i.pravatar.cc/150?img=11" />
                    <AvatarFallback className="bg-gold-500/20 text-gold-500">JP</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-white">João Paulo</p>
                    <p className="text-sm text-gray-400">Vendedor desde 2020</p>
                  </div>
                </div>
              </div>

              <div className="bg-caldeira-900 rounded-lg p-8 border border-gold-500/10 relative">
                <div className="text-gold-500 text-5xl font-serif absolute top-4 left-4 opacity-30">"</div>
                <p className="text-gray-300 mb-6 relative z-10">
                  "A possibilidade de crescimento aqui é real. Comecei como vendedora júnior e em 
                  apenas dois anos fui promovida para coordenadora de equipe. O sistema de comissões 
                  e bonificações é extremamente motivador."
                </p>
                <div className="flex items-center">
                  <Avatar className="h-12 w-12 mr-4 border border-gold-500/30">
                    <AvatarImage src="https://i.pravatar.cc/150?img=20" />
                    <AvatarFallback className="bg-gold-500/20 text-gold-500">LC</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-white">Luísa Carvalho</p>
                    <p className="text-sm text-gray-400">Coordenadora de Vendas</p>
                  </div>
                </div>
              </div>

              <div className="bg-caldeira-900 rounded-lg p-8 border border-gold-500/10 relative">
                <div className="text-gold-500 text-5xl font-serif absolute top-4 left-4 opacity-30">"</div>
                <p className="text-gray-300 mb-6 relative z-10">
                  "O que mais me impressiona é a qualidade dos produtos que representamos. Isso torna 
                  meu trabalho muito mais fácil, pois tenho confiança total no que estou vendendo. 
                  A equipe é incrível e sempre pronta para ajudar."
                </p>
                <div className="flex items-center">
                  <Avatar className="h-12 w-12 mr-4 border border-gold-500/30">
                    <AvatarImage src="https://i.pravatar.cc/150?img=14" />
                    <AvatarFallback className="bg-gold-500/20 text-gold-500">MF</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-white">Marcos Ferreira</p>
                    <p className="text-sm text-gray-400">Representante Regional</p>
                  </div>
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
                Pronto para <span className="text-gold-500">dar o próximo passo?</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Junte-se à nossa equipe de vendedores de sucesso e descubra uma carreira repleta 
                de oportunidades e reconhecimento.
              </p>
              <Link to="/contato">
                <Button className="bg-gold-500 text-black hover:bg-gold-600 px-8 py-6 text-lg">
                  Candidate-se Agora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <p className="text-gray-400 mt-4">
                Já é vendedor? <Link to="/login" className="text-gold-500 hover:underline">Faça login aqui</Link>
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
