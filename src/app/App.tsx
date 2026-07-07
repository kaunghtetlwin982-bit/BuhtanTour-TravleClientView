import { useState, useEffect } from "react";
import {
  MapPin, Clock, Star, Users, Globe, Award, Phone, Mail,
  ChevronDown, ChevronRight, ArrowRight, Search,
  Menu, X, Instagram, Facebook, Twitter, Youtube,
  CheckCircle, XCircle, Calendar, Shield, Headphones,
  Heart, Share2, ChevronLeft, Send, Play,
  Navigation, Mountain, Camera,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Page = "home" | "about" | "tours" | "tour-detail" | "gallery" | "contact";

interface Tour {
  id: number;
  title: string;
  country: string;
  duration: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  difficulty: string;
  maxGroup: number;
  featured?: boolean;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const TOURS: Tour[] = [
  {
    id: 1, title: "Maldives Island Retreat", country: "Maldives", duration: "7 Days",
    price: 2890, rating: 4.9, reviews: 124, category: "Beach",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=600&fit=crop&auto=format",
    difficulty: "Easy", maxGroup: 12, featured: true,
  },
  {
    id: 2, title: "Bali Cultural Immersion", country: "Indonesia", duration: "10 Days",
    price: 1950, rating: 4.8, reviews: 98, category: "Cultural",
    image: "https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?w=800&h=600&fit=crop&auto=format",
    difficulty: "Moderate", maxGroup: 16, featured: true,
  },
  {
    id: 3, title: "Himalayan High Trek", country: "Nepal", duration: "14 Days",
    price: 3200, rating: 4.9, reviews: 67, category: "Adventure",
    image: "https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?w=800&h=600&fit=crop&auto=format",
    difficulty: "Hard", maxGroup: 10, featured: true,
  },
  {
    id: 4, title: "Angkor Wat & Mekong", country: "Cambodia", duration: "8 Days",
    price: 1680, rating: 4.7, reviews: 142, category: "Cultural",
    image: "https://images.unsplash.com/photo-1768745267758-c669bdd6bab8?w=800&h=600&fit=crop&auto=format",
    difficulty: "Easy", maxGroup: 20,
  },
  {
    id: 5, title: "Swiss Alps Adventure", country: "Switzerland", duration: "9 Days",
    price: 4100, rating: 4.8, reviews: 89, category: "Adventure",
    image: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=800&h=600&fit=crop&auto=format",
    difficulty: "Moderate", maxGroup: 14,
  },
  {
    id: 6, title: "Thai Temple Circuit", country: "Thailand", duration: "12 Days",
    price: 2150, rating: 4.6, reviews: 211, category: "Cultural",
    image: "https://images.unsplash.com/photo-1559489110-40a90ee4e70a?w=800&h=600&fit=crop&auto=format",
    difficulty: "Easy", maxGroup: 18,
  },
  {
    id: 7, title: "Patagonia Wilderness", country: "Argentina", duration: "11 Days",
    price: 3750, rating: 4.9, reviews: 45, category: "Adventure",
    image: "https://images.unsplash.com/photo-1548679847-1d4ff48016c7?w=800&h=600&fit=crop&auto=format",
    difficulty: "Hard", maxGroup: 8,
  },
  {
    id: 8, title: "Santorini Sunset Cruise", country: "Greece", duration: "6 Days",
    price: 2600, rating: 4.8, reviews: 175, category: "Beach",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop&auto=format",
    difficulty: "Easy", maxGroup: 22,
  },
  {
    id: 9, title: "Japan Cherry Blossom", country: "Japan", duration: "10 Days",
    price: 3300, rating: 4.9, reviews: 203, category: "Cultural",
    image: "https://images.unsplash.com/photo-1512921307211-45e32593fe5f?w=800&h=600&fit=crop&auto=format",
    difficulty: "Easy", maxGroup: 16,
  },
];

const GALLERY_ITEMS = [
  { id: 1, src: "https://images.unsplash.com/photo-1501786223405-6d024d7c3b8d?w=600&h=800&fit=crop&auto=format", alt: "Mountain reflected in alpine lake" },
  { id: 2, src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop&auto=format", alt: "Overwater bungalows Maldives" },
  { id: 3, src: "https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?w=400&h=400&fit=crop&auto=format", alt: "Bali resort pool" },
  { id: 4, src: "https://images.unsplash.com/photo-1768745267758-c669bdd6bab8?w=600&h=400&fit=crop&auto=format", alt: "Angkor Wat temple at sunset" },
  { id: 5, src: "https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=400&h=600&fit=crop&auto=format", alt: "Infinity pool ocean view" },
  { id: 6, src: "https://images.unsplash.com/photo-1612441804231-77a36b284856?w=600&h=400&fit=crop&auto=format", alt: "Lush green mountain valley" },
  { id: 7, src: "https://images.unsplash.com/photo-1548679847-1d4ff48016c7?w=400&h=400&fit=crop&auto=format", alt: "Aerial mountain peaks" },
  { id: 8, src: "https://images.unsplash.com/photo-1541417904950-b855846fe074?w=600&h=400&fit=crop&auto=format", alt: "Tropical beach aerial view" },
  { id: 9, src: "https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?w=400&h=600&fit=crop&auto=format", alt: "Himalayan landscape" },
  { id: 10, src: "https://images.unsplash.com/photo-1549294413-26f195200c16?w=400&h=400&fit=crop&auto=format", alt: "Luxury pool resort" },
  { id: 11, src: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=600&h=400&fit=crop&auto=format", alt: "Swiss Alps panorama" },
  { id: 12, src: "https://images.unsplash.com/photo-1768745267770-c6cb862463fd?w=400&h=600&fit=crop&auto=format", alt: "Ancient temple tree roots" },
  { id: 13, src: "https://images.unsplash.com/photo-1586500036706-41963de24d8b?w=600&h=400&fit=crop&auto=format", alt: "Palm tree on beach" },
  { id: 14, src: "https://images.unsplash.com/photo-1672841828271-54340a6fbcd3?w=400&h=600&fit=crop&auto=format", alt: "Beach palm trees ocean" },
  { id: 15, src: "https://images.unsplash.com/photo-1552152370-fb05b25ff17d?w=400&h=400&fit=crop&auto=format", alt: "Mountain view" },
  { id: 16, src: "https://images.unsplash.com/photo-1616031913471-cdfa0c024c87?w=600&h=400&fit=crop&auto=format", alt: "Ancient ruins" },
];

const TESTIMONIALS = [
  {
    id: 1, name: "Sarah Mitchell", role: "Travel Blogger", rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b1c2?w=80&h=80&fit=crop&auto=format",
    text: "Buhthan Travel made our Maldives trip absolutely magical. Every detail was perfectly arranged — from the seaplane transfer to the overwater villa. I cannot recommend them highly enough!",
    tour: "Maldives Island Retreat",
  },
  {
    id: 2, name: "James Holloway", role: "Entrepreneur", rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
    text: "The Himalayan trek exceeded all expectations. Our guide Karma was incredible — knowledgeable, safe, and genuinely passionate. The logistics were flawless despite the remote locations.",
    tour: "Himalayan High Trek",
  },
  {
    id: 3, name: "Yuki Tanaka", role: "Photographer", rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format",
    text: "I booked the Japan Cherry Blossom tour solo and was welcomed into a wonderful group. The timing was perfect — peak bloom in Kyoto. Worth every penny and then some.",
    tour: "Japan Cherry Blossom",
  },
];

const TEAM = [
  {
    name: "Arjun Sharma", role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&auto=format",
    bio: "20 years of guiding expeditions across 40+ countries.",
  },
  {
    name: "Priya Rao", role: "Head of Operations",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b1c2?w=300&h=300&fit=crop&auto=format",
    bio: "Former hospitality director with a passion for seamless travel experiences.",
  },
  {
    name: "Liam Chen", role: "Lead Adventure Guide",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&auto=format",
    bio: "Certified mountain guide and wilderness first responder.",
  },
  {
    name: "Amara Osei", role: "Cultural Expert",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&auto=format",
    bio: "Anthropologist and storyteller specializing in Asian & African cultures.",
  },
];

// ─── Shared Components ────────────────────────────────────────────────────────

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`fill-amber-400 text-amber-400 ${size === "sm" ? "w-3.5 h-3.5" : "w-5 h-5"}`}
          style={{ opacity: i <= Math.floor(rating) ? 1 : 0.25 }}
        />
      ))}
    </div>
  );
}

