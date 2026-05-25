import { useState } from "react";
import {
  Search, Calendar, Users, Star, Clock, MapPin, ChevronDown, X,
  Menu, Heart, ArrowRight, Check, Globe, User, LogOut, BookOpen,
  Compass, Phone, Mail, HelpCircle, FileText, Shield, Minus, Plus, Filter,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Page = "home" | "detail" | "login" | "register" | "account";
type Nav = (page: Page, tour?: Tour) => void;

interface Tour {
  id: number;
  title: string;
  city: string;
  duration: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  category: string;
  languages: string[];
  description: string;
  highlights: string[];
}

// ─── Data ────────────────────────────────────────────────────────────────────

const TOURS: Tour[] = [
  {
    id: 1,
    title: "Colosseo e Foro Romano con Guida Esperta",
    city: "Roma",
    duration: "3 ore",
    price: 49,
    rating: 4.9,
    reviews: 2847,
    image: "https://images.unsplash.com/photo-1724259624123-36661eb622b3?w=600&h=400&fit=crop&auto=format",
    badge: "Più scelto",
    category: "Storia & Cultura",
    languages: ["Italiano", "Inglese", "Spagnolo"],
    description: "Esplora il cuore dell'Impero Romano con una guida certificata. Visita il Colosseo, il Foro Romano e il Palatino senza code. Storie affascinanti e dettagli che i libri non raccontano, in piccoli gruppi selezionati.",
    highlights: [
      "Accesso prioritario senza code",
      "Guida certificata con audioguida inclusa",
      "Visita completa al Foro Romano e Palatino",
      "Gruppi max 12 persone",
      "Libretto informativo in omaggio",
    ],
  },
  {
    id: 2,
    title: "Giro in Gondola al Tramonto",
    city: "Venezia",
    duration: "1 ora",
    price: 38,
    rating: 4.8,
    reviews: 1923,
    image: "https://images.unsplash.com/photo-1602940492790-43954e0b3b1b?w=600&h=400&fit=crop&auto=format",
    category: "Escursioni in Barca",
    languages: ["Italiano", "Inglese"],
    description: "Scivolate sui canali di Venezia al tramonto, quando la luce dorada trasforma la città in un dipinto vivente. Un'esperienza romantica e indimenticabile tra i canali nascosti della Serenissima.",
    highlights: [
      "Gondola privata fino a 6 persone",
      "Percorso esclusivo nei canali nascosti",
      "Gondoliere in costume tradizionale",
      "Calice di Prosecco incluso",
      "Foto ricordo professionale",
    ],
  },
  {
    id: 3,
    title: "Gallerie degli Uffizi: Tour Esclusivo",
    city: "Firenze",
    duration: "2 ore",
    price: 42,
    rating: 4.7,
    reviews: 1456,
    image: "https://images.unsplash.com/photo-1653340313648-04f47e3757a2?w=600&h=400&fit=crop&auto=format",
    badge: "Esclusivo",
    category: "Musei & Arte",
    languages: ["Italiano", "Inglese", "Tedesco", "Francese"],
    description: "Accedi alle Gallerie degli Uffizi con una guida storica dell'arte specializzata. Botticelli, Leonardo da Vinci e Michelangelo in piccoli gruppi, senza la folla e senza lo stress delle code.",
    highlights: [
      "Biglietto skip-the-line incluso",
      "Guida storica dell'arte specializzata",
      "Accesso a sale normalmente chiuse",
      "Audioguida di backup inclusa",
      "Opuscolo illustrato in omaggio",
    ],
  },
  {
    id: 4,
    title: "Tour Gastronomico nei Mercati di Bologna",
    city: "Bologna",
    duration: "3 ore",
    price: 65,
    rating: 4.9,
    reviews: 891,
    image: "https://images.unsplash.com/photo-1669717735312-2d085c36a09e?w=600&h=400&fit=crop&auto=format",
    badge: "Consigliato",
    category: "Gastronomia",
    languages: ["Italiano", "Inglese"],
    description: "Immergiti nella tradizione culinaria bolognese tra mercati storici, botteghe artigianali e degustazioni di prodotti tipici: tortellini, mortadella e il miglior Parmigiano Reggiano DOP.",
    highlights: [
      "Visita al Mercato delle Erbe storico",
      "5 degustazioni di prodotti DOP",
      "Incontro con produttori locali artigiani",
      "Ricetta tradizionale bolognese in omaggio",
      "Gruppi max 10 persone",
    ],
  },
  {
    id: 5,
    title: "Costiera Amalfitana in Barca da Napoli",
    city: "Napoli",
    duration: "6 ore",
    price: 89,
    rating: 4.8,
    reviews: 1234,
    image: "https://images.unsplash.com/photo-1610302271819-d28e07efdceb?w=600&h=400&fit=crop&auto=format",
    category: "Escursioni Fuori Città",
    languages: ["Italiano", "Inglese"],
    description: "Salpa da Napoli per le meraviglie della Costiera Amalfitana via mare. Positano, Amalfi e la Grotta dello Smeraldo in un giorno indimenticabile tra acque cristalline e borghi pittoreschi.",
    highlights: [
      "Barca panoramica da Napoli",
      "Sosta a Positano e Amalfi",
      "Visita alla Grotta dello Smeraldo",
      "Pranzo a bordo con frutti di mare freschi",
      "Guida locale esperta della costa",
    ],
  },
  {
    id: 6,
    title: "Passeggiata Notturna a Trastevere",
    city: "Roma",
    duration: "2 ore",
    price: 25,
    rating: 4.6,
    reviews: 678,
    image: "https://images.unsplash.com/photo-1562237161-f6cbad154e59?w=600&h=400&fit=crop&auto=format",
    category: "Tour a Piedi",
    languages: ["Italiano", "Inglese", "Francese"],
    description: "La Roma autentica e notturna nel quartiere di Trastevere. Vicoli medievali illuminati, fontane barocche e trattorie tipiche lontano dalla folla turistica e dal caos del centro.",
    highlights: [
      "Vicoli medievali illuminati di sera",
      "Leggende e storie del quartiere",
      "Fontane barocche in notturna",
      "Degustazione di supplì romani tipici",
      "Gruppi max 15 persone",
    ],
  },
  {
    id: 7,
    title: "Musei Vaticani e Cappella Sistina",
    city: "Roma",
    duration: "3 ore",
    price: 55,
    rating: 4.9,
    reviews: 3241,
    image: "https://images.unsplash.com/photo-1731212553451-47a94407a769?w=600&h=400&fit=crop&auto=format",
    badge: "Più scelto",
    category: "Musei & Arte",
    languages: ["Italiano", "Inglese", "Spagnolo", "Portoghese"],
    description: "I Musei Vaticani e la Cappella Sistina con guida accreditata. I capolavori di Michelangelo e Raffaello in piccoli gruppi selezionati, con accesso prioritario e senza le interminabili attese.",
    highlights: [
      "Accesso prioritario senza code",
      "Guida accreditata vaticana",
      "Cappella Sistina con spiegazione approfondita",
      "Galleria delle Carte Geografiche",
      "Piazza San Pietro inclusa nel percorso",
    ],
  },
  {
    id: 8,
    title: "Le Cinque Terre in un Giorno",
    city: "La Spezia",
    duration: "8 ore",
    price: 75,
    rating: 4.7,
    reviews: 1087,
    image: "https://images.unsplash.com/photo-1739134228570-3f552ae6ba1d?w=600&h=400&fit=crop&auto=format",
    category: "Escursioni Fuori Città",
    languages: ["Italiano", "Inglese"],
    description: "I cinque borghi marinari in un giorno completo. Vernazza, Monterosso e Riomaggiore con panorami sul mare che tolgono il fiato, sentieri panoramici e genuina cucina ligure.",
    highlights: [
      "Visita a 3 borghi delle Cinque Terre",
      "Passeggiata panoramica tra i borghi",
      "Guida naturalistica certificata",
      "Treno e traghetto inclusi nel prezzo",
      "Degustazione di focaccia e vino locale",
    ],
  },
];

const CATEGORIES = ["Tutti", "Storia & Cultura", "Musei & Arte", "Gastronomia", "Tour a Piedi", "Escursioni in Barca", "Escursioni Fuori Città"];
const CITIES = ["Tutte le città", "Roma", "Venezia", "Firenze", "Bologna", "Napoli", "La Spezia"];
const DURATIONS = ["Qualsiasi durata", "Fino a 2 ore", "2-4 ore", "4-6 ore", "Più di 6 ore"];
const LANGS = ["Qualsiasi", "Italiano", "Inglese", "Spagnolo", "Tedesco", "Francese"];

const DATES = [
  { label: "Lun 26 Mag", spots: 4 },
  { label: "Mar 27 Mag", spots: 0 },
  { label: "Mer 28 Mag", spots: 8 },
  { label: "Gio 29 Mag", spots: 2 },
  { label: "Ven 30 Mag", spots: 6 },
  { label: "Sab 31 Mag", spots: 0 },
  { label: "Dom 1 Giu", spots: 10 },
  { label: "Lun 2 Giu", spots: 5 },
  { label: "Mar 3 Giu", spots: 3 },
];

const BOOKINGS = [
  { id: "CTI-001", tour: "Colosseo e Foro Romano", city: "Roma", date: "28 Mag 2026", guests: 2, total: 98, status: "confirmed" as const },
  { id: "CTI-002", tour: "Giro in Gondola al Tramonto", city: "Venezia", date: "3 Giu 2026", guests: 4, total: 152, status: "pending" as const },
  { id: "CTI-088", tour: "Gallerie degli Uffizi", city: "Firenze", date: "15 Mar 2026", guests: 2, total: 84, status: "completed" as const },
];

// ─── Micro components ─────────────────────────────────────────────────────────

function Stars({ n, large = false }: { n: number; large?: boolean }) {
  const sz = large ? 16 : 11;
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={sz}
          className={i <= Math.round(n) ? "fill-[#E07840] text-[#E07840]" : "fill-gray-200 text-gray-200"}
        />
      ))}
    </div>
  );
}

