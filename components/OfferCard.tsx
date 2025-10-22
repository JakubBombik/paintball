import React from 'react';

interface IOffer {
  title: string;
  description: string;
  features: string[];
}

const OfferCard: React.FC<IOffer> = ({ title, description, features }) => {
  return (
    <div className="bg-brand-medium p-8 rounded-lg shadow-lg h-full flex flex-col border border-gray-800 hover:border-brand-primary hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <h3 className="text-2xl font-heading font-bold text-brand-primary mb-4">{title}</h3>
      <p className="text-brand-secondary-text mb-6 flex-grow">{description}</p>
      {features && features.length > 0 && (
        <div>
          <h4 className="font-semibold text-brand-light mb-2">Idealne na:</h4>
          <ul className="list-disc list-inside space-y-2 text-brand-secondary-text">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <svg className="w-5 h-5 text-brand-primary mr-2 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default OfferCard;