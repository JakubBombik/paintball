import React from 'react';
import PricingCard from '../components/Pricing/PricingCard';
import ExtrasTable from '../components/Pricing/ExtrasTable';
import { packages, ammoExtras, pyroExtras, serviceExtras, eventExtras } from '../data/pricingData';
import SEO from '../components/SEO';

const CennikPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Cennik Paintball Łódź | Pakiety Cenowe dla Grup i Graczy"
        description="Zobacz nasz cennik i wybierz pakiet paintballowy idealny dla siebie. Oferujemy pakiety startowe, standardowe i dla graczy z własnym sprzętem. Atrakcyjne ceny!"
      />
      <div className="space-y-16 py-12">
        <header className="text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-black text-brand-primary mb-4 tracking-wider uppercase">
            Cennik
          </h1>
          <p className="text-lg text-brand-secondary-text">
            Wybierz pakiet idealny dla siebie i swojej ekipy. Wszystkie ceny zawierają kompletny sprzęt i opiekę instruktora.
          </p>
        </header>

        <section aria-labelledby="pakiety-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="pakiety-heading" className="text-3xl font-heading font-bold text-center text-brand-light mb-10">
            Pakiety na Grę
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
            {packages.map((pkg) => (
              <PricingCard key={pkg.id} {...pkg} />
            ))}
          </div>
        </section>

        <section aria-labelledby="dodatki-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="dodatki-heading" className="text-3xl font-heading font-bold text-center text-brand-light mb-10">
            Dodatki i Usługi
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <ExtrasTable title="Dodatkowa Amunicja" items={ammoExtras} />
              <ExtrasTable title="Pirotechnika" items={pyroExtras} />
              <ExtrasTable title="Serwis Sprzętu" items={serviceExtras} />
              <ExtrasTable title="Organizacja Imprez" items={eventExtras} />
          </div>
        </section>
      </div>
    </>
  );
};

export default CennikPage;