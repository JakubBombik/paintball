import React from 'react';

const ContactDetails: React.FC = () => {
  const contactItems = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
      ),
      label: 'Telefon',
      value: '509 388 233',
      href: 'tel:509388233',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
      ),
      label: 'E-mail',
      value: 'kontakt@poligonpaintball.pl',
      href: 'mailto:kontakt@poligonpaintball.pl',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
      ),
      label: 'Adres',
      value: 'ul. Letniskowa, 95-054 Konstantyna, Polska',
    },
  ];

  return (
    <div>
      <h2 className="text-3xl font-heading font-bold text-brand-light mb-6">Dane kontaktowe</h2>
      <div className="space-y-6">
        {contactItems.map((item, index) => (
          <div key={index} className="flex items-start">
            <div className="flex-shrink-0 text-brand-primary mr-4 mt-1">{item.icon}</div>
            <div>
              <p className="font-semibold text-brand-secondary-text">{item.label}</p>
              {item.href ? (
                <a href={item.href} className="text-lg text-brand-light hover:text-brand-primary transition-colors">
                  {item.value}
                </a>
              ) : (
                <p className="text-lg text-brand-light">{item.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 pt-6 border-t border-gray-700">
        <h3 className="text-xl font-heading font-bold text-brand-light mb-2">Rezerwacje</h3>
        <p className="text-brand-secondary-text">
          Rezerwacje przyjmujemy głównie telefonicznie. Prosimy o kontakt w celu ustalenia dogodnego terminu i szczegółów imprezy. Zapraszamy!
        </p>
      </div>
    </div>
  );
};

export default ContactDetails;