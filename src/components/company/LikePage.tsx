
import React, { useEffect } from 'react';
import LikeHero from './LikeHero';
import LikeAbout from './LikeAbout';
import LikeProducts from './LikeProducts';
import LikePartners from './LikePartners';
import LikeCTA from './LikeCTA';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Chatbot from '../chatbot/Chatbot';

const LikePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Like Perfumaria - Aromas que revelam personalidade';
  }, []);

  // Product data
  const products = [
    {
      id: 1,
      name: "Fragrância Floral",
      description: "Notas delicadas de flores brancas com toques de jasmim e ylang-ylang.",
      price: 89.90,
      image: "https://images.unsplash.com/photo-1615529328331-f8917597711f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80"
    },
    {
      id: 2,
      name: "Eau de Parfum Amadeirado",
      description: "Essência profunda com notas de sândalo, cedro e toques cítricos.",
      price: 129.90,
      image: "https://images.unsplash.com/photo-1617897903246-719242758050?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 3,
      name: "Fragrância Cítrica",
      description: "Refrescante combinação de bergamota, limão siciliano e tangerina.",
      price: 79.90,
      image: "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 4,
      name: "Difusor de Ambiente",
      description: "Perfuma ambientes com fragrância duradoura de lavanda e camomila.",
      price: 69.90,
      image: "https://images.unsplash.com/photo-1596459466144-52655479022a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=686&q=80"
    }
  ];

  // Partners data
  const partners = [
    {
      name: "Boutique Elegance",
      logo: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    },
    {
      name: "Glamour Cosméticos",
      logo: "https://images.unsplash.com/photo-1603794067602-9feaa4f70e0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80",
    },
    {
      name: "BellaVita Perfumaria",
      logo: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-grow">
        <LikeHero />
        <LikeAbout />
        <LikeProducts products={products} />
        <LikePartners partners={partners} />
        <LikeCTA />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default LikePage;
