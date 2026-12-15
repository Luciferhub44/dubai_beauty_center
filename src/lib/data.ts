export const BOOKSY =
  "https://booksy.com/pl-pl/223155_dubai-beauty-center_medycyna-estetyczna_16966_czerwonak";
export const BOOKSY_WAGROWIEC =
  "https://booksy.com/pl-pl/225365_dubai-beauty-wagrowiec_medycyna-estetyczna_17019_wagrowiec";
export const PHONE = "+48 504 590 551";
export const PHONE_HREF = "tel:+48504590551";
export const INSTAGRAM = "https://www.instagram.com/dubai_beauty_center/";
export const INSTAGRAM_OWNER = "https://www.instagram.com/ewelina_zabiegowiec_/";

export type Service = { name: string; price: number; duration: string; note?: string };
export type Category = { id: string; name: string; tagline: string; services: Service[] };

const s = (name: string, price: number, duration: string, note?: string): Service => ({
  name,
  price,
  duration,
  note,
});

export const categories: Category[] = [
  {
    id: "konsultacje",
    name: "Konsultacje i pakiety",
    tagline: "Zacznij od planu, nie od przypadku.",
    services: [
      s("Konsultacja bez zabiegu", 120, "30 min"),
      s("Analizer twarzy 3D i dobór pielęgnacji", 200, "30 min"),
      s("Laminacja brwi + farbka", 120, "1 godz."),
      s("Pakiet VIP — kompleksowe odmłodzenie", 5500, "4 godz.", "Cały dzień zabiegowy, plan dobrany indywidualnie. Dla zapracowanych i osób mieszkających za granicą."),
    ],
  },
  {
    id: "btx",
    name: "BTX",
    tagline: "Precyzyjne wygładzenie, bez efektu maski.",
    services: [
      s("BTX Full Face", 1500, "30 min"),
      s("BTX — 1 okolica", 450, "25 min"),
      s("BTX — pakiet 2 okolice", 800, "25 min"),
      s("BTX — pakiet 3 okolice", 990, "30 min"),
      s("Lwia zmarszczka", 450, "15 min"),
      s("Zmarszczki poprzeczne czoła", 450, "15 min"),
      s("Kurze łapki", 450, "15 min"),
      s("Zmarszczki palacza", 350, "25 min"),
      s("Lip-flip", 350, "25 min"),
      s("Uśmiech dziąsłowy (gummy smile)", 350, "20 min"),
      s("Uniesienie kącików ust / marionetki", 350, "15 min"),
      s("Lifting brwi", 800, "15 min"),
      s("Barbie nos — wysmuklenie nosa", 450, "25 min"),
      s("Barbie Botox — wysmuklenie szyi", 1400, "30 min"),
      s("Platyzma szyi", 500, "20 min"),
      s("Bruksizm", 800, "30 min"),
      s("Nadpotliwość (pachy, dłonie, stopy)", 1300, "1 godz."),
      s("Migrena — szyja, plecy, czoło", 1400, "30 min"),
      s("Wdowi garb", 1400, "20 min"),
      s("BTX lifting pośladków", 950, "30 min", "Efekt utrzymuje się ok. 4–5 miesięcy."),
      s("Broda brukowana", 300, "15 min"),
    ],
  },
  {
    id: "usta",
    name: "Modelowanie ust",
    tagline: "Płasko, proporcjonalnie, w zgodzie z twarzą.",
    services: [
      s("Modelowanie ust na płasko", 950, "1 godz."),
      s("Russian Lips — duże objętości", 950, "1 godz."),
      s("Odmłodzenie ust bez powiększania", 950, "45 min"),
      s("Usta SOS — naprawa migracji (pakiet)", 1600, "2 wizyty", "Test alergiczny, hialuronidaza i nowe modelowanie w cenie pakietu."),
      s("Hialuronidaza + test alergiczny", 750, "45 min"),
    ],
  },
  {
    id: "wolumetria",
    name: "Wolumetria twarzy",
    tagline: "Face balancing — specjalizacja mistrzyni świata.",
    services: [
      s("Wolumetria Full Face — efekt delikatny", 2800, "1 godz. 15 min"),
      s("Wolumetria Full Face — efekt wyraźny", 3800, "1 godz. 30 min"),
      s("Efekt Jolie — dolna partia twarzy", 2000, "45 min"),
      s("Policzki 2 ml", 1500, "1 godz."),
      s("Żuchwa 2 ml", 1500, "45 min"),
      s("Broda 1 ml", 800, "30 min"),
      s("Żuchwa męska", 2500, "55 min"),
      s("Broda męska", 1100, "45 min"),
    ],
  },
  {
    id: "stymulatory",
    name: "Stymulatory tkankowe",
    tagline: "Jakość skóry budowana od środka.",
    services: [
      s("Stymulator liftingujący — twarz", 950, "1 godz."),
      s("Stymulator ujędrniający — twarz + szyja", 1500, "1 godz."),
      s("Stymulator — twarz + szyja + dekolt", 1600, "1 godz."),
      s("Stymulator pod oczy", 950, "30 min", "Dolina łez, zagęszczenie skóry pod oczami, cienie."),
      s("Stymulator + mezoterapia pod oczy", 950, "30 min"),
      s("Stymulator ciało — jedna okolica", 950, "1 godz.", "Blizny, rozstępy, wiotka skóra."),
      s("Biopeeling + stymulator", 1300, "30 min"),
      s("Szybkie odmłodzenie: RF + stymulator + plazma", 1600, "1 godz."),
      s("Odmłodzenie dłoni", 1100, "30 min"),
    ],
  },
  {
    id: "mezoterapia",
    name: "Mezoterapia i egzosomy",
    tagline: "Nawilżenie, regeneracja, glow.",
    services: [
      s("Mezoterapia igłowa — twarz", 550, "45 min"),
      s("Mezoterapia igłowa — twarz + szyja", 650, "45 min"),
      s("Mezoterapia igłowa — twarz + szyja + dekolt", 750, "30 min"),
      s("Mezoterapia twarzy — pakiet 3 zabiegów", 1490, "45 min"),
      s("Stymulator + mezoterapia obkurczająca", 1400, "50 min"),
      s("Mezoterapia obkurczająca na wiotką skórę", 750, "30 min"),
      s("Tropokolagen", 550, "30 min"),
      s("Egzosomy — twarz", 1200, "1 godz."),
      s("Egzosomy — twarz + szyja", 1400, "1 godz."),
      s("Egzosomy — twarz + szyja + dekolt", 1550, "1 godz. 15 min"),
    ],
  },
  {
    id: "lifting",
    name: "Lifting i nici",
    tagline: "Owal twarzy bez skalpela.",
    services: [
      s("Lifting twarzy Full Face — pakiet", 5000, "2 godz. 30 min"),
      s("Lifting policzków — nici z haczykami", 3500, "2 godz."),
      s("Nici PDO rewitalizujące — 20 nici", 950, "45 min"),
      s("Nici PDO rewitalizujące — 30 nici", 1200, "45 min"),
      s("Nici PDO rewitalizujące — 40 nici", 1600, "1 godz."),
      s("Nici PDO rewitalizujące — 50 nici", 2500, "1 godz."),
      s("Nici polimlekowe", 2500, "1 godz."),
    ],
  },
  {
    id: "technologie",
    name: "Technologie: HIFU, laser, RF",
    tagline: "Urządzenia, które pracują na efekt.",
    services: [
      s("HIFU — twarz", 1500, "30 min"),
      s("HIFU — twarz + szyja + dekolt", 1600, "30 min"),
      s("HIFU — podbródek", 850, "30 min"),
      s("HIFU — brzuch", 1800, "30 min"),
      s("HIFU — boki lub pelikany", 800, "30 min"),
      s("Laser CO2 frakcyjny — twarz", 1500, "45 min"),
      s("Laser CO2 — twarz + szyja", 2000, "45 min"),
      s("Laser CO2 — twarz + szyja + dekolt", 2500, "55 min"),
      s("Laser CO2 — mała okolica", 400, "20 min"),
      s("Radiofrekwencja medyczna Artmed", 559, "45 min"),
      s("Radiofrekwencja Artmed — pakiet 3 zabiegów", 1299, "30 min"),
      s("Zimna plazma Zemits EvoPlasm", 150, "30 min"),
    ],
  },
  {
    id: "cialo",
    name: "Ciało i lipoliza",
    tagline: "Kontur, jędrność, lekkość.",
    services: [
      s("Likwidacja podbródka", 600, "30 min"),
      s("Wysmuklenie twarzy Full Face", 850, "30 min"),
      s("Wysmuklenie ciała — wybrana okolica", 750, "45 min"),
    ],
  },
  {
    id: "skora-glowy",
    name: "Skóra głowy",
    tagline: "Włosy zaczynają się od skóry głowy.",
    services: [
      s("Mezoterapia skóry głowy", 450, "30 min"),
      s("Mezoterapia skóry głowy — pakiet 3 zabiegów", 1200, "30 min"),
      s("Dr Cyj", 750, "30 min"),
      s("Dr Cyj — pakiet 3 zabiegów", 1800, "30 min"),
      s("Egzosomy na skórę głowy", 650, "30 min"),
    ],
  },
  {
    id: "kosmetyka",
    name: "Kosmetyka biała",
    tagline: "Pielęgnacja, która domyka plan zabiegowy.",
    services: [
      s("Oczyszczanie diamentowe Zemits", 350, "30 min"),
      s("Oczyszczanie diamentowe + maska premium", 480, "55 min"),
      s("Kwasy złuszczające", 350, "30 min"),
      s("Peeling wyszczuplający / mikroigły spongilla", 300, "30 min"),
      s("Maska premium", 380, "30 min"),
      s("Regeneracja twarzy dla kobiet w ciąży — pakiet", 500, "1 godz."),
    ],
  },
];

