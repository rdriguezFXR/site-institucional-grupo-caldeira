
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative overflow-hidden text-black">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video 
          autoPlay 
          loop 
          muted 
          className="object-cover w-full h-full opacity-20"
          poster="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80"
        >
          <source 
            src="https://cdn.pixabay.com/vimeo/328240907/cosmetics-23190.mp4?width=1280&hash=fbc9d94429c9bf7f1fe7c4c6f9f331228b2a8cd5" 
            type="video/mp4" 
          />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-40">
        <div className="max-w-4xl relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <img 
              src="https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/Post%20para%20Instagram%20Feliz%20dia%20das%20Mulheres%20(1920%20x%20500%20px)%20(1080%20x%201080%20px)%20(1).png?raw=true" 
              alt="Grupo Caldeira Logo" 
              className="h-28 w-auto mb-8"
            />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6"
          >
            <span className="text-gold-500 block">Excelência</span> 
            <span className="block">em Cosméticos</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl"
          >
            O Grupo Caldeira é especialista em terceirização de cosméticos capilares, 
            dermocosméticos e perfumaria. Desenvolvemos todo o processo para você se 
            preocupar apenas com as vendas.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/terceirizacao">
              <Button className="bg-gold-500 text-black hover:bg-gold-600 px-8 py-6 text-lg font-medium">
                Solicitar Orçamento
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/empresas/brasilian-dubai">
              <Button variant="outline" className="border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black px-8 py-6 text-lg font-medium">
                Conheça nossas empresas
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
