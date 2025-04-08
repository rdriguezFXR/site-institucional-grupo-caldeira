
import { motion } from 'framer-motion';

const LogoShowcase = () => {
  // Partner logos with actual image URLs
  const partnerLogos = [
    {
      id: 1,
      name: "Agora Sou",
      imgUrl: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoAgorasou.png?raw=true"
    },
    {
      id: 2,
      name: "Brasilian Dubai",
      imgUrl: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoBD.png?raw=true"
    },
    {
      id: 3,
      name: "Grupo Caldeira",
      imgUrl: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoGC.png?raw=true"
    },
    {
      id: 4,
      name: "Like",
      imgUrl: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoLK.png?raw=true"
    }
  ];

  // Animation variants for logos
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const logoVariants = {
    hidden: { 
      y: 20,
      opacity: 0 
    },
    visible: { 
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.8
      }
    },
    hover: {
      scale: 1.05,
      y: -5,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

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
          <h2 className="text-3xl font-bold text-gray-900 md:text-6xl">
            <span className="text-gold-500">+150</span> histórias de sucesso
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Empresas que confiam na qualidade e inovação do Grupo Caldeira
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16"
        >
          {partnerLogos.map(logo => (
            <motion.div
              key={logo.id}
              variants={logoVariants}
              whileHover="hover"
              className="relative group"
            >
              <div className="absolute -inset-2 bg-gradient-to-r from-gold-300 to-gold-600 rounded-lg opacity-0 group-hover:opacity-30 blur-lg transition-all duration-500"></div>
              <motion.div 
                className="relative bg-white rounded-lg p-4 shadow-md flex items-center justify-center h-28 w-48 sm:w-56"
              >
                <img 
                  src={logo.imgUrl} 
                  alt={`${logo.name} Logo`} 
                  className="max-h-16 max-w-full object-contain" 
                />
              </motion.div>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-2 text-sm text-center font-medium text-gray-700"
              >
                {logo.name}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-500/5 rounded-full translate-y-1/2 -translate-x-1/3"></div>
    </section>
  );
};

export default LogoShowcase;
