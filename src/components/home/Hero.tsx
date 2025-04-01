
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-black text-white">
      {/* Gradient overlay for the background */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-80"></div>
      
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMjIiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0aDR2MWgtNHYtMXptMC0yaDF2NGgtMXYtNHptMTYgNGg0djFoLTR2LTF6bTAtMmgxdjRoLTF2LTR6bS0zMiAyaDR2MWgtNHYtMXptMC0yaDF2NGgtMXYtNHptMTYgNGg0djFoLTR2LTF6bTAtMmgxdjRoLTF2LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-10"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 animate-fade-in" style={{animationDelay: '0.2s'}}>
            <span className="text-gold-500">Transforme sua ideia</span> em um produto de sucesso
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-10 animate-fade-in" style={{animationDelay: '0.4s'}}>
            O Grupo Caldeira é especialista em terceirização de cosméticos capilares, 
            dermocosméticos e perfumaria. Desenvolvemos todo o processo para você se 
            preocupar apenas com as vendas.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in" style={{animationDelay: '0.6s'}}>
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
