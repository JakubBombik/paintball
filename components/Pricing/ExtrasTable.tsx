import React from 'react';
import { IExtraItem } from '../../data/pricingData';

interface ExtrasTableProps {
  title: string;
  items: IExtraItem[];
}

const ExtrasTable: React.FC<ExtrasTableProps> = ({ title, items }) => {
  return (
    <div className="bg-brand-medium p-6 md:p-8 rounded-lg shadow-lg border border-gray-800">
      <h3 className="text-2xl font-heading font-bold text-brand-primary mb-6">{title}</h3>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="flex justify-between items-center border-b border-gray-700 pb-3 last:border-b-0">
            <p className="text-brand-secondary-text">{item.name}</p>
            <p className="font-bold text-brand-light text-lg">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExtrasTable;