import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  ShoppingBag, 
  X, 
  CheckCircle2, 
  Sparkles,
  ShieldCheck
} from "lucide-react";

// Botanical Flourish SVG sprig for the 4 corner studio branding elements
function BotanicalSprig({ className = "w-4 h-4 text-[#C5A15A]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M4 20C9 18 14 13 18 4" strokeLinecap="round" />
      <path d="M10 14C8 12 7 9 8 7C10 6 13 7 14 9C14 11 12 13 10 14Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M14 10C15 8 18 7 20 8C21 10 20 12 18 13C16 13 14 11 14 10Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M6 18C5 16 5 13 7 12C9 12 10 14 9 16C8 17 7 18 6 18Z" fill="currentColor" fillOpacity="0.25" />
      <circle cx="18" cy="4" r="1.5" fill="currentColor" />
    </svg>
  );
}

// 6 Authentic Bento Grid Sarees matching the royal luxury editorial mockup
const BENTO_SAREES = [
  {
    id: "sari-bento-1",
    slot: "left-story",
    name: "Rajarajeshwari Crimson Bridal Brocade",
    shortTitle: "Rajarajeshwari Crimson Bridal Brocade",
    subtitle: "Heavy with antique gold zari",
    categoryKey: "Pure Silk",
    categories: ["all", "pure silk"],
    price: 45000,
    originalPrice: 52000,
    image: "/saree/bento_rajarajeshwari.jpg",
    origin: "Kanchipuram, Tamil Nadu",
    fabric: "100% Pure Mulberry Silk & 24K Tested Gold Zari",
    weavingStyle: "Heirloom Korvai Three-Shuttle Pit Loom",
    zariType: "Pure Silver & 24K Electroplated Gold Zari",
    description: "The crown jewel of our bridal atelier. Featuring majestic shikargah motifs hand-guided by master pit-loom weavers, enriched with pure 24K gold zari and heirloom bridal pallu.",
    highlights: ["24K Gold Zari", "Silk Mark Certified", "Pure Mulberry Silk", "Heirloom Bridal Pallu"],
    btnLabel: "ADD TO BAG - ₹45,000"
  },
  {
    id: "sari-bento-2",
    slot: "mid-top",
    name: "Swarna Mayil Gold Tissue Saree",
    shortTitle: "Swarna Mayil Gold Tissue Saree",
    subtitle: "Shimmering gold tissue saree",
    categoryKey: "Designer Sarees",
    categories: ["all", "designer sarees", "pure silk"],
    price: 24500,
    originalPrice: 28000,
    image: "/saree/bento_swarna_mayil.jpg",
    origin: "Kanchipuram, Tamil Nadu",
    fabric: "Pure Mulberry Silk & Muga Gold Zari",
    weavingStyle: "Handloom Korvai Temple Weave",
    zariType: "Electroplated 24K Gold Zari",
    description: "Shimmering sunlit gold tissue weave adorned with traditional peacock (mayil) motifs and rich temple borders.",
    highlights: ["Muga Gold Zari", "Mayil Motifs", "Temple Border", "Silk Mark"],
    btnLabel: "ADD TO BAG"
  },
  {
    id: "sari-bento-3",
    slot: "mid-bottom",
    name: "Pavitra Kasavu Sacred Temple Weave",
    shortTitle: "Pavitra Kasavu Sacred Temple Weave",
    subtitle: "Cream and gold border cotton saree",
    categoryKey: "Kerala Kasavu",
    categories: ["all", "kerala kasavu"],
    price: 16800,
    originalPrice: 19500,
    image: "/saree/bento_pavitra_kasavu.jpg",
    origin: "Balaramapuram, Kerala",
    fabric: "Fine 100s Count Organic Cotton & Muga Zari",
    weavingStyle: "Traditional Pit Loom with Jacquard Pallu",
    zariType: "2.5-Inch Tested Pure Gold Kasavu",
    description: "Pristine unbleached kora cotton enriched with luminous pure gold temple borders and mayilkkannu pallu.",
    highlights: ["100s Organic Cotton", "Tested Pure Zari", "Balaramapuram GI", "Handloom Mark"],
    btnLabel: "ADD TO BAG"
  },
  {
    id: "sari-bento-4",
    slot: "right-top",
    name: "Mayura Emerald Forest Kanchipuram",
    shortTitle: "Mayura Emerald Forest Kanchipuram",
    subtitle: "Heavy emerald green and gold silk saree",
    categoryKey: "Pure Silk",
    categories: ["all", "pure silk"],
    price: 38000,
    originalPrice: 44000,
    image: "/saree/bento_mayura_emerald.jpg",
    origin: "Kanchipuram, Tamil Nadu",
    fabric: "Pure Heavyweight Mulberry Silk",
    weavingStyle: "Traditional Korvai Interlocking Weave",
    zariType: "Tested Solid Gold Zari Pallu",
    description: "Deep forest emerald green silk woven with celestial Annapakshi motifs and heavy solid antique gold zari border.",
    highlights: ["Forest Emerald Silk", "Korvai Border", "Heavy Gold Pallu", "Silk Mark"],
    btnLabel: "ADD TO BAG"
  },
  {
    id: "sari-bento-5",
    slot: "right-bottom-left",
    name: "Midnight Neelambari Royal Brocade",
    shortTitle: "Midnight Neelambari",
    subtitle: "Deep twilight blue mulberry silk",
    categoryKey: "Pure Silk",
    categories: ["all", "pure silk"],
    price: 36000,
    originalPrice: 41000,
    image: "/saree/bento_midnight_neelambari.jpg",
    origin: "Kanchipuram, Tamil Nadu",
    fabric: "Heavy Kanchipuram Pit-Loom Weave",
    weavingStyle: "Korvai Contrast Border Weave",
    zariType: "Heavy Solid Gold Zari Pallu",
    description: "Deep twilight blue mulberry silk contrasted with opulent antique gold zari motifs and scalloped edges.",
    highlights: ["Midnight Indigo Silk", "Scalloped Zari Edge", "Pure Silk"],
    btnLabel: "ADD TO BAG"
  },
  {
    id: "sari-bento-6",
    slot: "right-bottom-right",
    name: "Chandini Chanderi Gossamer Silk",
    shortTitle: "Chandini Chanderi",
    subtitle: "Ivory and antique bronze tissue",
    categoryKey: "Designer Sarees",
    categories: ["all", "designer sarees"],
    price: 22400,
    originalPrice: 26000,
    image: "/saree/bento_chandini_chanderi.jpg",
    origin: "Chanderi, Madhya Pradesh",
    fabric: "Handwoven Chanderi Zari Tissue",
    weavingStyle: "Interlocking Gossamer Weave",
    zariType: "Antique Brushed Bronze Gold Zari",
    description: "Featherlight gossamer weave capturing the golden warmth of palace courtyards with shimmering zari weft.",
    highlights: ["Chanderi Tissue", "Bronze Gold Zari", "Gossamer Weave"],
    btnLabel: "ADD TO BAG"
  }
];

