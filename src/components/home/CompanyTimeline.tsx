
import { motion } from 'framer-motion';
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";

const CompanyTimeline = () => {
  // Timeline data
  const timelineEvents = [
    {
      year: "2016",
      title: "Fundação do Grupo Caldeira",
      description: "Início das atividades com foco em produtos capilares e dermatológicos, estabelecendo os primeiros contratos de terceirização.",
      logo: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoGC.png?raw=true"
    },
    {
      year: "2018",
      title: "Criação da Brazilian Dubai",
      description: "Lançamento da marca de produtos de luxo voltados para o mercado premium de cosméticos e perfumaria.",
      logo: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoBD.png?raw=true"
    },
    {
      year: "2020",
      title: "Expansão para novos mercados",
      description: "Ampliação da capacidade produtiva e desenvolvimento de novas linhas de produtos para atender crescente demanda.",
      logo: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoGC.png?raw=true"
    },
    {
      year: "2021",
      title: "Lançamento da Like",
      description: "Criação de uma nova empresa focada em marketing multinível para distribuição de cosméticos e nutracêuticos.",
      logo: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoLK.png?raw=true"
    },
    {
      year: "2023",
      title: "Criação da Agora Sou",
      description: "Desenvolvimento de plataforma digital inovadora para criação e gestão de conteúdo para influenciadores e empresas.",
      logo: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoAgorasou.png?raw=true"
    },
    {
      year: "2025",
      title: "Novas Parcerias Internacionais",
      description: "Expansão para mercados internacionais através de parcerias estratégicas e lançamento de linhas exclusivas.",
      logo: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoGC.png?raw=true"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: {
        duration: 1.5,
        ease: "easeInOut"
      }
    }
  };

  const circleVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: 0.2
      }
    },
    hover: {
      scale: 1.1,
      boxShadow: "0 0 15px rgba(209, 159, 51, 0.6)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  return (
    <section className="py-20 overflow-hidden bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <Separator className="w-32 h-px bg-gold-500/50" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              Nossa História
            </h2>
            <Separator className="w-32 h-px bg-gold-500/50" />
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Conheça a trajetória do Grupo Caldeira e sua evolução ao longo dos anos, 
            estabelecendo novos negócios e expandindo horizontes.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          {/* Central horizontal line */}
          <motion.div
            variants={lineVariants}
            className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 h-1 bg-gradient-to-r from-gold-500/20 via-gold-500 to-gold-500/20 rounded-full"
            style={{ transformOrigin: "left" }}
          />

          <div className="relative py-12">
            {timelineEvents.map((event, index) => (
              <div key={event.year} className={`flex mb-32 last:mb-0 ${index % 2 === 0 ? '' : 'flex-row-reverse'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                  <motion.div
                    variants={itemVariants}
                    className={`flex flex-col ${index % 2 === 0 ? 'items-end' : 'items-start'}`}
                  >
                    <span className="text-5xl font-bold text-gold-500">{event.year}</span>
                    <div className={`mt-4 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                  </motion.div>
                </div>

                {/* Center circle with logo */}
                <motion.div
                  variants={circleVariants}
                  whileHover="hover"
                  className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  <Card className="rounded-full w-24 h-24 flex items-center justify-center overflow-hidden border-4 border-white shadow-xl">
                    <CardContent className="p-2 flex items-center justify-center w-full h-full">
                      <img 
                        src={event.logo} 
                        alt={`${event.title} logo`} 
                        className="max-w-full max-h-full object-contain" 
                      />
                    </CardContent>
                  </Card>
                </motion.div>

                <div className={`w-1/2 ${index % 2 === 0 ? 'pl-12' : 'pr-12 text-right'}`}>
                  {/* This div is intentionally empty to maintain layout */}
                </div>
              </div>
            ))}
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 left-10 w-40 h-40 bg-gold-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-10 w-60 h-60 bg-gold-500/5 rounded-full blur-3xl"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-20 max-w-4xl mx-auto"
        >
          <p className="text-xl text-gray-700 italic">
            "Ao longo dos anos, o Grupo Caldeira tem se dedicado à inovação e à qualidade, 
            cultivando parcerias estratégicas e expandindo seu portfólio para atender às 
            necessidades de um mercado em constante evolução."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CompanyTimeline;
