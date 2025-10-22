import React from 'react';

interface ParallaxImageProps {
  imageUrl: string;
}

const ParallaxImage: React.FC<ParallaxImageProps> = ({ imageUrl }) => {
  return (
    <div
      className="relative h-[50vh] min-h-[400px] bg-fixed bg-center bg-no-repeat bg-cover after:content-[''] after:absolute after:inset-0 after:bg-black/30"
      style={{ backgroundImage: `url(${imageUrl})` }}
      role="img"
      aria-label="Zdjęcie w tle z efektem paralaksy"
    ></div>
  );
};

export default ParallaxImage;