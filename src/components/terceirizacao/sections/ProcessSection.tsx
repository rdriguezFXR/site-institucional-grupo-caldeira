
import { motion } from 'framer-motion';
import ProcessStep from './ProcessStep';
import { Info } from 'lucide-react';

const ProcessSection = () => {
  const processSteps = [
    {
      number: "1",
      title: "Briefing e Conceituação",
      description: "Entendemos suas necessidades e objetivos para o produto. Definimos o conceito, público-alvo e características desejadas.",
    },
    {
      number: "2",
      title: "Desenvolvimento de Fórmula",
      description: "Nossa equipe técnica desenvolve uma formulação exclusiva que atenda aos requisitos funcionais e sensoriais do seu produto.",
    },
    {
      number: "3",
      title: "Testes e Aprovação",
      description: "Realizamos testes de estabilidade, eficácia e segurança. Você recebe amostras para aprovação antes da produção em escala.",
    },
    {
      number: "4",
      title: "Processo Regulatório",
      description: "Cuidamos de toda a documentação necessária para registro do produto junto à ANVISA e outros órgãos reguladores.",
    },
    {
      number: "5",
      title: "Produção em Escala",
      description: "Com a fórmula aprovada, iniciamos a produção na escala solicitada, seguindo rigorosos protocolos de qualidade.",
    },
    {
      number: "6",
      title: "Envase e Entrega",
      description: "Realizamos o envase nas embalagens escolhidas, aplicação de rótulos e preparação para entrega conforme logística definida.",
    }
  ];

  return (
    <section id="processo" className="py-24 bg-caldeira-50 dark:bg-caldeira-800 relative">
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
          <h2 className="text-3xl md:text-4xl font-bold text-caldeira-900 dark:text-white mb-4">
            Como funciona o processo de <span className="text-gold-500">terceirização</span>
          </h2>
          <p className="text-lg text-caldeira-700 dark:text-gray-300 max-w-3xl mx-auto">
            Nosso processo é estruturado para garantir qualidade e eficiência, 
            desde o briefing inicial até a entrega do produto final.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-20">
          {processSteps.map((step, index) => (
            <ProcessStep 
              key={index}
              number={step.number} 
              title={step.title}
              description={step.description}
              delay={index + 1}
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-caldeira-200 dark:bg-caldeira-900 border border-gold-500/20 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-gold-500 mt-1 flex-shrink-0" />
              <p className="text-caldeira-700 dark:text-gray-300 text-left">
                Todo o processo pode levar de <span className="text-caldeira-900 dark:text-white font-medium">45 a 90 dias</span>, dependendo da complexidade do produto 
                e dos requisitos regulatórios específicos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
