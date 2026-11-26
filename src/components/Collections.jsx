import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS_DATA } from "../data/products";

// 6 Curated Wedding Season Occasions with Asymmetrical Architectural Shapes & Warm Cinematic Visuals
const WEDDING_OCCASIONS = [
  {
    id: "cocktail",
    title: "Cocktail Conversations",
    categoryKey: "Designer Sarees",
    subtitle: "Midnight Glamour & Organza",
    image: "/occasions/cocktail-organza.jpg",
    tag: "Evening Drape",
    shape: "arch" // Palace archway
  },
  {
    id: "engagement",
    title: "Engagement Ensemble",
    categoryKey: "Pure Silk",
    subtitle: "Regal Crimson & Pure Zari",
    image: "/occasions/crimson-kanchipuram.jpg",
    tag: "Royal Kanchipuram",
    shape: "rectangle" // Ornate rectangular frame with vintage corner filigree
  },
  {
    id: "haldi",
    title: "Haldi Handpicked",
    categoryKey: "Kerala Kasavu",
    subtitle: "Festive Sunlit Gold Tissue",
    image: "/occasions/haldi-gold-tissue.jpg",
    tag: "Golden Tissue",
    shape: "arch" // Palace archway
  },
  {
    id: "mehendi",
    title: "Mehendi Muse",
    categoryKey: "Traditional Handlooms",
    subtitle: "Forest Emerald Handloom",
    image: "/occasions/mehendi-emerald-handloom.jpg",
    tag: "Heritage Green",
    shape: "rectangle" // Ornate rectangular frame with vintage corner filigree
  },
  {
    id: "reception",
    title: "Reception Ready",
    categoryKey: "Designer Sarees",
    subtitle: "Blush Rosewater Zardozi",
    image: "/occasions/reception-rosewater-zardozi.jpg",
    tag: "Bespoke Couture",
    shape: "arch" // Palace archway
  },
  {
    id: "wedding",
    title: "Wedding Vows",
    categoryKey: "Kerala Kasavu",
    subtitle: "Pure Kasavu & Bridal Purity",
    image: "/occasions/wedding-ivory-kasavu.jpg",
    tag: "Sacred Kasavu",
    shape: "rectangle" // Ornate rectangular frame with vintage corner filigree
  }
];

// Delicate Vintage Metallic Gold Corner Filigree for Rectangular Frames
function OrnateCornerFiligree({ position = "tl" }) {
  const classes = {
    tl: "top-1.5 left-1.5",
    tr: "top-1.5 right-1.5 rotate-90",
    bl: "bottom-1.5 left-1.5 -rotate-90",
    br: "bottom-1.5 right-1.5 rotate-180"
  };

  return (
    <svg 
      className={`absolute ${classes[position]} w-3.5 h-3.5 text-[#E8D7A7] pointer-events-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] z-10`} 
      viewBox="0 0 16 16" 
      fill="none"
    >
      <path d="M1 15 V4 C1 2.3 2.3 1 4 1 H15" stroke="#E8D7A7" strokeWidth="1.5" />
      <path d="M4 4 V8 C4 9.1 4.9 10 6 10 H10" stroke="#C5A15A" strokeWidth="1" strokeDasharray="1.5 1.5" />
      <circle cx="5" cy="5" r="1.5" fill="#E8D7A7" />
    </svg>
  );
}

