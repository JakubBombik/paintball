import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

interface NavItem {
  path: string;
  label: string;
}

const navItems: NavItem[] = [
  { path: '/', label: 'Strona główna' },
  { path: '/oferta', label: 'Oferta' },
  { path: '/cennik', label: 'Cennik' },
  { path: '/galeria', label: 'Galeria' },
  { path: '/kontakt', label: 'Kontakt' },
  { path: '/faq', label: 'FAQ' },
];

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  const activeLinkStyle = {
    color: '#a8e063',
    fontWeight: '700',
  };

  return (
    <>
      <nav className="bg-brand-dark/80 backdrop-blur-sm sticky top-0 z-50 border-b border-brand-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="text-2xl font-heading font-black text-brand-light tracking-wider">
              Paintball <span className="text-brand-primary">Łódź</span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
                  className="text-brand-secondary-text hover:text-brand-primary transition-colors duration-300 font-medium"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="z-50 text-brand-light focus:outline-none"
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                <div className="space-y-2">
                  <span className={`block w-8 h-0.5 bg-brand-light transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2.5' : ''}`}></span>
                  <span className={`block w-8 h-0.5 bg-brand-light transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`block w-8 h-0.5 bg-brand-light transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-brand-dark transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
                className="text-3xl text-brand-light hover:text-brand-primary transition-colors duration-300 font-heading font-bold"
              >
                {item.label}
              </NavLink>
            ))}
          </div>
      </div>
    </>
  );
};

export default Navbar;