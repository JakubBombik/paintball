import React, { useState, useEffect, useCallback } from 'react';
import { galleryImages } from '../data/galleryData';
import GalleryGrid from '../components/Gallery/GalleryGrid';
import Lightbox from '../components/Gallery/Lightbox';
import SEO from '../components/SEO';

const GaleriaPage: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  const handleImageClick = (index: number) => {
    setCurrentIndex(index);
  };

  const handleClose = useCallback(() => {
    setCurrentIndex(null);
  }, []);

  const handleNext = useCallback(() => {
    if (currentIndex === null) return;
    setCurrentIndex((prevIndex) => (prevIndex! + 1) % galleryImages.length);
  }, [currentIndex]);

  const handlePrev = useCallback(() => {
    if (currentIndex === null) return;
    setCurrentIndex((prevIndex) => (prevIndex! - 1 + galleryImages.length) % galleryImages.length);
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;

      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, handleClose, handleNext, handlePrev]);

  return (
    <>
      <SEO
        title="Galeria Zdjęć | Zobacz Nasze Pole Paintballowe w Akcji"
        description="Przeglądaj galerię zdjęć z naszego poligonu paintballowego w Łodzi. Zobacz emocjonujące momenty z gier, imprez i eventów. Poczuj klimat naszej areny!"
      />
      <div className="space-y-12 py-12">
        <header className="text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-black text-brand-primary mb-4 tracking-wider uppercase">
            Galeria
          </h1>
          <p className="text-lg text-brand-secondary-text">
            Zobacz naszą arenę w akcji! Poniżej znajdziesz zdjęcia z najlepszych rozgrywek i eventów.
          </p>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryGrid images={galleryImages} onImageClick={handleImageClick} />
        </div>


        <Lightbox
          image={currentIndex !== null ? galleryImages[currentIndex] : null}
          onClose={handleClose}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      </div>
    </>
  );
};

export default GaleriaPage;