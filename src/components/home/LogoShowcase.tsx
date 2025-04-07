
import { motion } from 'framer-motion';

const LogoShowcase = () => {
  // Partner logos would be replaced with actual partner logos later
  const partnerLogos = [
    { id: 1, name: "Parceiro 1" },
    { id: 2, name: "Parceiro 2" },
    { id: 3, name: "Parceiro 3" },
    { id: 4, name: "Parceiro 4" },
    { id: 5, name: "Parceiro 5" },
    { id: 6, name: "Parceiro 6" },
  ];

  return (
    <section className="py-16 bg-white relative overflow-hidden border-t border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            <span className="text-gold-500">+150</span> histórias de sucesso
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Empresas que confiam na qualidade e inovação do Grupo Caldeira
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
          {partnerLogos.map((logo) => (
            <motion.div
              key={logo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: logo.id * 0.1 }}
              viewport={{ once: true }}
              className="w-[140px] md:w-[160px] lg:w-[180px] h-16 flex justify-center items-center"
            >
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-gray-500 font-semibold text-lg">{logo.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-500/5 rounded-full translate-y-1/2 -translate-x-1/3"></div>
    </section>
  );
};

export default LogoShowcase;
