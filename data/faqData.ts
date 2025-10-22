
export interface IFaqItem {
  id: number;
  question: string;
  answer: string;
}

export const faqData: IFaqItem[] = [
  {
    id: 1,
    question: 'Czy paintball jest bezpieczny?',
    answer: 'Tak, paintball jest jednym z najbezpieczniejszych sportów ekstremalnych pod warunkiem przestrzegania regulaminu i poleceń instruktora. Każdy gracz jest wyposażony w maskę ochronną, która jest najważniejszym elementem bezpieczeństwa.',
  },
  {
    id: 2,
    question: 'W co się ubrać?',
    answer: 'Najlepiej ubrać się w luźne, wygodne ubrania, których nie szkoda pobrudzić. Mimo że farba z kulek jest w 100% zmywalna, komfort to podstawa. Zalecamy buty za kostkę lub obuwie sportowe o dobrej przyczepności.',
  },
  {
    id: 3,
    question: 'Czy ból po trafieniu kulką jest duży?',
    answer: 'Ból jest porównywalny do mocnego uszczypnięcia lub uderzenia gumką. Odczuwanie bólu jest subiektywne, ale adrenalina na polu gry często sprawia, że trafienia są ledwo odczuwalne. Mundur i sprzęt dodatkowo amortyzują uderzenia.',
  },
  {
    id: 4,
    question: 'Ile osób potrzeba, żeby zagrać?',
    answer: 'Minimalna ilość osób, aby zarezerwować grę zamkniętą (na wyłączność), to 6-8 osób w zależności od dnia. Mniejsze grupy zapraszamy na gry otwarte, organizowane w weekendy.',
  },
  {
    id: 5,
    question: 'Czy osoby niepełnoletnie mogą grać?',
    answer: 'Tak, osoby niepełnoletnie mogą brać udział w grze, ale wymagana jest pisemna zgoda rodzica lub opiekuna prawnego. Dolna granica wieku to zazwyczaj 12 lat, ale jest to kwestia indywidualna.',
  },
  {
    id: 6,
    question: 'Czy mogę płacić kartą?',
    answer: 'Tak, akceptujemy płatności kartą oraz gotówką. Staramy się zapewnić jak największą wygodę dla naszych klientów.',
  },
  {
    id: 7,
    question: 'Czy można wnosić własny alkohol?',
    answer: 'Na terenie naszego obiektu obowiązuje bezwzględny zakaz spożywania alkoholu przed grą i w jej trakcie. Po zakończeniu rozgrywki, w wyznaczonej strefie (np. przy ognisku), spożywanie jest dozwolone.',
  },
];
