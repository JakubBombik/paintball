import React, { useState } from 'react';

interface IFaqItem {
  id: number;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: IFaqItem[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Open first item by default

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.id} className="bg-brand-medium border border-gray-800 rounded-lg overflow-hidden shadow-sm">
          <button
            onClick={() => handleClick(index)}
            className="w-full flex justify-between items-center text-left p-5 focus:outline-none focus:ring-2 focus:ring-brand-primary"
            aria-expanded={openIndex === index}
            aria-controls={`answer-${item.id}`}
          >
            <span className="text-lg font-semibold text-brand-light">{item.question}</span>
            <span className="transform transition-transform duration-300 text-brand-primary">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-6 w-6 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : 'rotate-0'}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </span>
          </button>
          <div
            id={`answer-${item.id}`}
            className="grid transition-all duration-500 ease-in-out"
            style={{ gridTemplateRows: openIndex === index ? '1fr' : '0fr' }}
          >
            <div className="overflow-hidden">
                 <div className="px-5 pb-5 text-brand-secondary-text">
                    {item.answer}
                </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;