const FILTER_TABS = [
  { id: "all", label: "ALL SAREES" },
  { id: "kerala kasavu", label: "KERALA KASAVU" },
  { id: "pure silk", label: "PURE SILK" },
  { id: "designer sarees", label: "DESIGNER SAREES" }
];

export default function FeaturedProducts({
  wishlist = [],
  onToggleWishlist,
  onAddToCart,
  activeCategory = "all"
}) {
  const [selectedTab, setSelectedTab] = useState(activeCategory?.toLowerCase() || "all");
  const [activeModalItem, setActiveModalItem] = useState(null);

  const handleTabClick = (tabId) => {
    setSelectedTab(tabId);
  };

  // Find cards
  const leftCard = BENTO_SAREES.find((s) => s.slot === "left-story");
  const midTopCard = BENTO_SAREES.find((s) => s.slot === "mid-top");
  const midBottomCard = BENTO_SAREES.find((s) => s.slot === "mid-bottom");
  const rightTopCard = BENTO_SAREES.find((s) => s.slot === "right-top");
  const rightBottomLeftCard = BENTO_SAREES.find((s) => s.slot === "right-bottom-left");
  const rightBottomRightCard = BENTO_SAREES.find((s) => s.slot === "right-bottom-right");

  const isCardActive = (card) => {
    if (!card) return true;
    if (selectedTab === "all") return true;
    return card.categories.includes(selectedTab);
  };

  return (
    <section 
      id="products" 
      className="relative w-full py-16 sm:py-24 bg-[#23050C] text-[#F8F3E9] border-t-2 border-[#C5A15A]/30 overflow-hidden"
    >
      {/* Background Subtle Gradient & Silk Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#3D0A17_0%,#20030A_70%)]" />
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,#C5A15A_0%,transparent_65%)]" />
      </div>

      {/* Thin Inset Outer Gold Accent Border Line */}
      <div className="absolute inset-3 sm:inset-5 lg:inset-7 rounded-2xl border border-[#C5A15A]/25 pointer-events-none z-10" />

      {/* 4 Corner Studio Branding Elements ("SW - Est. 1974") */}
      {/* Top Left */}
      <div className="absolute top-5 left-5 sm:top-8 sm:left-10 flex items-center gap-2 text-[#C5A15A] opacity-80 pointer-events-none select-none z-20">
        <BotanicalSprig className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A15A]" />
        <span className="text-[10px] sm:text-xs font-serif uppercase tracking-[0.22em] font-semibold text-[#E8D7A7]">
          SW-Est. 1974
        </span>
      </div>

      {/* Top Right */}
      <div className="absolute top-5 right-5 sm:top-8 sm:right-10 flex items-center gap-2 text-[#C5A15A] opacity-80 pointer-events-none select-none z-20">
        <span className="text-[10px] sm:text-xs font-serif uppercase tracking-[0.22em] font-semibold text-[#E8D7A7]">
          SW-Est. 1974
        </span>
        <BotanicalSprig className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A15A] -scale-x-100" />
      </div>

      {/* Bottom Left */}
      <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-10 flex items-center gap-2 text-[#C5A15A] opacity-80 pointer-events-none select-none z-20">
        <BotanicalSprig className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A15A] -scale-y-100" />
        <span className="text-[10px] sm:text-xs font-serif uppercase tracking-[0.22em] font-semibold text-[#E8D7A7]">
          SW-Est. 1974
        </span>
      </div>

      {/* Bottom Right */}
      <div className="absolute bottom-5 right-5 sm:bottom-8 sm:right-10 flex items-center gap-2 text-[#C5A15A] opacity-80 pointer-events-none select-none z-20">
        <span className="text-[10px] sm:text-xs font-serif uppercase tracking-[0.22em] font-semibold text-[#E8D7A7]">
          SW-Est. 1974
        </span>
        <BotanicalSprig className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A15A] -scale-x-100 -scale-y-100" />
      </div>

      {/* Main Inner Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F8F3E9] tracking-[0.18em] font-normal uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            THE SAREE COLLECTION
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#E9DDC9]/80 font-sans mt-2.5 font-light tracking-wide">
            Handwoven heirlooms crafted across Kerala, Kanchipuram, Varanasi, and Chanderi.
          </p>

          {/* Filter Pills Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 mt-6 sm:mt-7">
            {FILTER_TABS.map((tab) => {
              const isActive = selectedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "border border-[#C5A15A] bg-[#C5A15A]/15 text-[#E8D7A7] shadow-[0_0_15px_rgba(197,161,90,0.3)] ring-1 ring-[#C5A15A]/50"
                      : "border border-[#C5A15A]/30 text-[#E9DDC9]/70 hover:border-[#C5A15A]/60 hover:text-[#F8F3E9] bg-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          
          {/* ======================================================== */}
          {/* COLUMN 1: Large Story Card (Left, Rajarajeshwari)        */}
          {/* ======================================================== */}
          {leftCard && (
            <motion.div
              layout
              transition={{ duration: 0.4 }}
              onClick={() => setActiveModalItem(leftCard)}
              className={`lg:col-span-5 relative rounded-2xl border border-[#C5A15A]/35 overflow-hidden shadow-2xl bg-[#180309] min-h-[520px] lg:min-h-[620px] flex flex-col justify-end group cursor-pointer transition-all duration-500 ${
                isCardActive(leftCard) 
                  ? "opacity-100 ring-1 ring-[#C5A15A]/40" 
                  : "opacity-40 grayscale-[25%] scale-[0.99]"
              }`}
            >
              {/* Full Background Saree Image */}
              <img
                src={leftCard.image}
                alt={leftCard.name}
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Silk Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#150207] via-[#150207]/40 to-transparent pointer-events-none" />

              {/* Wishlist Floating Button Top Right */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleWishlist && onToggleWishlist(leftCard.id);
                }}
                aria-label="Add to Wishlist"
                className={`absolute top-4 right-4 z-20 p-2.5 rounded-full border border-[#C5A15A]/40 backdrop-blur-md transition-all duration-300 cursor-pointer ${
                  wishlist.includes(leftCard.id)
                    ? "bg-[#C5A15A] text-[#24060C]"
                    : "bg-[#180409]/70 text-[#E8D7A7] hover:text-white hover:border-[#C5A15A]"
                }`}
              >
                <Heart className="w-4 h-4" fill={wishlist.includes(leftCard.id) ? "currentColor" : "none"} />
              </button>

              {/* Floating Frosted-Glass Card Overlay at Bottom */}
              <div className="relative z-10 p-4 sm:p-5">
                <div className="backdrop-blur-md bg-[#1B050B]/80 border border-[#C5A15A]/35 rounded-xl p-4 sm:p-5 shadow-2xl">
                  <h3 className="font-serif text-lg sm:text-xl md:text-2xl text-[#F8F3E9] font-medium leading-snug tracking-wide">
                    {leftCard.name}
                  </h3>
                  <p className="text-xs text-[#E9DDC9]/80 font-sans mt-1">
                    {leftCard.subtitle}
                  </p>
                  
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart && onAddToCart(leftCard);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#C5A15A]/80 bg-[#350B19]/80 hover:bg-[#C5A15A] text-[#E8D7A7] hover:text-[#24060C] text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{leftCard.btnLabel}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* COLUMN 2: Two Stacked Bento Panels (Middle)              */}
          {/* ======================================================== */}
          <div className="lg:col-span-3.5 flex flex-col gap-5 sm:gap-6 justify-between">
            
            {/* Card 2: Swarna Mayil Gold Tissue Saree */}
            {midTopCard && (
              <motion.div
                layout
                transition={{ duration: 0.4 }}
                onClick={() => setActiveModalItem(midTopCard)}
                className={`relative rounded-2xl border border-[#C5A15A]/35 overflow-hidden shadow-xl bg-[#180309] h-[280px] sm:h-[295px] flex flex-col justify-end group cursor-pointer transition-all duration-500 ${
                  isCardActive(midTopCard) 
                    ? "opacity-100 ring-1 ring-[#C5A15A]/40" 
                    : "opacity-40 grayscale-[25%] scale-[0.99]"
                }`}
              >
                <img
                  src={midTopCard.image}
                  alt={midTopCard.name}
                  className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#150207] via-[#150207]/30 to-transparent pointer-events-none" />

                {/* Wishlist Icon */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist && onToggleWishlist(midTopCard.id);
                  }}
                  aria-label="Add to Wishlist"
                  className={`absolute top-3 right-3 z-20 p-2 rounded-full border border-[#C5A15A]/30 backdrop-blur-md transition-colors cursor-pointer ${
                    wishlist.includes(midTopCard.id)
                      ? "bg-[#C5A15A] text-[#24060C]"
                      : "bg-[#180409]/60 text-[#E8D7A7] hover:text-white"
                  }`}
                >
                  <Heart className="w-3.5 h-3.5" fill={wishlist.includes(midTopCard.id) ? "currentColor" : "none"} />
                </button>

                {/* Frosted Glass Overlay */}
                <div className="relative z-10 p-3 sm:p-4">
                  <div className="backdrop-blur-md bg-[#1B050B]/80 border border-[#C5A15A]/30 rounded-xl p-3 sm:p-3.5 shadow-xl">
                    <h4 className="font-serif text-sm sm:text-base text-[#F8F3E9] font-medium leading-tight">
                      {midTopCard.name}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#E9DDC9]/75 font-sans mt-0.5">
                      {midTopCard.subtitle}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart && onAddToCart(midTopCard);
                        }}
                        className="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold px-3.5 py-1.5 rounded-full border border-[#C5A15A]/70 bg-[#2D0B16]/70 hover:bg-[#C5A15A] text-[#E8D7A7] hover:text-[#24060C] transition-colors cursor-pointer"
                      >
                        ADD TO BAG - ₹{midTopCard.price.toLocaleString("en-IN")}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Card 3: Pavitra Kasavu Sacred Temple Weave */}
            {midBottomCard && (
              <motion.div
                layout
                transition={{ duration: 0.4 }}
                onClick={() => setActiveModalItem(midBottomCard)}
                className={`relative rounded-2xl border border-[#C5A15A]/35 overflow-hidden shadow-xl bg-[#180309] h-[280px] sm:h-[295px] flex flex-col justify-end group cursor-pointer transition-all duration-500 ${
                  isCardActive(midBottomCard) 
                    ? "opacity-100 ring-1 ring-[#C5A15A]/40" 
                    : "opacity-40 grayscale-[25%] scale-[0.99]"
                }`}
              >
                <img
                  src={midBottomCard.image}
                  alt={midBottomCard.name}
                  className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#150207] via-[#150207]/30 to-transparent pointer-events-none" />

                {/* Wishlist Icon */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist && onToggleWishlist(midBottomCard.id);
                  }}
                  aria-label="Add to Wishlist"
                  className={`absolute top-3 right-3 z-20 p-2 rounded-full border border-[#C5A15A]/30 backdrop-blur-md transition-colors cursor-pointer ${
                    wishlist.includes(midBottomCard.id)
                      ? "bg-[#C5A15A] text-[#24060C]"
                      : "bg-[#180409]/60 text-[#E8D7A7] hover:text-white"
                  }`}
                >
                  <Heart className="w-3.5 h-3.5" fill={wishlist.includes(midBottomCard.id) ? "currentColor" : "none"} />
                </button>

                {/* Frosted Glass Overlay */}
                <div className="relative z-10 p-3 sm:p-4">
                  <div className="backdrop-blur-md bg-[#1B050B]/80 border border-[#C5A15A]/30 rounded-xl p-3 sm:p-3.5 shadow-xl">
                    <h4 className="font-serif text-sm sm:text-base text-[#F8F3E9] font-medium leading-tight">
                      {midBottomCard.name}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#E9DDC9]/75 font-sans mt-0.5">
                      {midBottomCard.subtitle}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart && onAddToCart(midBottomCard);
                        }}
                        className="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold px-3.5 py-1.5 rounded-full border border-[#C5A15A]/70 bg-[#2D0B16]/70 hover:bg-[#C5A15A] text-[#E8D7A7] hover:text-[#24060C] transition-colors cursor-pointer"
                      >
                        ADD TO BAG - ₹{midBottomCard.price.toLocaleString("en-IN")}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </div>

          {/* ======================================================== */}
          {/* COLUMN 3: Right Top Medium + 2 Bottom Small Bento Panels  */}
          {/* ======================================================== */}
          <div className="lg:col-span-3.5 flex flex-col gap-5 sm:gap-6 justify-between">
            
            {/* Card 4: Mayura Emerald Forest Kanchipuram */}
            {rightTopCard && (
              <motion.div
                layout
                transition={{ duration: 0.4 }}
                onClick={() => setActiveModalItem(rightTopCard)}
                className={`relative rounded-2xl border border-[#C5A15A]/35 overflow-hidden shadow-xl bg-[#180309] h-[360px] sm:h-[385px] flex flex-col justify-end group cursor-pointer transition-all duration-500 ${
                  isCardActive(rightTopCard) 
                    ? "opacity-100 ring-1 ring-[#C5A15A]/40" 
                    : "opacity-40 grayscale-[25%] scale-[0.99]"
                }`}
              >
                <img
                  src={rightTopCard.image}
                  alt={rightTopCard.name}
                  className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#150207] via-[#150207]/30 to-transparent pointer-events-none" />

                {/* Wishlist Icon */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist && onToggleWishlist(rightTopCard.id);
                  }}
                  aria-label="Add to Wishlist"
                  className={`absolute top-3.5 right-3.5 z-20 p-2 rounded-full border border-[#C5A15A]/30 backdrop-blur-md transition-colors cursor-pointer ${
                    wishlist.includes(rightTopCard.id)
                      ? "bg-[#C5A15A] text-[#24060C]"
                      : "bg-[#180409]/60 text-[#E8D7A7] hover:text-white"
                  }`}
                >
                  <Heart className="w-3.5 h-3.5" fill={wishlist.includes(rightTopCard.id) ? "currentColor" : "none"} />
                </button>

                {/* Frosted Glass Overlay */}
                <div className="relative z-10 p-3.5 sm:p-4">
                  <div className="backdrop-blur-md bg-[#1B050B]/80 border border-[#C5A15A]/30 rounded-xl p-3.5 sm:p-4 shadow-xl">
                    <h4 className="font-serif text-sm sm:text-base md:text-lg text-[#F8F3E9] font-medium leading-tight">
                      {rightTopCard.name}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#E9DDC9]/75 font-sans mt-0.5">
                      {rightTopCard.subtitle}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart && onAddToCart(rightTopCard);
                        }}
                        className="text-[11px] uppercase tracking-wider font-semibold px-4 py-1.5 rounded-full border border-[#C5A15A]/70 bg-[#2D0B16]/70 hover:bg-[#C5A15A] text-[#E8D7A7] hover:text-[#24060C] transition-colors cursor-pointer"
                      >
                        {rightTopCard.btnLabel}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Subgrid: 2 Small Bento Panels Side-by-Side */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 h-[200px] sm:h-[205px]">
              
              {/* Card 5: Midnight Neelambari */}
              {rightBottomLeftCard && (
                <motion.div
                  layout
                  transition={{ duration: 0.4 }}
                  onClick={() => setActiveModalItem(rightBottomLeftCard)}
                  className={`relative rounded-xl border border-[#C5A15A]/35 overflow-hidden shadow-lg bg-[#180309] h-full flex flex-col justify-end group cursor-pointer transition-all duration-500 ${
                    isCardActive(rightBottomLeftCard) 
                      ? "opacity-100 ring-1 ring-[#C5A15A]/40" 
                      : "opacity-40 grayscale-[25%] scale-[0.99]"
                  }`}
                >
                  <img
                    src={rightBottomLeftCard.image}
                    alt={rightBottomLeftCard.name}
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#150207] via-transparent to-transparent pointer-events-none" />

                  {/* Frosted Glass Tag at Bottom */}
                  <div className="relative z-10 p-2">
                    <div className="backdrop-blur-md bg-[#1B050B]/80 border border-[#C5A15A]/30 rounded-lg py-1.5 px-2 text-center shadow-lg">
                      <span className="text-[11px] sm:text-xs font-serif font-medium text-[#F8F3E9] block leading-tight">
                        {rightBottomLeftCard.shortTitle}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Card 6: Chandini Chanderi */}
              {rightBottomRightCard && (
                <motion.div
                  layout
                  transition={{ duration: 0.4 }}
                  onClick={() => setActiveModalItem(rightBottomRightCard)}
                  className={`relative rounded-xl border border-[#C5A15A]/35 overflow-hidden shadow-lg bg-[#180309] h-full flex flex-col justify-end group cursor-pointer transition-all duration-500 ${
                    isCardActive(rightBottomRightCard) 
                      ? "opacity-100 ring-1 ring-[#C5A15A]/40" 
                      : "opacity-40 grayscale-[25%] scale-[0.99]"
                  }`}
                >
                  <img
                    src={rightBottomRightCard.image}
                    alt={rightBottomRightCard.name}
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#150207] via-transparent to-transparent pointer-events-none" />

                  {/* Frosted Glass Tag at Bottom */}
                  <div className="relative z-10 p-2">
                    <div className="backdrop-blur-md bg-[#1B050B]/80 border border-[#C5A15A]/30 rounded-lg py-1.5 px-2 text-center shadow-lg">
                      <span className="text-[11px] sm:text-xs font-serif font-medium text-[#F8F3E9] block leading-tight">
                        {rightBottomRightCard.shortTitle}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

            </div>

          </div>

        </div>

      </div>

      {/* QUICK VIEW / SHOPPABLE DETAIL MODAL */}
      <AnimatePresence>
        {activeModalItem && (
          <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-3 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalItem(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 280 }}
              className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-[#FAF6EE] text-[#30221D] rounded-3xl shadow-2xl overflow-hidden border border-[#C5A15A]/40 flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalItem(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Saree Photo Visual */}
              <div className="relative w-full md:w-[460px] h-[340px] md:h-auto bg-[#180309] shrink-0 overflow-hidden">
                <img
                  src={activeModalItem.image}
                  alt={activeModalItem.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-4 left-4 bg-[#541B27]/90 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold text-[#E8D7A7] border border-[#C5A15A]/40">
                  {activeModalItem.categoryKey}
                </div>
              </div>

              {/* Right Column: Saree Details & Handloom Specs */}
              <div className="flex-1 p-6 sm:p-8 md:p-10 flex flex-col justify-between overflow-y-auto text-left">
                <div className="space-y-4">
                  
                  {/* Category Eyebrow */}
                  <span className="text-xs uppercase tracking-[0.24em] text-[#C5A15A] font-bold block">
                    {activeModalItem.origin}
                  </span>

                  {/* Saree Name */}
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#541B27] leading-tight">
                    {activeModalItem.name}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-3 pt-1">
                    <span className="text-2xl sm:text-3xl font-bold text-[#541B27]">
                      ₹{activeModalItem.price.toLocaleString("en-IN")}
                    </span>
                    {activeModalItem.originalPrice && (
                      <span className="text-sm text-[#7D6B64] line-through">
                        ₹{activeModalItem.originalPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#541B27]/10 text-[#541B27] border border-[#541B27]/20">
                      Inclusive of all taxes
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#5B4840] leading-relaxed font-sans font-light">
                    {activeModalItem.description}
                  </p>

                  {/* Technical Handloom Specifications Grid */}
                  <div className="grid grid-cols-2 gap-3 py-3 border-y border-[#C5A15A]/25 text-xs">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#7D6B64] font-semibold block">Fabric</span>
                      <span className="text-[#30221D] font-medium">{activeModalItem.fabric}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#7D6B64] font-semibold block">Weaving Style</span>
                      <span className="text-[#30221D] font-medium">{activeModalItem.weavingStyle}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#7D6B64] font-semibold block">Zari Metallurgy</span>
                      <span className="text-[#30221D] font-medium">{activeModalItem.zariType}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#7D6B64] font-semibold block">Shipping</span>
                      <span className="text-[#30221D] font-medium">Complimentary Insured Express</span>
                    </div>
                  </div>

                  {/* Highlights Pills */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] uppercase tracking-wider text-[#7D6B64] font-semibold block">
                      Guaranteed Credentials:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeModalItem.highlights?.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#541B27]/8 text-[#541B27] border border-[#541B27]/20 rounded-full text-xs font-medium font-sans"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A15A]" />
                          <span>{h}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Action Buttons in Modal */}
                <div className="pt-6 flex items-center gap-3">
                  <button
                    onClick={() => {
                      onAddToCart && onAddToCart(activeModalItem);
                      setActiveModalItem(null);
                    }}
                    className="flex-1 py-3 px-6 rounded-xl bg-[#541B27] hover:bg-[#3D101A] text-[#F8F3E9] text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#C5A15A]" />
                    <span>Add Saree to Bag • ₹{activeModalItem.price.toLocaleString("en-IN")}</span>
                  </button>

                  <button
                    onClick={() => onToggleWishlist && onToggleWishlist(activeModalItem.id)}
                    aria-label="Toggle Wishlist"
                    className={`p-3 rounded-xl border border-[#541B27]/30 transition-colors cursor-pointer ${
                      wishlist.includes(activeModalItem.id)
                        ? "bg-[#541B27] text-[#C5A15A]"
                        : "bg-white text-[#541B27] hover:bg-[#541B27]/10"
                    }`}
                  >
                    <Heart className="w-5 h-5" fill={wishlist.includes(activeModalItem.id) ? "currentColor" : "none"} />
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="pt-3 flex items-center gap-4 text-[11px] text-[#7D6B64] border-t border-[#C5A15A]/15 mt-3">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C5A15A]" />
                    <span>Silk Mark Certified</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A15A]" />
                    <span>Pure Tested Zari</span>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
