
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LikeHero = () => {
  return (
    <section className="w-full bg-gradient-to-r from-purple-900 to-purple-700 py-20 md:py-28 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0aDR2MWgtNHYtMXptMC0yaDF2NGgtMXYtNHptMTYgNGg0djFoLTR2LTF6bTAtMmgxdjRoLTF2LTR6bS0zMiAyaDR2MWgtNHYtMXptMC0yaDF2NGgtMXYtNHptMTYgNGg0djFoLTR2LTF6bTAtMmgxdjRoLTF2LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Transforme Sua Vida Com a <span className="text-yellow-400">Like</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-xl">
              A única empresa do Brasil com 4 unidades fabris próprias, produzindo cosméticos e nutracêuticos 
              de alta qualidade através do marketing multinível.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="#oportunidade">
                <Button className="bg-yellow-500 hover:bg-yellow-400 text-black font-medium px-6 py-2 text-lg">
                  Conheça a Oportunidade
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href="https://www.youtube.com/watch?v=j5XMkiVSj8o" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-white text-white hover:bg-white/10 px-6 py-2 text-lg">
                  Assista Nosso Vídeo
                </Button>
              </a>
            </div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-white/20">
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
                alt="Like Marketing Multinível" 
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-yellow-500 text-black p-4 rounded-lg shadow-lg font-bold">
              Marketing Multinível
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LikeHero;
