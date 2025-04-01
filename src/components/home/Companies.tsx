
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface CompanyCardProps {
  name: string;
  description: string;
  linkTo: string;
  delay: string;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ name, description, linkTo, delay }) => {
  return (
    <div 
      className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 flex flex-col h-full animate-fade-in"
      style={{ animationDelay: delay }}
    >
      <h3 className="text-xl font-semibold text-gold-500 mb-3">{name}</h3>
      <p className="text-gray-400 mb-4 flex-grow">{description}</p>
      <Link to={linkTo} className="mt-2">
        <Button variant="ghost" className="text-gold-500 hover:text-gold-600 p-0 hover:bg-transparent">
          Saiba mais <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Link>
    </div>
  );
};

const Companies = () => {
  const companies = [
    {
      name: "Brasilian Dubai",
      description: "Especialista em terceirização de cosméticos capilares, dermocosméticos e perfumaria, oferecendo soluções completas desde a formulação até a embalagem final.",
      linkTo: "/empresas/brasilian-dubai",
      delay: "0.1s"
    },
    {
      name: "Bicosmético",
      description: "Foco em produtos naturais e orgânicos, desenvolvendo formulações inovadoras que combinam ciência e ingredientes naturais para cuidados eficazes.",
      linkTo: "/empresas/bicosmetico",
      delay: "0.2s"
    },
    {
      name: "Agora Sou",
      description: "Linha própria de produtos para cuidados pessoais, com fórmulas exclusivas que atendem às necessidades específicas de diferentes tipos de cabelo e pele.",
      linkTo: "/empresas/agora-sou",
      delay: "0.3s"
    },
    {
      name: "Like",
      description: "Especializada em perfumaria fina e fragrâncias exclusivas, criando aromas memoráveis que capturam a essência e personalidade de cada marca.",
      linkTo: "/empresas/like",
      delay: "0.4s"
    }
  ];

  return (
    <section className="bg-caldeira-950 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Conheça as empresas do <span className="text-gold-500">Grupo Caldeira</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Nosso grupo é composto por quatro empresas especializadas, cada uma com seu foco
            específico para atender diferentes segmentos do mercado de cosméticos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companies.map((company, index) => (
            <CompanyCard
              key={index}
              name={company.name}
              description={company.description}
              linkTo={company.linkTo}
              delay={company.delay}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/empresas/brasilian-dubai">
            <Button className="bg-gold-500 text-black hover:bg-gold-600">
              Explorar todas as empresas
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Companies;
