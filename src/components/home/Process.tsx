
import { CheckCircle2 } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      title: "Consultoria Inicial",
      description: "Entendemos suas necessidades e objetivos para desenvolver produtos que atendam perfeitamente ao seu público-alvo."
    },
    {
      title: "Desenvolvimento da Fórmula",
      description: "Criamos fórmulas exclusivas ou adaptamos fórmulas existentes de acordo com suas preferências e requisitos específicos."
    },
    {
      title: "Seleção de Embalagens",
      description: "Oferecemos opções de frascos e embalagens que se adequam à sua marca e tipo de produto desejado."
    },
    {
      title: "Rotulagem e Design",
      description: "Desenvolvemos rótulos que seguem as exigências regulatórias e também refletem a identidade visual da sua marca."
    },
    {
      title: "Registro na ANVISA",
      description: "Cuidamos de todo o processo de notificação e regularização junto à ANVISA para seus produtos."
    },
    {
      title: "Produção e Controle de Qualidade",
      description: "Fabricamos seus produtos com matérias-primas de alta qualidade e realizamos rigorosos testes de controle."
    },
    {
      title: "Entrega",
      description: "Após aprovação final, entregamos seus produtos prontos para comercialização ou oferecemos opções de logística completa."
    }
  ];

  return (
    <section className="bg-black py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Como <span className="text-gold-500">funciona</span> nosso processo
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Da concepção à entrega, acompanhamos cada etapa do desenvolvimento do seu produto 
            para garantir qualidade e satisfação.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="relative pl-10 pb-10 last:pb-0 animate-fade-in"
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="absolute left-4 top-3 bottom-0 w-px bg-gradient-to-b from-gold-500 to-gold-500/30"></div>
              )}
              
              {/* Step indicator */}
              <div className="absolute left-0 top-0 bg-black">
                <CheckCircle2 className="h-8 w-8 text-gold-500" />
              </div>
              
              {/* Content */}
              <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {index + 1}. {step.title}
                </h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
