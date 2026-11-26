import { whatsappEnquiryUrl } from "../data/contact";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, Heart, Sparkles, Phone } from "lucide-react";

export default function Navbar({
  currentPage = "home",
  onNavigatePage,
  cartCount = 0,
  wishlistCount = 0,
  onOpenCart,
  onOpenWishlist,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (pageId) => {
    setMobileMenuOpen(false);
    if (onNavigatePage) {
      onNavigatePage(pageId);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const NAV_ITEMS = [
    { id: "home", label: "Home", num: "01" },
    { id: "about", label: "About Us", num: "02" },
    { id: "collection", label: "Saree Collection", num: "03" },
    { id: "contact", label: "Contact Us", num: "04" },
  ];

  return (
    <>
      {/* Sticky Main Navigation Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 w-full ${
          isScrolled
            ? "bg-[#300816]/95 backdrop-blur-md shadow-2xl border-b border-[#C5A15A]/35 py-3"
            : "bg-gradient-to-b from-[#250510]/95 via-[#250510]/80 to-transparent py-4 sm:py-5 border-b border-[#C5A15A]/15"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="p-2 text-[#F8F3E9] hover:text-[#C5A15A] transition-colors focus:outline-none cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Brand Logo & Crest */}
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-3 group cursor-pointer text-left focus:outline-none"
          >
            <img
              src="/logo_crest.png"
              alt="Swazthi Handlooms Logo"
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-[0_2px_8px_rgba(197,161,90,0.35)] transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-royal text-xl sm:text-2xl tracking-[0.22em] text-[#F8F3E9] font-bold group-hover:text-[#C5A15A] transition-colors leading-none">
                SWAZTHI
              </span>
              <span className="text-[9px] tracking-[0.35em] text-[#C5A15A] uppercase font-sans mt-1 font-medium">
                HANDLOOMS • EST. 2026
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium tracking-wide">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 transition-all cursor-pointer font-serif-elegant text-base flex items-center gap-1.5 ${
                    isActive
                      ? "text-[#C5A15A] font-bold after:w-full"
                      : "text-[#F8F3E9] hover:text-[#E8D7A7] after:w-0 hover:after:w-full"
                  } after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#C5A15A] after:transition-all`}
                >
                  <span className="text-[10px] text-[#C5A15A]/70 font-sans tracking-widest">
                    {item.num}.
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons: Wishlist & Shopping Bag */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              aria-label="View Wishlist"
              className="relative p-2 rounded-full hover:bg-[#541B27]/50 text-[#F8F3E9] hover:text-[#C5A15A] transition-all cursor-pointer"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#C5A15A] text-[#2B0714] text-[9px] font-bold flex items-center justify-center shadow-md">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={onOpenCart}
              aria-label="View Shopping Bag"
              className="relative p-2 rounded-full hover:bg-[#541B27]/50 text-[#F8F3E9] hover:text-[#C5A15A] transition-all cursor-pointer flex items-center gap-2"
            >
              <ShoppingBag className="w-5 h-5 text-[#C5A15A]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#C5A15A] text-[#2B0714] text-[9px] font-bold flex items-center justify-center shadow-md">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 
        CURVED-EDGE ROYAL SILK SIDEBAR DRAWER (MOBILE)
      */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 lg:hidden"
            />

            {/* Curved Drawer Panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 bottom-0 left-0 w-[84%] max-w-[340px] z-50 flex flex-col justify-between p-6 sm:p-7 shadow-[10px_0_40px_rgba(0,0,0,0.9)] border-r-2 border-[#C5A15A] rounded-r-[36px] overflow-hidden lg:hidden"
              style={{
                backgroundColor: "#2B0714",
                backgroundImage: `
                  radial-gradient(ellipse at top right, rgba(197, 161, 90, 0.22) 0%, transparent 60%),
                  radial-gradient(ellipse at bottom left, rgba(84, 27, 39, 0.8) 0%, transparent 70%),
                  repeating-linear-gradient(45deg, rgba(0, 0, 0, 0.15) 0, rgba(0, 0, 0, 0.15) 2px, transparent 2px, transparent 6px)
                `,
              }}
            >
              {/* Subtle Gold Zari Diagonal Border Motif */}
              <div className="absolute inset-0 pointer-events-none opacity-10">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <pattern
                      id="navDrawerZari"
                      width="12"
                      height="12"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 0 6 L 6 0 L 12 6 L 6 12 Z"
                        fill="none"
                        stroke="#C5A15A"
                        strokeWidth="0.5"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#navDrawerZari)" />
                </svg>
              </div>

              {/* Drawer Top: Brand Header + Close Button */}
              <div className="relative z-10 flex items-center justify-between pb-5 border-b border-[#C5A15A]/35 text-left">
                <div className="flex items-center gap-3">
                  <img
                    src="/logo_crest.png"
                    alt="Swazthi Handlooms Logo"
                    className="w-10 h-10 object-contain drop-shadow-[0_2px_8px_rgba(197,161,90,0.35)]"
                  />
                  <div className="flex flex-col">
                    <span className="font-royal text-lg tracking-[0.2em] text-[#F8F3E9] font-bold leading-none">
                      SWAZTHI
                    </span>
                    <span className="text-[8px] tracking-[0.3em] text-[#C5A15A] uppercase font-sans mt-0.5 font-medium">
                      ROYAL HANDLOOMS
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-1.5 rounded-full text-[#E8D7A7] hover:text-white hover:bg-[#3A1019] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Navigation List */}
              <div className="relative z-10 flex-1 py-6 overflow-y-auto no-scrollbar text-left">
                <div className="flex flex-col space-y-4">
                  {NAV_ITEMS.map((item) => {
                    const isActive = currentPage === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`text-left font-serif-elegant text-xl transition-colors cursor-pointer flex items-center justify-between py-1 ${
                          isActive
                            ? "text-[#C5A15A] font-bold"
                            : "text-[#F8F3E9] hover:text-[#C5A15A]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-xs font-sans text-[#C5A15A]">
                            {item.num}.
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-[#C5A15A]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Direct Concierge WhatsApp Action */}
                <div className="pt-8">
                  <a
                    href={whatsappEnquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-[#1C3B2B] hover:bg-[#254F3A] border border-emerald-500/60 rounded-xl text-emerald-200 text-xs font-sans font-bold flex items-center justify-center gap-2 transition-all shadow-lg"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>WhatsApp Bridal Concierge</span>
                  </a>
                </div>
              </div>

              {/* Bottom Footer Section */}
              <div className="relative z-10 pt-5 border-t border-[#C5A15A]/35 text-center space-y-2">
                <div className="flex items-center justify-center gap-2 text-sm font-serif-elegant italic text-[#E8D7A7]">
                  <span>"A Legacy Woven in Every Thread"</span>
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A15A]" />
                </div>
                <div className="text-[10px] text-[#E9DDC9]/65 font-sans">
                  Private appointments via WhatsApp
                </div>
              </div>

              {/* Decorative Subtle Gold Corner Arch */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle_at_top_right,rgba(197,161,90,0.3)_0%,transparent_70%)] pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-[radial-gradient(circle_at_bottom_right,rgba(197,161,90,0.3)_0%,transparent_70%)] pointer-events-none" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
