
import React from 'react';
import { IGalleryImage } from '../../data/galleryData';

interface LightboxProps {
  image: IGalleryImage | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ image, onClose, onNext, onPrev }) => {
  if (!image) {
    return null;
  }

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 transition-opacity duration-300 animate-fade-in"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
    >
      <div className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 md:top-2 md:right-2 z-50 text-white bg-black/50 rounded-full p-2 hover:bg-black transition-colors"
          aria-label="Zamknij"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Prev Button */}
        <button
          onClick={onPrev}
          className="absolute left-0 sm:-left-12 top-1/2 -translate-y-1/2 z-50 text-white bg-black/50 rounded-full p-2 hover:bg-black transition-colors"
          aria-label="Poprzednie zdjęcie"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Next Button */}
        <button
          onClick={onNext}
          className="absolute right-0 sm:-right-12 top-1/2 -translate-y-1/2 z-50 text-white bg-black/50 rounded-full p-2 hover:bg-black transition-colors"
          aria-label="Następne zdjęcie"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Image */}
        <div className="relative">
            <img
                src={image.src}
                alt={image.alt}
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
            <p className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-center p-2 rounded-b-lg">{image.alt}</p>
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Lightbox;