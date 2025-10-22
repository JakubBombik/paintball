
export interface IGalleryImage {
  id: number;
  src: string;
  alt: string;
}

const generatePlaceholderUrl = (id: number, width: number = 800, height: number = 600) => {
    const text = `Paintball+Foto+${id}`;
    // Using a more interesting placeholder service
    return `https://picsum.photos/seed/${text}/${width}/${height}`;
};

export const galleryImages: IGalleryImage[] = Array.from({ length: 16 }, (_, i) => ({
  id: i + 1,
  src: generatePlaceholderUrl(i + 1),
  alt: `Zdjęcie z gry w paintballa numer ${i + 1}`,
}));
