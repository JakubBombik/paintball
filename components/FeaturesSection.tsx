import React from 'react';

const featuresData = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Profesjonalny Sprzęt',
    description: 'Używamy tylko sprawdzonych i regularnie serwisowanych markerów, masek i mundurów, aby zapewnić maksymalne bezpieczeństwo i komfort gry.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m-6 3l6-3m0 13l-6-3" />
      </svg>
    ),
    title: 'Różne Scenariusze Gry',
    description: 'Oferujemy wiele trybów gry - od klasycznego deathmatchu, przez obronę flagi, po misje specjalne. Nuda Ci nie grozi!',
  },
  {
    icon: (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Organizacja Imprez',
    description: 'Idealne miejsce na wieczory kawalerskie, imprezy firmowe i urodziny. Zapewniamy kompleksową organizację i niezapomniane wrażenia.',
  },
];

const FeaturesSection: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-brand-dark" aria-labelledby="features-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
               <h2 id="features-heading" className="text-3xl md:text-4xl font-heading font-bold text-brand-primary uppercase tracking-wide">Dlaczego My?</h2>
               <p className="text-brand-secondary-text mt-2 max-w-2xl mx-auto">Gwarantujemy adrenalinę, bezpieczeństwo i świetną zabawę na najwyższym poziomie.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuresData.map((feature) => (
                <div key={feature.title} className="bg-brand-medium p-8 rounded-lg text-center transform hover:-translate-y-2 transition-transform duration-300 shadow-lg flex flex-col items-center border border-gray-800">
                  <div className="flex-shrink-0">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-heading font-bold mt-4 mb-3 text-brand-light">{feature.title}</h3>
                  <p className="text-brand-secondary-text">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
    );
};

export default FeaturesSection;