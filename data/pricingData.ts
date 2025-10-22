export interface IPricingPackage {
  id: number;
  name: string;
  price: string;
  initialAmmo: string;
  includes: string[];
  isHighlighted?: boolean;
}

export interface IExtraItem {
  name: string;
  price: string;
}

export const packages: IPricingPackage[] = [
  {
    id: 1,
    name: 'PAKIET START',
    price: '80 zł / osoba',
    initialAmmo: '200 kulek',
    includes: ['Marker', 'Maska', 'Mundur', 'Opieka Instruktora'],
  },
  {
    id: 2,
    name: 'PAKIET STANDARD',
    price: '100 zł / osoba',
    initialAmmo: '400 kulek',
    includes: ['Marker', 'Maska', 'Mundur', 'Rękawice', 'Opieka Instruktora'],
    isHighlighted: true,
  },
  {
    id: 3,
    name: 'PAKIET FULL',
    price: '140 zł / osoba',
    initialAmmo: '700 kulek',
    includes: ['Marker', 'Maska', 'Mundur', 'Rękawice', 'Opieka Instruktora'],
  },
  {
    id: 4,
    name: 'PAKIET WŁASNY SPRZĘT',
    price: '40 zł / osoba',
    initialAmmo: 'Wejście na pole',
    includes: ['Obsługa techniczna', 'HP/CO2 do woli', 'Opieka Instruktora'],
  },
];

export const ammoExtras: IExtraItem[] = [
  { name: 'Dodatkowe 100 kulek', price: '20 zł' },
  { name: 'Karton 2000 kulek', price: '220 zł' },
];

export const pyroExtras: IExtraItem[] = [
  { name: 'Granat dymny', price: '25 zł' },
  { name: 'Granat hukowy', price: '20 zł' },
  { name: 'Świeca dymna', price: '30 zł' },
];

export const serviceExtras: IExtraItem[] = [
  { name: 'Serwis markera (podstawowy)', price: '50 zł' },
  { name: 'Chrono markera', price: '10 zł' },
];

export const eventExtras: IExtraItem[] = [
  { name: 'Wynajęcie grilla', price: '50 zł' },
  { name: 'Przygotowanie ogniska', price: '70 zł' },
  { name: 'Kiełbaski z dodatkami (1 os.)', price: '25 zł' },
];
