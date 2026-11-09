import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  Check, 
  Sparkles, 
  X, 
  ArrowUpDown,
  ShieldCheck
} from "lucide-react";

// Authentic Handloom Sarees using ONLY images from /saree/ directory
const SAREES_CATALOG = [
  {
    id: "sari-01",
    name: "Swarna Mayil Gold Tissue Saree",
    category: "Pure Silk",
    collection: "Pure Silk Sarees",
    price: 24500, // Kept internally for cart state
    rating: 4.9,
    reviewCount: 38,
    origin: "Kanchipuram, Tamil Nadu",
    fabric: "Pure Mulberry Silk & Muga Gold Zari",
    weavingStyle: "Handloom Korvai Temple Weave",
    zariType: "Electroplated 24K Gold Zari",
    length: "6.25m (includes 0.8m blouse piece)",
    description: "Shimmering sunlit gold tissue weave adorned with traditional peacock (mayil) motifs and rich temple borders.",
    image: "/saree/sari1.png"
  },
  {
    id: "sari-02",
    name: "Rajarani Crimson Bridal Korvai Silk",
    category: "Pure Silk",
    collection: "Pure Silk Sarees",
    price: 38500,
    rating: 5.0,
    reviewCount: 52,
    origin: "Kanchipuram, Tamil Nadu",
    fabric: "100% Pure Mulberry Silk (3-Ply Heavy)",
    weavingStyle: "Authentic Korvai Handloom Weaving",
    zariType: "Pure Silver & 24K Gold Electroplated Zari",
    length: "6.3m (includes heavy brocade blouse)",
    description: "Majestic bridal red silk laden with ancient Annapakshi celestial bird buttis dipped in pure gold zari.",
    image: "/saree/sari2.png"
  },
  {
    id: "sari-03",
    name: "Aadhya Ivory Temple Zari Kasavu",
    category: "Kerala Kasavu",
    collection: "Kerala Kasavu",
    price: 16800,
    rating: 5.0,
    reviewCount: 47,
    origin: "Balaramapuram, Kerala",
    fabric: "Fine 100s Count Organic Cotton & Muga Zari",
    weavingStyle: "Traditional Pit Loom with Jacquard Pallu",
    zariType: "2.5-Inch Tested Pure Gold Kasavu",
    length: "6.25m (includes 0.8m blouse piece)",
    description: "Pristine unbleached kora cotton enriched with luminous pure gold temple borders and mayilkkannu pallu.",
    image: "/saree/sari3.png"
  },
  {
    id: "sari-04",
    name: "Royal Vermilion Katan Silk Brocade",
    category: "Traditional Handlooms",
    collection: "Traditional Handlooms",
    price: 42000,
    rating: 4.8,
    reviewCount: 29,
    origin: "Varanasi, Uttar Pradesh",
    fabric: "Varanasi Antique Kadwa Pure Silk",
    weavingStyle: "Master Pit-Loom Kadwa Jaal Weaving",
    zariType: "Real Silver & Antique Gold Electroplated Zari",
    length: "6.3m (includes 0.8m contrast blouse)",
    description: "Heirloom Kadwa brocade featuring regal shikargah motifs woven individually with needle-like precision.",
    image: "/saree/sari4.png"
  },
  {
    id: "sari-05",
    name: "Chandini Chanderi Tissue Sheer Saree",
    category: "Traditional Handlooms",
    collection: "Traditional Handlooms",
    price: 22000,
    rating: 4.7,
    reviewCount: 23,
    origin: "Chanderi, Madhya Pradesh",
    fabric: "Mulberry Silk Warp with Fine Cotton Weft",
    weavingStyle: "Gossamer Eknaliya Wooden Loom Weave",
    zariType: "Tested Copper-Gold Micro Zari",
    length: "6.2m (includes raw silk blouse piece)",
    description: "Feather-light sheer drape with subtle gold zari bootis inspired by royal court textiles.",
    image: "/saree/sari5.png"
  },
  {
    id: "sari-06",
    name: "Midnight Neelambari Royal Brocade",
    category: "Pure Silk",
    collection: "Pure Silk Sarees",
    price: 36000,
    rating: 4.9,
    reviewCount: 41,
    origin: "Kanchipuram, Tamil Nadu",
    fabric: "Heavy Kanchipuram Pit-Loom Silk",
    weavingStyle: "Korvai Contrast Border Weave",
    zariType: "Heavy Solid Gold Zari Pallu",
    length: "6.3m (includes designer unstitched blouse)",
    description: "Twilight midnight navy mulberry silk paired with opulent antique gold brocade and scalloped zari edges.",
    image: "/saree/sari6.png"
  },
  {
    id: "sari-07",
    name: "Gulabi Velvet Zardozi Silk Saree",
    category: "Designer Sarees",
    collection: "Designer Sarees",
    price: 29500,
    rating: 4.8,
    reviewCount: 35,
    origin: "Kochi, Kerala",
    fabric: "Pure Mulberry Silk & Velvet Borders",
    weavingStyle: "Hand-done Aari & Zardozi Needlework",
    zariType: "Pure Gold & Silver Electroplated Thread",
    length: "6.25m (with blouse piece)",
    description: "Roseate velvet undertones interwoven with pure silk threads and exquisite heirloom needlework.",
    image: "/saree/sari7.png"
  },
  {
    id: "sari-08",
    name: "Chitrangada Chocolate Gold Brocade",
    category: "Traditional Handlooms",
    collection: "Traditional Handlooms",
    price: 34000,
    rating: 4.9,
    reviewCount: 27,
    origin: "Yeola, Maharashtra",
    fabric: "Heritage Paithani Weave with Muga Border",
    weavingStyle: "Tapestry Weaving on Wooden Handlooms",
    zariType: "Pure Muga Gold Metallic Zari",
    length: "6.3m (with blouse piece)",
    description: "Deep rich cocoa tones elevated with traditional mor-butti peacock motifs in gleaming antique gold.",
    image: "/saree/sari8.png"
  },
  {
    id: "sari-09",
    name: "Rajarajeshwari Crimson Bridal Brocade",
    category: "Pure Silk",
    collection: "Pure Silk Sarees",
    price: 45000,
    rating: 5.0,
    reviewCount: 68,
    origin: "Kanchipuram, Tamil Nadu",
    fabric: "100% Pure Mulberry Silk & 24K Tested Gold Zari",
    weavingStyle: "Heirloom Korvai Three-Shuttle Pit Loom",
    zariType: "Pure Silver & 24K Electroplated Gold Zari",
    length: "6.3m (with heavy bridal blouse)",
    description: "The crown jewel of our bridal atelier. Featuring majestic shikargah motifs hand-guided by master pit-loom weavers.",
    image: "/saree/bento_rajarajeshwari.jpg"
  },
  {
    id: "sari-10",
    name: "Pavitra Kasavu Sacred Temple Weave",
    category: "Kerala Kasavu",
    collection: "Kerala Kasavu",
    price: 16800,
    rating: 5.0,
    reviewCount: 44,
    origin: "Balaramapuram, Kerala",
    fabric: "100s Count Handspun Unbleached Cotton",
    weavingStyle: "Traditional Wooden Pit Loom with Jacquard",
    zariType: "Pure Muga & 3-Inch Gold Zari Selvedge",
    length: "6.25m (includes 0.8m blouse piece)",
    description: "Authentic temple-grade Kerala Kasavu saree with sacred Balaramapuram borders and unbleached organic cotton.",
    image: "/saree/bento_pavitra_kasavu.jpg"
  },
  {
    id: "sari-11",
    name: "Mayura Emerald Forest Kanchipuram",
    category: "Pure Silk",
    collection: "Pure Silk Sarees",
    price: 38000,
    rating: 4.9,
    reviewCount: 39,
    origin: "Kanchipuram, Tamil Nadu",
    fabric: "Heavy 3-Ply Pure Mulberry Silk",
    weavingStyle: "Traditional Korvai Interlocking Weave",
    zariType: "Tested Solid Antique Gold Zari",
    length: "6.3m (includes 0.8m contrast blouse)",
    description: "Deep forest emerald green silk contrasted with opulent antique gold zari motifs and scalloped selvedge.",
    image: "/saree/bento_mayura_emerald.jpg"
  },
  {
    id: "sari-12",
    name: "Noor Chanderi Zari Tissue",
    category: "Designer Sarees",
    collection: "Designer Sarees",
    price: 22400,
    rating: 4.8,
    reviewCount: 31,
    origin: "Chanderi, Madhya Pradesh",
    fabric: "Handwoven Chanderi Zari Tissue",
    weavingStyle: "Interlocking Gossamer Weave",
    zariType: "Antique Brushed Bronze Gold Zari",
    length: "6.2m (includes blouse piece)",
    description: "Featherlight gossamer weave capturing the golden warmth of palace courtyards with shimmering zari weft.",
    image: "/saree/bento_chandini_chanderi.jpg"
  }
];

