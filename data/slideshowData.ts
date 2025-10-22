import background1 from "../assets/images/background1.png";
import background2 from "../assets/images/background2.png";
import background3 from "../assets/images/background3.png";
import background4 from "../assets/images/background4.png";
import background5 from "../assets/images/background5.png";


export interface ISlideImage {
  id: number;
  src: string;
  alt: string;
}

export const slideshowImages: ISlideImage[] = [
  { id: 1, src: background1, alt: "Gracze w trakcie dynamicznej gry w paintball" },
  { id: 2, src: background2, alt: "Drużyna paintballowa pozująca ze sprzętem" },
  { id: 3, src: background3, alt: "Ujęcie na przeszkody na poligonie paintballowym" },
  { id: 4, src: background4, alt: "Zbliżenie na kulę paintballową w locie" },
  { id: 5, src: background5, alt: "Grupa przyjaciół świętujących po grze w paintball" },
];
