
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card";

interface CompanyCardProps {
  name: string;
  description: string;
  linkTo: string;
  delay: number;
  features: string[];
  logoUrl: string;
}

const CompanyCard: React.FC<CompanyCardProps> = ({
  name,
  description,
  linkTo,
  delay,
  features,
  logoUrl
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.2 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl p-8 shadow-lg border border-gray-200 hover:border-gold-500 hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-semibold text-gray-900">{name}</h3>
        {logoUrl && (
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 p-2 flex items-center justify-center">
            <img src={logoUrl} alt={name} className="w-full h-full object-contain" />
          </div>
        )}
      </div>
      
      <p className="text-gray-700 mb-6 flex-grow">{description}</p>
      
      <div className="space-y-3 mb-6">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-start">
            <CheckCircle className="h-5 w-5 text-gold-500 mt-0.5 mr-2 flex-shrink-0" />
            <span className="text-gray-700">{feature}</span>
          </div>
        ))}
      </div>
      
      <Link to={linkTo} className="mt-2 group-hover:scale-[1.02] transition-transform duration-300">
        <Button className="bg-gold-500 hover:bg-gold-600 text-black w-full font-medium">
          Conhecer empresa <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </Link>
    </motion.div>
  );
};

const Companies = () => {
  const companies = [
    {
      name: "Brazilian Dubai",
      description: "Especialista em terceirização de cosméticos capilares, dermocosméticos e perfumaria, oferecendo soluções completas desde a formulação até a embalagem final.",
      linkTo: "/empresas/brasilian-dubai",
      features: ["Fábrica certificada ANVISA", "Laboratório próprio", "Garantia de qualidade"],
      logoUrl: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoBD.png?raw=true"
    }, 
    {
      name: "Bicosmético",
      description: "Foco em produtos naturais e orgânicos, desenvolvendo formulações inovadoras que combinam ciência e ingredientes naturais para cuidados eficazes.",
      linkTo: "/empresas/bicosmetico",
      features: ["Produtos naturais", "Formulações orgânicas", "Tecnologia verde"],
      logoUrl: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoGC.png?raw=true"
    }, 
    {
      name: "Agora Sou",
      description: "Linha própria de produtos para cuidados pessoais, com fórmulas exclusivas que atendem às necessidades específicas de diferentes tipos de cabelo e pele.",
      linkTo: "/empresas/agora-sou",
      features: ["Produtos exclusivos", "Alta performance", "Resultados comprovados"],
      logoUrl: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoAgorasou.png?raw=true"
    }, 
    {
      name: "Like",
      description: "Especializada em perfumaria fina e fragrâncias exclusivas, criando aromas memoráveis que capturam a essência e personalidade de cada marca.",
      linkTo: "/empresas/like",
      features: ["Marketing multinível", "Nutracêuticos", "Oportunidade de negócio"],
      logoUrl: "https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/LogoLK.png?raw=true"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-100 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-40 left-20 w-64 h-64 rounded-full bg-gold-500/5 blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-gold-500/5 blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="bg-gold-500/10 text-gold-700 text-sm font-medium px-4 py-1 rounded-full inline-block mb-4">
            NOSSAS EMPRESAS
          </span>
          <h2 className="text-3xl font-bold mb-4 text-gray-900 md:text-5xl">
            As empresas do <span className="text-gold-500">Grupo Caldeira</span>
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-gray-600">
            Cada uma das nossas empresas é especializada em um segmento específico do mercado,
            trabalhando com excelência para atender às diferentes necessidades dos nossos clientes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {companies.map((company, index) => (
            <CompanyCard 
              key={index} 
              name={company.name} 
              description={company.description} 
              linkTo={company.linkTo} 
              delay={index} 
              features={company.features}
              logoUrl={company.logoUrl}
            />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <HoverCard>
            <HoverCardTrigger asChild>
              <Link to="/empresas/brasilian-dubai">
                <Button className="bg-gold-500 text-black hover:bg-gold-600 px-8 py-6 text-lg font-medium group">
                  Explorar todas as empresas
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </HoverCardTrigger>
            <HoverCardContent className="w-80 p-4">
              <p className="text-sm text-gray-600">
                Conheça em detalhes cada uma das empresas do Grupo Caldeira e descubra como podemos 
                ser seu parceiro ideal em diferentes segmentos.
              </p>
            </HoverCardContent>
          </HoverCard>
        </motion.div>
      </div>
    </section>
  );
};

export default Companies;
