
import React from 'react';
import { 
  TrendingUp, 
  Award, 
  BarChart, 
  Gift 
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const LikeBusinessModel = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white" id="modelo">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Como Funciona</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Descubra como o nosso modelo de Marketing Multinível transforma dedicação em resultados
          </p>
        </div>

        <Tabs defaultValue="marketing" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-10">
            <TabsTrigger value="marketing">Modelo de Marketing</TabsTrigger>
            <TabsTrigger value="carreira">Plano de Carreira</TabsTrigger>
            <TabsTrigger value="vantagens">Vantagens</TabsTrigger>
          </TabsList>
          
          <TabsContent value="marketing" className="p-6 bg-white rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/2">
                <h3 className="text-2xl font-bold text-purple-800 mb-4">Nosso Modelo de Marketing Multinível</h3>
                <p className="text-gray-700 mb-4">
                  Descubra como o nosso modelo de Marketing Multinível transforma sua dedicação em resultados, 
                  oferecendo a você a chance de empreender com produtos de qualidade e suporte contínuo.
                </p>
                
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex-shrink-0">
                      <TrendingUp className="h-5 w-5 text-purple-600" />
                    </div>
                    <p className="text-gray-700">Ganhos baseados em volume de vendas pessoais e da equipe</p>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex-shrink-0">
                      <TrendingUp className="h-5 w-5 text-purple-600" />
                    </div>
                    <p className="text-gray-700">Sistema de bônus e incentivos por desempenho</p>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex-shrink-0">
                      <TrendingUp className="h-5 w-5 text-purple-600" />
                    </div>
                    <p className="text-gray-700">Oportunidade de construção de rede internacional</p>
                  </li>
                </ul>
              </div>
              
              <div className="md:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1595475207225-428b62beb10f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80" 
                  alt="Modelo de Marketing Multinível" 
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="carreira" className="p-6 bg-white rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/2 order-2 md:order-1">
                <img 
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80" 
                  alt="Plano de Carreira" 
                  className="rounded-lg shadow-lg"
                />
              </div>
              
              <div className="md:w-1/2 order-1 md:order-2">
                <h3 className="text-2xl font-bold text-purple-800 mb-4">Plano de Carreira</h3>
                <p className="text-gray-700 mb-4">
                  Cresça com a gente! Alcance novos níveis de sucesso com nosso plano de carreira estruturado, 
                  recompensas exclusivas e reconhecimento pelo seu esforço.
                </p>
                
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex-shrink-0">
                      <Award className="h-5 w-5 text-purple-600" />
                    </div>
                    <p className="text-gray-700">Seis níveis de carreira com benefícios crescentes</p>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex-shrink-0">
                      <Award className="h-5 w-5 text-purple-600" />
                    </div>
                    <p className="text-gray-700">Viagens internacionais para os melhores desempenhos</p>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex-shrink-0">
                      <Award className="h-5 w-5 text-purple-600" />
                    </div>
                    <p className="text-gray-700">Bônus de liderança e participação nos lucros</p>
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="vantagens" className="p-6 bg-white rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/2">
                <h3 className="text-2xl font-bold text-purple-800 mb-4">Vantagens de Ser Membro</h3>
                <p className="text-gray-700 mb-4">
                  Ao se tornar membro, você recebe mais do que uma oportunidade de negócio. Oferecemos treinamentos, 
                  eventos, suporte dedicado e benefícios financeiros que impulsionam seu sucesso.
                </p>
                
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex-shrink-0">
                      <Gift className="h-5 w-5 text-purple-600" />
                    </div>
                    <p className="text-gray-700">Descontos exclusivos em todos os produtos da linha</p>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex-shrink-0">
                      <BarChart className="h-5 w-5 text-purple-600" />
                    </div>
                    <p className="text-gray-700">Acesso à plataforma de gestão de equipe e vendas</p>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex-shrink-0">
                      <Gift className="h-5 w-5 text-purple-600" />
                    </div>
                    <p className="text-gray-700">Treinamentos presenciais e online com especialistas</p>
                  </li>
                </ul>
              </div>
              
              <div className="md:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1552581234-26160f608093?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80" 
                  alt="Vantagens de Ser Membro" 
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default LikeBusinessModel;
