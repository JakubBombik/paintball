import React from 'react';
import ContactForm from '../components/Contact/ContactForm';
import ContactDetails from '../components/Contact/ContactDetails';
import MapEmbed from '../components/Map/MapEmbed';
import SEO from '../components/SEO';

const KontaktPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Kontakt i Rezerwacje | Zarezerwuj Grę w Paintball Łódź"
        description="Skontaktuj się z nami, aby zarezerwować termin gry w paintball. Znajdziesz tu nasz numer telefonu, adres e-mail oraz mapę dojazdu. Czekamy na Ciebie!"
      />
      <div className="space-y-16 py-12">
        <header className="text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-black text-brand-primary mb-4 tracking-wider uppercase">
            Kontakt i Rezerwacje
          </h1>
          <p className="text-lg text-brand-secondary-text">
            Masz pytania? Chcesz zarezerwować termin? Skorzystaj z formularza lub zadzwoń do nas bezpośrednio. Jesteśmy do Twojej dyspozycji!
          </p>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 bg-brand-medium p-8 rounded-lg shadow-xl border border-gray-800">
            <div className="lg:col-span-2">
              <ContactDetails />
            </div>
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
        
        <section aria-labelledby="map-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="map-heading" className="text-3xl font-heading font-bold text-center text-brand-light mb-10">
            Znajdź nas na mapie
          </h2>
          <MapEmbed />
        </section>
      </div>
    </>
  );
};

export default KontaktPage;