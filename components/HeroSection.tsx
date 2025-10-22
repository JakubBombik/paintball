import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection: React.FC = () => {
  return (
    <section
      className="relative h-[70vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-full h-full object-cover"
        poster="https://images.unsplash.com/photo-1551763910-023a8f1d19b4?q=80&w=2070&auto=format&fit=crop"
      >
        <source src="https://videos.pexels.com/video-files/6843468/6843468-hd.mp4" type="video/mp4" />
        Twoja przeglądarka nie obsługuje tagu wideo.
      </video>
      <div className="absolute inset-0 bg-black/70"></div>
      <div className="relative z-10 p-4">
        <h1 id="hero-heading" className="text-4xl md:text-6xl lg:text-7xl font-heading font-black uppercase tracking-wider" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
          <span className="text-brand-primary">Poczuj Adrenalinę!</span> Paintball Łódź
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-brand-light" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
          Najlepsze pole paintballowe w centralnej Polsce. Niezapomniane emocje gwarantowane.
        </p>
        <Link
          to="/oferta"
          className="mt-8 inline-block bg-brand-primary text-brand-dark font-bold text-lg px-8 py-3 rounded-md hover:bg-lime-400 transition-all duration-300 transform hover:scale-105 shadow-lg uppercase"
        >
          Zobacz Ofertę
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;