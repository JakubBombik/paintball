import React from 'react';

const IntroSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-brand-dark" aria-labelledby="intro-heading">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 id="intro-heading" className="text-3xl md:text-4xl font-heading font-bold mb-6 text-brand-primary uppercase tracking-wide">
          O Nas
        </h2>
        <div className="text-brand-secondary-text space-y-4 text-lg">
          <p>
            Paintball Łódź to profesjonalny poligon stworzony przez pasjonatów dla pasjonatów. Oferujemy bezpieczną rozrywkę na najwyższym poziomie, z wykorzystaniem nowoczesnego sprzętu i na terenie pełnym ciekawych przeszkód, co gwarantuje niezapomniane wrażenia.
          </p>
          <p>
            Nasza misja to dostarczanie adrenaliny i świetnej zabawy w kontrolowanych i bezpiecznych warunkach. Niezależnie od tego, czy jesteś doświadczonym graczem, czy dopiero zaczynasz swoją przygodę z paintballem, nasz zespół zadba o to, byś czuł się komfortowo i bawił doskonale.
          </p>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
