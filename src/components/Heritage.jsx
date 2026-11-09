import { motion } from "framer-motion";

export default function Heritage({ onDiscoverKasavu }) {
  const handleScrollToProducts = () => {
    if (onDiscoverKasavu) {
      onDiscoverKasavu("All");
    }
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="heritage" 
      className="relative w-full min-h-screen lg:h-screen flex flex-col justify-center items-center overflow-hidden bg-[#24060C] text-[#F8F3E9] snap-start py-6 lg:py-0 px-3 sm:px-6 lg:px-8 border-t-2 border-[#C5A15A]/30"
    >
      {/* Dynamic Royal Velvet & Maroon Ambient Glow */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(135, 25, 45, 0.45) 0%, rgba(36, 6, 12, 0.95) 75%, #150206 100%)"
        }}
      />

      {/* Traditional Gold Zari Mandala Lattice in Background */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" viewBox="0 0 800 800">
          <circle cx="400" cy="400" r="350" stroke="#C5A15A" strokeWidth="1.5" fill="none" strokeDasharray="6,6" />
          <circle cx="400" cy="400" r="250" stroke="#C5A15A" strokeWidth="1" fill="none" />
          <circle cx="400" cy="400" r="150" stroke="#C5A15A" strokeWidth="1" fill="none" strokeDasharray="4,4" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto flex flex-col items-center justify-center my-auto">
        
        {/* Redesigned Royal Bridal Atelier Masterpiece Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleScrollToProducts}
          className="relative w-full max-w-4xl lg:max-w-5xl rounded-2xl md:rounded-3xl overflow-hidden border border-[#C5A15A]/40 shadow-[0_25px_65px_-12px_rgba(0,0,0,0.9)] ring-1 ring-[#C5A15A]/25 group cursor-pointer transition-all duration-500 hover:shadow-[0_30px_80px_rgba(197,161,90,0.22)] hover:border-[#C5A15A]/70"
        >
          {/* High-Resolution Redesigned Master Visual */}
          <img
            src="/royal-bridal-atelier.jpg"
            alt="Royal Bridal Atelier - Grace Worthy of a Bride, Handcrafted silk sarees designed to make your special day truly unforgettable"
            className="w-full h-auto max-h-[80vh] md:max-h-[85vh] object-contain block mx-auto transform group-hover:scale-[1.012] transition-transform duration-1000 ease-out"
          />

          {/* Subtle Ambient Shimmer Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </motion.div>

      </div>
    </section>
  );
}
