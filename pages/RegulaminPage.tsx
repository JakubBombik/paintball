import React from 'react';
import SEO from '../components/SEO';

const RegulaminPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Regulamin Pola | Bezpieczeństwo i Zasady Gry w Paintball Łódź"
        description="Zapoznaj się z regulaminem naszego pola paintballowego. Poznaj zasady bezpieczeństwa, zasady gry i wymagania dotyczące uczestników. Graj bezpiecznie!"
      />
      <div className="space-y-12 py-12">
        <header className="text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-black text-brand-primary mb-4 tracking-wider uppercase">
            Regulamin
          </h1>
          <p className="text-lg text-brand-secondary-text">
            Prosimy o zapoznanie się z zasadami panującymi na naszym polu. Bezpieczeństwo jest naszym priorytetem.
          </p>
        </header>

        <section className="max-w-4xl mx-auto bg-brand-medium p-8 rounded-lg shadow-lg border border-gray-800 px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg prose-invert max-w-none">
              <h2>Zasady Ogólne</h2>
              <p>Każdy uczestnik gry zobowiązany jest do zapoznania się i przestrzegania niniejszego regulaminu. Wejście na teren pola jest równoznaczne z jego akceptacją.</p>
              <ul>
                  <li>Osoby niepełnoletnie mogą brać udział w grze wyłącznie za pisemną zgodą rodziców lub opiekunów prawnych.</li>
                  <li>Na terenie poligonu obowiązuje bezwzględny zakaz spożywania alkoholu i środków odurzających przed grą oraz w jej trakcie.</li>
                  <li>Każdy gracz musi przejść obowiązkowe szkolenie z zasad bezpieczeństwa i obsługi sprzętu prowadzone przez instruktora.</li>
                  <li>Decyzje instruktora/sędziego są ostateczne i niepodważalne.</li>
              </ul>

              <h2>Zasady Bezpieczeństwa na Polu Gry</h2>
              <ul>
                  <li>Najważniejszą zasadą jest noszenie maski ochronnej przez cały czas przebywania na polu gry. Maskę można zdjąć TYLKO w wyznaczonej strefie bezpieczeństwa (safe zone).</li>
                  <li>Poza polem gry lufa markera musi być zabezpieczona (założona zatyczka/osłona), a marker musi być zablokowany.</li>
                  <li>Zakaz strzelania w strefie bezpieczeństwa i do osób niebiorących udziału w grze.</li>
                  <li>Minimalna odległość, z jakiej można oddać strzał do przeciwnika, to 5 metrów. W przypadku bliższego kontaktu należy krzyknąć "PUDŁO!" lub "TRAFIONY!", a trafiona osoba opuszcza pole.</li>
                  <li>Zakaz fizycznego kontaktu z innymi graczami oraz wspinania się na przeszkody, które nie są do tego przeznaczone.</li>
              </ul>

              <h2>Zasady Gry</h2>
              <ul>
                  <li>Gracz zostaje wyeliminowany z gry po bezpośrednim trafieniu kulką (w dowolną część ciała lub sprzętu), która pozostawi ślad farby.</li>
                  <li>Wyeliminowany gracz podnosi rękę z markerem do góry, krzyczy "TRAFIONY!" i jak najszybciej opuszcza pole gry, udając się w wyznaczone miejsce (respawn lub strefa dla wyeliminowanych).</li>
                  <li>Gracz wyeliminowany nie może komunikować się z pozostałymi uczestnikami gry ani w żaden sposób wpływać na jej przebieg.</li>
                  <li>Należy grać fair play. Celowe oszukiwanie (np. ścieranie farby) będzie karane wykluczeniem z gry.</li>
              </ul>
              
              <p className="mt-8 font-bold text-center text-brand-primary">Życzymy udanej i bezpiecznej zabawy! Zespół Paintball Łódź.</p>
          </div>
          <style>{`
              .prose-invert h2 {
                  color: #f5f5f5;
              }
               .prose-invert ul > li::before {
                  background-color: #a8e063;
              }
          `}</style>
        </section>
      </div>
    </>
  );
};

export default RegulaminPage;