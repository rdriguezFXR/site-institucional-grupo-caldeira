
import { useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import Companies from '../components/home/Companies';
import Process from '../components/home/Process';
import CallToAction from '../components/home/CallToAction';
import Chatbot from '../components/chatbot/Chatbot';

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Grupo Caldeira - Terceirização de Cosméticos';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        <Companies />
        <Process />
        <CallToAction />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Index;
