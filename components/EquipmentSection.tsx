import React from 'react';

const equipmentData = [
  {
    name: 'Marker Paintballowy',
    description: 'Półautomatyczny sprzęt renomowanych marek, regularnie serwisowany, aby zapewnić niezawodność i celność.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a6 6 0 01-2.56 5.84m-2.56-5.84a6 6 0 01-5.84-2.56m-2.56 5.84a6 6 0 01-7.38-5.84m12.22 0A6 6 0 019.63 4.51M12 21a9 9 0 100-18 9 9 0 000 18z" /></svg>
    )
  },
  {
    name: 'Maska Ochronna',
    description: 'Najważniejszy element wyposażenia. Nasze maski z podwójną szybką chronią całą twarz i zapobiegają parowaniu.',
     icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
    )
  },
  {
    name: 'Mundur',
    description: 'Kompletny kombinezon w kamuflażu, który nie tylko chroni ubranie przed zabrudzeniem, ale także zapewnia maskowanie na polu gry.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
    )
  },
  {
    name: 'Rękawice Ochronne',
    description: 'Chroni dłonie przed bolesnymi trafieniami, zapewniając jednocześnie pewny chwyt markera.',
     icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z" /></svg>
    )
  },
   {
    name: 'Kulki z Farbą',
    description: 'Używamy wyłącznie ekologicznych kulek z certyfikatem, które są w 100% biodegradowalne i bezpieczne dla środowiska.',
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" /></svg>
    )
  },
  {
    name: 'Opieka Instruktora',
    description: 'Nad bezpieczeństwem i przebiegiem gry zawsze czuwa doświadczony instruktor, który służy pomocą i dba o fair play.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
    )
  }
];

const EquipmentSection: React.FC = () => {
  return (
    <section aria-labelledby="equipment-heading" className="py-16 bg-brand-medium">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 id="equipment-heading" className="text-3xl md:text-4xl font-heading font-bold text-brand-primary uppercase tracking-wide">
            Nasz Sprzęt
          </h2>
          <p className="text-brand-secondary-text mt-2 max-w-2xl mx-auto">
            Zapewniamy kompletne wyposażenie, które gwarantuje bezpieczeństwo i komfort podczas całej rozgrywki.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {equipmentData.map((item) => (
            <div key={item.name} className="bg-brand-dark p-6 rounded-lg flex items-start space-x-4 border border-gray-800">
              <div className="flex-shrink-0 text-brand-primary bg-brand-medium p-3 rounded-full">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-light">{item.name}</h3>
                <p className="text-brand-secondary-text mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EquipmentSection;