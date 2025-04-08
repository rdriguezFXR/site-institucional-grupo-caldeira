
import { motion } from 'framer-motion';
import FeatureCard from './FeatureCard';

const WhyChooseUsSection = () => {
  const features = [
    {
      title: "Expertise no Mercado",
      description: "Contamos com uma equipe de especialistas em desenvolvimento de produtos cosméticos e conhecemos profundamente o mercado."
    },
    {
      title: "Processos Regulatórios",
      description: "Cuidamos de toda a documentação e processos junto à ANVISA, garantindo que seus produtos atendam às exigências legais."
    },
    {
      title: "Personalização Total",
      description: "Desenvolvemos produtos totalmente personalizados para sua marca, desde a fórmula até a embalagem."
    },
    {
      title: "Matérias-Primas Premium",
      description: "Utilizamos apenas insumos de alta qualidade, selecionados rigorosamente para garantir produtos eficazes e seguros."
    },
    {
      title: "Logística Integrada",
      description: "Oferecemos opções de logística completa para seus produtos, permitindo que você se concentre apenas nas vendas."
    },
    {
      title: "Suporte Contínuo",
      description: "Nossa equipe está sempre disponível para dar suporte em todas as etapas, desde o desenvolvimento até a pós-venda."
    }
  ];

  return (
    <section className="py-20 bg-caldeira-100 dark:bg-caldeira-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-caldeira-900 dark:text-white mb-4">
            Por que <span className="text-gold-500">escolher</span> a Brasilian Dubai?
          </h2>
          <p className="text-caldeira-700 dark:text-gray-400">
            Entendemos que o sucesso da sua marca depende da qualidade dos produtos. 
            Oferecemos soluções completas e personalizadas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              delay={0.1 * (index + 1)}
              direction={index % 2 === 0 ? 'left' : 'right'}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