function Pill({
  children,
  variant = "ocean",
}: {
  children: React.ReactNode;
  variant?: "ocean" | "success" | "amber" | "slate";
}) {
  const cls = {
    ocean: "bg-cyan-50 text-cyan-700 border-cyan-100",
    success: "bg-emerald-50 text-emerald-700 border-emerald-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    slate: "bg-slate-100 text-slate-600 border-slate-200",
  }[variant];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cls}`}>
      {children}
    </span>
  );
}

function TourCard({ tour, onClick }: { tour: Tour; onClick: () => void }) {
  const [liked, setLiked] = useState(false);
  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-100 hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="relative overflow-hidden bg-slate-200 h-52">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <button
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
          onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
        >
          <Heart className={`w-4 h-4 ${liked ? "fill-rose-500 text-rose-500" : "text-slate-500"}`} />
        </button>
        <div className="absolute top-3 left-3">
          <Pill variant="ocean">{tour.category}</Pill>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-medium">
          <MapPin className="w-3 h-3" /> {tour.country}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-slate-900 text-base leading-snug mb-2 group-hover:text-teal-700 transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>
          {tour.title}
        </h3>
        <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
          <div className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {tour.duration}</div>
          <div className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> Max {tour.maxGroup}</div>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <StarRating rating={tour.rating} />
          <span className="text-xs text-slate-400">{tour.rating} ({tour.reviews})</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs text-slate-400">From</div>
            <div className="text-xl font-bold text-teal-700">${tour.price.toLocaleString()}</div>
          </div>
          <button className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-xl transition-colors">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({ currentPage, setPage }: { currentPage: Page; setPage: (p: Page) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const isLight = scrolled || currentPage !== "home";

  const navLinks: { label: string; page: Page }[] = [
    { label: "Home", page: "home" },
    { label: "About", page: "about" },
    { label: "Tours", page: "tours" },
    { label: "Gallery", page: "gallery" },
    { label: "Contact", page: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isLight ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => setPage("home")} className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 bg-gradient-to-br from-teal-600 to-cyan-400 rounded-xl flex items-center justify-center shadow-md">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <div
                className={`font-bold text-base leading-none ${isLight ? "text-slate-900" : "text-white"}`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Buhthan
              </div>
              <div className={`text-[9px] font-semibold tracking-[0.15em] uppercase mt-0.5 ${isLight ? "text-teal-700" : "text-cyan-300"}`}>
                Travel & Tour
              </div>
            </div>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => setPage(link.page)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentPage === link.page
                    ? isLight
                      ? "bg-teal-700 text-white"
                      : "bg-white/15 text-white"
                    : isLight
                    ? "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <span className={`text-sm font-medium cursor-pointer transition-colors ${isLight ? "text-slate-600 hover:text-teal-700" : "text-white/80 hover:text-white"}`}>
              Sign In
            </span>
            <button
              onClick={() => setPage("tours")}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold rounded-xl shadow-sm transition-all hover:-translate-y-px"
            >
              Book a Tour
            </button>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen
              ? <X className={`w-5 h-5 ${isLight ? "text-slate-900" : "text-white"}`} />
              : <Menu className={`w-5 h-5 ${isLight ? "text-slate-900" : "text-white"}`} />
            }
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-2 rounded-b-2xl shadow-lg">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => { setPage(link.page); setMobileOpen(false); }}
                className={`w-full text-left px-5 py-3 text-sm font-medium transition-colors ${currentPage === link.page ? "text-teal-700 bg-teal-50" : "text-slate-700 hover:bg-slate-50"}`}
              >
                {link.label}
              </button>
            ))}
            <div className="px-4 py-3">
              <button
                onClick={() => { setPage("tours"); setMobileOpen(false); }}
                className="w-full py-3 bg-amber-500 text-white font-semibold rounded-xl text-sm"
              >
                Book a Tour
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-cyan-400 rounded-xl flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-lg leading-none" style={{ fontFamily: "'Playfair Display', serif" }}>Buhthan</div>
                <div className="text-[9px] text-teal-400 tracking-[0.15em] uppercase mt-0.5">Travel & Tour</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">Crafting unforgettable journeys across the world since 2009. Your adventure begins here.</p>
            <div className="flex gap-2.5">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <button key={i} className="w-9 h-9 bg-slate-800 hover:bg-teal-700 rounded-lg flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-5">Company</h4>
            <ul className="space-y-3">
              {([ ["About Us", "about"], ["Our Tours", "tours"], ["Gallery", "gallery"], ["Contact", "contact"] ] as [string, Page][]).map(([label, pg]) => (
                <li key={pg}>
                  <button onClick={() => setPage(pg)} className="text-slate-400 hover:text-teal-400 text-sm transition-colors">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-5">Top Destinations</h4>
            <ul className="space-y-3">
              {["Maldives", "Bali, Indonesia", "Nepal", "Switzerland", "Japan", "Thailand"].map((dest) => (
                <li key={dest}>
                  <button onClick={() => setPage("tours")} className="text-slate-400 hover:text-teal-400 text-sm transition-colors">{dest}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                <span>123 Explorer Lane, Phuket 83000, Thailand</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone className="w-4 h-4 text-teal-500 shrink-0" />
                +66 76 123 4567
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="w-4 h-4 text-teal-500 shrink-0" />
                hello@buhthantravel.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">© 2025 Buhthan Travel & Tour. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Cookies"].map((item) => (
              <button key={item} className="text-slate-500 hover:text-slate-300 text-xs transition-colors">{item}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────

function HomePage({ setPage, setSelectedTour }: { setPage: (p: Page) => void; setSelectedTour: (t: Tour) => void }) {
  const [searchTab, setSearchTab] = useState<"tours" | "hotels" | "flights">("tours");
  const [email, setEmail] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const stats = [
    { value: "5,000+", label: "Happy Customers", icon: Users },
    { value: "120", label: "Unique Tours", icon: Globe },
    { value: "15", label: "Countries", icon: MapPin },
    { value: "98%", label: "Satisfaction Rate", icon: Award },
  ];

  const features = [
    { icon: Shield, title: "Professional Guides", desc: "Certified, multilingual guides with 10+ years of field experience in their regions." },
    { icon: Navigation, title: "Affordable Prices", desc: "Best value guaranteed — no hidden fees, ever. Our price-match promise stands." },
    { icon: Headphones, title: "Comfortable Transport", desc: "Private air-conditioned vehicles with business-class upgrade options available." },
    { icon: Mountain, title: "24/7 Support", desc: "Our team is always reachable — before, during, and after every journey." },
  ];

  const faqs = [
    {
      q: "What is included in the tour price?",
      a: "All tours include accommodation, meals as specified, guided excursions, private transfers, and travel insurance. International flights are generally not included unless stated in the itinerary.",
    },
    {
      q: "How small are your tour groups?",
      a: "We pride ourselves on intimate groups — typically 8–22 travelers depending on the tour format. This ensures personalized attention and authentic local experiences at every stop.",
    },
    {
      q: "Can I customize my itinerary?",
      a: "Absolutely. We offer private tour options and are happy to tailor dates, activities, and accommodation to your preferences. Contact our team to start planning your bespoke journey.",
    },
    {
      q: "What is your cancellation policy?",
      a: "Free cancellation up to 30 days before departure. 50% refund for cancellations 15–30 days prior. No refund within 14 days of departure. We strongly recommend travel insurance.",
    },
  ];

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-800">
        <img
          src="https://images.unsplash.com/photo-1501786223405-6d024d7c3b8d?w=1800&h=1000&fit=crop&auto=format"
          alt="Majestic mountain peak reflected in a still alpine lake"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-950/85 via-slate-900/65 to-slate-900/80" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-white/90 text-xs font-medium mb-7 tracking-wide">
            <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
            Premium Travel Experiences Since 2009
          </div>

          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Explore The World
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-amber-300">
              With Buhthan Travel
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed">
            Handcrafted journeys to the world&apos;s most extraordinary destinations.
            Guided by experts, designed for wonder.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <button
              onClick={() => setPage("tours")}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-2xl transition-all shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5 text-sm tracking-wide"
            >
              Book Now
            </button>
            <button
              onClick={() => setPage("tours")}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/25 text-white font-semibold rounded-2xl transition-all text-sm flex items-center gap-2.5"
            >
              <Play className="w-4 h-4 fill-white" /> Discover Tours
            </button>
          </div>

          {/* Search widget */}
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl shadow-black/30 p-3">
            <div className="flex gap-1 mb-3 px-1">
              {(["tours", "hotels", "flights"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSearchTab(tab)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${searchTab === tab ? "bg-teal-700 text-white" : "text-slate-500 hover:bg-slate-100"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-3">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Where do you want to go?"
                  className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
                />
              </div>
              <div className="flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-3 sm:w-44">
                <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Travel date"
                  className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
                />
              </div>
              <button
                onClick={() => setPage("tours")}
                className="px-6 py-3 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" /> Search
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs">
          <span className="tracking-widest">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="bg-teal-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center text-white">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-cyan-300" />
                </div>
                <div className="text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{value}</div>
                <div className="text-teal-200 text-xs font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Tours ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
            <div>
              <div className="text-teal-700 text-xs font-semibold uppercase tracking-widest mb-2">Featured Tours</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Most Popular Journeys
              </h2>
              <p className="text-slate-500 text-sm mt-2">Handpicked destinations loved by thousands of travelers worldwide.</p>
            </div>
            <button
              onClick={() => setPage("tours")}
              className="flex items-center gap-2 text-teal-700 font-semibold text-sm hover:gap-3 transition-all shrink-0"
            >
              View All Tours <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOURS.filter((t) => t.featured).map((tour) => (
              <TourCard
                key={tour.id}
                tour={tour}
                onClick={() => { setSelectedTour(tour); setPage("tour-detail"); }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-teal-700 text-xs font-semibold uppercase tracking-widest mb-3">Why Buhthan</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
                Travel With Confidence,<br />Return With Memories
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed mb-8 max-w-md">
                For over 15 years we have been connecting passionate travelers with the planet&apos;s most extraordinary places. Our commitment: zero compromise on safety, comfort, or authenticity.
              </p>
              <div className="grid sm:grid-cols-2 gap-5">
                {features.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-11 h-11 bg-teal-50 rounded-xl flex items-center justify-center shrink-0 border border-teal-100">
                      <Icon className="w-5 h-5 text-teal-700" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 text-sm mb-1">{title}</div>
                      <div className="text-slate-400 text-xs leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?w=400&h=280&fit=crop&auto=format" alt="Bali luxury pool" className="rounded-2xl w-full h-52 object-cover bg-slate-200" />
                <img src="https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?w=400&h=280&fit=crop&auto=format" alt="Mountain landscape" className="rounded-2xl w-full h-52 object-cover bg-slate-200 mt-8" />
                <img src="https://images.unsplash.com/photo-1541417904950-b855846fe074?w=400&h=280&fit=crop&auto=format" alt="Tropical beach aerial" className="rounded-2xl w-full h-52 object-cover bg-slate-200 -mt-8" />
                <img src="https://images.unsplash.com/photo-1768745267758-c669bdd6bab8?w=400&h=280&fit=crop&auto=format" alt="Angkor Wat temple sunset" className="rounded-2xl w-full h-52 object-cover bg-slate-200" />
              </div>
              <div className="absolute -bottom-5 -left-5 bg-teal-700 text-white rounded-2xl p-5 shadow-xl">
                <div className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>15+</div>
                <div className="text-teal-200 text-xs mt-1 font-medium">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-teal-700 text-xs font-semibold uppercase tracking-widest mb-2">Traveler Stories</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Real Stories, Real Adventures</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-center gap-4 mb-5">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover bg-slate-200" />
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">{t.name}</div>
                    <div className="text-slate-400 text-xs">{t.role}</div>
                  </div>
                </div>
                <StarRating rating={t.rating} />
                <p className="text-slate-600 text-sm leading-relaxed mt-4 mb-5">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-1.5 text-xs text-teal-700 font-medium">
                  <MapPin className="w-3 h-3" /> {t.tour}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery preview ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-teal-700 text-xs font-semibold uppercase tracking-widest mb-2">Gallery</div>
              <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Captured Moments</h2>
            </div>
            <button onClick={() => setPage("gallery")} className="flex items-center gap-2 text-teal-700 font-semibold text-sm hover:gap-3 transition-all shrink-0">
              View All Photos <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {GALLERY_ITEMS.slice(0, 8).map((img) => (
              <div key={img.id} className="group relative overflow-hidden rounded-xl bg-slate-200 aspect-square cursor-pointer" onClick={() => setPage("gallery")}>
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                  <Camera className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="text-teal-700 text-xs font-semibold uppercase tracking-widest mb-2">FAQ</div>
            <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Common Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-slate-900 text-sm pr-6">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 pt-1 text-slate-500 text-sm leading-relaxed border-t border-slate-50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="py-20 bg-gradient-to-br from-teal-700 via-teal-800 to-teal-950">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Mail className="w-7 h-7 text-cyan-300" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Get Exclusive Deals
          </h2>
          <p className="text-teal-200 text-sm mb-8 leading-relaxed">
            Subscribe and receive early access to new tours, seasonal promotions, and travel inspiration — delivered monthly.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-5 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/45 rounded-xl text-sm outline-none focus:border-white/50 transition-colors"
            />
            <button className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 text-sm shrink-0">
              Subscribe <Send className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-teal-400 text-xs mt-4">No spam, ever. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
}

// ─── About Page ───────────────────────────────────────────────────────────────

function AboutPage() {
  const timeline = [
    { year: "2009", title: "Founded in Phuket", desc: "Started as a small local guide service with 3 passionate team members." },
    { year: "2013", title: "Expanded to 5 Countries", desc: "Launched Himalayan and Southeast Asian tour circuits to growing demand." },
    { year: "2017", title: "1,000th Happy Traveler", desc: "Celebrated a major milestone and launched our premium private tour line." },
    { year: "2020", title: "Digital-First Platform", desc: "Launched online booking, live itinerary tracking, and virtual consultations." },
    { year: "2023", title: "15 Countries, 5,000+ Customers", desc: "Recognized as one of Asia's top boutique travel companies." },
  ];

  const awards = [
    { title: "Best Boutique Tour Operator", year: "2024", body: "ATTA Asia Awards" },
    { title: "Sustainable Travel Pioneer", year: "2023", body: "Green Globe" },
    { title: "Travelers' Choice", year: "2023", body: "TripAdvisor" },
    { title: "Top 10 Asia Tour Companies", year: "2022", body: "Travel + Leisure" },
  ];

  return (
    <div className="pt-16">
      {/* Hero banner */}
      <section className="relative h-64 sm:h-80 bg-slate-800 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1612441804231-77a36b284856?w=1400&h=600&fit=crop&auto=format"
          alt="Lush green mountain valley"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-900/50 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-10 text-center">
          <div className="text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-2">About Us</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Our Story</h1>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-slate-400">
          <span>Home</span> <ChevronRight className="w-3 h-3" /> <span className="text-teal-700 font-semibold">About</span>
        </div>
      </div>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-teal-700 text-xs font-semibold uppercase tracking-widest mb-3">Our Story</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Born from a Love of Discovery
              </h2>
              <div className="space-y-4 text-slate-500 text-sm leading-relaxed">
                <p>Buhthan Travel & Tour was founded in 2009 by Arjun Sharma, a veteran expedition guide who believed that transformative travel should be accessible without sacrificing authenticity or comfort.</p>
                <p>What began as a three-person team leading treks through northern Thailand has grown into a full-service travel company operating across 15 countries — but our soul remains unchanged: small groups, expert guides, and genuine connection with every destination we visit.</p>
                <p>Every itinerary is crafted by people who have walked those trails, slept in those villages, and built relationships with local communities over years. We do not sell packages. We create experiences.</p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1501786223405-6d024d7c3b8d?w=700&h=500&fit=crop&auto=format"
                alt="Mountain reflected in alpine lake"
                className="rounded-2xl w-full h-80 sm:h-96 object-cover bg-slate-200"
              />
              <div className="absolute -bottom-6 -right-4 bg-amber-500 text-white rounded-2xl p-6 shadow-xl">
                <div className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>5,000+</div>
                <div className="text-amber-100 text-xs mt-1 font-medium">Lives Enriched</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-5 border border-teal-100">
                <Mountain className="w-6 h-6 text-teal-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Our Mission</h3>
              <p className="text-slate-500 text-sm leading-relaxed">To craft immersive travel experiences that inspire wonder, foster cross-cultural understanding, and leave a positive footprint in every community we visit — all while delivering exceptional comfort and safety.</p>
            </div>
            <div className="bg-teal-700 rounded-2xl p-8 shadow-sm">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-5">
                <Globe className="w-6 h-6 text-cyan-300" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Our Vision</h3>
              <p className="text-teal-100 text-sm leading-relaxed">A world where travel is a force for good — where every journey deepens human connection, sustains local cultures, and reveals the extraordinary beauty hidden in every corner of our planet.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-teal-700 text-xs font-semibold uppercase tracking-widest mb-2">Our People</div>
            <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Meet the Team</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative overflow-hidden rounded-2xl mb-4 bg-slate-200 aspect-square">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                    <div className="flex gap-2">
                      {[Instagram, Facebook, Twitter].map((Icon, i) => (
                        <button key={i} className="w-8 h-8 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-lg flex items-center justify-center">
                          <Icon className="w-3.5 h-3.5 text-white" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="font-semibold text-slate-900 text-sm">{member.name}</div>
                <div className="text-teal-700 text-xs font-medium mb-1.5">{member.role}</div>
                <div className="text-slate-400 text-xs leading-relaxed">{member.bio}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="text-teal-700 text-xs font-semibold uppercase tracking-widest mb-2">Milestones</div>
            <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Our Journey</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-2 bottom-2 w-px bg-teal-100" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div key={i} className="relative flex gap-5">
                  <div className="w-12 h-12 bg-teal-700 rounded-xl flex items-center justify-center shrink-0 z-10 shadow-md">
                    <span className="text-white text-xs font-bold">{item.year.slice(2)}</span>
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-5 border border-slate-100 shadow-sm mt-1">
                    <div className="text-teal-700 text-xs font-semibold mb-1">{item.year}</div>
                    <div className="font-semibold text-slate-900 text-sm mb-1">{item.title}</div>
                    <div className="text-slate-400 text-xs leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-teal-700 text-xs font-semibold uppercase tracking-widest mb-2">Recognition</div>
            <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Awards & Accolades</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {awards.map((award) => (
              <div key={award.title} className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100 hover:border-amber-200 hover:bg-amber-50/30 transition-colors">
                <Award className="w-8 h-8 text-amber-500 mx-auto mb-3" />
                <div className="font-semibold text-slate-900 text-sm mb-1">{award.title}</div>
                <div className="text-teal-700 text-xs font-medium mb-1">{award.body}</div>
                <div className="text-slate-400 text-xs">{award.year}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Tours Page ───────────────────────────────────────────────────────────────

function ToursPage({ setPage, setSelectedTour }: { setPage: (p: Page) => void; setSelectedTour: (t: Tour) => void }) {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("All");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(5000);
  const [currentPg, setCurrentPg] = useState(1);
  const PER_PAGE = 6;

  const countries = ["All", ...Array.from(new Set(TOURS.map((t) => t.country)))];
  const categories = ["All", "Beach", "Adventure", "Cultural"];

  const filtered = TOURS.filter((t) => {
    const q = search.toLowerCase();
    return (
      (t.title.toLowerCase().includes(q) || t.country.toLowerCase().includes(q)) &&
      (country === "All" || t.country === country) &&
      (category === "All" || t.category === category) &&
      t.price <= maxPrice
    );
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((currentPg - 1) * PER_PAGE, currentPg * PER_PAGE);

  return (
    <div className="pt-16 min-h-screen bg-slate-50">
      <div className="bg-teal-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-2">All Tours</div>
          <h1 className="text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Explore Our Journeys</h1>
          <p className="text-teal-200 text-sm mt-2">Discover {TOURS.length} handcrafted experiences across 15 countries</p>
        </div>
      </div>

      <div className="bg-white border-b border-slate-100 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-slate-400">
          <span>Home</span> <ChevronRight className="w-3 h-3" /> <span className="text-teal-700 font-semibold">Tours</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-3">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPg(1); }}
                placeholder="Search tours or destinations…"
                className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
              />
            </div>
            <select
              value={country}
              onChange={(e) => { setCountry(e.target.value); setCurrentPg(1); }}
              className="bg-slate-50 border-0 rounded-xl px-4 py-3 text-sm text-slate-600 outline-none"
            >
              {countries.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select
              value={category}
              onChange={(e) => { setCategory(e.target.value); setCurrentPg(1); }}
              className="bg-slate-50 border-0 rounded-xl px-4 py-3 text-sm text-slate-600 outline-none"
            >
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <div className="bg-slate-50 rounded-xl px-4 py-3">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>Max Price</span>
                <span className="font-semibold text-teal-700">${maxPrice.toLocaleString()}</span>
              </div>
              <input
                type="range" min={500} max={5000} step={100} value={maxPrice}
                onChange={(e) => { setMaxPrice(Number(e.target.value)); setCurrentPg(1); }}
                className="w-full accent-teal-700"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="text-slate-500 text-sm">
            <span className="font-semibold text-slate-900">{filtered.length}</span> tours found
          </div>
          <div className="flex gap-2">
            {categories.filter((c) => c !== "All").map((c) => (
              <button
                key={c}
                onClick={() => { setCategory(category === c ? "All" : c); setCurrentPg(1); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${category === c ? "bg-teal-700 text-white" : "bg-white border border-slate-200 text-slate-500 hover:border-teal-300"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {paginated.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {paginated.map((tour) => (
              <TourCard key={tour.id} tour={tour} onClick={() => { setSelectedTour(tour); setPage("tour-detail"); }} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <Globe className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <div className="text-slate-400 font-medium text-sm">No tours match your filters</div>
            <button
              onClick={() => { setSearch(""); setCountry("All"); setCategory("All"); setMaxPrice(5000); }}
              className="mt-4 text-teal-700 text-sm font-semibold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPg((p) => Math.max(1, p - 1))}
              disabled={currentPg === 1}
              className="w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-30 flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPg(p)}
                className={`w-9 h-9 rounded-xl text-sm font-semibold transition-colors ${currentPg === p ? "bg-teal-700 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setCurrentPg((p) => Math.min(totalPages, p + 1))}
              disabled={currentPg === totalPages}
              className="w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-30 flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Tour Detail Page ─────────────────────────────────────────────────────────

function TourDetailPage({
  tour,
  setPage,
  setSelectedTour,
}: {
  tour: Tour;
  setPage: (p: Page) => void;
  setSelectedTour: (t: Tour) => void;
}) {
  const [activeImg, setActiveImg] = useState(0);
  const [guests, setGuests] = useState(2);
  const [travelDate, setTravelDate] = useState("");
  const [openDay, setOpenDay] = useState(0);

  const detailImages = [
    tour.image,
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=500&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&h=500&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=800&h=500&fit=crop&auto=format",
  ];

  const included = ["Professional multilingual guide", "All accommodation (hotel or lodge)", "Daily breakfast & dinner", "Private airport transfers", "Full travel insurance", "All entrance fees & permits"];
  const excluded = ["International flights", "Visa fees", "Personal expenses", "Travel vaccinations", "Alcoholic beverages"];

  const itinerary = [
    { day: "Day 1", title: "Arrival & Welcome", desc: "Private transfer from airport. Check into your luxury accommodation. Welcome orientation dinner with your guide." },
    { day: "Day 2", title: "Cultural Discovery", desc: "Guided tour of the historic old town and key landmarks. Afternoon at leisure. Sunset cocktails at a rooftop venue." },
    { day: "Day 3", title: "Nature Excursion", desc: "Full-day trek through the most scenic terrain. Gourmet picnic lunch prepared by local chefs with seasonal ingredients." },
    { day: "Day 4", title: "Local Immersion", desc: "Visit traditional villages, meet artisans, and participate in an authentic cooking class with a local family." },
    { day: "Day 5", title: "Adventure Day", desc: "Optional activities: kayaking, zip-lining, or spa relaxation. Group farewell dinner at a renowned riverside restaurant." },
    { day: "Day 6", title: "Scenic Drive", desc: "Panoramic drive through the highland roads. Multiple photography stops at the region's most iconic viewpoints." },
    { day: "Day 7", title: "Departure", desc: "Relaxed final morning. Last breakfast as a group. Private transfer to the airport for your onward journey." },
  ].slice(0, Math.min(parseInt(tour.duration), 7));

  const related = TOURS.filter((t) => t.id !== tour.id && (t.category === tour.category || t.country === tour.country)).slice(0, 3);
  const totalBase = tour.price * guests;
  const taxes = Math.round(totalBase * 0.08);

  return (
    <div className="pt-16 bg-slate-50 min-h-screen">
      <div className="bg-white border-b border-slate-100 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-slate-400">
          <button onClick={() => setPage("home")} className="hover:text-teal-700 transition-colors">Home</button>
          <ChevronRight className="w-3 h-3" />
          <button onClick={() => setPage("tours")} className="hover:text-teal-700 transition-colors">Tours</button>
          <ChevronRight className="w-3 h-3" />
          <span className="text-teal-700 font-semibold truncate max-w-[160px]">{tour.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-10 h-72 sm:h-96">
          <div className="lg:col-span-2 overflow-hidden rounded-2xl bg-slate-200">
            <img src={detailImages[activeImg]} alt={tour.title} className="w-full h-full object-cover" />
          </div>
          <div className="hidden lg:flex flex-col gap-3">
            {detailImages.slice(1).map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i + 1)}
                className={`flex-1 overflow-hidden rounded-xl bg-slate-200 border-2 transition-all ${activeImg === i + 1 ? "border-teal-500" : "border-transparent opacity-75 hover:opacity-100"}`}
              >
                <img src={img} alt="Tour detail" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Pill variant="ocean">{tour.category}</Pill>
                <Pill variant={tour.difficulty === "Easy" ? "success" : tour.difficulty === "Moderate" ? "amber" : "slate"}>{tour.difficulty}</Pill>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{tour.title}</h1>
              <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
                <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-teal-600" />{tour.country}</div>
                <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-teal-600" />{tour.duration}</div>
                <div className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-teal-600" />Max {tour.maxGroup} people</div>
                <div className="flex items-center gap-2"><StarRating rating={tour.rating} /><span>{tour.rating} ({tour.reviews} reviews)</span></div>
              </div>
            </div>

            {/* Overview */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <h2 className="font-bold text-slate-900 mb-3">Tour Overview</h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Experience the very best of {tour.country} on this meticulously crafted {tour.duration.toLowerCase()} journey. From the moment you arrive, our expert team handles every detail so you can focus entirely on the experience. Small groups, authentic encounters, and unforgettable landscapes await at every turn.
              </p>
              <p className="text-slate-500 text-sm leading-relaxed mt-3">
                This tour balances structured guided excursions with generous free time for independent exploration. Whether a first-time visitor or returning traveler, the {tour.difficulty.toLowerCase()} itinerary delivers the highlights without the overwhelm — perfectly paced for genuine discovery.
              </p>
            </div>

            {/* Included / Excluded */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2 text-sm">
                  <CheckCircle className="w-5 h-5 text-emerald-500" /> What's Included
                </h3>
                <ul className="space-y-2">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs text-slate-600">
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0 mt-1.5" />{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2 text-sm">
                  <XCircle className="w-5 h-5 text-rose-400" /> Not Included
                </h3>
                <ul className="space-y-2">
                  {excluded.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs text-slate-400">
                      <div className="w-1.5 h-1.5 bg-rose-300 rounded-full shrink-0 mt-1.5" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Itinerary */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <h2 className="font-bold text-slate-900 mb-5">Itinerary</h2>
              <div className="space-y-2">
                {itinerary.map((item, i) => (
                  <div key={i} className="border border-slate-100 rounded-xl overflow-hidden">
                    <button
                      className="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-colors"
                      onClick={() => setOpenDay(openDay === i ? -1 : i)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-teal-700 rounded-lg flex items-center justify-center shrink-0">
                          <span className="text-white text-xs font-bold">{i + 1}</span>
                        </div>
                        <div className="text-left">
                          <div className="text-teal-700 text-[10px] font-semibold uppercase tracking-wider">{item.day}</div>
                          <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                        </div>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${openDay === i ? "rotate-180" : ""}`} />
                    </button>
                    {openDay === i && (
                      <div className="px-5 pb-4 pt-3 text-xs text-slate-500 leading-relaxed border-t border-slate-50">
                        {item.desc}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Location placeholder */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100">
                <h2 className="font-bold text-slate-900 text-sm">Location</h2>
              </div>
              <div className="h-48 bg-gradient-to-br from-teal-50 to-cyan-50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-10 h-10 text-teal-300 mx-auto mb-2" />
                  <div className="text-teal-700 font-semibold text-sm">{tour.country}</div>
                  <div className="text-slate-400 text-xs mt-1">Map view</div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking sidebar */}
          <div>
            <div className="bg-white rounded-2xl border border-slate-100 shadow-xl p-6 sticky top-24">
              <div className="flex items-baseline gap-1.5 mb-1">
                <span className="text-3xl font-bold text-teal-700">${tour.price.toLocaleString()}</span>
                <span className="text-slate-400 text-xs">/ person</span>
              </div>
              <div className="flex items-center gap-2 mb-6">
                <StarRating rating={tour.rating} />
                <span className="text-xs text-slate-400">{tour.reviews} reviews</span>
              </div>

              <div className="space-y-3 mb-5">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">Travel Date</label>
                  <div className="flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-3">
                    <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="flex-1 bg-transparent text-xs text-slate-700 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">Guests</label>
                  <div className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Users className="w-4 h-4 text-slate-400" /> Travelers
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => setGuests((g) => Math.max(1, g - 1))} className="w-7 h-7 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-700 font-bold text-sm hover:bg-slate-100 transition-colors">−</button>
                      <span className="text-sm font-semibold text-slate-900 w-4 text-center">{guests}</span>
                      <button onClick={() => setGuests((g) => Math.min(tour.maxGroup, g + 1))} className="w-7 h-7 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-700 font-bold text-sm hover:bg-slate-100 transition-colors">+</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 mb-5 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">${tour.price.toLocaleString()} × {guests} guest{guests > 1 ? "s" : ""}</span>
                  <span className="font-semibold text-slate-700">${totalBase.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Taxes & service fees</span>
                  <span className="font-semibold text-slate-700">${taxes.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-sm pt-3 border-t border-slate-100">
                  <span className="text-slate-900">Total</span>
                  <span className="text-teal-700">${(totalBase + taxes).toLocaleString()}</span>
                </div>
              </div>

              <button className="w-full py-3.5 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl transition-colors text-sm">
                Reserve Now
              </button>
              <button className="w-full py-3 mt-2.5 border border-slate-200 hover:border-teal-300 text-slate-600 font-semibold rounded-xl transition-colors text-sm flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" /> Share Tour
              </button>

              <div className="mt-4 flex items-start gap-3 bg-teal-50 rounded-xl p-4 border border-teal-100">
                <Shield className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <div className="text-xs text-teal-800 leading-relaxed">
                  <span className="font-semibold">Free cancellation</span> — Cancel up to 30 days before departure for a full refund.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related tours */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((t) => (
                <TourCard key={t.id} tour={t} onClick={() => { setSelectedTour(t); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Gallery Page ─────────────────────────────────────────────────────────────

function GalleryPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Landscape", "Beach", "Culture", "Adventure"];

  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="bg-white border-b border-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-teal-700 text-xs font-semibold uppercase tracking-widest mb-2">Photo Gallery</div>
          <h1 className="text-4xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Moments That Inspire</h1>
          <p className="text-slate-400 text-sm mt-2">A visual journey through our most extraordinary destinations</p>
        </div>
      </div>

      <div className="bg-white border-b border-slate-100 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-slate-400">
          <span>Home</span> <ChevronRight className="w-3 h-3" /> <span className="text-teal-700 font-semibold">Gallery</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${filter === f ? "bg-teal-700 text-white shadow-sm" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 [column-gap:12px]">
          {GALLERY_ITEMS.map((img, i) => (
            <div
              key={img.id}
              className="group relative overflow-hidden rounded-xl bg-slate-200 cursor-pointer mb-3 break-inside-avoid"
              onClick={() => setLightbox(i)}
            >
              <img src={img.src} alt={img.alt} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <Camera className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg scale-90 group-hover:scale-100 transform duration-200" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 bg-black/92 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-5 right-5 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
            <X className="w-5 h-5 text-white" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
            onClick={(e) => { e.stopPropagation(); setLightbox((l) => l !== null ? Math.max(0, l - 1) : null); }}
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <img
            src={GALLERY_ITEMS[lightbox].src.replace("w=600", "w=1200").replace("w=400", "w=900")}
            alt={GALLERY_ITEMS[lightbox].alt}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
            onClick={(e) => { e.stopPropagation(); setLightbox((l) => l !== null ? Math.min(GALLERY_ITEMS.length - 1, l + 1) : null); }}
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/50 text-xs">
            {lightbox + 1} / {GALLERY_ITEMS.length}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Contact Page ─────────────────────────────────────────────────────────────

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const contacts = [
    { icon: Phone, label: "Phone", value: "+66 76 123 4567", sub: "Mon–Fri, 9am–6pm ICT" },
    { icon: Mail, label: "Email", value: "hello@buhthantravel.com", sub: "Reply within 24 hours" },
    { icon: MapPin, label: "Office", value: "123 Explorer Lane, Phuket 83000", sub: "Thailand" },
  ];

  return (
    <div className="pt-16 bg-slate-50 min-h-screen">
      <div className="bg-teal-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-2">Get In Touch</div>
          <h1 className="text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Contact Us</h1>
          <p className="text-teal-200 text-sm mt-2">We&apos;d love to help plan your perfect journey</p>
        </div>
      </div>

      <div className="bg-white border-b border-slate-100 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-slate-400">
          <span>Home</span> <ChevronRight className="w-3 h-3" /> <span className="text-teal-700 font-semibold">Contact</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Contact info */}
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Reach Out</h2>
              <p className="text-slate-500 text-sm leading-relaxed">Whether you have a question about a tour, need a custom itinerary, or just want to say hello — our team is always here.</p>
            </div>

            {contacts.map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="flex gap-4 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                <div className="w-11 h-11 bg-teal-50 rounded-xl flex items-center justify-center shrink-0 border border-teal-100">
                  <Icon className="w-5 h-5 text-teal-700" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</div>
                  <div className="text-sm font-semibold text-slate-900">{value}</div>
                  <div className="text-xs text-slate-400">{sub}</div>
                </div>
              </div>
            ))}

            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Follow Us</div>
              <div className="flex gap-3">
                {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                  <button key={i} className="w-10 h-10 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl flex items-center justify-center transition-colors">
                    <Icon className="w-4 h-4 text-slate-500 hover:text-teal-700" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {sent ? (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 flex flex-col items-center justify-center text-center min-h-72">
                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <CheckCircle className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Message Sent!</h3>
                <p className="text-slate-400 text-sm max-w-xs">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 px-6 py-3 bg-teal-700 text-white font-semibold rounded-xl text-sm hover:bg-teal-800 transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
                <h2 className="text-xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Send a Message</h2>
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">Full Name</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="Jane Smith"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-300 outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">Email Address</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="jane@example.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-300 outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">Subject</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 outline-none focus:border-teal-500 transition-colors"
                    >
                      <option value="">Select a topic…</option>
                      <option>Tour Inquiry</option>
                      <option>Custom Itinerary Request</option>
                      <option>Booking Support</option>
                      <option>General Question</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell us about your dream trip…"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-300 outline-none focus:border-teal-500 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}

            {/* Map placeholder */}
            <div className="bg-gradient-to-br from-teal-50 via-cyan-50 to-slate-50 rounded-2xl border border-slate-100 shadow-sm h-48 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-10 h-10 text-teal-300 mx-auto mb-2" />
                <div className="text-teal-700 font-semibold text-sm">Phuket, Thailand</div>
                <div className="text-slate-400 text-xs mt-1">123 Explorer Lane, 83000</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openTour = (t: Tour) => {
    setSelectedTour(t);
    navigate("tour-detail");
  };

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar currentPage={page} setPage={navigate} />

      {page === "home" && <HomePage setPage={navigate} setSelectedTour={openTour} />}
      {page === "about" && <AboutPage />}
      {page === "tours" && <ToursPage setPage={navigate} setSelectedTour={openTour} />}
      {page === "tour-detail" && selectedTour && (
        <TourDetailPage tour={selectedTour} setPage={navigate} setSelectedTour={openTour} />
      )}
      {page === "gallery" && <GalleryPage />}
      {page === "contact" && <ContactPage />}

      <Footer setPage={navigate} />
    </div>
  );
}
