import React from 'react';

const MapEmbed: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="overflow-hidden rounded-lg shadow-2xl border-2 border-brand-primary/50">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79158.85722329383!2d19.38243164179687!3d51.76861539999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471bcb243e8afe1b%3A0x3b3337678553648!2sPaintball%20i%20Laser%20Tag%20%C5%81%C3%B3d%C5%BA%20-%20Militarni%20%C5%81%C3%B3d%C5%BA!5e0!3m2!1spl!2spl!4v1700000000000!5m2!1spl!2spl"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa lokalizacji Poligonu Paintball Łódź"
        ></iframe>
      </div>
    </div>
  );
};

export default MapEmbed;