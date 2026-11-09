import { motion } from "framer-motion";

export default function HeaderHero() {
  return (
    <div id="home" className="relative w-full min-h-screen lg:h-screen flex flex-col justify-center overflow-hidden bg-[#24060C] text-[#F8F3E9] snap-start">
      {/* Hero Section (Vibrant, Clear, Regal Cinematic Visual) */}
      <section className="relative flex-1 flex flex-col items-center justify-center overflow-hidden py-12 lg:py-0 select-none">
        
        {/* Cinematic Saree Background Image - Crisp & Fully Visible */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/heric.png"
            alt="Royal Indian Handloom Saree"
            className="w-full h-full object-cover object-center brightness-100 contrast-105"
          />
          
          {/* Subtle soft luxury vignette to ensure typography legibility without hiding the image */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#20040A] via-black/25 to-[#20040A]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/35" />
        </div>

        {/* Central Royal Editorial Headline */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center my-auto pt-16 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-4 lg:mb-6"
          >
            <div className="w-2 h-2 rotate-45 bg-[#C5A15A]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-[#E8D7A7] font-sans drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              ROYAL HANDLOOM ATELIER
            </span>
            <div className="w-2 h-2 rotate-45 bg-[#C5A15A]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#F8F3E9] max-w-5xl leading-[1.12] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]"
          >
            A LEGACY WOVEN IN <br className="hidden sm:inline" />
            <span className="gold-gradient-text italic font-serif drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
              EVERY THREAD.
            </span>
          </motion.h1>
        </div>

        {/* Bottom Shadow Strip */}
        <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-[#20040A] to-transparent pointer-events-none" />
      </section>
    </div>
  );
}