function TourBadge({ text }: { text: string }) {
  const bg =
    text === "Più scelto" ? "bg-[#E07840]" :
    text === "Esclusivo" ? "bg-[#1B5E7B]" :
    "bg-emerald-600";
  return (
    <span className={`${bg} text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm`}>
      {text}
    </span>
  );
}

// ─── Header ──────────────────────────────────────────────────────────────────

function Header({ navigate, isLoggedIn, setIsLoggedIn }: {
  navigate: Nav;
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

        <button onClick={() => navigate("home")} className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-[#1B5E7B] rounded-lg flex items-center justify-center">
            <Compass size={18} className="text-white" />
          </div>
          <span className="font-['Playfair_Display',serif] font-bold text-[#1B5E7B] text-[17px] leading-none">
            City Tour <span className="text-[#E07840]">Italy</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
          <button onClick={() => navigate("home")} className="hover:text-[#1B5E7B] transition-colors">Destinazioni</button>
          <button onClick={() => navigate("home")} className="hover:text-[#1B5E7B] transition-colors">Esperienze</button>
          <button className="hover:text-[#1B5E7B] transition-colors">Chi siamo</button>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <button
                onClick={() => navigate("account")}
                className="flex items-center gap-1.5 text-sm font-medium text-[#1B5E7B] hover:text-[#E07840] transition-colors"
              >
                <User size={15} />
                Mario Rossi
              </button>
              <button
                onClick={() => { setIsLoggedIn(false); navigate("home"); }}
                className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                title="Disconnetti"
              >
                <LogOut size={15} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("login")}
                className="text-sm font-medium text-[#1B5E7B] hover:text-[#E07840] transition-colors px-3 py-1.5"
              >
                Accedi
              </button>
              <button
                onClick={() => navigate("register")}
                className="text-sm font-semibold bg-[#1B5E7B] hover:bg-[#164f67] text-white px-4 py-2 rounded-lg transition-colors"
              >
                Registrati
              </button>
            </>
          )}
        </div>

        <button className="md:hidden p-2 -mr-1" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-border px-4 py-4 flex flex-col gap-1">
          {["Destinazioni", "Esperienze", "Chi siamo"].map((label) => (
            <button
              key={label}
              onClick={() => { navigate("home"); setOpen(false); }}
              className="text-left text-sm font-medium py-2.5 border-b border-border last:border-0 text-foreground hover:text-[#1B5E7B] transition-colors"
            >
              {label}
            </button>
          ))}
          <div className="flex gap-3 pt-3">
            {isLoggedIn ? (
              <>
                <button
                  onClick={() => { navigate("account"); setOpen(false); }}
                  className="flex-1 text-center text-sm font-medium border border-[#1B5E7B] text-[#1B5E7B] px-4 py-2.5 rounded-lg"
                >
                  Area personale
                </button>
                <button
                  onClick={() => { setIsLoggedIn(false); navigate("home"); setOpen(false); }}
                  className="flex-1 text-center text-sm font-medium bg-muted px-4 py-2.5 rounded-lg"
                >
                  Esci
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => { navigate("login"); setOpen(false); }}
                  className="flex-1 text-center text-sm font-medium border border-[#1B5E7B] text-[#1B5E7B] px-4 py-2.5 rounded-lg"
                >
                  Accedi
                </button>
                <button
                  onClick={() => { navigate("register"); setOpen(false); }}
                  className="flex-1 text-center text-sm font-semibold bg-[#1B5E7B] text-white px-4 py-2.5 rounded-lg"
                >
                  Registrati
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

// ─── Tour Card ────────────────────────────────────────────────────────────────

function TourCard({ tour, navigate }: { tour: Tour; navigate: Nav }) {
  const [liked, setLiked] = useState(false);
  return (
    <div
      className="group bg-card rounded-xl overflow-hidden border border-border hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
      onClick={() => navigate("detail", tour)}
    >
      <div className="relative h-48 bg-muted overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {tour.badge && (
          <div className="absolute top-3 left-3">
            <TourBadge text={tour.badge} />
          </div>
        )}
        <button
          className="absolute top-3 right-3 w-7 h-7 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors shadow-sm"
          onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
        >
          <Heart size={13} className={liked ? "fill-red-500 text-red-500" : "text-gray-400"} />
        </button>
        <div className="absolute bottom-3 left-3">
          <span className="text-[10px] font-semibold bg-black/30 backdrop-blur-sm text-white px-2 py-0.5 rounded-full">
            {tour.category}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-['Playfair_Display',serif] font-semibold text-[14.5px] leading-snug text-foreground mb-2 line-clamp-2">
          {tour.title}
        </h3>
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1"><MapPin size={11} />{tour.city}</span>
          <span className="flex items-center gap-1"><Clock size={11} />{tour.duration}</span>
        </div>
        <div className="flex items-center gap-1.5 mb-3">
          <Stars n={tour.rating} />
          <span className="text-xs font-semibold text-foreground">{tour.rating}</span>
          <span className="text-xs text-muted-foreground">({tour.reviews.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between pt-1 border-t border-border">
          <div>
            <span className="text-xs text-muted-foreground">da </span>
            <span className="text-[17px] font-bold text-[#1B5E7B]">€{tour.price}</span>
            <span className="text-xs text-muted-foreground"> /pers</span>
          </div>
          <span className="text-xs font-semibold text-[#E07840] flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
            Scopri <ArrowRight size={11} />
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Filter Bar ──────────────────────────────────────────────────────────────

interface Filters {
  category: string;
  city: string;
  duration: string;
  language: string;
  maxPrice: number;
  minRating: number;
}

function FilterBar({ filters, setFilters }: { filters: Filters; setFilters: (f: Filters) => void }) {
  const set = (key: keyof Filters, value: string | number) =>
    setFilters({ ...filters, [key]: value });

  const selectCls = "text-sm bg-white border border-border rounded-lg px-3 py-2 pr-7 appearance-none text-foreground cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1B5E7B]/20 focus:border-[#1B5E7B] transition-all";

  const SelectWrap = ({ children }: { children: React.ReactNode }) => (
    <div className="relative inline-flex">{children}<ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" /></div>
  );

  const hasActive = filters.category !== "Tutti" || filters.city !== "Tutte le città" ||
    filters.duration !== "Qualsiasi durata" || filters.language !== "Qualsiasi" ||
    filters.maxPrice !== 200 || filters.minRating !== 0;

  return (
    <div className="bg-white border border-border rounded-xl p-4 mb-8 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Filter size={13} className="text-[#1B5E7B]" />
        <span className="text-sm font-semibold text-foreground">Filtra esperienze</span>
        {hasActive && (
          <span className="ml-1 text-xs bg-[#1B5E7B] text-white px-1.5 py-0.5 rounded-full">attivo</span>
        )}
      </div>
      <div className="flex flex-wrap gap-2.5 items-center">
        <SelectWrap>
          <select className={selectCls} value={filters.category} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </SelectWrap>
        <SelectWrap>
          <select className={selectCls} value={filters.city} onChange={(e) => set("city", e.target.value)}>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </SelectWrap>
        <SelectWrap>
          <select className={selectCls} value={filters.duration} onChange={(e) => set("duration", e.target.value)}>
            {DURATIONS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </SelectWrap>
        <SelectWrap>
          <select className={selectCls} value={filters.language} onChange={(e) => set("language", e.target.value)}>
            {LANGS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </SelectWrap>
        <SelectWrap>
          <select className={selectCls} value={filters.minRating} onChange={(e) => set("minRating", Number(e.target.value))}>
            <option value={0}>Qualsiasi valutazione</option>
            <option value={4}>4+ stelle</option>
            <option value={4.5}>4.5+ stelle</option>
            <option value={4.8}>4.8+ stelle</option>
          </select>
        </SelectWrap>
        <SelectWrap>
          <select className={selectCls} value={filters.maxPrice} onChange={(e) => set("maxPrice", Number(e.target.value))}>
            <option value={200}>Qualsiasi prezzo</option>
            <option value={30}>Fino a €30</option>
            <option value={50}>Fino a €50</option>
            <option value={80}>Fino a €80</option>
            <option value={100}>Fino a €100</option>
          </select>
        </SelectWrap>
        {hasActive && (
          <button
            onClick={() => setFilters({ category: "Tutti", city: "Tutte le città", duration: "Qualsiasi durata", language: "Qualsiasi", maxPrice: 200, minRating: 0 })}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted"
          >
            <X size={11} /> Reset
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection({ navigate }: { navigate: Nav }) {
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[#0a2233]">
        <img
          src="https://images.unsplash.com/photo-1724259624123-36661eb622b3?w=1920&h=1080&fit=crop&auto=format"
          alt="Roma, vista panoramica"
          className="w-full h-full object-cover"
          style={{ opacity: 0.38 }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a2233]/70 via-[#0a2233]/40 to-[#0a2233]/85" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center pt-8">
        <p className="text-[#E07840] font-semibold text-xs uppercase tracking-[0.2em] mb-5">
          L'Italia come non l'hai mai vissuta
        </p>
        <h1 className="font-['Playfair_Display',serif] text-5xl md:text-6xl lg:text-[72px] font-bold text-white mb-5 leading-[1.08]">
          Esperienze che<br />
          <em className="not-italic text-[#E07840]">restano nel cuore</em>
        </h1>
        <p className="text-white/75 text-base md:text-lg mb-10 max-w-lg mx-auto leading-relaxed">
          Tour guidati, escursioni e visite culturali nelle città più belle d'Italia, con guide locali certificate.
        </p>

        <div className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col md:flex-row gap-2 max-w-3xl mx-auto">
          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-secondary rounded-xl">
            <MapPin size={17} className="text-[#1B5E7B] shrink-0" />
            <div className="flex flex-col flex-1 text-left">
              <span className="text-[9px] font-bold text-[#1B5E7B] uppercase tracking-widest">Destinazione</span>
              <input
                type="text"
                placeholder="Roma, Venezia, Firenze…"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="text-sm bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground mt-0.5"
              />
            </div>
          </div>

          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-secondary rounded-xl">
            <Calendar size={17} className="text-[#1B5E7B] shrink-0" />
            <div className="flex flex-col flex-1 text-left">
              <span className="text-[9px] font-bold text-[#1B5E7B] uppercase tracking-widest">Data</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="text-sm bg-transparent border-none outline-none text-foreground mt-0.5"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 bg-secondary rounded-xl min-w-[148px]">
            <Users size={17} className="text-[#1B5E7B] shrink-0" />
            <div className="flex flex-col flex-1 text-left">
              <span className="text-[9px] font-bold text-[#1B5E7B] uppercase tracking-widest">Persone</span>
              <div className="flex items-center gap-2 mt-0.5">
                <button onClick={() => setGuests(Math.max(1, guests - 1))} className="text-[#1B5E7B] hover:text-[#E07840] transition-colors">
                  <Minus size={13} />
                </button>
                <span className="text-sm font-semibold text-foreground w-4 text-center">{guests}</span>
                <button onClick={() => setGuests(guests + 1)} className="text-[#1B5E7B] hover:text-[#E07840] transition-colors">
                  <Plus size={13} />
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate("home")}
            className="bg-[#E07840] hover:bg-[#c96830] text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors shrink-0"
          >
            <Search size={15} />
            Cerca
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-white/65 text-[13px]">
          {[
            { icon: Star, text: "50.000+ turisti soddisfatti" },
            { icon: Compass, text: "300+ tour disponibili" },
            { icon: MapPin, text: "35+ città italiane" },
          ].map(({ icon: Icon, text }, i) => (
            <div key={i} className="flex items-center gap-2">
              {i > 0 && <div className="hidden sm:block w-px h-3 bg-white/25 mr-4" />}
              <div className="w-5 h-5 rounded-full bg-[#E07840]/25 flex items-center justify-center">
                <Icon size={11} className="text-[#E07840]" />
              </div>
              {text}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-[10px] uppercase tracking-[0.2em]">Esplora</span>
        <div className="w-px h-8 bg-white/25 animate-pulse" />
      </div>
    </section>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────

function HomePage({ navigate }: { navigate: Nav }) {
  const [filters, setFilters] = useState<Filters>({
    category: "Tutti",
    city: "Tutte le città",
    duration: "Qualsiasi durata",
    language: "Qualsiasi",
    maxPrice: 200,
    minRating: 0,
  });

  const filtered = TOURS.filter((t) => {
    if (filters.category !== "Tutti" && t.category !== filters.category) return false;
    if (filters.city !== "Tutte le città" && t.city !== filters.city) return false;
    if (filters.language !== "Qualsiasi" && !t.languages.includes(filters.language)) return false;
    if (t.price > filters.maxPrice) return false;
    if (t.rating < filters.minRating) return false;
    if (filters.duration !== "Qualsiasi durata") {
      const h = parseFloat(t.duration);
      if (filters.duration === "Fino a 2 ore" && h > 2) return false;
      if (filters.duration === "2-4 ore" && (h < 2 || h > 4)) return false;
      if (filters.duration === "4-6 ore" && (h < 4 || h > 6)) return false;
      if (filters.duration === "Più di 6 ore" && h <= 6) return false;
    }
    return true;
  });

  return (
    <div>
      <HeroSection navigate={navigate} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[#E07840] text-xs font-bold uppercase tracking-[0.15em] mb-1.5">Esperienze selezionate</p>
            <h2 className="font-['Playfair_Display',serif] text-3xl md:text-4xl font-bold text-foreground">
              I tour più amati d'Italia
            </h2>
          </div>
          <p className="hidden md:block text-muted-foreground text-sm">
            {filtered.length} {filtered.length === 1 ? "esperienza" : "esperienze"} disponibili
          </p>
        </div>

        <FilterBar filters={filters} setFilters={setFilters} />

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((tour) => (
              <TourCard key={tour.id} tour={tour} navigate={navigate} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <Compass size={44} className="mx-auto mb-5 text-muted-foreground opacity-25" />
            <p className="font-['Playfair_Display',serif] text-xl font-semibold text-foreground mb-2">Nessun tour trovato</p>
            <p className="text-sm text-muted-foreground mb-5">Prova a modificare i filtri per scoprire altre esperienze.</p>
            <button
              onClick={() => setFilters({ category: "Tutti", city: "Tutte le città", duration: "Qualsiasi durata", language: "Qualsiasi", maxPrice: 200, minRating: 0 })}
              className="text-sm font-semibold text-[#1B5E7B] hover:text-[#E07840] transition-colors"
            >
              Reimposta filtri
            </button>
          </div>
        )}
      </section>

      <section className="bg-secondary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-[#E07840] text-xs font-bold uppercase tracking-[0.15em] mb-2">Perché sceglierci</p>
            <h2 className="font-['Playfair_Display',serif] text-3xl font-bold text-foreground">
              Un'Italia diversa, vista dall'interno
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Prenotazione sicura", desc: "Pagamenti protetti e cancellazione gratuita fino a 24 ore prima dell'esperienza." },
              { icon: Star, title: "Guide certificate", desc: "Tutti i nostri guide sono licenziati, certificati e parlano almeno due lingue." },
              { icon: Users, title: "Gruppi ridotti", desc: "Massimo 15 persone per tour: un'esperienza personale, non una processione." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4 p-6 bg-white rounded-xl border border-border">
                <div className="w-11 h-11 rounded-xl bg-[#1B5E7B]/10 flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-[#1B5E7B]" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1.5">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Tour Detail ──────────────────────────────────────────────────────────────

function TourDetail({ tour, navigate, isLoggedIn }: { tour: Tour; navigate: Nav; isLoggedIn: boolean }) {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [guests, setGuests] = useState(2);
  const [booked, setBooked] = useState(false);
  const total = tour.price * guests;

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-72 md:h-[420px] bg-[#0a2233] overflow-hidden">
        <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" style={{ opacity: 0.55 }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-[#0a2233]/50" />
        <div className="absolute top-20 left-4 md:left-8 flex items-center gap-2 text-white/60 text-xs">
          <button onClick={() => navigate("home")} className="hover:text-white transition-colors">Home</button>
          <span>/</span>
          <button onClick={() => navigate("home")} className="hover:text-white transition-colors">{tour.city}</button>
          <span>/</span>
          <span className="text-white/80 truncate max-w-[200px] md:max-w-xs">{tour.title}</span>
        </div>
        <div className="absolute bottom-6 left-4 md:left-8 right-4 md:right-8">
          {tour.badge && <div className="mb-2.5"><TourBadge text={tour.badge} /></div>}
          <h1 className="font-['Playfair_Display',serif] text-2xl md:text-4xl font-bold text-white leading-tight max-w-2xl">
            {tour.title}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          <div className="lg:col-span-2 space-y-8">
            <div className="flex flex-wrap gap-4 p-4 bg-secondary rounded-xl">
              {[
                { icon: MapPin, text: tour.city },
                { icon: Clock, text: tour.duration },
                { icon: Globe, text: tour.languages.join(", ") },
                { icon: Users, text: "Max 12 persone" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-sm">
                  <Icon size={14} className="text-[#1B5E7B]" />
                  <span className="font-medium text-foreground">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Stars n={tour.rating} large />
              <span className="font-bold text-xl text-foreground">{tour.rating}</span>
              <span className="text-muted-foreground text-sm">· {tour.reviews.toLocaleString()} recensioni verificate</span>
            </div>

            <div>
              <h2 className="font-['Playfair_Display',serif] text-xl font-bold text-foreground mb-3">Descrizione</h2>
              <p className="text-muted-foreground leading-relaxed">{tour.description}</p>
            </div>

            <div>
              <h2 className="font-['Playfair_Display',serif] text-xl font-bold text-foreground mb-4">Cosa include</h2>
              <ul className="space-y-3">
                {tour.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#1B5E7B]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={10} className="text-[#1B5E7B]" strokeWidth={2.5} />
                    </div>
                    <span className="text-sm text-foreground">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-['Playfair_Display',serif] text-xl font-bold text-foreground mb-4">Punto di ritrovo</h2>
              <div className="h-56 rounded-xl overflow-hidden relative bg-[#d8e8e8] border border-border">
                <svg className="absolute inset-0 w-full h-full opacity-25" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
                      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#1B5E7B" strokeWidth="0.6" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
                <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
                  <rect x="10%" y="20%" width="18%" height="60%" rx="2" fill="#1B5E7B" />
                  <rect x="32%" y="10%" width="22%" height="80%" rx="2" fill="#1B5E7B" />
                  <rect x="58%" y="25%" width="15%" height="50%" rx="2" fill="#1B5E7B" />
                  <rect x="76%" y="15%" width="20%" height="65%" rx="2" fill="#1B5E7B" />
                  <line x1="0" y1="80%" x2="100%" y2="80%" stroke="#1B5E7B" strokeWidth="10" opacity="0.6" />
                  <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#1B5E7B" strokeWidth="8" opacity="0.5" />
                  <line x1="60%" y1="0" x2="55%" y2="100%" stroke="#1B5E7B" strokeWidth="5" opacity="0.4" />
                </svg>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#E07840] rounded-full flex items-center justify-center shadow-xl border-2 border-white">
                    <MapPin size={16} className="text-white" />
                  </div>
                  <div className="w-2 h-2 bg-[#E07840] rounded-full mx-auto -mt-0.5 shadow-sm" />
                </div>
                <div className="absolute bottom-3 right-3 bg-white rounded-lg px-3 py-1.5 shadow-md text-xs font-semibold text-foreground">
                  {tour.city}, Italia
                </div>
                <div className="absolute top-3 left-3 bg-white/85 backdrop-blur-sm rounded-md px-2 py-1 text-[10px] text-muted-foreground">
                  Mappa indicativa · il punto esatto è indicato nel voucher
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-['Playfair_Display',serif] text-xl font-bold text-foreground mb-4">Scegli una data</h2>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {DATES.map((d, i) => (
                  <button
                    key={i}
                    disabled={d.spots === 0}
                    onClick={() => setSelectedDate(i)}
                    className={`p-2.5 rounded-lg border text-center transition-all text-xs ${
                      d.spots === 0
                        ? "border-border bg-muted text-muted-foreground opacity-40 cursor-not-allowed"
                        : selectedDate === i
                        ? "border-[#1B5E7B] bg-[#1B5E7B] text-white shadow-sm"
                        : "border-border bg-white hover:border-[#1B5E7B]/60 hover:text-[#1B5E7B] hover:bg-secondary"
                    }`}
                  >
                    <div className="font-semibold">{d.label}</div>
                    {d.spots > 0 && (
                      <div className={`text-[10px] mt-0.5 ${selectedDate === i ? "text-white/70" : "text-muted-foreground"}`}>
                        {d.spots} posti
                      </div>
                    )}
                    {d.spots === 0 && (
                      <div className="text-[10px] mt-0.5 line-through">esaurito</div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white border border-border rounded-2xl shadow-xl p-6">
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-3xl font-bold text-[#1B5E7B]">€{tour.price}</span>
                <span className="text-muted-foreground text-sm">/ persona</span>
              </div>
              <div className="flex items-center gap-1.5 mb-6">
                <Stars n={tour.rating} />
                <span className="text-xs text-muted-foreground">({tour.reviews.toLocaleString()})</span>
              </div>

              <div className="mb-4">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-foreground mb-2">Data</label>
                <div className={`p-3 rounded-lg text-sm border transition-colors ${selectedDate !== null ? "bg-[#1B5E7B]/5 border-[#1B5E7B]/30 text-foreground font-medium" : "bg-muted border-border text-muted-foreground"}`}>
                  {selectedDate !== null ? DATES[selectedDate].label : "Seleziona una data"}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-foreground mb-2">Persone</label>
                <div className="flex items-center gap-3 border border-border rounded-lg p-3">
                  <button
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-[#1B5E7B] hover:bg-[#1B5E7B] hover:text-white hover:border-[#1B5E7B] transition-colors"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="flex-1 text-center font-semibold text-foreground">
                    {guests} {guests === 1 ? "persona" : "persone"}
                  </span>
                  <button
                    onClick={() => setGuests(Math.min(12, guests + 1))}
                    className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-[#1B5E7B] hover:bg-[#1B5E7B] hover:text-white hover:border-[#1B5E7B] transition-colors"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </div>

              <div className="border-t border-border pt-4 mb-5 space-y-1.5">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>€{tour.price} × {guests} {guests === 1 ? "persona" : "persone"}</span>
                  <span>€{total}</span>
                </div>
                <div className="flex justify-between font-bold text-foreground text-base">
                  <span>Totale</span>
                  <span className="text-[#1B5E7B]">€{total}</span>
                </div>
              </div>

              {booked ? (
                <div className="w-full bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl py-3.5 px-4 text-center text-sm font-semibold flex items-center justify-center gap-2">
                  <Check size={16} />
                  Prenotazione confermata!
                </div>
              ) : (
                <button
                  className="w-full bg-[#E07840] hover:bg-[#c96830] active:bg-[#b55e28] text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
                  onClick={() => {
                    if (!isLoggedIn) { navigate("login"); return; }
                    if (selectedDate === null) { alert("Seleziona prima una data disponibile"); return; }
                    setBooked(true);
                  }}
                >
                  {isLoggedIn ? "Prenota ora" : "Accedi per prenotare"}
                  <ArrowRight size={15} />
                </button>
              )}

              <p className="text-center text-[11px] text-muted-foreground mt-3 flex items-center justify-center gap-1">
                <Shield size={10} />
                Cancellazione gratuita fino a 24 ore prima
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Login Page ───────────────────────────────────────────────────────────────

function LoginPage({ navigate, setIsLoggedIn }: { navigate: Nav; setIsLoggedIn: (v: boolean) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const input = "w-full border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E7B]/20 focus:border-[#1B5E7B] bg-white transition-colors placeholder:text-muted-foreground";

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4 py-28">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <button onClick={() => navigate("home")} className="inline-flex items-center gap-2 mb-7">
            <div className="w-8 h-8 bg-[#1B5E7B] rounded-lg flex items-center justify-center">
              <Compass size={18} className="text-white" />
            </div>
            <span className="font-['Playfair_Display',serif] font-bold text-[#1B5E7B] text-lg">
              City Tour <span className="text-[#E07840]">Italy</span>
            </span>
          </button>
          <h1 className="font-['Playfair_Display',serif] text-3xl font-bold text-foreground mb-2">Bentornato</h1>
          <p className="text-muted-foreground text-sm">Accedi per gestire le tue prenotazioni</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-8 border border-border">
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-foreground mb-2">Email</label>
              <input type="email" placeholder="mario.rossi@email.com" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-foreground mb-2">Password</label>
              <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground cursor-pointer select-none">
                <input type="checkbox" className="rounded border-border" />
                Ricordami
              </label>
              <button className="text-[#1B5E7B] hover:text-[#E07840] font-medium transition-colors">Password dimenticata?</button>
            </div>
          </div>

          <button
            className="w-full mt-6 bg-[#1B5E7B] hover:bg-[#164f67] text-white font-semibold py-3.5 rounded-xl transition-colors"
            onClick={() => { setIsLoggedIn(true); navigate("home"); }}
          >
            Accedi
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-xs text-muted-foreground">oppure continua con</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 border border-border rounded-lg py-2.5 text-sm font-medium hover:bg-muted transition-colors">
              <svg width="17" height="17" viewBox="0 0 18 18">
                <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4" />
                <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853" />
                <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05" />
                <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 border border-border rounded-lg py-2.5 text-sm font-medium hover:bg-muted transition-colors">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Non hai un account?{" "}
            <button onClick={() => navigate("register")} className="text-[#1B5E7B] font-semibold hover:text-[#E07840] transition-colors">
              Registrati gratis
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Register Page ────────────────────────────────────────────────────────────

function RegisterPage({ navigate, setIsLoggedIn }: { navigate: Nav; setIsLoggedIn: (v: boolean) => void }) {
  const input = "w-full border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E7B]/20 focus:border-[#1B5E7B] bg-white transition-colors placeholder:text-muted-foreground";

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4 py-28">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <button onClick={() => navigate("home")} className="inline-flex items-center gap-2 mb-7">
            <div className="w-8 h-8 bg-[#1B5E7B] rounded-lg flex items-center justify-center">
              <Compass size={18} className="text-white" />
            </div>
            <span className="font-['Playfair_Display',serif] font-bold text-[#1B5E7B] text-lg">
              City Tour <span className="text-[#E07840]">Italy</span>
            </span>
          </button>
          <h1 className="font-['Playfair_Display',serif] text-3xl font-bold text-foreground mb-2">Crea il tuo account</h1>
          <p className="text-muted-foreground text-sm">Unisciti a 50.000 viaggiatori che hanno scelto City Tour Italy</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-8 border border-border">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-foreground mb-2">Nome</label>
                <input type="text" placeholder="Mario" className={input} />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-foreground mb-2">Cognome</label>
                <input type="text" placeholder="Rossi" className={input} />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-foreground mb-2">Email</label>
              <input type="email" placeholder="mario.rossi@email.com" className={input} />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-foreground mb-2">Password</label>
              <input type="password" placeholder="Min. 8 caratteri" className={input} />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-foreground mb-2">Conferma password</label>
              <input type="password" placeholder="••••••••" className={input} />
            </div>
            <label className="flex items-start gap-3 text-sm text-muted-foreground cursor-pointer select-none">
              <input type="checkbox" className="mt-0.5 rounded border-border" />
              <span>
                Accetto i{" "}
                <button className="text-[#1B5E7B] font-medium hover:underline">Termini di servizio</button>
                {" "}e la{" "}
                <button className="text-[#1B5E7B] font-medium hover:underline">Privacy Policy</button>
              </span>
            </label>
          </div>

          <button
            className="w-full mt-6 bg-[#E07840] hover:bg-[#c96830] text-white font-semibold py-3.5 rounded-xl transition-colors"
            onClick={() => { setIsLoggedIn(true); navigate("account"); }}
          >
            Crea account gratuito
          </button>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Hai già un account?{" "}
            <button onClick={() => navigate("login")} className="text-[#1B5E7B] font-semibold hover:text-[#E07840] transition-colors">
              Accedi
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Account Page ─────────────────────────────────────────────────────────────

function AccountPage({ navigate, setIsLoggedIn }: { navigate: Nav; setIsLoggedIn: (v: boolean) => void }) {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const upcoming = BOOKINGS.filter((b) => b.status !== "completed");
  const past = BOOKINGS.filter((b) => b.status === "completed");

  const statusBadge = (s: string) => {
    if (s === "confirmed") return (
      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Confermata</span>
    );
    if (s === "pending") return (
      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">In attesa</span>
    );
    return (
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-muted px-2 py-0.5 rounded-full">Completata</span>
    );
  };

  return (
    <div className="min-h-screen bg-secondary pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-[#1B5E7B] text-white rounded-2xl p-7 mb-8 relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-56 h-56 bg-white/5 rounded-full" />
          <div className="absolute -bottom-12 -left-12 w-44 h-44 bg-[#E07840]/10 rounded-full" />
          <div className="relative z-10 flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center text-xl font-bold shrink-0">
              MR
            </div>
            <div className="flex-1">
              <p className="text-white/60 text-xs mb-0.5">Benvenuto di nuovo</p>
              <h1 className="font-['Playfair_Display',serif] text-2xl font-bold">Mario Rossi</h1>
              <p className="text-white/60 text-sm">mario.rossi@email.com</p>
            </div>
            <div className="hidden sm:flex items-center gap-8 text-center mr-2">
              <div>
                <p className="text-2xl font-bold">{BOOKINGS.length}</p>
                <p className="text-white/60 text-xs">Prenotazioni</p>
              </div>
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-white/60 text-xs">Città visitate</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="flex border-b border-border">
            {(["upcoming", "past"] as const).map((t) => (
              <button
                key={t}
                className={`flex-1 py-4 text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                  tab === t
                    ? "text-[#1B5E7B] border-b-2 border-[#1B5E7B]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setTab(t)}
              >
                {t === "upcoming" ? <><Calendar size={13} /> Prossimi tour</> : <><BookOpen size={13} /> Tour passati</>}
              </button>
            ))}
          </div>

          <div className="p-6 space-y-3">
            {(tab === "upcoming" ? upcoming : past).map((b) => (
              <div key={b.id} className="flex items-center gap-4 p-4 border border-border rounded-xl hover:border-[#1B5E7B]/30 hover:bg-secondary/40 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <MapPin size={17} className="text-[#1B5E7B]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <p className="font-semibold text-sm text-foreground">{b.tour}</p>
                    {statusBadge(b.status)}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {b.city} · {b.date} · {b.guests} {b.guests === 1 ? "persona" : "persone"}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-[#1B5E7B]">€{b.total}</p>
                  <p className="text-[10px] text-muted-foreground font-mono">{b.id}</p>
                </div>
              </div>
            ))}
            {(tab === "upcoming" ? upcoming : past).length === 0 && (
              <div className="text-center py-14">
                <BookOpen size={36} className="mx-auto mb-4 text-muted-foreground opacity-25" />
                <p className="font-['Playfair_Display',serif] font-semibold text-foreground mb-1">Nessun tour {tab === "upcoming" ? "programmato" : "completato"}</p>
                <p className="text-sm text-muted-foreground mb-4">Esplora il catalogo e prenota la tua prossima avventura.</p>
                <button
                  onClick={() => navigate("home")}
                  className="text-sm font-semibold text-[#1B5E7B] hover:text-[#E07840] transition-colors"
                >
                  Esplora i tour →
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => { setIsLoggedIn(false); navigate("home"); }}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut size={13} />
            Disconnetti
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer({ navigate }: { navigate: Nav }) {
  return (
    <footer className="bg-[#0a2233] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#E07840] rounded-lg flex items-center justify-center">
              <Compass size={18} className="text-white" />
            </div>
            <span className="font-['Playfair_Display',serif] font-bold text-lg">
              City Tour <span className="text-[#E07840]">Italy</span>
            </span>
          </div>
          <p className="text-white/55 text-sm leading-relaxed">
            Esperienze autentiche nelle più belle città d'Italia, con guide locali certificate e gruppi ridotti.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-xs uppercase tracking-widest mb-5 text-white/70">Destinazioni</h4>
          <ul className="space-y-2.5">
            {["Roma", "Venezia", "Firenze", "Bologna", "Napoli", "La Spezia"].map((c) => (
              <li key={c}>
                <button
                  onClick={() => navigate("home")}
                  className="text-sm text-white/55 hover:text-[#E07840] transition-colors"
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-xs uppercase tracking-widest mb-5 text-white/70">Supporto</h4>
          <ul className="space-y-2.5">
            {[
              { icon: HelpCircle, label: "FAQ" },
              { icon: Phone, label: "Contattaci" },
              { icon: FileText, label: "Termini e condizioni" },
              { icon: Shield, label: "Privacy Policy" },
            ].map(({ icon: Icon, label }) => (
              <li key={label}>
                <button className="text-sm text-white/55 hover:text-[#E07840] transition-colors flex items-center gap-2">
                  <Icon size={12} />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-xs uppercase tracking-widest mb-5 text-white/70">Contatti</h4>
          <ul className="space-y-3 text-sm text-white/55">
            <li className="flex items-center gap-2"><Phone size={12} />+39 06 1234 5678</li>
            <li className="flex items-center gap-2"><Mail size={12} />info@citytouritaly.it</li>
          </ul>
          <div className="flex gap-2.5 mt-6">
            {["f", "ig", "X"].map((label) => (
              <button
                key={label}
                className="w-8 h-8 bg-white/10 hover:bg-[#E07840] rounded-full flex items-center justify-center text-[10px] font-bold transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/35">
          <p>© 2026 City Tour Italy S.r.l. Tutti i diritti riservati.</p>
          <p>P.IVA 12345678901 · Via del Corso 123, Roma</p>
        </div>
      </div>
    </footer>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [currentTour, setCurrentTour] = useState<Tour | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate: Nav = (p, tour) => {
    if (tour) setCurrentTour(tour);
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header navigate={navigate} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <main>
        {page === "home" && <HomePage navigate={navigate} />}
        {page === "detail" && currentTour && (
          <TourDetail tour={currentTour} navigate={navigate} isLoggedIn={isLoggedIn} />
        )}
        {page === "login" && <LoginPage navigate={navigate} setIsLoggedIn={setIsLoggedIn} />}
        {page === "register" && <RegisterPage navigate={navigate} setIsLoggedIn={setIsLoggedIn} />}
        {page === "account" && <AccountPage navigate={navigate} setIsLoggedIn={setIsLoggedIn} />}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}
