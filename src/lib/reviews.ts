export const BOOKSY =
  "https://booksy.com/pl-pl/223155_dubai-beauty-center_medycyna-estetyczna_16966_czerwonak";
export const BOOKSY_WAGROWIEC =
  "https://booksy.com/pl-pl/225365_dubai-beauty-wagrowiec_medycyna-estetyczna_17019_wagrowiec";

export type Review = {
  name: string;
  stars: number;
  text: string;
  service: string;
  location: "Owińska" | "Wągrowiec";
  date: string;
};

// Verified Booksy reviews imported 15.12.2026. Every review below was marked
// "Potwierdzony klient" on Booksy. Totals: Owińska 4.9 (68 opinii),
// Wągrowiec 5.0 (105 opinii). Selection of written reviews, newest first.
export const reviews: Review[] = [
  {
    name: "Agata",
    stars: 5,
    text: "Zabiegi wykonane z ogromną precyzją, delikatnością, starannością oraz w wielkim poczuciu estetyki. Cudowna atmosfera i pełne zaangażowanie, cała procedura szczegółowo wyjaśniona. Pani Ewelina to wyjątkowa osoba z ogromną wiedzą, doświadczeniem i cudownym podejściem do klienta, czułam się w pełni zaopiekowana.",
    service: "Kontrola pozabiegowa",
    location: "Owińska",
    date: "19 lis 2026",
  },
  {
    name: "Niki",
    stars: 5,
    text: "Z całego serca polecam zabiegi u pani Eweliny! Widać, że ma niesamowite wyczucie proporcji, ogromną wiedzę i z najwyższą starannością dba o każdy detal. Bez problemu realizuje wszystkie moje oczekiwania estetyczne, a efekty zawsze wyglądają naturalnie i świeżo.",
    service: "Nici PDO, radiofrekwencja medyczna",
    location: "Owińska",
    date: "14 lis 2026",
  },
  {
    name: "Anna",
    stars: 5,
    text: "Świetne miejsce! Od progu czuć profesjonalizm i dbałość o pacjenta. Polecam serdecznie.",
    service: "Btx effect, pakiet 3 okolice",
    location: "Wągrowiec",
    date: "6 lis 2026",
  },
  {
    name: "Natalia",
    stars: 5,
    text: "Bardzo serdecznie polecam, zawsze wychodzę bardzo zadowolona z efektów.",
    service: "Kontrola pozabiegowa",
    location: "Owińska",
    date: "23 lis 2026",
  },
  {
    name: "Paulina",
    stars: 5,
    text: "Jestem mega zadowolona z wizyty w Dubai Beauty Center! Profesjonalna obsługa, świetna atmosfera i pełen komfort od samego początku. Efekty zabiegu są jeszcze lepsze, niż się spodziewałam. Na pewno wrócę i z czystym sumieniem polecam każdemu.",
    service: "Zabieg wcześniej opłacony",
    location: "Owińska",
    date: "1 kwi 2026",
  },
  {
    name: "Jolanta",
    stars: 5,
    text: "Profesjonalna i bardzo miła obsługa. Nie ma naciągania na zabiegi, które nie przyniosą widocznych rezultatów. Co ważne, proponowany plan działań i darmowe wizyty kontrolne. Serdecznie polecam.",
    service: "Btx effect, okolica",
    location: "Owińska",
    date: "16 maj 2026",
  },
  {
    name: "Joanna",
    stars: 5,
    text: "Polecam. Pani Ewelina jest najlepsza.",
    service: "Btx effect, pakiet 3 okolice",
    location: "Wągrowiec",
    date: "26 lis 2026",
  },
  {
    name: "Katarzyna",
    stars: 5,
    text: "Pełen profesjonalizm w przemiłej atmosferze.",
    service: "Likwidacja podbródka",
    location: "Owińska",
    date: "16 cze 2026",
  },
  {
    name: "Dominika",
    stars: 5,
    text: "Pełen profesjonalizm. Polecam wszystkim.",
    service: "Kontrola pozabiegowa",
    location: "Wągrowiec",
    date: "24 wrz 2026",
  },
  {
    name: "Niki",
    stars: 5,
    text: "Pani Ewelina to wyjątkowy specjalista w dziedzinie medycyny estetycznej. Wyróżnia się ogromną wiedzą, profesjonalizmem oraz indywidualnym podejściem do każdego klienta. Zawsze dokładnie tłumaczy przebieg zabiegów i dobiera odpowiednią pielęgnację. Efekty jej pracy są widoczne i satysfakcjonujące. POLECAM!",
    service: "Btx effect, 3 okolice",
    location: "Owińska",
    date: "17 kwi 2026",
  },
  {
    name: "Gogolińska",
    stars: 5,
    text: "Jestem bardzo zadowolona z efektu! Pani Ewelina jest chodzącą reklamą swojego gabinetu. Bardzo sympatyczna i uśmiechnięta! Polecam.",
    service: "Kontrola pozabiegowa",
    location: "Owińska",
    date: "22 sty 2026",
  },
  {
    name: "Violetta",
    stars: 5,
    text: "Pełen profesjonalizm w miłej atmosferze!",
    service: "Kontrola pozabiegowa",
    location: "Owińska",
    date: "19 maj 2026",
  },
];
