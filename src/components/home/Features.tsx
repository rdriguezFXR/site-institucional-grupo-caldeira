
import { FlaskConical, Award, Box, Clock, Sparkles, Shield } from 'lucide-react';

interface FeatureProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay: string;
}

const Feature: React.FC<FeatureProps> = ({ title, description, icon, delay }) => {
  return (
    <div 
      className="bg-caldeira-900 p-6 rounded-lg border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 animate-fade-in" 
      style={{ animationDelay: delay }}
    >
      <div className="h-12 w-12 flex items-center justify-center rounded-md bg-gold-500/10 text-gold-500 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
};

const Features = () => {
  const features = [
    {
      title: "Desenvolvimento de Produtos",
      description: "Criamos formulações personalizadas para atender às necessidades específicas do seu negócio e público-alvo.",
      icon: <FlaskConical size={24} />,
      delay: "0.1s"
    },
    {
      title: "Certificação ANVISA",
      description: "Cuidamos de todo o processo de notificação e regularização junto à ANVISA para seus produtos.",
      icon: <Shield size={24} />,
      delay: "0.2s"
    },
    {
      title: "Embalagens Customizadas",
      description: "Oferecemos opções de frascos e embalagens que se alinham à identidade da sua marca.",
      icon: <Box size={24} />,
      delay: "0.3s"
    },
    {
      title: "Entregas Rápidas",
      description: "Nosso processo eficiente garante que seus produtos estejam prontos no menor tempo possível.",
      icon: <Clock size={24} />,
      delay: "0.4s"
    },
    {
      title: "Qualidade Superior",
      description: "Utilizamos matérias-primas de alta qualidade para garantir produtos eficazes e seguros.",
      icon: <Award size={24} />,
      delay: "0.5s"
    },
    {
      title: "Suporte Completo",
      description: "Desde a concepção até a entrega, oferecemos suporte em cada etapa do processo de terceirização.",
      icon: <Sparkles size={24} />,
      delay: "0.6s"
    }
  ];

  return (
    <section className="bg-black py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-gold-500">Vantagens</span> de trabalhar conosco
          </h2>
          <p className="text-gray-400 text-lg">
            Oferecemos soluções completas em terceirização de cosméticos, 
            permitindo que você se concentre no crescimento da sua marca.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Feature
              key={index}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              delay={feature.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
