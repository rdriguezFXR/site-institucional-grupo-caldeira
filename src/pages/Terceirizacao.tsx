
import { useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chatbot/Chatbot';
import HeroSection from '../components/terceirizacao/sections/HeroSection';
import InformationSection from '../components/terceirizacao/sections/InformationSection';
import ServicesSection from '../components/terceirizacao/sections/ServicesSection';
import ProcessSection from '../components/terceirizacao/sections/ProcessSection';
import WhyChooseUsSection from '../components/terceirizacao/sections/WhyChooseUsSection';
import QuoteFormSection from '../components/terceirizacao/sections/QuoteFormSection';

const Terceirizacao = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Terceirização - Grupo Caldeira';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-caldeira-950">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <InformationSection />
        <ServicesSection />
        <ProcessSection />
        <WhyChooseUsSection />
        <QuoteFormSection />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Terceirizacao;
