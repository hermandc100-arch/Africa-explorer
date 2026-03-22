import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, Map as MapIcon, Info, Compass, Menu, X, ChevronRight, Star, ExternalLink } from 'lucide-react';
import { destinations, Destination } from './data/destinations';
import ChatBot from './components/ChatBot';
import AfricaMap from './components/AfricaMap';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/directory' },
    { name: 'Map', path: '/map' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <Compass className="text-black" />
          <span>TURNEO</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-black",
                location.pathname === link.path ? "text-black" : "text-stone-400"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/favorites" className="p-2 hover:bg-stone-100 rounded-full transition-colors">
            <Heart size={20} className="text-stone-600" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-black/5 px-6 py-8 space-y-4"
          >
            {links.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block text-xl font-medium"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/favorites"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 text-xl font-medium"
            >
              <Heart size={20} /> Favorites
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-stone-50 border-t border-black/5 py-20 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <Link to="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2 mb-6">
          <Compass />
          <span>TURNEO</span>
        </Link>
        <p className="text-stone-500 max-w-sm leading-relaxed">
          Our mission is to showcase the breathtaking beauty and rich cultural heritage of Africa, 
          connecting travelers with the continent's most iconic landmarks and hidden gems.
        </p>
      </div>
      <div>
        <h4 className="font-bold mb-6">Explore</h4>
        <ul className="space-y-4 text-stone-500 text-sm">
          <li><Link to="/directory" className="hover:text-black">All Destinations</Link></li>
          <li><Link to="/map" className="hover:text-black">Interactive Map</Link></li>
          <li><Link to="/about" className="hover:text-black">Our Story</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6">Contact</h4>
        <ul className="space-y-4 text-stone-500 text-sm">
          <li>hello@turneo.travel</li>
          <li>+27 (0) 21 123 4567</li>
          <li>Cape Town, South Africa</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-400 uppercase tracking-widest">
      <p>© 2026 Turneo Travel. All rights reserved.</p>
      <div className="flex gap-8">
        <a href="#" className="hover:text-black">Privacy Policy</a>
        <a href="#" className="hover:text-black">Terms of Service</a>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = () => {
  const featured = destinations.filter(d => d.isFeatured);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/directory?search=${search}`);
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-light text-white tracking-tighter mb-8 serif"
          >
            Africa Awaits.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 mb-12 max-w-2xl mx-auto font-light"
          >
            Discover ancient wonders, wild safaris, and pristine beaches across the world's most vibrant continent.
          </motion.p>
          
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSearch}
            className="relative max-w-xl mx-auto"
          >
            <input 
              type="text" 
              placeholder="Search destinations, countries, or types..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-full py-4 px-8 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            />
            <button type="submit" className="absolute right-2 top-2 bg-white text-black p-2 rounded-full hover:bg-stone-100 transition-colors">
              <Search size={20} />
            </button>
          </motion.form>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-stone-400 font-bold mb-2 block">Curated Selection</span>
            <h2 className="text-4xl font-light serif">Featured Destinations</h2>
          </div>
          <Link to="/directory" className="text-sm font-bold flex items-center gap-2 hover:gap-4 transition-all">
            View All <ChevronRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featured.map((dest, i) => (
            <motion.div 
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer"
            >
              <Link to={`/place/${dest.id}`}>
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs uppercase tracking-widest bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                      {dest.country}
                    </span>
                  </div>
                  <h3 className="text-3xl font-light mb-2 serif">{dest.name}</h3>
                  <p className="text-white/70 text-sm max-w-xs">{dest.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

const DirectoryPage = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const [search, setSearch] = useState(initialSearch);
  const [activeRegion, setActiveRegion] = useState<string | 'All'>('All');
  const [activeType, setActiveType] = useState<string | 'All'>('All');

  const regions = ['All', 'North', 'South', 'East', 'West', 'Central'];
  const types = ['All', 'Safari', 'Beaches', 'Ancient Wonders', 'Adventure', 'UNESCO World Heritage sites'];

  const filtered = destinations.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || 
                          d.country.toLowerCase().includes(search.toLowerCase()) ||
                          d.description.toLowerCase().includes(search.toLowerCase());
    const matchesRegion = activeRegion === 'All' || d.region === activeRegion;
    const matchesType = activeType === 'All' || d.type.includes(activeType as any);
    return matchesSearch && matchesRegion && matchesType;
  });

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h1 className="text-5xl font-light serif mb-8">Destinations Directory</h1>
        
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input 
              type="text" 
              placeholder="Search destinations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-stone-100 rounded-full py-3 pl-12 pr-6 focus:outline-none focus:ring-1 focus:ring-black transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Region</span>
              <div className="flex gap-2">
                {regions.map(r => (
                  <button
                    key={r}
                    onClick={() => setActiveRegion(r)}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-xs font-medium border transition-all",
                      activeRegion === r ? "bg-black text-white border-black" : "bg-white text-stone-500 border-stone-200 hover:border-stone-400"
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Interests</span>
          <div className="flex flex-wrap gap-2">
            {types.map(t => (
              <button
                key={t}
                onClick={() => setActiveType(t)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-medium border transition-all",
                  activeType === t ? "bg-black text-white border-black" : "bg-white text-stone-500 border-stone-200 hover:border-stone-400"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((dest, i) => (
          <motion.div 
            key={dest.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group"
          >
            <Link to={`/place/${dest.id}`}>
              <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 relative">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {dest.isUNESCO && (
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm">
                    <Star size={14} className="text-amber-500 fill-amber-500" />
                  </div>
                )}
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">{dest.country}</span>
                  <h3 className="text-xl font-medium group-hover:underline decoration-1 underline-offset-4">{dest.name}</h3>
                </div>
                <ChevronRight size={18} className="text-stone-300 group-hover:text-black transition-colors" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      
      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-stone-400 text-lg">No destinations found matching your criteria.</p>
          <button 
            onClick={() => { setSearch(''); setActiveRegion('All'); setActiveType('All'); }}
            className="mt-4 text-black font-bold underline underline-offset-4"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

const PlaceDetailPage = () => {
  const { id } = useParams();
  const dest = destinations.find(d => d.id === id);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('turneo_favorites') || '[]');
    setIsFavorite(favorites.includes(id));
  }, [id]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('turneo_favorites') || '[]');
    let newFavorites;
    if (favorites.includes(id)) {
      newFavorites = favorites.filter((f: string) => f !== id);
    } else {
      newFavorites = [...favorites, id];
    }
    localStorage.setItem('turneo_favorites', JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
  };

  if (!dest) return <div className="pt-40 text-center">Destination not found.</div>;

  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <img 
          src={dest.image} 
          alt={dest.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-12 left-0 w-full px-6">
          <div className="max-w-7xl mx-auto flex justify-between items-end">
            <div>
              <span className="text-white/80 uppercase tracking-widest text-sm mb-2 block">{dest.country}</span>
              <h1 className="text-5xl md:text-7xl font-light text-white serif">{dest.name}</h1>
            </div>
            <button 
              onClick={toggleFavorite}
              className={cn(
                "p-4 rounded-full backdrop-blur-md transition-all active:scale-90",
                isFavorite ? "bg-red-500 text-white" : "bg-white/20 text-white hover:bg-white/40"
              )}
            >
              <Heart fill={isFavorite ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-3xl font-light serif mb-6">About the Destination</h2>
            <p className="text-stone-600 leading-relaxed text-lg">{dest.longDescription}</p>
          </section>

          <section>
            <h2 className="text-3xl font-light serif mb-6">Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dest.gallery.map((img, i) => (
                <div key={i} className="rounded-2xl overflow-hidden aspect-video">
                  <img src={img} alt={`${dest.name} ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-light serif mb-6">Location</h2>
            <div className="w-full h-96 bg-stone-100 rounded-3xl overflow-hidden border border-black/5 relative">
              {/* Placeholder for Google Maps - in a real app we'd use a library */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-stone-400 p-8 text-center">
                <MapIcon size={48} className="mb-4 opacity-20" />
                <p className="font-medium text-black">Interactive Map View</p>
                <p className="text-sm mt-2">Coordinates: {dest.coordinates.lat}, {dest.coordinates.lng}</p>
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${dest.coordinates.lat},${dest.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center gap-2 text-black font-bold text-sm underline underline-offset-4"
                >
                  Open in Google Maps <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-stone-50 p-8 rounded-3xl border border-black/5">
            <h3 className="text-xl font-bold mb-6">Travel Tips</h3>
            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold block mb-1">Best Time to Visit</span>
                <p className="font-medium">{dest.tips.bestTime}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold block mb-1">Entry Fees</span>
                <p className="font-medium">{dest.tips.entryFee}</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-black/5">
                <span className="text-[10px] uppercase tracking-widest text-emerald-600 font-bold block mb-1">Hidden Gem Advice</span>
                <p className="text-sm text-stone-600 italic">"{dest.tips.hiddenGem}"</p>
              </div>
            </div>
          </div>

          <div className="bg-black text-white p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-4">Plan Your Trip</h3>
            <p className="text-white/60 text-sm mb-6">Need help organizing your visit to {dest.name}? Our AI assistant can help with itineraries and logistics.</p>
            <button className="w-full bg-white text-black py-3 rounded-full font-bold text-sm hover:bg-stone-100 transition-colors">
              Ask Assistant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const MapPage = () => (
  <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
    <div className="text-center mb-16">
      <h1 className="text-5xl font-light serif mb-4">Explore the Continent</h1>
      <p className="text-stone-500 max-w-xl mx-auto">Discover the top sights of each country by selecting them on our interactive map.</p>
    </div>
    <AfricaMap />
  </div>
);

const AboutPage = () => (
  <div className="pt-32 pb-24 px-6 max-w-3xl mx-auto">
    <h1 className="text-5xl font-light serif mb-8">About Turneo</h1>
    <div className="prose prose-stone lg:prose-lg">
      <p className="text-xl text-stone-600 leading-relaxed mb-8">
        Turneo was born from a passion for the diverse landscapes, cultures, and histories that make Africa unique. 
        We believe that travel is more than just visiting places; it's about connecting with the soul of a destination.
      </p>
      
      <h2 className="text-3xl font-light serif mt-12 mb-6">Our Mission</h2>
      <p className="text-stone-600 mb-8">
        Our mission is to provide travelers with the tools and inspiration they need to explore Africa responsibly and authentically. 
        From the ancient wonders of the North to the wild safaris of the South, we curate the best of the continent to help you create unforgettable memories.
      </p>

      <div className="bg-stone-50 p-12 rounded-3xl border border-black/5 mt-16">
        <h2 className="text-3xl font-light serif mb-6">Get in Touch</h2>
        <p className="text-stone-500 mb-8">Have feedback or a destination you'd like to see featured? We'd love to hear from you.</p>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Name" className="bg-white border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black" />
            <input type="email" placeholder="Email" className="bg-white border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black" />
          </div>
          <textarea placeholder="Your message..." rows={4} className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black"></textarea>
          <button className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-stone-800 transition-colors">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </div>
);

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState<Destination[]>([]);

  useEffect(() => {
    const favIds = JSON.parse(localStorage.getItem('turneo_favorites') || '[]');
    const favs = destinations.filter(d => favIds.includes(d.id));
    setFavorites(favs);
  }, []);

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl font-light serif mb-12">Your Favorites</h1>
      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {favorites.map((dest) => (
            <div key={dest.id} className="group">
              <Link to={`/place/${dest.id}`}>
                <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 relative">
                  <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-xl font-medium">{dest.name}</h3>
                <p className="text-stone-400 text-sm">{dest.country}</p>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-stone-400 text-lg">You haven't saved any favorites yet.</p>
          <Link to="/directory" className="mt-4 inline-block text-black font-bold underline underline-offset-4">
            Explore Destinations
          </Link>
        </div>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-black selection:bg-black selection:text-white">
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/directory" element={<DirectoryPage />} />
            <Route path="/place/:id" element={<PlaceDetailPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </main>

        <Footer />
        <ChatBot />
      </div>
    </Router>
  );
}
