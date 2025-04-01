
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-caldeira-950 pt-12 pb-6 border-t border-gold-500/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8">
          {/* Column 1 - About */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4"><span className="text-gold-500">GRUPO</span> CALDEIRA</h2>
            <p className="text-gray-400 mb-4">
              Especialistas em terceirização de cosméticos capilares, dermocosméticos e perfumaria. 
              Criamos soluções personalizadas para sua marca brilhar no mercado.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold-500">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold-500">
                <Instagram size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold-500">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-gold-500 transition-colors">Início</Link>
              </li>
              <li>
                <Link to="/empresas/brasilian-dubai" className="text-gray-400 hover:text-gold-500 transition-colors">Brasilian Dubai</Link>
              </li>
              <li>
                <Link to="/empresas/bicosmetico" className="text-gray-400 hover:text-gold-500 transition-colors">Bicosmético</Link>
              </li>
              <li>
                <Link to="/empresas/agora-sou" className="text-gray-400 hover:text-gold-500 transition-colors">Agora Sou</Link>
              </li>
              <li>
                <Link to="/empresas/like" className="text-gray-400 hover:text-gold-500 transition-colors">Like</Link>
              </li>
              <li>
                <Link to="/terceirizacao" className="text-gray-400 hover:text-gold-500 transition-colors">Terceirização</Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Serviços</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/terceirizacao" className="text-gray-400 hover:text-gold-500 transition-colors">Cosmético Capilar</Link>
              </li>
              <li>
                <Link to="/terceirizacao" className="text-gray-400 hover:text-gold-500 transition-colors">Dermocosmético</Link>
              </li>
              <li>
                <Link to="/terceirizacao" className="text-gray-400 hover:text-gold-500 transition-colors">Perfumaria</Link>
              </li>
              <li>
                <Link to="/terceirizacao" className="text-gray-400 hover:text-gold-500 transition-colors">Logística</Link>
              </li>
              <li>
                <Link to="/revendedores" className="text-gray-400 hover:text-gold-500 transition-colors">Programa de Revendedores</Link>
              </li>
              <li>
                <Link to="/contato" className="text-gray-400 hover:text-gold-500 transition-colors">Solicitar Orçamento</Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="text-gold-500 mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-400">
                  Rua Industrial, 1000<br />
                  Bairro Industrial<br />
                  São Paulo - SP, 00000-000
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="text-gold-500 mr-2 flex-shrink-0" />
                <span className="text-gray-400">(11) 9999-9999</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="text-gold-500 mr-2 flex-shrink-0" />
                <a href="mailto:contato@grupocaldeira.com.br" className="text-gray-400 hover:text-gold-500">
                  contato@grupocaldeira.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} Grupo Caldeira. Todos os direitos reservados.
            </p>
            <div className="mt-4 md:mt-0">
              <ul className="flex space-x-4 text-sm text-gray-500">
                <li>
                  <Link to="/termos-de-uso" className="hover:text-gold-500">Termos de Uso</Link>
                </li>
                <li>
                  <Link to="/politica-de-privacidade" className="hover:text-gold-500">Política de Privacidade</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
