
import React from 'react';
import AgoraSouHero from './AgoraSouHero';
import AgoraSouMission from './AgoraSouMission';
import AgoraSouProducts from './AgoraSouProducts';
import AgoraSouInfluencer from './AgoraSouInfluencer';
import AgoraSouTestimonials from './AgoraSouTestimonials';
import AgoraSouCTA from './AgoraSouCTA';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Chatbot from '../chatbot/Chatbot';

// Data for products
const products = [
  {
    id: 1,
    name: "Máscara Capilar Hidratação Intensiva",
    description: "Tratamento profundo que recupera e hidrata os fios danificados em até 3 minutos.",
    price: 59.90,
    image: "https://images.unsplash.com/photo-1626784215021-2e914faa9075?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  },
  {
    id: 2,
    name: "Óleo Reparador Multifuncional",
    description: "Óleo versátil para cabelos, corpo e rosto com 7 óleos essenciais para nutrição completa.",
    price: 89.90,
    image: "https://images.unsplash.com/photo-1643185450492-6ba77dea00f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1167&q=80"
  },
  {
    id: 3,
    name: "Sérum Anti-Frizz Protetor Térmico",
    description: "Controle instantâneo do frizz com proteção contra o calor de até 230°C.",
    price: 69.90,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  },
  {
    id: 4,
    name: "Shampoo Micelar Purificante",
    description: "Limpeza profunda sem ressecar, removendo impurezas e resíduos de produtos.",
    price: 49.90,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1974&q=80"
  },
  {
    id: 5,
    name: "Creme Reconstrutor Pós-Química",
    description: "Recuperação intensa para cabelos quimicamente tratados e danificados.",
    price: 75.90,
    image: "https://images.unsplash.com/photo-1611323593958-f9f9d6379379?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  },
  {
    id: 6,
    name: "Leave-in Multibeneficios",
    description: "10 benefícios em um único produto para cabelos perfeitos todos os dias.",
    price: 55.90,
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  }
];

// Data for testimonials
const testimonials = [
  {
    name: "Ana Paula",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80",
    comment: "Uso a Máscara Capilar há 3 meses e meu cabelo está irreconhecível. Nunca tive um resultado tão rápido e duradouro!"
  },
  {
    name: "Carolina Silva",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1061&q=80",
    comment: "O Óleo Reparador é multiuso de verdade! Uso no cabelo, pele e até nas cutículas. O cheiro é maravilhoso e rende muito."
  },
  {
    name: "Fernanda Moreira",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=776&q=80",
    comment: "Sou influenciadora da marca há 6 meses e não só adoro os produtos como o suporte que recebo. Programa sério e lucrativo!"
  }
];

const AgoraSouPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-grow">
        <AgoraSouHero />
        <AgoraSouMission />
        <AgoraSouProducts products={products} />
        <AgoraSouInfluencer />
        <AgoraSouTestimonials testimonials={testimonials} />
        <AgoraSouCTA />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default AgoraSouPage;
