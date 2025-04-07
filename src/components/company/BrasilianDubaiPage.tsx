
import React, { useEffect } from 'react';
import BrasilianDubaiHero from './BrasilianDubaiHero';
import BrasilianDubaiAbout from './BrasilianDubaiAbout';
import BrasilianDubaiProducts from './BrasilianDubaiProducts';
import BrasilianDubaiProcess from './BrasilianDubaiProcess';
import BrasilianDubaiCTA from './BrasilianDubaiCTA';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Chatbot from '../chatbot/Chatbot';

const BrasilianDubaiPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Brasilian Dubai - Soluções em Terceirização de Cosméticos';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header />
      <main className="flex-grow">
        <BrasilianDubaiHero />
        <BrasilianDubaiAbout />
        <BrasilianDubaiProducts />
        <BrasilianDubaiProcess />
        <BrasilianDubaiCTA />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default BrasilianDubaiPage;
