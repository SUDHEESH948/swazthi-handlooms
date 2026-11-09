import HeaderHero from "../components/HeaderHero";
import Collections from "../components/Collections";
import Heritage from "../components/Heritage";
import { ArrowRight, Sparkles, Compass, ShieldCheck } from "lucide-react";

export default function Home({
  onNavigatePage,
  onSelectCategory
}) {
  const handleCategoryBridge = (category) => {
    if (onSelectCategory) {
      onSelectCategory(category);
    }
    if (onNavigatePage) {
      onNavigatePage("collection");
    }
  };

  return (
    <div className="w-full flex flex-col bg-[#3B0C23] text-[#F8F3E9]">
      {/* 1. Luxury Cinematic Hero Section with Fabric Zoom */}
      <HeaderHero
        onFilterCategory={handleCategoryBridge}
      />

      {/* 2. Featured Handloom Collections (Wedding Season & Core Collections) */}
      <Collections
        onSelectCollection={handleCategoryBridge}
      />



      {/* 4. Royal Bridal Atelier & Kerala Kasavu Spotlight */}
      <Heritage
        onDiscoverKasavu={() => handleCategoryBridge("Kerala Kasavu")}
      />

      {/* 5. Heritage & Craftsmanship Bridge Section */}
      <section className="relative w-full py-16 sm:py-20 bg-[#250812] text-[#F8F3E9] border-t border-[#C5A15A]/30 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="homeZari" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 10 M 0 0 L 10 10" fill="none" stroke="#C5A15A" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#homeZari)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Box 1: Full Collection */}
            <div 
              onClick={() => onNavigatePage && onNavigatePage("collection")}
              className="p-8 rounded-2xl bg-[#3A0F1D]/80 border border-[#C5A15A]/40 shadow-xl hover:border-[#E8D7A7] transition-all group cursor-pointer text-left flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#541B27] border border-[#C5A15A] flex items-center justify-center text-[#C5A15A] mb-4">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#C5A15A] block mb-1">
                  ATELIER CATALOG
                </span>
                <h3 className="font-heading text-xl font-bold text-[#F8F3E9] mb-2 group-hover:text-[#E8D7A7] transition-colors">
                  Explore The Full Collection
                </h3>
                <p className="text-xs text-[#E9DDC9]/75 font-sans leading-relaxed">
                  Browse over 60+ authentic handloom sarees across Kerala Kasavu, Kanchipuram Korvai, Banarasi Kadwa, and bespoke designer drapes.
                </p>
              </div>
              <div className="pt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C5A15A] group-hover:translate-x-1.5 transition-transform">
                <span>View All Sarees</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Box 2: About Our Heritage */}
            <div 
              onClick={() => onNavigatePage && onNavigatePage("about")}
              className="p-8 rounded-2xl bg-[#3A0F1D]/80 border border-[#C5A15A]/40 shadow-xl hover:border-[#E8D7A7] transition-all group cursor-pointer text-left flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#541B27] border border-[#C5A15A] flex items-center justify-center text-[#C5A15A] mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#C5A15A] block mb-1">
                  OUR WEAVING JOURNEY
                </span>
                <h3 className="font-heading text-xl font-bold text-[#F8F3E9] mb-2 group-hover:text-[#E8D7A7] transition-colors">
                  Our Brand Story & Heritage
                </h3>
                <p className="text-xs text-[#E9DDC9]/75 font-sans leading-relaxed">
                  Discover five decades of slow-fashion weaving, ancestral pit-loom techniques, and direct partnerships with 120+ master artisan families.
                </p>
              </div>
              <div className="pt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C5A15A] group-hover:translate-x-1.5 transition-transform">
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Box 3: Bridal Concierge Consultation */}
            <div 
              onClick={() => onNavigatePage && onNavigatePage("contact")}
              className="p-8 rounded-2xl bg-[#3A0F1D]/80 border border-[#C5A15A]/40 shadow-xl hover:border-[#E8D7A7] transition-all group cursor-pointer text-left flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#541B27] border border-[#C5A15A] flex items-center justify-center text-[#C5A15A] mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#C5A15A] block mb-1">
                  BESPOKE ATELIER
                </span>
                <h3 className="font-heading text-xl font-bold text-[#F8F3E9] mb-2 group-hover:text-[#E8D7A7] transition-colors">
                  Bridal Concierge & Enquiry
                </h3>
                <p className="text-xs text-[#E9DDC9]/75 font-sans leading-relaxed">
                  Connect with our private styling atelier for bridal trousseau consultations, custom zari weaving, and showroom appointments.
                </p>
              </div>
              <div className="pt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C5A15A] group-hover:translate-x-1.5 transition-transform">
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