// Gold Zari Brocade Floral Butta Component with Slow, Graceful Silk Wave Floating
function GoldZariButta({ className = "", scale = 1, opacity = 0.45, rotate = 0, delay = 0 }) {
  return (
    <motion.div
      className={`pointer-events-none absolute select-none ${className}`}
      animate={{
        opacity: [opacity * 0.9, opacity * 1.15, opacity, opacity * 1.1, opacity * 0.9],
        scale: [scale, scale * 1.04, scale, scale * 0.98, scale],
        x: [0, 10, 0, -10, 0],
        y: [0, -16, 0, 16, 0],
        rotate: [rotate, rotate + 2.5, rotate, rotate - 2.5, rotate]
      }}
      transition={{
        duration: 16 + scale * 3,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
        delay
      }}
    >
      <svg
        width="65"
        height="80"
        viewBox="0 0 65 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C5A15A] drop-shadow-[0_1px_3px_rgba(197,161,90,0.4)]"
      >
        <path
          d="M32.5 4 C24 16 12 28 8 44 C4 58 14 74 32.5 76 C51 74 61 58 57 44 C53 28 41 16 32.5 4 Z"
          fill="url(#goldGradientCol)"
          stroke="#E8D7A7"
          strokeWidth="1.2"
        />
        <path
          d="M32.5 18 C26 28 20 38 18 48 C24 54 41 54 47 48 C45 38 39 28 32.5 18 Z"
          fill="#3B0C23"
          stroke="#C5A15A"
          strokeWidth="1"
        />
        <circle cx="32.5" cy="48" r="6" fill="#C5A15A" />
        <circle cx="32.5" cy="48" r="3" fill="#E8D7A7" />
        <circle cx="20" cy="30" r="2.2" fill="#E8D7A7" />
        <circle cx="45" cy="30" r="2.2" fill="#E8D7A7" />
        <circle cx="12" cy="45" r="2" fill="#C5A15A" />
        <circle cx="53" cy="45" r="2" fill="#C5A15A" />
        <circle cx="22" cy="62" r="2.2" fill="#E8D7A7" />
        <circle cx="43" cy="62" r="2.2" fill="#E8D7A7" />
        <circle cx="32.5" cy="68" r="2.5" fill="#E8D7A7" />
        <path
          d="M32.5 4 C31 8 28 10 26 11 M32.5 4 C34 8 37 10 39 11"
          stroke="#E8D7A7"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="goldGradientCol" x1="0" y1="0" x2="65" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ECC880" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#C5A15A" stopOpacity="0.75" />
            <stop offset="1" stopColor="#8E6C2E" stopOpacity="0.9" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

export default function Collections({ onSelectCollection }) {
  const [activeTab, setActiveTab] = useState("wedding"); // "wedding" or "collections"
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = ((clientX - left) / width - 0.5) * 26;
    const y = ((clientY - top) / height - 0.5) * 26;
    setMouseOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  const handleCardClick = (categoryKey) => {
    if (onSelectCollection) {
      onSelectCollection(categoryKey);
    }
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="collections"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-screen lg:h-screen flex flex-col justify-center overflow-hidden bg-[#3B0C23] text-[#F8F3E9] snap-start py-6 lg:py-0 select-none"
    >
      {/* 
        SILK FABRIC SHAKING & WAVE MOTION BACKGROUND
        Slow, majestic 18s undulating silk drape motion with mouse parallax offset
      */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -inset-16 w-[calc(100%+8rem)] h-[calc(100%+8rem)] origin-center"
          animate={{
            x: mouseOffset.x * 0.45,
            y: mouseOffset.y * 0.45,
          }}
          transition={{ type: "spring", stiffness: 45, damping: 20 }}
        >
          {/* Base Silk Shading with Sinuous Undulation */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-[#450C28] via-[#2F061B] to-[#1C030F]"
            animate={{
              scale: [1, 1.035, 1, 1.025, 1],
              rotate: [0, 0.4, 0, -0.4, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut"
            }}
          />

          {/* Micro Jacquard Silk Weft & Warp Texture with Slow Wave Breathing */}
          <motion.div
            className="absolute inset-0 opacity-14 mix-blend-overlay"
            animate={{
              opacity: [0.12, 0.20, 0.12, 0.18, 0.12],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut"
            }}
            style={{
              backgroundImage: `repeating-linear-gradient(45deg, #000 0, #000 1.5px, transparent 0, transparent 4px), repeating-linear-gradient(-45deg, #C5A15A 0, #C5A15A 1.5px, transparent 0, transparent 4px)`
            }}
          />

          {/* Slow Candlelight Luster Wave Traveling Across the Fabric */}
          <motion.div
            className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_center,rgba(197,161,90,0.45)_0%,transparent_65%)]"
            animate={{
              scale: [0.95, 1.15, 0.95, 1.12, 0.95],
              x: [-40, 40, 0, -30, -40],
              y: [-25, 25, -10, 20, -25],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut"
            }}
          />

          {/* Scattered Golden Zari Buttas with Gentle Floating Wave Offset */}
          <GoldZariButta className="top-8 left-8 sm:left-14" scale={1.05} opacity={0.65} rotate={-12} delay={0} />
          <GoldZariButta className="top-36 left-32 sm:left-48 hidden sm:block" scale={0.85} opacity={0.5} rotate={15} delay={1.8} />
          <GoldZariButta className="top-14 left-[38%] hidden md:block" scale={1.0} opacity={0.6} rotate={-8} delay={3.6} />
          <GoldZariButta className="bottom-20 left-10 sm:left-20" scale={1.15} opacity={0.7} rotate={18} delay={0.9} />
          <GoldZariButta className="bottom-8 left-48 sm:left-64 hidden sm:block" scale={0.9} opacity={0.55} rotate={-15} delay={4.5} />
          <GoldZariButta className="top-1/2 left-4 sm:left-10 -translate-y-1/2" scale={0.8} opacity={0.45} rotate={25} delay={2.7} />
          <GoldZariButta className="top-10 right-16 hidden lg:block" scale={0.75} opacity={0.35} rotate={10} delay={1.2} />
          <GoldZariButta className="bottom-12 right-32 hidden lg:block" scale={0.85} opacity={0.35} rotate={-14} delay={3.9} />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto flex flex-col justify-center">
        
        {/* View Switcher Tabs: Wedding Season & Core Collections */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-5 lg:mb-7 pb-3 border-b border-[#C5A15A]/25">
          <div className="flex items-center gap-2">
            <span className="w-5 h-[1.5px] bg-[#C5A15A]" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#E8D7A7] font-semibold">
              SWATHI ATELIER • CURATED WEAVES
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-[#230514]/80 p-1 rounded-full border border-[#C5A15A]/30">
            <button
              onClick={() => setActiveTab("wedding")}
              className={`px-3.5 py-1 rounded-full text-xs font-serif uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "wedding"
                  ? "bg-[#C5A15A] text-[#3B0C23] font-bold shadow-md"
                  : "text-[#E8D7A7]/75 hover:text-white"
              }`}
            >
              Wedding Season
            </button>
            <button
              onClick={() => setActiveTab("collections")}
              className={`px-3.5 py-1 rounded-full text-xs font-serif uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "collections"
                  ? "bg-[#C5A15A] text-[#3B0C23] font-bold shadow-md"
                  : "text-[#E8D7A7]/75 hover:text-white"
              }`}
            >
              Core Collections
            </button>
          </div>
        </div>

        {/* 
          MAIN SPLIT EDITORIAL LAYOUT
          Left: Ornate Heritage Typography with Botanical Flourishing
          Right: Dynamic Asymmetrical Layout with Palace Arches & Ornate Rectangular Frames
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* LEFT COLUMN: Ornate Heritage Typography */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Botanical Leaf Flourish Eyebrow */}
              <div className="flex items-center gap-2.5 mb-1.5">
                <svg className="w-5 h-5 text-[#C5A15A] shrink-0 drop-shadow-[0_1px_3px_rgba(197,161,90,0.5)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C8 6 4 10 4 15C4 18.5 7 21 10.5 21C14 21 16 18.5 16 15C16 10 12 2 12 2Z" fill="#C5A15A" fillOpacity="0.4" stroke="#E8D7A7" strokeWidth="1.2" />
                  <path d="M12 2V21" stroke="#E8D7A7" strokeWidth="1.2" />
                  <path d="M8 10C10 12 12 13 14 11" stroke="#E8D7A7" strokeWidth="1" />
                  <path d="M8 15C10 17 12 18 14 16" stroke="#E8D7A7" strokeWidth="1" />
                </svg>
                <p className="font-serif-elegant italic text-xl sm:text-2xl lg:text-3xl text-[#E8D7A7] font-light tracking-wide">
                  Weaves for the
                </p>
              </div>

              {/* Grand Serif Heading */}
              <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F8F3E9] leading-[1.05] mb-3">
                <span className="gold-gradient-text drop-shadow-[0_2px_12px_rgba(197,161,90,0.35)]">
                  WEDDING
                </span>
                <br />
                <span className="tracking-wider text-[#F8F3E9] font-royal text-2xl sm:text-3xl lg:text-4xl block mt-1">
                  SEASON
                </span>
              </h2>

              {/* Ornate Botanical Heritage Divider */}
              <div className="flex items-center gap-3 my-3">
                <div className="w-12 sm:w-16 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A15A] to-[#E8D7A7]" />
                <svg className="w-7 h-4 text-[#C5A15A] shrink-0" viewBox="0 0 32 16" fill="currentColor">
                  <path d="M16 0C13 5 8 8 0 8C8 8 13 11 16 16C19 11 24 8 32 8C24 8 19 5 16 0Z" />
                </svg>
                <div className="w-12 sm:w-16 h-[1.5px] bg-gradient-to-l from-transparent via-[#C5A15A] to-[#E8D7A7]" />
              </div>

              {/* Consultation Link */}
              <div className="pt-2">
                <a
                  href="#heritage"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8D7A7] hover:text-white transition-colors group cursor-pointer"
                >
                  <span>Explore Atelier Craftsmanship</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1.5 text-[#C5A15A]" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Dynamic Asymmetrical Layout with Palace Arches & Ornate Rectangles */}
          <div className="lg:col-span-7 xl:col-span-7">
            {activeTab === "wedding" ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {WEDDING_OCCASIONS.map((occasion, idx) => {
                  const isArch = occasion.shape === "arch";

                  return (
                    <motion.div
                      key={occasion.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      onClick={() => handleCardClick(occasion.categoryKey)}
                      className={`group cursor-pointer relative flex flex-col overflow-hidden border-2 border-[#C5A15A]/85 hover:border-[#E8D7A7] shadow-[0_12px_28px_rgba(0,0,0,0.85)] hover:shadow-[0_16px_40px_rgba(197,161,90,0.4)] transition-all duration-400 bg-[#230514] ${
                        isArch ? "rounded-t-[38px] sm:rounded-t-[46px] rounded-b-xl" : "rounded-xl"
                      }`}
                    >
                      {/* Inner Palace Archway Gilded Contour for Arch Cards */}
                      {isArch && (
                        <div className="absolute inset-1 rounded-t-[32px] sm:rounded-t-[40px] rounded-b-lg border border-[#C5A15A]/45 pointer-events-none z-10" />
                      )}

                      {/* Delicate Vintage Corner Filigree for Rectangular Frames */}
                      {!isArch && (
                        <>
                          <OrnateCornerFiligree position="tl" />
                          <OrnateCornerFiligree position="tr" />
                          <OrnateCornerFiligree position="bl" />
                          <OrnateCornerFiligree position="br" />
                        </>
                      )}

                      {/* Compact Image Container with Palace Arch or Rectangular Profile */}
                      <div 
                        className={`relative aspect-[3/4] max-h-[145px] sm:max-h-[165px] lg:max-h-[160px] xl:max-h-[190px] overflow-hidden bg-[#2D0B1C] ${
                          isArch ? "rounded-t-[36px] sm:rounded-t-[44px]" : ""
                        }`}
                      >
                        <img
                          src={occasion.image}
                          alt={occasion.title}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#230514] via-[#230514]/25 to-transparent opacity-80 group-hover:opacity-50 transition-opacity" />

                        {/* Tiny Decorative Ribbon Banner Badge with Diamond Pips */}
                        <div className="absolute top-2.5 left-2.5 z-20">
                          <div className="relative inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#2A0515]/95 backdrop-blur-md text-[#E8D7A7] border border-[#C5A15A] shadow-[0_2px_8px_rgba(0,0,0,0.8)] rounded-sm">
                            <span className="w-1 h-1 rotate-45 bg-[#C5A15A]" />
                            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] font-bold font-serif">
                              {occasion.tag}
                            </span>
                            <span className="w-1 h-1 rotate-45 bg-[#C5A15A]" />
                          </div>
                        </div>
                      </div>

                      {/* Card Title Label with Ornate Gold Divider Accent */}
                      <div className="p-2 sm:p-2.5 bg-gradient-to-b from-[#2E0B20] to-[#1C0412] text-center border-t border-[#C5A15A]/60 relative z-10">
                        <h3 className="font-heading text-[11px] sm:text-xs font-semibold tracking-wide text-[#E8D7A7] group-hover:text-white transition-colors line-clamp-1">
                          {occasion.title}
                        </h3>
                        <p className="text-[9px] text-[#E9DDC9]/70 font-sans tracking-wide line-clamp-1 mt-0.5">
                          {occasion.subtitle}
                        </p>
                      </div>

                      <div className={`absolute inset-0 border border-transparent group-hover:border-[#E8D7A7]/60 pointer-events-none transition-colors ${
                        isArch ? "rounded-t-[38px] sm:rounded-t-[46px] rounded-b-xl" : "rounded-xl"
                      }`} />
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COLLECTIONS_DATA.map((col, index) => (
                  <motion.div
                    key={col.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onClick={() => handleCardClick(col.categoryKey)}
                    className="group cursor-pointer relative flex flex-col rounded-xl overflow-hidden border-2 border-[#C5A15A]/80 hover:border-[#E8D7A7] shadow-xl hover:shadow-[0_0_20px_rgba(197,161,90,0.4)] transition-all duration-400 bg-[#230514]"
                  >
                    <div className="relative aspect-[16/10] max-h-[170px] overflow-hidden">
                      <img
                        src={col.image}
                        alt={col.name}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#230514] via-[#230514]/40 to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3 text-left">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-[#C5A15A] block mb-0.5">
                          {col.accent}
                        </span>
                        <h3 className="font-heading text-base font-bold text-[#F8F3E9] group-hover:text-[#E8D7A7] transition-colors leading-tight">
                          {col.name}
                        </h3>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
