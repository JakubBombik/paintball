import React from 'react';
import OfferCard from '../components/OfferCard';
import EquipmentSection from '../components/EquipmentSection';
import SEO from '../components/SEO';

interface IOffer {
  id: number;
  title: string;
  description: string;
  features: string[];
}

const offers: IOffer[] = [
  {
    id: 1,
    title: 'Gry Otwarte',
    description: 'Idealne dla pojedynczych graczy lub małych grup, które chcą dołączyć do większej rozgrywki. W każdy weekend organizujemy otwarte starcia, na które nie trzeba zbierać całej ekipy. Po prostu przyjdź i graj!',
    features: ['Możliwość gry bez własnej grupy', 'Poznawanie nowych ludzi', 'Dynamiczne scenariusze'],
  },
  {
    id: 2,
    title: 'Gry Zamknięte (Imprezy)',
    description: 'Zbierz swoją ekipę i zarezerwuj pole na wyłączność. Zorganizujemy dla Was niezapomnianą imprezę, dostosowując scenariusze i zasady do Waszych preferencji. Gwarantujemy świetną zabawę i masę adrenaliny.',
    features: ['Wieczory kawalerskie i panieńskie', 'Urodziny i imieniny', 'Spotkania towarzyskie', 'Pole na wyłączność'],
  },
  {
    id: 3,
    title: 'Imprezy Firmowe',
    description: 'Szukasz pomysłu na integrację zespołu? Paintball to strzał w dziesiątkę! Nasze scenariusze team-buildingowe poprawiają komunikację, uczą współpracy i dostarczają niezapomnianych emocji.',
    features: ['Integracja i team building', 'Rywalizacja w bezpiecznych warunkach', 'Możliwość cateringu i miejsca na ognisko'],
  },
  {
    id: 4,
    title: 'Gry Nocne',
    description: 'Przeżyj paintball w zupełnie nowym wymiarze. Gra po zmroku z wykorzystaniem oświetlenia taktycznego to wyjątkowe doświadczenie, które testuje zmysły i umiejętność strategicznego myślenia.',
    features: ['Niesamowity klimat', 'Specjalistyczny sprzęt', 'Wymagające scenariusze taktyczne'],
  },
];

const OfertaPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Oferta Paintballowa w Łodzi | Gry Otwarte, Firmowe, Kawalerskie"
        description="Sprawdź naszą ofertę paintballową. Organizujemy gry otwarte dla każdego, imprezy firmowe, integracyjne, wieczory kawalerskie i panieńskie. Zarezerwuj termin!"
      />
      <div className="space-y-16 py-12">
        <header className="text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-black text-brand-primary mb-4 tracking-wider uppercase">
            Nasza Oferta
          </h1>
          <p className="text-lg text-brand-secondary-text">
            Organizujemy imprezy dla każdego - od graczy indywidualnych, przez grupy znajomych, po duże eventy firmowe. Sprawdź nasze pakiety i wybierz coś dla siebie!
          </p>
        </header>

        <section aria-labelledby="oferty-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="oferty-heading" className="sr-only">Pakiety ofertowe</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {offers.map((offer) => (
              <OfferCard key={offer.id} {...offer} />
            ))}
          </div>
        </section>

        <EquipmentSection />
      </div>
    </>
  );
};

export default OfertaPage;