export default function SareeCollection({
  wishlist = [],
  onToggleWishlist,
  onAddToCart,
  initialCategory = "all"
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured"); // featured, rating, name-asc, name-desc
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [addedItemIds, setAddedItemIds] = useState({});

  const CATEGORIES = [
    { key: "all", label: "All Sarees" },
    { key: "Kerala Kasavu", label: "Kerala Kasavu" },
    { key: "Pure Silk", label: "Pure Silk" },
    { key: "Traditional Handlooms", label: "Traditional Handlooms" },
    { key: "Designer Sarees", label: "Designer Sarees" }
  ];

  // Filtering & Sorting (without price dependencies)
  const filteredSarees = useMemo(() => {
    return SAREES_CATALOG.filter((item) => {
      // Category filter
      if (selectedCategory !== "all") {
        const itemCat = item.category || item.collection;
        if (!itemCat.toLowerCase().includes(selectedCategory.toLowerCase())) {
          return false;
        }
      }

      // Search Query filter
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesOrigin = item.origin?.toLowerCase().includes(q);
        const matchesFabric = item.fabric?.toLowerCase().includes(q);
        const matchesZari = item.zariType?.toLowerCase().includes(q);
        return matchesName || matchesOrigin || matchesFabric || matchesZari;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "rating") return (b.rating || 5) - (a.rating || 5);
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      return 0; // featured default
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const handleAddWithFeedback = (e, item) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(item, 1);
    }
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1800);
  };

  return (
    <div className="w-full min-h-screen bg-[#24060C] text-[#F8F3E9] pt-24 pb-20 overflow-hidden text-left">
      {/* Background Ambient Glow */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(110, 22, 40, 0.35) 0%, rgba(36, 6, 12, 0.95) 75%, #140206 100%)"
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* 1. Header & Title */}
        <div className="text-center space-y-3 pt-6">
          <div className="flex items-center justify-center gap-3">
            <div className="w-2 h-2 rotate-45 bg-[#C5A15A]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-[#C5A15A] font-sans">
              ROYAL ATELIER CATALOG
            </span>
            <div className="w-2 h-2 rotate-45 bg-[#C5A15A]" />
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight text-[#F8F3E9]">
            The Saree Collection
          </h1>

          <p className="text-sm sm:text-base text-[#E9DDC9]/80 max-w-2xl mx-auto font-sans font-light">
            Handwoven heirlooms crafted across Kerala, Kanchipuram, Varanasi, and Chanderi. Silk Mark certified and woven with pure gold zari.
          </p>
        </div>

        {/* 2. Search, Filters & Sorting Toolbar */}
        <div className="bg-[#310A16] border border-[#C5A15A]/40 rounded-2xl p-4 sm:p-5 shadow-2xl space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#C5A15A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by weave, silk, zari, origin..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#230510] border border-[#C5A15A]/40 text-xs text-[#F8F3E9] placeholder-[#E9DDC9]/40 focus:outline-none focus:border-[#E8D7A7]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#E8D7A7] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Dropdown (Price removed) */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <ArrowUpDown className="w-4 h-4 text-[#C5A15A] shrink-0" />
              <span className="text-xs text-[#E9DDC9]/70 font-sans hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#230510] border border-[#C5A15A]/40 text-xs text-[#E8D7A7] focus:outline-none focus:border-[#E8D7A7] cursor-pointer"
              >
                <option value="featured">Featured Weaves</option>
                <option value="rating">Highest Rated (5.0 ★)</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 border-t border-[#C5A15A]/20">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-1.5 rounded-full text-xs font-serif uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat.key
                    ? "bg-[#C5A15A] text-[#2B0714] font-bold shadow-md"
                    : "bg-[#230510] text-[#E8D7A7]/75 border border-[#C5A15A]/30 hover:border-[#E8D7A7] hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Product Count & Authenticity Status */}
        <div className="flex items-center justify-between text-xs text-[#E9DDC9]/70 font-sans px-1">
          <span>Showing {filteredSarees.length} Authentic Handloom Sarees</span>
          <span className="flex items-center gap-1.5 text-[#C5A15A]">
            <Sparkles className="w-3.5 h-3.5" />
            Silk Mark & Pure Zari Tested
          </span>
        </div>

        {/* 4. Sarees Catalog Grid (Price Removed) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSarees.map((saree, idx) => {
            const isWishlisted = wishlist.includes(saree.id);

            return (
              <motion.div
                key={saree.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
                onClick={() => setActiveModalItem(saree)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-[#2D0715] border-2 border-[#C5A15A]/45 hover:border-[#E8D7A7] shadow-[0_12px_28px_rgba(0,0,0,0.85)] hover:shadow-[0_16px_40px_rgba(197,161,90,0.35)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#1E040D]">
                  <img
                    src={saree.image}
                    alt={saree.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D0715] via-transparent to-transparent opacity-60" />

                  {/* Top Origin Tag */}
                  <div className="absolute top-2.5 left-2.5 z-10">
                    <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#3B0C23]/90 backdrop-blur-md text-[#E8D7A7] border border-[#C5A15A]/50">
                      {saree.origin?.split(",")[0] || saree.collection}
                    </span>
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onToggleWishlist) onToggleWishlist(saree.id);
                    }}
                    aria-label="Add to Wishlist"
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-[#E8D7A7] flex items-center justify-center transition-all z-10 cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted ? "text-red-600 fill-red-600" : "text-white"
                      }`}
                    />
                  </button>
                </div>

                {/* Saree Details (Without Price) */}
                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-[#C5A15A] font-bold block">
                      {saree.collection || saree.category}
                    </span>
                    <h3 className="font-heading text-sm font-bold text-[#F8F3E9] group-hover:text-[#E8D7A7] transition-colors line-clamp-1 mt-0.5">
                      {saree.name}
                    </h3>
                    <p className="text-[10px] text-[#E9DDC9]/70 font-sans line-clamp-1 mt-0.5">
                      {saree.fabric}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#C5A15A]/20 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#E8D7A7] font-sans">
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A15A] shrink-0" />
                      <span className="tracking-wide text-[10px] uppercase font-semibold text-[#E9DDC9]/80">
                        Pit-Loom Weave
                      </span>
                    </div>

                    <button
                      onClick={(e) => handleAddWithFeedback(e, saree)}
                      className="px-3 py-1.5 rounded-lg bg-[#541B27] hover:bg-[#C5A15A] text-[#E8D7A7] hover:text-[#2B0714] font-bold text-[10px] uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-md cursor-pointer shrink-0"
                    >
                      {addedItemIds[saree.id] ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>ADDED</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3 h-3" />
                          <span>ADD TO BAG</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 5. Detail Quick-View Modal (Without Price) */}
        <AnimatePresence>
          {activeModalItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveModalItem(null)}
                className="fixed inset-0 bg-black/80 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 15 }}
                transition={{ type: "spring", damping: 25, stiffness: 280 }}
                className="relative z-10 w-full max-w-3xl max-h-[90vh] bg-[#FAF6EE] text-[#30221D] rounded-3xl shadow-2xl overflow-hidden border border-[#C5A15A]/60 flex flex-col md:flex-row text-left"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveModalItem(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Left Photo */}
                <div className="w-full md:w-[380px] h-[300px] md:h-auto bg-black relative shrink-0 overflow-hidden">
                  <img
                    src={activeModalItem.image}
                    alt={activeModalItem.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute top-3 left-3 bg-[#541B27]/90 px-3 py-1 rounded-full text-xs font-semibold text-[#E8D7A7] border border-[#C5A15A]/40">
                    {activeModalItem.origin}
                  </div>
                </div>

                {/* Right Details */}
                <div className="flex-1 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#C5A15A] block">
                      {activeModalItem.collection || activeModalItem.category}
                    </span>

                    <h3 className="font-heading text-2xl font-bold text-[#541B27] leading-tight">
                      {activeModalItem.name}
                    </h3>

                    {/* Authenticity Hallmark Tag (Replacing Price) */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#541B27]/10 text-[#541B27] text-xs font-semibold border border-[#541B27]/20">
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A15A]" />
                      <span>Certified Master Pit-Loom Weave • Tested Purity</span>
                    </div>

                    <p className="text-xs text-[#30221D]/80 font-sans leading-relaxed pt-1">
                      {activeModalItem.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E9DDC9] text-xs font-sans">
                      <div>
                        <span className="text-[#30221D]/60 block text-[10px] uppercase">Fabric</span>
                        <span className="font-semibold text-[#541B27]">{activeModalItem.fabric}</span>
                      </div>
                      <div>
                        <span className="text-[#30221D]/60 block text-[10px] uppercase">Zari Type</span>
                        <span className="font-semibold text-[#541B27]">{activeModalItem.zariType}</span>
                      </div>
                      <div>
                        <span className="text-[#30221D]/60 block text-[10px] uppercase">Weaving Style</span>
                        <span className="font-semibold text-[#541B27]">{activeModalItem.weavingStyle}</span>
                      </div>
                      <div>
                        <span className="text-[#30221D]/60 block text-[10px] uppercase">Length</span>
                        <span className="font-semibold text-[#541B27]">{activeModalItem.length || "6.25 Meters"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#E9DDC9] space-y-2">
                    <div className="flex gap-3">
                      <button
                        onClick={(e) => handleAddWithFeedback(e, activeModalItem)}
                        className="flex-1 py-3 bg-[#541B27] hover:bg-[#3A1019] text-[#E8D7A7] font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                      >
                        {addedItemIds[activeModalItem.id] ? (
                          <>
                            <Check className="w-4 h-4 text-[#C5A15A]" />
                            <span>ADDED TO SHOPPING BAG</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 text-[#C5A15A]" />
                            <span>ADD TO SHOPPING BAG</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onToggleWishlist) onToggleWishlist(activeModalItem.id);
                        }}
                        className="w-12 h-12 rounded-lg border border-[#541B27] hover:bg-[#541B27]/5 flex items-center justify-center text-[#541B27] transition-colors cursor-pointer shrink-0"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            wishlist.includes(activeModalItem.id)
                              ? "text-red-700 fill-red-700"
                              : "text-[#541B27]"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-[10px] text-[#30221D]/60 text-center pt-1 font-sans">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C5A15A]" />
                      <span>Complimentary Insured Shipping Across India • Silk Mark Guaranteed</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