export type Treatment = {
  slug: string;
  name: string;
  category: string;
  price: number;
  duration: string;
  rating: string;
  image: string;
  tags: [string, string];
  headline: string;
  description: string;
  benefits: string[];
  forWhom: string;
};

export const treatments: Treatment[] = [
  {
    slug: "wolumetria-full-face",
    name: "Wolumetria Full Face",
    category: "Wolumetria",
    price: 2800,
    duration: "1 godz. 15 min",
    rating: "4.9",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/225365/service_photos/6f8efbe4e66a4e1a9fd4c6e3522638c9.jpeg",
    tags: ["Face balancing", "Specjalizacja"],
    headline: "Harmonia całej twarzy, nie jednej okolicy",
    description:
      "Autorskie modelowanie proporcji twarzy kwasem hialuronowym: policzki, żuchwa, broda i owal układane w jedną, spójną całość. To kategoria, w której Ewelina Rybarczyk zdobyła tytuły mistrzowskie w Polsce i na świecie.",
    benefits: ["Poprawa owalu i linii żuchwy", "Przywrócenie objętości policzków", "Efekt delikatny lub wyraźny — do wyboru", "Plan ustalany na konsultacji"],
    forWhom: "Dla osób, które widzą utratę objętości, opadanie owalu albo asymetrię i chcą efektu odmłodzenia bez zmiany rysów.",
  },
  {
    slug: "modelowanie-ust",
    name: "Modelowanie ust na płasko",
    category: "Usta",
    price: 950,
    duration: "1 godz.",
    rating: "4.9",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/939c1eb945e64bae9c3e69a2d06b99d1.jpeg",
    tags: ["Usta", "Naturalny efekt"],
    headline: "Pełne, ale nadal Twoje usta",
    description:
      "Technika na płasko buduje kształt i projekcję bez efektu „kaczego dzioba”. Kształt dobierany do proporcji twarzy, a nie do szablonu z internetu.",
    benefits: ["Wyraźny kontur i łuk Kupidyna", "Nawilżenie i wygładzenie czerwieni wargowej", "Możliwa korekta asymetrii", "Wariant Russian Lips dla większych objętości"],
    forWhom: "Dla osób z wąskimi, asymetrycznymi lub odwodnionymi ustami oraz dla tych, które chcą subtelnego powiększenia.",
  },
  {
    slug: "btx-full-face",
    name: "BTX Full Face",
    category: "BTX",
    price: 1500,
    duration: "30 min",
    rating: "4.9",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/900e1f4204684eedb351da6adb030669.jpeg",
    tags: ["BTX", "Anti-aging"],
    headline: "Wygładzenie bez efektu maski",
    description:
      "Kompleksowa praca z mimiką całej twarzy: czoło, lwia zmarszczka, kurze łapki i dolna partia twarzy w jednym planie. Dawki dobierane tak, by twarz nadal wyglądała jak Twoja.",
    benefits: ["Miększe zmarszczki mimiczne", "Świeższe, wypoczęte spojrzenie", "Profilaktyka utrwalania zmarszczek", "Krótka wizyta, szybki powrót do dnia"],
    forWhom: "Dla osób, które widzą zmarszczki mimiczne i chcą wyglądać na wypoczęte, a nie „zrobione”.",
  },
  {
    slug: "efekt-jolie",
    name: "Efekt Jolie",
    category: "Wolumetria",
    price: 2000,
    duration: "45 min",
    rating: "4.9",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/225365/service_photos/7da53c1fce374ff4bcb3da3cc5f4030c.jpeg",
    tags: ["Żuchwa", "Kontur"],
    headline: "Zdefiniowana linia żuchwy",
    description:
      "Wolumetria dolnej partii twarzy: żuchwa, broda i kąty żuchwy modelowane tak, by profil zyskał wyraźną, elegancką linię.",
    benefits: ["Wyraźniejszy kontur żuchwy", "Lepszy profil i proporcje brody", "Redukcja wrażenia „chomików”", "Wariant męski dostępny"],
    forWhom: "Dla kobiet i mężczyzn, którym zależy na mocniejszej linii żuchwy i lepszych proporcjach dolnej twarzy.",
  },
  {
    slug: "stymulator-pod-oczy",
    name: "Stymulator pod oczy",
    category: "Stymulatory",
    price: 950,
    duration: "30 min",
    rating: "4.9",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/900e1f4204684eedb351da6adb030669.jpeg",
    tags: ["Okolica oka", "Regeneracja"],
    headline: "Spojrzenie, które nie zdradza zmęczenia",
    description:
      "Zagęszczenie cienkiej skóry pod oczami i praca z doliną łez oraz cieniami. Efekt buduje się stopniowo, wraz z produkcją własnego kolagenu.",
    benefits: ["Mniej widoczna dolina łez", "Gęstsza, bardziej napięta skóra", "Rozjaśnienie cieni", "Naturalny, stopniowy efekt"],
    forWhom: "Dla osób z cieniami, zapadniętą doliną łez i wiotką skórą pod oczami.",
  },
  {
    slug: "lifting-twarzy",
    name: "Lifting twarzy Full Face",
    category: "Lifting",
    price: 5000,
    duration: "2 godz. 30 min",
    rating: "5.0",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/biz_photo/8e6eb57f1327403d88f6065292ee6f-dubai-beauty-center-biz-photo-35540fbafb0e4468842b223c05485f-booksy.jpeg",
    tags: ["Lifting", "Pakiet premium"],
    headline: "Kompleksowe uniesienie owalu",
    description:
      "Pakiet niechirurgicznego liftingu całej twarzy, łączony indywidualnie z technikami wolumetrii, nici i stymulacji. Dla efektu, który widać z każdej strony.",
    benefits: ["Uniesienie policzków i owalu", "Plan łączony, dobrany do anatomii", "Jedna wizyta, jeden spójny efekt", "Konsultacja i kontrola w procesie"],
    forWhom: "Dla osób z wyraźnym opadaniem owalu, które nie chcą lub nie mogą zdecydować się na zabieg chirurgiczny.",
  },
  {
    slug: "pakiet-vip",
    name: "Pakiet VIP",
    category: "Pakiety",
    price: 5500,
    duration: "4 godz.",
    rating: "5.0",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/30f49ca5cce945eeb99d0f000b8240-dubai-beauty-center-inspiration-7ba4f66a7fab4c098a5e25e89ca92d-booksy.jpeg",
    tags: ["VIP", "Cały dzień"],
    headline: "Jeden dzień. Pełna metamorfoza.",
    description:
      "Zestaw zabiegów odmładzających dobrany indywidualnie — nici, stymulatory, kwas hialuronowy, BTX i technologie — zarezerwowany jako cały dzień zabiegowy, z poczęstunkiem i prezentami od firmy.",
    benefits: ["Plan szyty na miarę w jeden dzień", "Idealny przy pobycie z zagranicy", "Możliwość terminu weekendowego", "Opieka Eweliny przez cały proces"],
    forWhom: "Dla zapracowanych i osób mieszkających za granicą, które chcą kompleksowej odnowy bez serii wizyt.",
  },
  {
    slug: "usta-sos",
    name: "Usta SOS — naprawa migracji",
    category: "Usta",
    price: 1600,
    duration: "2 wizyty",
    rating: "4.9",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/9d6581a769fd498eb89c4ccff1aa9ed1.jpeg",
    tags: ["Korekta", "Bezpieczeństwo"],
    headline: "Naprawiamy to, co nie wyszło gdzie indziej",
    description:
      "Pakiet dla ust z migracją kwasu lub źle wykonanych w innym gabinecie: test alergiczny, podanie hialuronidazy i nowe, prawidłowe modelowanie ust.",
    benefits: ["Test alergiczny na hialuronidazę", "Rozpuszczenie migrującego kwasu", "Nowe modelowanie w cenie pakietu", "Bezpieczny, etapowy proces"],
    forWhom: "Dla osób z migracją, grudkami lub kształtem ust, z którego nie są zadowolone.",
  },
  {
    slug: "hifu-twarz",
    name: "HIFU — twarz, szyja, dekolt",
    category: "Technologie",
    price: 1600,
    duration: "30 min",
    rating: "4.9",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/biz_photo/8e6eb57f1327403d88f6065292ee6f-dubai-beauty-center-biz-photo-35540fbafb0e4468842b223c05485f-booksy.jpeg",
    tags: ["HIFU", "Bez igieł"],
    headline: "Lifting ultradźwiękami",
    description:
      "Skoncentrowane ultradźwięki poprawiają owal, ujędrniają skórę i pomagają zredukować podwójny podbródek oraz wiotkość po schudnięciu lub ciąży.",
    benefits: ["Poprawa owalu i jędrności", "Redukcja podwójnego podbródka", "Bez okresu rekonwalescencji", "Efekt narastający w czasie"],
    forWhom: "Dla osób, które chcą ujędrnienia bez igieł i bez wyłączania się z codziennych aktywności.",
  },
  {
    slug: "laser-co2",
    name: "Laser CO2 frakcyjny",
    category: "Technologie",
    price: 1500,
    duration: "45 min",
    rating: "4.9",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/900e1f4204684eedb351da6adb030669.jpeg",
    tags: ["Laser", "Resurfacing"],
    headline: "Nowa jakość skóry",
    description:
      "Frakcyjny laser ablacyjny CO2 na twarz, szyję i dekolt: blizny, przebarwienia, zmarszczki i utrata jędrności w jednym, kontrolowanym procesie przebudowy skóry.",
    benefits: ["Wygładzenie blizn i zmarszczek", "Wyrównanie kolorytu", "Silna stymulacja kolagenu", "Warianty na wybrane okolice"],
    forWhom: "Dla skóry z bliznami potrądzikowymi, przebarwieniami i oznakami fotostarzenia.",
  },
  {
    slug: "egzosomy",
    name: "Egzosomy — twarz",
    category: "Regeneracja",
    price: 1200,
    duration: "1 godz.",
    rating: "4.9",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/939c1eb945e64bae9c3e69a2d06b99d1.jpeg",
    tags: ["Egzosomy", "Glow"],
    headline: "Regeneracja na poziomie komórkowym",
    description:
      "Terapia egzosomami wspierająca odnowę skóry: nawilżenie, elastyczność i zdrowy blask, także jako domknięcie innych procedur regeneracyjnych.",
    benefits: ["Intensywna regeneracja skóry", "Poprawa elastyczności i blasku", "Wsparcie gojenia po zabiegach", "Wariant z szyją i dekoltem"],
    forWhom: "Dla skóry zmęczonej, odwodnionej i po intensywnych zabiegach, która potrzebuje odbudowy.",
  },
  {
    slug: "konsultacja",
    name: "Konsultacja + Analizer 3D",
    category: "Start",
    price: 120,
    duration: "30 min",
    rating: "4.9",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/logo/78b535359c0e4a88bb6bfcc1dcebf4-dubai-beauty-center-logo-ed1ca717665a485db839d654c3eb61-booksy.jpeg",
    tags: ["Konsultacja", "Plan zabiegowy"],
    headline: "Najpierw plan. Potem zabieg.",
    description:
      "Rozmowa, analiza skóry i uczciwa rekomendacja: co ma sens, co poczeka, a czego nie warto robić. Analizer 3D pozwala zmierzyć kondycję skóry i dobrać pielęgnację domową.",
    benefits: ["Indywidualny plan zabiegowy", "Analiza komputerowa skóry 3D", "Dobór pielęgnacji domowej", "Bez presji na zakup zabiegu"],
    forWhom: "Dla każdego, kto nie wie, od czego zacząć — i chce decyzji opartej na analizie, nie na trendach.",
  },
];

