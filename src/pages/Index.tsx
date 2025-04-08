
import { useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import Companies from '../components/home/Companies';
import Process from '../components/home/Process';
import CallToAction from '../components/home/CallToAction';
import Chatbot from '../components/chatbot/Chatbot';
import BackgroundAnimation from '../components/home/BackgroundAnimation';
import WomensDayBanner from '../components/home/WomensDayBanner';
import LogoShowcase from '../components/home/LogoShowcase';
import CompanyImagesGallery from '../components/home/CompanyImagesGallery';
import CompanyTimeline from '../components/home/CompanyTimeline';

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Grupo Caldeira - Terceirização de Cosméticos';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white relative">
      <div className="animated-bg"></div>
      <BackgroundAnimation />
      <Header />
      <main className="flex-grow relative z-10">
        <WomensDayBanner />
        <Hero />
        <LogoShowcase />
        <Features />
        <CompanyTimeline />
        <CompanyImagesGallery />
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
