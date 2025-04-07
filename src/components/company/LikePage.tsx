
import React, { useEffect } from 'react';
import LikeHero from './LikeHero';
import LikeAbout from './LikeAbout';
import LikeProducts from './LikeProducts';
import LikeBusinessModel from './LikeBusinessModel';
import LikeDirectors from './LikeDirectors';
import LikeSteps from './LikeSteps';
import LikeCTA from './LikeCTA';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Chatbot from '../chatbot/Chatbot';

const LikePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Like - Marketing Multinível | Cosméticos e Nutracêuticos';
  }, []);

  // Product data
  const products = [
    {
      id: 1,
      name: "Nutracêutico Antioxidante",
      description: "Suplemento natural que combate os radicais livres e fortalece o sistema imunológico.",
      price: 119.90,
      image: "https://images.unsplash.com/photo-1615116052054-c0364b8acd83?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80"
    },
    {
      id: 2,
      name: "Fragrância Premium",
      description: "Perfume exclusivo com notas sofisticadas e duradouras para momentos especiais.",
      price: 179.90,
      image: "https://images.unsplash.com/photo-1617897903246-719242758050?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 3,
      name: "Creme Facial Rejuvenescedor",
      description: "Fórmula avançada que reduz linhas de expressão e revitaliza a pele.",
      price: 149.90,
      image: "https://images.unsplash.com/photo-1611656825455-391f7e8a0b77?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 4,
      name: "Suplemento Energético",
      description: "Potencializa a energia e o foco durante todo o dia, sem efeitos colaterais.",
      price: 129.90,
      image: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
    }
  ];

  // Directors data
  const directors = [
    {
      name: "Gabriel Martins",
      position: "Diretor de Tecnologia (CTO)",
      description: "Descubra como o nosso modelo de Marketing Multinível transforma sua dedicação em resultados, oferecendo a você a chance de empreender com produtos de qualidade e suporte contínuo.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
    },
    {
      name: "Network Director",
      position: "Diretor de Rede",
      description: "Gabriel Martins é o responsável por otimizar as operações diárias e garantir processos eficientes e de alta qualidade. Sua experiência em gestão e foco em resultados fazem dele um pilar essencial na missão da Like de entregar produtos de ponta ao mercado.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
    },
    {
      name: "Pablo Paucar",
      position: "Diretor de Educação (Mentor)",
      description: "Equatoriano, lenda do Marketing de relacionamento na América Latina com mais de 30 anos de experiência, ocupou os níveis mais altos de Multinacional que está presente em 100 países. Autor do Best Seller Mentalidade e criador do primeiro e único congresso de vendas diretas e MMN o Pablo Paucar summit, educador e palestrante por excelência.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
    },
    {
      name: "Nilson Lima",
      position: "Diretor de Expansão",
      description: "Um dos maiores estrategistas do Marketing Multinível, Nilson Lima acumula 20 anos de trajetória transformando negócios e liderando equipes rumo a faturamentos milionários. Reconhecido por sua visão arrojada e expertise em expansão, seu compromisso é claro: promover estratégias que impulsionam negócios e inspiram líderes a crescer e construir histórias de sucesso.",
      image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
    },
    {
      name: "Débora Ahmed",
      position: "Diretora de Relacionamento",
      description: "Débora Ahmed chegou ao time da Like com uma missão clara: minimizar os desafios entre empresa e campo nas áreas de atendimento aos distribuidores e franquias. Com mais de 20 anos de experiência no mercado de vendas diretas, atuando tanto no corporativo quanto liderando equipes, ela sempre se destacou pela alta performance aliada à humanização essencial em um negócio como o Marketing de Relacionamento.",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
    },
    {
      name: "Márcio Stalschimidit",
      position: "Diretor de Operações (COO)",
      description: "Márcio Stalschimidit é um profissional com mais de 40 anos de experiência no mundo corporativo, atuando em empresas nacionais e multinacionais de destaque. Reconhecido por sua liderança e visão estratégica, colaborou para o crescimento e expansão de grandes marcas, sempre deixando um legado de inovação, credibilidade e respeito. Com especializações no Brasil e no exterior, sua trajetória é marcada pela paixão em transformar negócios e pessoas.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
    }
  ];

  // Steps data
  const steps = [
    {
      title: "Cadastro Rápido",
      description: "Nosso processo de cadastro é simples e rápido, permitindo que novos membros se juntem facilmente à nossa equipe. Estamos comprometidos em fornecer treinamento personalizado para garantir o sucesso de cada um.",
      icon: "user-plus"
    },
    {
      title: "Treinamento Personalizado",
      description: "Oferecemos suporte contínuo para todos os nossos membros, garantindo que estejam sempre bem informados e preparados para alcançar seus objetivos. Estamos aqui para ajudar em cada etapa do caminho.",
      icon: "graduation-cap"
    },
    {
      title: "Suporte Contínuo",
      description: "Nosso compromisso com a sustentabilidade se reflete em todo o nosso processo, desde a escolha de produtos de qualidade até a forma como conduzimos nossos negócios. Junte-se a nós e faça a diferença!",
      icon: "headset"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-grow">
        <LikeHero />
        <LikeAbout />
        <LikeProducts products={products} />
        <LikeBusinessModel />
        <LikeDirectors directors={directors} />
        <LikeSteps steps={steps} />
        <LikeCTA />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default LikePage;