export const results = [
  {
    title: "Wolumetria twarzy",
    area: "Full Face · Poznań",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/225365/service_photos/6f8efbe4e66a4e1a9fd4c6e3522638c9.jpeg",
    text: "Przywrócona objętość policzków, miększe bruzdy i spokojniejszy owal. Efekt odmłodzenia bez zmiany rysów.",
    href: "https://www.instagram.com/dubai_beauty_center/reel/Df-d4G6B1cE/",
  },
  {
    title: "Kontur żuchwy",
    area: "Face balancing",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/225365/service_photos/7da53c1fce374ff4bcb3da3cc5f4030c.jpeg",
    text: "Wyraźniejsza linia żuchwy i lepsze proporcje profilu. Praca z dolną partią twarzy, nie z jedną zmarszczką.",
    href: INSTAGRAM,
  },
  {
    title: "Modelowanie ust",
    area: "Technika na płasko",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/939c1eb945e64bae9c3e69a2d06b99d1.jpeg",
    text: "Pełniejsze, nawilżone usta z zachowaną naturalną proporcją. Kształt dobrany do twarzy, nie do szablonu.",
    href: INSTAGRAM,
  },
  {
    title: "Usta w procesie",
    area: "Zabieg i wygojenie",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/9d6581a769fd498eb89c4ccff1aa9ed1.jpeg",
    text: "Każde usta mają swój etap gojenia. Pokazujemy efekty wygojone, nie tylko te tuż po zabiegu.",
    href: INSTAGRAM,
  },
  {
    title: "Jędrność ciała",
    area: "Stymulacja i technologie",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/94f6657adf7e42818bcc4d8d77e00e-dubai-beauty-center-inspiration-26d2ecfb61bf4a7cb3b6e05eccbe0e-booksy.jpeg",
    text: "Poprawa napięcia i tekstury skóry brzucha w terapii łączonej. Plan dobierany po ocenie skóry.",
    href: INSTAGRAM,
  },
  {
    title: "Świeża, spokojna skóra",
    area: "Regeneracja i pielęgnacja",
    image: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/900e1f4204684eedb351da6adb030669.jpeg",
    text: "Zabiegi regeneracyjne i pielęgnacja gabinetowa jako fundament każdego planu anti-aging.",
    href: INSTAGRAM,
  },
];

