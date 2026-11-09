import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  HeartHandshake, 
  Feather, 
  ArrowRight,
  Clock,
  Compass
} from "lucide-react";

export default function AboutUs({ onNavigatePage }) {
  const HERITAGE_CLUSTERS = [
    {
      region: "Kerala (Balaramapuram & Chendamangalam)",
      title: "Sacred Kasavu Handlooms",
      description: "Fine 100s count unbleached handspun cotton woven with real muga gold zari selvedges on traditional wooden pit looms.",
      specialty: "GI Tagged Sacred Temple Weave",
      image: "/saree/sari2.png"
    },
    {
      region: "Kanchipuram, Tamil Nadu",
      title: "Korvai Royal Brocades",
      description: "Interlocked contrast borders where the body and pallu are woven separately by two master artisans working in perfect harmony.",
      specialty: "24K Gold Tested Metallurgy",
      image: "/saree/sari4.png"
    },
    {
      region: "Varanasi, Uttar Pradesh",
      title: "Kadwa & Katan Silks",
      description: "Exquisite hand-engraved brocade patterns where each motif is individually locked into the warp without loose floating threads.",
      specialty: "Heirloom Jangla & Meenakari",
      image: "/saree/sari6.png"
    },
    {
      region: "Chanderi, Madhya Pradesh",
      title: "Gossamer Silk-Cotton",
      description: "Feather-light organza and sheer mulberry silk drapes favored by royal Indian courts for over six centuries.",
      specialty: "Royal Court Transparency",
      image: "/saree/sari5.png"
    }
  ];

  const BRAND_PILLARS = [
    {
      icon: HeartHandshake,
      title: "Fair Trade Guilds",
      subtitle: "Direct Artisan Prosperity",
      desc: "By eliminating commercial middlemen, 100% of our proceeds go directly into fair wages, healthcare, and apprentice training for 120+ generational weaver families."
    },
    {
      icon: ShieldCheck,
      title: "Silk Mark & Purity Tested",
      subtitle: "100% Certified Authenticity",
      desc: "Every Swazthi saree carries the official Silk Mark of India and is laboratory-certified for real electroplated gold and silver metallic zari."
    },
    {
      icon: Clock,
      title: "Slow-Craft Artistry",
      subtitle: "350+ Hours Per Saree",
      desc: "A single bridal masterpiece takes between 18 and 45 days of painstaking manual shuttle work on wooden pit looms. We believe true luxury cannot be rushed."
    },
    {
      icon: Feather,
      title: "Natural & Pure Fibers",
      subtitle: "Zero Synthetic Blends",
      desc: "Only organic handspun cotton, high-density mulberry silk, and tested metallic yarns are touched by our weavers. Hypoallergenic, breathable, and timeless."
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#24060C] text-[#F8F3E9] pt-24 pb-20 overflow-hidden text-left">
      {/* Background Ambient Glow & Zari Watermark */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(120, 25, 45, 0.35) 0%, rgba(36, 6, 12, 0.95) 75%, #140206 100%)"
        }}
      />
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="aboutZari" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 10 M 0 0 L 10 10" fill="none" stroke="#C5A15A" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aboutZari)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">

        {/* 1. HERO BANNER: Swazthi Brand Story */}
        <section className="text-center pt-8 sm:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-2 h-2 rotate-45 bg-[#C5A15A]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-[#C5A15A] font-sans">
              ABOUT SWAZTHI HANDLOOMS • EST. 1974
            </span>
            <div className="w-2 h-2 rotate-45 bg-[#C5A15A]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F8F3E9] max-w-4xl mx-auto leading-tight"
          >
            A Legacy Woven in <br />
            <span className="gold-gradient-text italic font-serif">Every Single Thread.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-[#E9DDC9]/85 max-w-3xl mx-auto font-sans font-light leading-relaxed"
          >
            Founded over five decades ago in the historic handloom sanctuaries of Balaramapuram, Swazthi Handlooms was born to safeguard India’s sacred textile heritage from the encroachment of industrial mechanization.
          </motion.p>
        </section>

        {/* 2. BRAND STORY: Our Sacred Odyssey (Centered Editorial Card) */}
        <section className="relative rounded-3xl bg-[#2D0715] border-2 border-[#C5A15A]/50 p-8 sm:p-14 lg:p-16 shadow-2xl overflow-hidden text-center max-w-5xl mx-auto">
          {/* Subtle Zari Watermark Background */}
          <div className="absolute inset-0 pointer-events-none opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="storyZariWatermark" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 10 M 0 0 L 10 10" fill="none" stroke="#C5A15A" strokeWidth="0.3" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#storyZariWatermark)" />
            </svg>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-center gap-3">
              <div className="w-2 h-2 rotate-45 bg-[#C5A15A]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#C5A15A] font-bold font-sans">
                OUR SACRED ODYSSEY
              </span>
              <div className="w-2 h-2 rotate-45 bg-[#C5A15A]" />
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-[#F8F3E9] leading-tight">
              More than a garment. <br />
              <span className="gold-gradient-text italic font-serif">An Heirloom for Generations.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#E9DDC9]/85 font-sans leading-relaxed font-light">
              In an age of fast-paced synthetic fashion, Swazthi stands as a sanctuary for slow, sacred handcraft. We do not mass-produce; each saree is an intimate dialogue between master weavers, natural mulberry yarns, and pure electroplated gold zari.
            </p>

            <p className="text-sm sm:text-base text-[#E9DDC9]/85 font-sans leading-relaxed font-light">
              When a bride wraps herself in a Swazthi silk or Kasavu drape, she wears the cumulative artistry of five generations of weaver lineages—woven to withstand time, treasured across weddings, and inherited as family treasure.
            </p>

            <div className="pt-4 flex flex-wrap justify-center gap-3 sm:gap-4">
              <div className="px-5 py-2.5 rounded-full bg-[#3B0C23] border border-[#C5A15A]/60 text-xs font-semibold text-[#E8D7A7] shadow-md">
                ✦ 100% Traditional Pit Looms
              </div>
              <div className="px-5 py-2.5 rounded-full bg-[#3B0C23] border border-[#C5A15A]/60 text-xs font-semibold text-[#E8D7A7] shadow-md">
                ✦ Pure Mulberry Silk Certified
              </div>
              <div className="px-5 py-2.5 rounded-full bg-[#3B0C23] border border-[#C5A15A]/60 text-xs font-semibold text-[#E8D7A7] shadow-md">
                ✦ Zero Middlemen Guarantee
              </div>
            </div>
          </div>
        </section>

        {/* 3. TRADITIONAL INDIAN HANDLOOM HERITAGE: 4 Geographic Clusters */}
        <section className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A15A] font-bold block">
              ANCESTRAL WEAVING CLUSTERS
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-[#F8F3E9]">
              Four Pillars of Indian Handloom Excellence
            </h2>
            <p className="text-sm text-[#E9DDC9]/75 font-sans">
              We directly steward historical artisan cooperatives across India's most celebrated weaving regions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HERITAGE_CLUSTERS.map((cluster, idx) => (
              <motion.div
                key={cluster.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-2xl overflow-hidden bg-[#2D0715] border border-[#C5A15A]/40 shadow-xl flex flex-col justify-between hover:border-[#E8D7A7] transition-colors group"
              >
                <div className="relative h-48 overflow-hidden bg-[#1E040D]">
                  <img
                    src={cluster.image}
                    alt={cluster.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D0715] via-[#2D0715]/20 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#3B0C23]/90 text-[#E8D7A7] border border-[#C5A15A]/40">
                    {cluster.specialty}
                  </span>
                </div>

                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A15A] block">
                      {cluster.region}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#F8F3E9] mt-0.5">
                      {cluster.title}
                    </h3>
                    <p className="text-xs text-[#E9DDC9]/75 font-sans mt-2 leading-relaxed">
                      {cluster.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. BRAND VALUES & AUTHENTICITY CERTIFICATIONS */}
        <section className="rounded-3xl bg-[#320A17] border-2 border-[#C5A15A]/60 p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C5A15A] font-bold block">
                ETHICS & AUTHENTICITY
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8F3E9]">
                Our Promises to You & Our Artisans
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {BRAND_PILLARS.map((pillar, i) => {
                const IconComponent = pillar.icon;
                return (
                  <div key={i} className="space-y-3 p-5 rounded-2xl bg-[#240610]/80 border border-[#C5A15A]/30">
                    <div className="w-12 h-12 rounded-full bg-[#541B27] border border-[#C5A15A] flex items-center justify-center text-[#C5A15A]">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#E8D7A7]">
                      {pillar.title}
                    </h3>
                    <span className="text-[10px] uppercase tracking-wider text-[#C5A15A] font-semibold block">
                      {pillar.subtitle}
                    </span>
                    <p className="text-xs text-[#E9DDC9]/75 font-sans leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. CALL TO ACTION BRIDGE */}
        <section className="text-center py-6">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => onNavigatePage && onNavigatePage("collection")}
              className="px-8 py-4 bg-[#C5A15A] hover:bg-[#E8D7A7] text-[#300C1B] font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl flex items-center gap-2 cursor-pointer"
            >
              <span>Explore The Saree Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigatePage && onNavigatePage("contact")}
              className="px-8 py-4 bg-transparent hover:bg-[#541B27] text-[#E8D7A7] border border-[#C5A15A] font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl flex items-center gap-2 cursor-pointer"
            >
              <span>Book Bridal Consultation</span>
              <Compass className="w-4 h-4" />
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
