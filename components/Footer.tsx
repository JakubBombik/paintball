import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const quickLinks = [
    { path: '/', label: 'Strona główna' },
    { path: '/oferta', label: 'Oferta' },
    { path: '/cennik', label: 'Cennik' },
    { path: '/galeria', label: 'Galeria' },
    { path: '/kontakt', label: 'Kontakt' },
    { path: '/faq', label: 'FAQ' },
    { path: '/regulamin', label: 'Regulamin' },
  ];

  const socialIcons = [
    { name: 'Facebook', href: 'https://facebook.com', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z"/></svg> },
    { name: 'Instagram', href: 'https://instagram.com', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.645-.07-4.85s.012-3.584.07-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"/></svg> },
  ];

  return (
    <footer className="bg-brand-dark text-brand-light border-t-2 border-brand-primary">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: About */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-heading font-bold text-brand-primary tracking-wider">Paintball Łódź</h3>
            <p className="mt-4 text-brand-secondary-text">
              Profesjonalny poligon stworzony przez pasjonatów dla pasjonatów. Gwarantujemy adrenalinę, bezpieczeństwo i świetną zabawę.
            </p>
          </div>
          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold tracking-wider uppercase text-brand-light">Szybkie linki</h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-brand-secondary-text hover:text-brand-primary transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Column 3: Contact */}
          <div>
            <h3 className="text-lg font-semibold tracking-wider uppercase text-brand-light">Kontakt</h3>
            <ul className="mt-4 space-y-3 text-brand-secondary-text">
                <li className="flex items-start"><span className="mr-2 mt-1 text-brand-primary">&#9743;</span> <a href="tel:509388233" className="hover:text-brand-primary">509 388 233</a></li>
                <li className="flex items-start"><span className="mr-2 mt-1 text-brand-primary">&#9993;</span> <a href="mailto:kontakt@poligonpaintball.pl" className="hover:text-brand-primary">kontakt@poligonpaintball.pl</a></li>
                <li className="flex items-start"><span className="mr-2 mt-1 text-brand-primary">&#128205;</span> ul. Letniskowa, 95-054 Konstantyna, Polska</li>
            </ul>
          </div>
          {/* Column 4: Social */}
          <div>
            <h3 className="text-lg font-semibold tracking-wider uppercase text-brand-light">Znajdź nas</h3>
            <div className="flex mt-4 space-x-4">
              {socialIcons.map(social => (
                <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="text-brand-secondary-text hover:text-brand-primary transition-colors" aria-label={social.name}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-brand-secondary-text">
          <p>&copy; {new Date().getFullYear()} Paintball Łódź. Wszelkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;