export const trainingTopics = [
  "Autologia — fibryna i osocze",
  "Modelowanie ust: basic i master",
  "Wolumetria podstawowa i Dubai Face",
  "BTX bez schematu",
  "Stymulatory tkankowe",
  "Mezoterapia i egzosomy",
  "Nici COG i lifting",
  "Lipoliza i modelowanie sylwetki",
  "Oczy — klucz do młodości",
  "Pierwsza pomoc i powikłania",
  "Szkoła Medycyny Estetycznej",
  "Biznes gabinetu i marka osobista",
];

export const awards = [
  { place: "1. miejsce", title: "Mistrzostwa Świata — wolumetria męska", detail: "Warszawa 2024" },
  { place: "2. miejsce", title: "Mistrzostwa Polski — wolumetria, kategoria Grandmaster", detail: "2024" },
  { place: "3. miejsce", title: "Mistrzostwa Polski — Russian Lips, kategoria Grandmaster", detail: "2024" },
  { place: "Jury", title: "Międzynarodowe mistrzostwa medycyny estetycznej", detail: "Warszawa · nagroda jury 2025" },
];

export const faqs = [
  {
    q: "Czy muszę wiedzieć, jaki zabieg wybrać?",
    a: "Nie. Od tego jest konsultacja (120 zł, 30 min). Oceniamy skórę i proporcje twarzy, a potem układamy plan: co zrobić teraz, co później, a czego nie robić wcale.",
  },
  {
    q: "Gdzie przyjmujecie?",
    a: "Główny gabinet: Owińska, ul. Stawowa 1 (koło Poznania), wt.–pt. według grafiku Booksy. Drugi gabinet w Polsce działa w Wągrowcu (ul. Poznańska 4). Ewelina pracuje też w Miami, USA.",
  },
  {
    q: "Jak umówić wizytę?",
    a: "Najszybciej przez Booksy — wybierasz zabieg, termin i potwierdzasz wizytę online. Możesz też zadzwonić: 504 590 551.",
  },
  {
    q: "Czy ceny na stronie są ostateczne?",
    a: "Ceny pochodzą z aktualnego cennika Booksy gabinetu w Owińskiej. Ostateczny koszt ustalamy po konsultacji, bo zależy od zakresu i ilości preparatu. Promocje w Booksy mogą się zmieniać.",
  },
  {
    q: "Mieszkam za granicą. Czy da się zrobić wszystko w jeden dzień?",
    a: "Tak — do tego powstał Pakiet VIP (5 500 zł, 4 godz.): kompleksowe odmłodzenie dobrane indywidualnie w jeden dzień zabiegowy, z możliwością terminu weekendowego.",
  },
  {
    q: "Czy prowadzicie szkolenia dla zabiegowców?",
    a: "Tak. Dubai Academy w Poznaniu to szkoła medycyny estetycznej i szkolenia tematyczne — od modelowania ust i wolumetrii po BTX bez schematu i powikłania. Możliwe dofinansowanie dla firm. Szczegóły na stronie Szkolenia.",
  },
];

export const formatPLN = (n: number) =>
  n.toLocaleString("pl-PL").replace(/,/g, " ") + " zł";
