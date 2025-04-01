
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card/50 pt-12 pb-6 border-t border-gold-500/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8">
          {/* Column 1 - About */}
          <div>
            <div className="flex items-center mb-4">
              <div className="h-8 w-8 mr-2">
                <svg viewBox="0 0 1084 1084" className="h-full w-full text-foreground">
                  <path fill="currentColor" d="M542,103C800,103 1010,313 1010,571C1010,829 800,1039 542,1039C404,1039 281,982 191,891C101,800 74,677 74,571C74,313 284,103 542,103ZM542,196C336,196 167,365 167,571C167,777 336,946 542,946C748,946 917,777 917,571C917,365 748,196 542,196ZM631,515L631,788L538,788L538,515L309,515L309,422L631,422L631,515Z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold"><span className="text-gold-500">GRUPO</span> CALDEIRA</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              Especialistas em terceirização de cosméticos capilares, dermocosméticos e perfumaria. 
              Criamos soluções personalizadas para sua marca brilhar no mercado.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-gold-500">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-gold-500">
                <Instagram size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-gold-500">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-gold-500 transition-colors">Início</Link>
              </li>
              <li>
                <Link to="/empresas/brasilian-dubai" className="text-muted-foreground hover:text-gold-500 transition-colors">Brasilian Dubai</Link>
              </li>
              <li>
                <Link to="/empresas/bicosmetico" className="text-muted-foreground hover:text-gold-500 transition-colors">Bicosmético</Link>
              </li>
              <li>
                <Link to="/empresas/agora-sou" className="text-muted-foreground hover:text-gold-500 transition-colors">Agora Sou</Link>
              </li>
              <li>
                <Link to="/empresas/like" className="text-muted-foreground hover:text-gold-500 transition-colors">Like</Link>
              </li>
              <li>
                <Link to="/terceirizacao" className="text-muted-foreground hover:text-gold-500 transition-colors">Terceirização</Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Serviços</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/terceirizacao" className="text-muted-foreground hover:text-gold-500 transition-colors">Cosmético Capilar</Link>
              </li>
              <li>
                <Link to="/terceirizacao" className="text-muted-foreground hover:text-gold-500 transition-colors">Dermocosmético</Link>
              </li>
              <li>
                <Link to="/terceirizacao" className="text-muted-foreground hover:text-gold-500 transition-colors">Perfumaria</Link>
              </li>
              <li>
                <Link to="/terceirizacao" className="text-muted-foreground hover:text-gold-500 transition-colors">Logística</Link>
              </li>
              <li>
                <Link to="/revendedores" className="text-muted-foreground hover:text-gold-500 transition-colors">Programa de Revendedores</Link>
              </li>
              <li>
                <Link to="/contato" className="text-muted-foreground hover:text-gold-500 transition-colors">Solicitar Orçamento</Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="text-gold-500 mr-2 mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Rua Industrial, 1000<br />
                  Bairro Industrial<br />
                  São Paulo - SP, 00000-000
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="text-gold-500 mr-2 flex-shrink-0" />
                <span className="text-muted-foreground">(11) 9999-9999</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="text-gold-500 mr-2 flex-shrink-0" />
                <a href="mailto:contato@grupocaldeira.com.br" className="text-muted-foreground hover:text-gold-500">
                  contato@grupocaldeira.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              &copy; {currentYear} Grupo Caldeira. Todos os direitos reservados.
            </p>
            <div className="mt-4 md:mt-0">
              <ul className="flex space-x-4 text-sm text-muted-foreground">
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
