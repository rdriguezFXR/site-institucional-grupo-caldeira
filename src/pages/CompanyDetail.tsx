
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chatbot/Chatbot';
import NotFoundMessage from '../components/company/NotFoundMessage';
import GenericCompanyHero from '../components/company/GenericCompanyHero';
import GenericCompanyInfo from '../components/company/GenericCompanyInfo';
import AgoraSouPage from '../components/company/AgoraSouPage';
import LikePage from '../components/company/LikePage';
import BrasilianDubaiPage from '../components/company/BrasilianDubaiPage';
import { companies } from '../components/company/CompanyData';

const CompanyDetail = () => {
  const { companySlug } = useParams<{ companySlug: string }>();
  
  const company = companySlug ? companies[companySlug] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = company ? `${company.name} - Grupo Caldeira` : 'Empresa - Grupo Caldeira';
  }, [company]);

  if (!company) {
    return (
      <div className="flex flex-col min-h-screen bg-black">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <NotFoundMessage />
        </main>
        <Footer />
      </div>
    );
  }

  // Special case for Agora Sou - show the dedicated page
  if (companySlug === 'agora-sou') {
    return <AgoraSouPage />;
  }
  
  // Special case for Like - show the dedicated page
  if (companySlug === 'like') {
    return <LikePage />;
  }

  // Special case for Brasilian Dubai - show the dedicated page
  if (companySlug === 'brasilian-dubai') {
    return <BrasilianDubaiPage />;
  }

  // Regular company detail page for others
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <main className="flex-grow">
        <GenericCompanyHero name={company.name} slogan={company.slogan} />
        <GenericCompanyInfo 
          fullName={company.fullName}
          description={company.description}
          features={company.features}
          ctaText={company.ctaText}
          ctaLink={company.ctaLink}
        />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default CompanyDetail;
