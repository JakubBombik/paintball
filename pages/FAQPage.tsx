import React from 'react';
import Accordion from '../components/Accordion/Accordion';
import { faqData } from '../data/faqData';
import SEO from '../components/SEO';

const FAQPage: React.FC = () => {
  return (
    <>
      <SEO
        title="FAQ - Pytania i Odpowiedzi | Paintball Łódź"
        description="Masz pytania o paintball? Sprawdź nasze FAQ! Znajdziesz tu odpowiedzi na pytania o bezpieczeństwo, ubiór, ból po trafieniu i organizację gier."
      />
      <div className="space-y-12 py-12">
        <header className="text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-black text-brand-primary mb-4 tracking-wider uppercase">
            FAQ - Najczęściej zadawane pytania
          </h1>
          <p className="text-lg text-brand-secondary-text">
            Masz pytanie? Sprawdź, czy nie ma tutaj odpowiedzi. Jeśli nie, skontaktuj się z nami!
          </p>
        </header>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Accordion items={faqData} />
        </section>
      </div>
    </>
  );
};

export default FAQPage;