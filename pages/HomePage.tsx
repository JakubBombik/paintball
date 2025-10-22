import React from 'react';
import SlideshowHero from '../components/Hero/SlideshowHero';
import IntroSection from '../components/Intro/IntroSection';
import FeaturesSection from '../components/Features/FeaturesSection';
import GalleryPreview from '../components/Gallery/GalleryPreview';
import CallToActionSection from '../components/CTA/CallToActionSection';
import ParallaxImage from '../components/Parallax/ParallaxImage';
import SEO from '../components/SEO';

const HomePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Paintball Łódź | Adrenalina i Niezapomniane Emocje na Poligonie"
        description="Najlepsze pole paintballowe w Łodzi. Oferujemy profesjonalny sprzęt, zróżnicowane scenariusze i organizację imprez. Poczuj adrenalinę już dziś!"
      />
      <SlideshowHero />
      <IntroSection />
      <FeaturesSection />
      <ParallaxImage imageUrl="https://images.unsplash.com/photo-1558561198-4b7a15181b37?q=80&w=1920&auto=format&fit=crop" />
      <GalleryPreview />
      <CallToActionSection />
    </>
  );
};

export default HomePage;