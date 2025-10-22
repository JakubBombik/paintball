import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { slideshowImages } from '../../data/slideshowData';

const SlideshowHero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === slideshowImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden" aria-label="Pokaz slajdów z akcji na poligonie">
      {slideshowImages.map((image, index) => (
        <img
          key={image.id}
          src={image.src}
          alt={image.alt}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out z-10 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-black/60 z-20"></div>
      <div className="relative z-30 flex flex-col justify-center items-center h-full text-center text-white p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black uppercase tracking-wider" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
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

export default SlideshowHero;