import React from 'react';
import { Link } from 'react-router-dom';

import background1 from "../../assets/images/background1.png";
import background3 from "../../assets/images/background3.png";
import background4 from "../../assets/images/background4.png";
import background5 from "../../assets/images/background5.png";

const images = [
  background1,
  background3,
  background4,
  background5,
];

const GalleryPreview: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-brand-dark" aria-labelledby="gallery-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="gallery-heading" className="text-3xl md:text-4xl font-heading font-bold mb-12 text-brand-primary uppercase tracking-wide">
          Nasza Galeria
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-md aspect-square">
              <img src={src} alt={`Akcja na polu paintballowym ${index + 1}`} className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500" />
            </div>
          ))}
        </div>
        <Link
          to="/galeria"
          className="inline-block bg-transparent border-2 border-brand-primary text-brand-primary font-bold text-lg px-8 py-3 rounded-md hover:bg-brand-primary hover:text-brand-dark transition-colors duration-300 uppercase"
        >
          Zobacz Pełną Galerię
        </Link>
      </div>
    </section>
  );
};

export default GalleryPreview;