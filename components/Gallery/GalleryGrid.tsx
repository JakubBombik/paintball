import React from 'react';
import { IGalleryImage } from '../../data/galleryData';

interface GalleryGridProps {
  images: IGalleryImage[];
  onImageClick: (index: number) => void;
}

const GalleryGrid: React.FC<GalleryGridProps> = ({ images, onImageClick }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.map((image, index) => (
        <div
          key={image.id}
          role="button"
          tabIndex={0}
          className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-brand-primary"
          onClick={() => onImageClick(index)}
          onKeyDown={(e) => e.key === 'Enter' && onImageClick(index)}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-transparent group-hover:bg-black/50 transition-colors duration-300"></div>
        </div>
      ))}
    </div>
  );
};

export default GalleryGrid;