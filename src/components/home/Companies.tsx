
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface CompanyCardProps {
  name: string;
  description: string;
  linkTo: string;
  delay: number;
  features: string[];
}

const CompanyCard: React.FC<CompanyCardProps> = ({
  name,
  description,
  linkTo,
  delay,
  features
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.2 }}
      viewport={{ once: true }}
      className="bg-white rounded-lg p-8 shadow-lg border border-gray-200 hover:border-gold-500/30 transition-all duration-300 flex flex-col h-full"
    >
      <h3 className="text-2xl font-semibold text-gray-900 mb-4">{name}</h3>
      <p className="text-gray-700 mb-6 flex-grow">{description}</p>
      
      <div className="space-y-3 mb-6">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-start">
            <CheckCircle className="h-5 w-5 text-gold-500 mt-0.5 mr-2 flex-shrink-0" />
            <span className="text-gray-700">{feature}</span>
          </div>
        ))}
      </div>
      
      <Link to={linkTo} className="mt-2">
        <Button className="bg-gold-500 hover:bg-gold-600 text-black w-full">
          Conhecer empresa <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Link>
    </motion.div>
  );
};

const Companies = () => {
  const companies = [
    {
      name: "Brasilian Dubai",
      description: "Especialista em terceirização de cosméticos capilares, dermocosméticos e perfumaria, oferecendo soluções completas desde a formulação até a embalagem final.",
      linkTo: "/empresas/brasilian-dubai",
      features: ["Fábrica certificada ANVISA", "Laboratório próprio", "Garantia de qualidade"]
    }, 
    {
      name: "Bicosmético",
      description: "Foco em produtos naturais e orgânicos, desenvolvendo formulações inovadoras que combinam ciência e ingredientes naturais para cuidados eficazes.",
      linkTo: "/empresas/bicosmetico",
      features: ["Produtos naturais", "Formulações orgânicas", "Tecnologia verde"]
    }, 
    {
      name: "Agora Sou",
      description: "Linha própria de produtos para cuidados pessoais, com fórmulas exclusivas que atendem às necessidades específicas de diferentes tipos de cabelo e pele.",
      linkTo: "/empresas/agora-sou",
      features: ["Produtos exclusivos", "Alta performance", "Resultados comprovados"]
    }, 
    {
      name: "Like",
      description: "Especializada em perfumaria fina e fragrâncias exclusivas, criando aromas memoráveis que capturam a essência e personalidade de cada marca.",
      linkTo: "/empresas/like",
      features: ["Marketing multinível", "Nutracêuticos", "Oportunidade de negócio"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4 text-gray-900 md:text-5xl">
            As empresas do <span className="text-gold-500">Grupo Caldeira</span>
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-gray-600">
            Cada uma das nossas empresas é especializada em um segmento específico do mercado,
            trabalhando com excelência para atender às diferentes necessidades dos nossos clientes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {companies.map((company, index) => (
            <CompanyCard 
              key={index} 
              name={company.name} 
              description={company.description} 
              linkTo={company.linkTo} 
              delay={index} 
              features={company.features}
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link to="/empresas/brasilian-dubai">
            <Button className="bg-gold-500 text-black hover:bg-gold-600 px-8 py-6 text-lg">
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
