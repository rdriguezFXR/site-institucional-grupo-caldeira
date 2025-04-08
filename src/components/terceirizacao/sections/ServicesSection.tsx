
import { motion } from 'framer-motion';
import ServiceCard from './ServiceCard';

const ServicesSection = () => {
  const servicesData = [
    {
      title: "Cosméticos Capilares",
      items: [
        "Shampoos para diferentes tipos de cabelo",
        "Condicionadores e máscaras de hidratação",
        "Tratamentos específicos (anti-queda, pós-química)",
        "Leave-ins e finalizadores"
      ]
    },
    {
      title: "Dermocosméticos",
      items: [
        "Cremes faciais com ativos específicos",
        "Produtos anti-idade e antissinais",
        "Hidratantes corporais com tecnologia avançada",
        "Produtos para pele sensível e tratamentos específicos"
      ]
    },
    {
      title: "Perfumaria",
      items: [
        "Perfumes de colônia e eau de parfum",
        "Body sprays e desodorantes",
        "Desenvolvimento de fragrâncias exclusivas",
        "Home fragrances e difusores"
      ]
    }
  ];

  return (
    <section className="py-16 bg-caldeira-200 dark:bg-caldeira-800 relative overflow-hidden">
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
          <h2 className="text-3xl font-bold text-caldeira-900 dark:text-white mb-4">
            Nossos <span className="text-gold-500">Serviços</span>
          </h2>
          <p className="text-caldeira-700 dark:text-gray-400 max-w-3xl mx-auto">
            A Brasilian Dubai oferece serviços completos de terceirização para a indústria 
            de cosméticos, atendendo a diversas necessidades.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard 
              key={index}
              title={service.title}
              items={service.items}
              delay={0.1 * (index + 1)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
