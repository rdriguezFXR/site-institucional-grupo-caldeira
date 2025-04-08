
import { motion } from 'framer-motion';

const CompanyImagesGallery = () => {
  // Replace these with actual company images later
  const companies = [{
    id: 1,
    name: 'Like Cosmetics',
    image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7'
  }, {
    id: 2,
    name: 'Agora Sou',
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b'
  }, {
    id: 3,
    name: 'Brazilian Dubai',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475'
  }];
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {companies.map((company) => (
        <motion.div
          key={company.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-lg"
        >
          <img
            src={company.image}
            alt={company.name}
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <h3 className="text-white text-xl font-bold">{company.name}</h3>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default CompanyImagesGallery;
