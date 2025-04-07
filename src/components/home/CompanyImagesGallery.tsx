
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CompanyImagesGallery = () => {
  const companies = [
    {
      name: "Brasilian Dubai",
      image: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/Brazilian.png?raw=true",
      slug: "brasilian-dubai",
      color: "from-blue-100 to-blue-200"
    },
    {
      name: "Agora Sou",
      image: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/Agora%20(1).png?raw=true",
      slug: "agora-sou",
      color: "from-rose-100 to-rose-200"
    },
    {
      name: "Like",
      image: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/Like%20(1).png?raw=true",
      slug: "like",
      color: "from-emerald-100 to-emerald-200"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Nossas <span className="text-gold-500">Empresas</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Conheça as empresas do Grupo Caldeira, cada uma com sua especialidade
            e compromisso com a excelência
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {companies.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link to={`/empresas/${company.slug}`}>
                <div className={`bg-gradient-to-br ${company.color} p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-2`}>
                  <div className="h-64 mb-6 overflow-hidden rounded-lg flex items-center justify-center bg-white p-4">
                    <img 
                      src={company.image} 
                      alt={`${company.name} Logo`}
                      className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">{company.name}</h3>
                  <div className="flex items-center mt-4">
                    <Button variant="link" className="p-0 text-gray-700 group-hover:text-gold-500">
                      Saiba mais 
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold-500/10 rounded-full"></div>
      <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-gold-500/10 rounded-full"></div>
    </section>
  );
};

export default CompanyImagesGallery;
