import React from 'react';
import { IPricingPackage } from '../../data/pricingData';

const PricingCard: React.FC<IPricingPackage> = ({ name, price, initialAmmo, includes, isHighlighted }) => {
  const cardClasses = `
    bg-brand-medium p-8 rounded-lg shadow-lg h-full flex flex-col border-2
    transition-all duration-300 transform hover:-translate-y-2
    ${isHighlighted ? 'border-brand-primary shadow-brand-primary/20' : 'border-gray-800'}
  `;

  return (
    <div className={cardClasses}>
      <h3 className="text-2xl font-heading font-bold text-brand-primary mb-2 text-center uppercase tracking-wider">{name}</h3>
      <p className="text-4xl font-extrabold text-brand-light my-4 text-center">{price}</p>
      <p className="text-lg text-brand-secondary-text mb-6 text-center bg-brand-dark py-2 rounded-md">{initialAmmo}</p>
      
      <ul className="space-y-3 text-brand-secondary-text flex-grow mb-8">
        {includes.map((item, index) => (
          <li key={index} className="flex items-center">
            <svg className="w-5 h-5 text-brand-primary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <button className="mt-auto w-full bg-brand-primary text-brand-dark font-bold py-3 rounded-md hover:bg-lime-400 transition-colors duration-300 transform hover:scale-105 uppercase">
        Wybieram
      </button>
    </div>
  );
};

export default PricingCard;