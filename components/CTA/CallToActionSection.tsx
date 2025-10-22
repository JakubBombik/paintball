import React from 'react';
import { Link } from 'react-router-dom';

const CallToActionSection: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-brand-primary" aria-labelledby="cta-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="cta-heading" className="text-3xl md:text-4xl font-heading font-bold text-brand-dark mb-4 uppercase">
          Gotowy na grę?
        </h2>
        <p className="text-lg md:text-xl text-brand-dark/90 mb-8 max-w-2xl mx-auto">
          Zarezerwuj termin dla swojej ekipy już dziś i przeżyj niezapomniane chwile pełne adrenaliny!
        </p>
        <Link
          to="/kontakt"
          className="inline-block bg-brand-dark text-brand-light font-bold text-lg px-10 py-4 rounded-md hover:bg-black transition-all duration-300 transform hover:scale-105 shadow-xl uppercase"
        >
          Rezerwuj Teraz
        </Link>
      </div>
    </section>
  );
};

export default CallToActionSection;