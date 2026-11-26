import { Phone, MapPin } from "lucide-react";
import { contact } from "../data/contact";

export default function Footer({ onSelectCollection, onNavigatePage }) {
  const handleFooterNav = (categoryKey) => {
    if (onSelectCollection) {
      onSelectCollection(categoryKey);
    }
    if (onNavigatePage) {
      onNavigatePage("collection");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };



  return (
    <footer id="footer" className="relative w-full min-h-screen lg:h-screen flex flex-col justify-between bg-[#3A1019] text-[#F8F3E9] border-t-2 border-[#C5A15A] snap-start py-6 lg:py-8 overflow-hidden">
      
      {/* Main Footer Content in Middle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8 sm:py-12 lg:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 text-left">
          
          {/* Brand Info & Mission (Col 1-4) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Swazthi Handlooms Logo"
                className="h-12 w-auto object-contain drop-shadow-[0_2px_8px_rgba(197,161,90,0.35)]"
              />
              <span className="font-royal text-2xl tracking-[0.22em] text-[#F8F3E9] font-bold">
                SWAZTHI
              </span>
            </div>

            <p className="text-xs sm:text-sm font-serif italic text-[#C5A15A] tracking-wider">
              "A Legacy Woven in Every Thread."
            </p>

            <p className="text-xs sm:text-sm text-[#E9DDC9]/80 leading-relaxed font-sans font-light max-w-sm">
              Swazthi Handlooms is an artisanal Indian saree atelier dedicated to preserving centuries of traditional pit-loom weaving, pure zari metallurgy, and royal textile heritage.
            </p>

            {/* Social Icons */}
            <div className="pt-2">
              <span className="text-[11px] uppercase tracking-widest text-[#C5A15A] font-semibold block mb-2.5">
                Follow Our Weaving Journey
              </span>
              <div className="flex items-center space-x-3">
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-[#541B27] border border-[#C5A15A]/40 flex items-center justify-center text-[#E8D7A7] hover:text-white hover:border-[#C5A15A] transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Concierge"
                  className="w-8 h-8 rounded-full bg-[#541B27] border border-[#C5A15A]/40 flex items-center justify-center text-[#E8D7A7] hover:text-white hover:border-[#C5A15A] transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.995.543 1.785.808 2.796.808 3.183 0 5.768-2.587 5.769-5.766.001-3.182-2.585-5.77-5.769-5.772zm3.377 8.219c-.145.405-.729.743-1.018.79-.286.046-.66.068-1.071-.065-.268-.088-.616-.205-1.063-.399-1.894-.82-3.125-2.738-3.22-2.864-.095-.126-.772-1.028-.772-1.959 0-.932.488-1.391.662-1.581.174-.189.379-.237.505-.237.126 0 .252.001.363.007.118.005.275-.045.43.328.158.379.537 1.312.585 1.407.047.095.079.206.016.332-.063.126-.095.205-.189.316-.095.111-.199.248-.284.333-.095.095-.195.198-.084.388.111.19.493.813 1.057 1.316.726.646 1.338.847 1.528.942.19.095.3.079.411-.047.111-.127.474-.553.601-.743.126-.19.253-.158.426-.095.174.063 1.09.514 1.279.609.19.095.316.142.363.221.048.079.048.458-.097.863z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links: Shop Collections */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#C5A15A] border-b border-[#C5A15A]/20 pb-2">
              Shop Collections
            </h4>
            <ul className="space-y-2 text-xs text-[#E9DDC9]/80 font-sans">
              <li>
                <button
                  onClick={() => handleFooterNav("Kerala Kasavu")}
                  className="hover:text-[#C5A15A] transition-colors text-left cursor-pointer"
                >
                  Kerala Kasavu Sarees
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterNav("Pure Silk")}
                  className="hover:text-[#C5A15A] transition-colors text-left cursor-pointer"
                >
                  Kanchipuram Silk Sarees
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterNav("Pure Silk")}
                  className="hover:text-[#C5A15A] transition-colors text-left cursor-pointer"
                >
                  Banarasi Kadwa Weaves
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterNav("Traditional Handlooms")}
                  className="hover:text-[#C5A15A] transition-colors text-left cursor-pointer"
                >
                  Traditional Handlooms
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleFooterNav("Designer Sarees")}
                  className="hover:text-[#C5A15A] transition-colors text-left cursor-pointer"
                >
                  Designer Organza Sarees
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#C5A15A] border-b border-[#C5A15A]/20 pb-2">
              Contact Swazthi Handlooms
            </h4>
            <div className="space-y-3 text-sm text-[#E9DDC9]/85 font-sans">
              <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-white">
                <MapPin className="w-4 h-4 mt-0.5 text-[#C5A15A] shrink-0" />
                <span>{contact.address}</span>
              </a>
              <a href={contact.phoneHref} className="flex items-center gap-2 hover:text-white">
                <Phone className="w-4 h-4 text-[#C5A15A] shrink-0" />
                <span>{contact.phone}</span>
              </a>
            </div>
          </div>

        </div>
      </div>

    </footer>
  );
}
