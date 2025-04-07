
import { motion } from 'framer-motion';

const CompanyImagesGallery = () => {
  // Replace these with actual company images later
  const companies = [
    { id: 1, name: 'Like Cosmetics', image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7' },
    { id: 2, name: 'Agora Sou', image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b' },
    { id: 3, name: 'Brazilian Dubai', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475' },
  ];

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossas <span className="text-gold-500">Empresas</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Conheça as empresas que fazem parte do Grupo Caldeira e suas soluções inovadoras no mercado de cosméticos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
          {companies.map((company, index) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={company.image} 
                  alt={company.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-90 flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{company.name}</h3>
                  <div className="w-10 h-1 bg-gold-500 mb-3"></div>
                  <p className="text-gray-200 text-sm">
                    Clique para descobrir mais sobre {company.name}
                  </p>
                </div>
              </div>
              <div className="absolute inset-0 cursor-pointer z-10"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyImagesGallery;
