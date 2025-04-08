
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative overflow-hidden text-black">
      {/* Background Video with Improved Styling */}
      <div className="absolute inset-0 w-full h-full">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="object-cover w-full h-full"
          poster="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80"
        >
          <source 
            src="https://cdn.pixabay.com/vimeo/328240907/cosmetics-23190.mp4?width=1280&hash=fbc9d94429c9bf7f1fe7c4c6f9f331228b2a8cd5" 
            type="video/mp4" 
          />
          Your browser does not support the video tag.
        </video>
        {/* Improved overlay gradient with more opacity contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/75 to-white/20"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
        <div className="max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 md:mb-8"
          >
            <span className="inline-block bg-gold-500/20 text-gold-800 px-4 py-1 rounded-full text-sm font-medium tracking-wider uppercase">
              Terceirização de Cosméticos
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-4 md:mb-6"
          >
            <span className="text-gold-500 block">Excelência</span> 
            <span className="block">em Cosméticos</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl lg:text-2xl text-gray-700 mb-6 md:mb-10 max-w-2xl"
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
              <Button className="bg-gold-500 text-black hover:bg-gold-600 hover:scale-105 transition-all px-6 py-5 text-lg font-medium shadow-lg">
                Solicitar Orçamento
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/empresas/brasilian-dubai">
              <Button 
                variant="outline" 
                className="border-gold-500 text-gold-500 hover:bg-gold-500/10 hover:text-gold-600 hover:border-gold-600 px-6 py-5 text-lg font-medium transition-all"
              >
                Conheça nossas empresas
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
      
      {/* Add floating accent elements inspired by Bassin design */}
      <div className="absolute top-1/4 right-[5%] w-24 h-24 rounded-full bg-gold-500/10 filter blur-xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-[15%] w-32 h-32 rounded-full bg-gold-500/15 filter blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/3 left-[75%] w-40 h-40 rounded-full bg-gold-500/5 filter blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
    </div>
  );
};

export default Hero;
