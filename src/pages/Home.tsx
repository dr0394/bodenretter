import { useState } from 'react';
import Navigation from '../components/layout/Navigation';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import CookieBanner from '../components/layout/CookieBanner';
import MultiStepForm from '../components/forms/MultiStepForm';
import Hero from '../components/sections/Hero';
import ProblemSolution from '../components/sections/ProblemSolution';
import Leistungen from '../components/sections/Leistungen';
import ParallaxBanner from '../components/sections/ParallaxBanner';
import ProcessBanner from '../components/sections/ProcessBanner';
import Vorteile from '../components/sections/Vorteile';
import GoogleReviews from '../components/sections/GoogleReviews';
import Referenzen from '../components/sections/Referenzen';
import Ablauf from '../components/sections/Ablauf';
import FAQ from '../components/sections/FAQ';
import Kontakt from '../components/sections/Kontakt';

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const handleAcceptCookies = () => {
    setShowMap(true);
  };

  const handleDeclineCookies = () => {
    setShowMap(false);
  };

  return (
    <div className="min-h-screen">
      <Navigation onCTAClick={() => setIsFormOpen(true)} />

      <Hero onCTAClick={() => setIsFormOpen(true)} />

      <ProblemSolution />

      <Leistungen onCTAClick={() => setIsFormOpen(true)} />

      <ParallaxBanner
        imageUrl="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGFya2V0dHxlbnwwfHwwfHx8MA%3D%3D"
        title="Sauber. Sicher. Wie neu."
        ctaText="Kostenloses Angebot anfragen"
        onCTAClick={() => setIsFormOpen(true)}
      />

      <ProcessBanner />

      <Vorteile />

      <GoogleReviews onCTAClick={() => setIsFormOpen(true)} />

      <Referenzen />

      <ParallaxBanner
        imageUrl="https://images.unsplash.com/32/Mc8kW4x9Q3aRR3RkP5Im_IMG_4417.jpg?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBhcmtldHR8ZW58MHx8MHx8fDA%3D"
        title="Renovieren statt rausreißen – nachhaltig & wirtschaftlich."
        ctaText="Projekt besprechen"
        onCTAClick={() => setIsFormOpen(true)}
      />

      <Ablauf />

      <FAQ />

      <ParallaxBanner
        imageUrl="https://images.unsplash.com/32/Mc8kW4x9Q3aRR3RkP5Im_IMG_4417.jpg?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBhcmtldHR8ZW58MHx8MHx8fDA%3D"
        title="In ganz Deutschland für Sie im Einsatz."
        ctaText="Jetzt starten"
        onCTAClick={() => setIsFormOpen(true)}
      />

      <Kontakt onCTAClick={() => setIsFormOpen(true)} showMap={showMap} />

      <Footer />

      <WhatsAppButton />

      <CookieBanner onAccept={handleAcceptCookies} onDecline={handleDeclineCookies} />

      <MultiStepForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
}
