import { whatsappEnquiryUrl } from "./data/contact";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { 
  ShoppingBag, 
  Heart, 
  X, 
  Trash2, 
  ArrowRight, 
  Sparkles, 
  CheckCircle, 
  ShieldCheck,
  Tag
} from "lucide-react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import SareeCollection from "./pages/SareeCollection";
import ContactUs from "./pages/ContactUs";

// Catalog data
import { PRODUCTS } from "./data/products";

export default function App() {
  // Page Routing State (01. Home, 02. About Us, 03. Saree Collection, 04. Contact Us)
  const [currentPage, setCurrentPage] = useState("home");

  // Shopping Cart & Wishlist State
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  
  // Navigation & Filter State
  const [activeCategory, setActiveCategory] = useState("all");

  // Sync with URL Hash for natural back/forward browser navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (["home", "about", "collection", "contact"].includes(hash)) {
        setCurrentPage(hash);
      }
    };
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleNavigatePage = (pageId) => {
    setCurrentPage(pageId);
    window.location.hash = pageId;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Drawer Modals State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Add to Cart
  const handleAddToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, quantity }];
      }
    });
    showToast(`Added "${product.name.split(" ")[0]} ${product.name.split(" ")[1]}" to your Shopping Bag`);
  };

  // Update Cart Quantity
  const handleUpdateCartQty = (productId, delta) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  // Remove from Cart
  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  // Toggle Wishlist
  const handleToggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(product.id)) {
        showToast(`Removed from Wishlist`);
        return prevWishlist.filter((id) => id !== product.id);
      } else {
        showToast(`Saved to your Wishlist`);
        return [...prevWishlist, product.id];
      }
    });
  };

  // Handle Category selection from header, collections cards, or Kasavu banner
  const handleSelectCategory = (categoryKey) => {
    setActiveCategory(categoryKey);
  };

  // Calculate totals
  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const finalTotal = subtotal - discountAmount;
  const freeShippingThreshold = 15000;
  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === "ROYAL10") {
      setDiscountPercent(10);
      setCouponApplied(true);
      showToast("Royal 10% Heirloom Courtesy Applied!");
    } else {
      showToast("Invalid code. Try 'ROYAL10'");
    }
  };

  const handleSimulatedCheckout = () => {
    setCheckoutComplete(true);
    setTimeout(() => {
      setCart([]);
      setCheckoutComplete(false);
      setIsCartOpen(false);
      showToast("Heirloom order placed successfully!");
    }, 2800);
  };

  // Wishlisted product objects
  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-[#F8F3E9] text-[#30221D] font-sans selection:bg-[#C5A15A] selection:text-[#541B27] relative">
      
      {/* Toast Notification Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 right-4 sm:right-8 z-50 bg-[#541B27] text-[#E8D7A7] border border-[#C5A15A] px-5 py-3 rounded-sm shadow-2xl flex items-center gap-3 max-w-sm text-xs"
          >
            <Sparkles className="w-4 h-4 text-[#C5A15A] shrink-0" />
            <span className="font-medium">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GLOBAL NAVBAR */}
      <Navbar
        currentPage={currentPage}
        onNavigatePage={handleNavigatePage}
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      {/* DYNAMIC PAGE ROUTING */}
      <main className="w-full">
        {currentPage === "home" && (
          <Home
            onNavigatePage={handleNavigatePage}
            onSelectCategory={handleSelectCategory}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            activeCategory={activeCategory}
          />
        )}

        {currentPage === "about" && (
          <AboutUs
            onNavigatePage={handleNavigatePage}
          />
        )}

        {currentPage === "collection" && (
          <SareeCollection
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            initialCategory={activeCategory}
          />
        )}

        {currentPage === "contact" && (
          <ContactUs />
        )}
      </main>

      {/* GLOBAL FOOTER */}
      <Footer 
        onNavigatePage={handleNavigatePage}
        onSelectCollection={handleSelectCategory} 
      />

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={whatsappEnquiryUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat with Swazthi Handlooms on WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white border-2 border-[#E8D7A7]/80 shadow-[0_8px_24px_rgba(0,0,0,0.35)] flex items-center justify-center transition-transform duration-300 hover:scale-110"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.995.543 1.785.808 2.796.808 3.183 0 5.768-2.587 5.769-5.766.001-3.182-2.585-5.77-5.769-5.772zm3.377 8.219c-.145.405-.729.743-1.018.79-.286.046-.66.068-1.071-.065-.268-.088-.616-.205-1.063-.399-1.894-.82-3.125-2.738-3.22-2.864-.095-.126-.772-1.028-.772-1.959 0-.932.488-1.391.662-1.581.174-.189.379-.237.505-.237.126 0 .252.001.363.007.118.005.275-.045.43.328.158.379.537 1.312.585 1.407.047.095.079.206.016.332-.063.126-.095.205-.189.316-.095.111-.199.248-.284.333-.095.095-.195.198-.084.388.111.19.493.813 1.057 1.316.726.646 1.338.847 1.528.942.19.095.3.079.411-.047.111-.127.474-.553.601-.743.126-.19.253-.158.426-.095.174.063 1.09.514 1.279.609.19.095.316.142.363.221.048.079.048.458-.097.863z" />
        </svg>
      </a>

      {/* SHOPPING BAG DRAWER */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="w-screen max-w-md bg-[#FAF6EE] rounded-l-[36px] border-l-2 border-y border-[#C5A15A]/60 shadow-2xl flex flex-col justify-between overflow-hidden"
              >
                {/* Drawer Header */}
                <div className="p-6 bg-[#541B27] text-[#F8F3E9] border-b border-[#C5A15A]/30 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#C5A15A]" />
                    <h3 className="font-heading text-lg font-bold tracking-wider text-[#E8D7A7]">
                      YOUR SHOPPING BAG ({totalCartCount})
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-1.5 text-[#E9DDC9] hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Free Shipping Progress Indicator */}
                <div className="bg-[#E9DDC9]/50 px-6 py-3 border-b border-[#E9DDC9] text-xs">
                  {subtotal >= freeShippingThreshold ? (
                    <div className="flex items-center gap-2 text-[#2E5A36] font-bold">
                      <CheckCircle className="w-4 h-4 shrink-0" />
                      <span>Complimentary insured shipping unlocked!</span>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <p className="text-[#30221D]/80">
                        Add <strong className="text-[#541B27]">{formatPrice(freeShippingThreshold - subtotal)}</strong> more for free insured shipping.
                      </p>
                      <div className="w-full bg-white h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[#C5A15A] h-full transition-all duration-300"
                          style={{ width: `${freeShippingProgress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Cart Items List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {cart.length === 0 ? (
                    <div className="py-20 text-center space-y-3">
                      <ShoppingBag className="w-12 h-12 text-[#C5A15A]/60 mx-auto" />
                      <h4 className="font-heading text-lg font-bold text-[#541B27]">Your bag is empty</h4>
                      <p className="text-xs text-[#30221D]/60 max-w-xs mx-auto">
                        Explore our timeless handlooms and add your chosen treasures.
                      </p>
                      <button
                        onClick={() => {
                          setIsCartOpen(false);
                          const el = document.getElementById("products");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="mt-2 px-5 py-2.5 bg-[#541B27] text-[#C5A15A] text-xs font-bold uppercase tracking-wider rounded-sm"
                      >
                        Explore Sarees
                      </button>
                    </div>
                  ) : (
                    cart.map(({ product, quantity }) => (
                      <div
                        key={product.id}
                        className="flex gap-4 p-3 bg-white border border-[#E9DDC9] rounded-sm shadow-sm"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-24 object-cover rounded-sm shrink-0"
                        />
                        <div className="flex flex-col justify-between flex-grow">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 className="font-heading text-xs font-bold text-[#541B27] line-clamp-1">
                                {product.name}
                              </h4>
                              <button
                                onClick={() => handleRemoveFromCart(product.id)}
                                className="text-red-700 hover:text-red-900 p-0.5 ml-2 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="text-[10px] text-[#C5A15A] font-semibold uppercase tracking-wider block">
                              {product.origin.split(",")[0]}
                            </span>
                            <span className="text-xs font-bold text-[#541B27] font-serif block mt-1">
                              {formatPrice(product.price)}
                            </span>
                          </div>

                          {/* Quantity Selector */}
                          <div className="flex items-center gap-3 pt-2">
                            <div className="flex items-center border border-[#E9DDC9] rounded bg-[#FAF6EE]">
                              <button
                                onClick={() => handleUpdateCartQty(product.id, -1)}
                                className="px-2 py-0.5 text-xs text-[#541B27] hover:bg-[#E9DDC9]"
                              >
                                -
                              </button>
                              <span className="px-2 py-0.5 text-xs font-bold text-[#541B27]">
                                {quantity}
                              </span>
                              <button
                                onClick={() => handleUpdateCartQty(product.id, 1)}
                                className="px-2 py-0.5 text-xs text-[#541B27] hover:bg-[#E9DDC9]"
                              >
                                +
                              </button>
                            </div>
                            <span className="text-[11px] text-[#30221D]/60">
                              Subtotal: {formatPrice(product.price * quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Cart Footer / Checkout */}
                {cart.length > 0 && (
                  <div className="p-6 bg-white border-t border-[#E9DDC9] space-y-4">
                    {/* Promo Code Input */}
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <div className="relative flex-grow">
                        <Tag className="w-3.5 h-3.5 text-[#C5A15A] absolute left-3 top-3" />
                        <input
                          type="text"
                          placeholder="Promo code (e.g. ROYAL10)"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 text-xs border border-[#E9DDC9] rounded-sm uppercase focus:outline-none focus:border-[#C5A15A]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#541B27] text-[#E8D7A7] text-xs font-bold uppercase rounded-sm hover:bg-[#3A1019] transition-colors"
                      >
                        Apply
                      </button>
                    </form>

                    {/* Price Breakdown */}
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between text-[#30221D]/70">
                        <span>Items Subtotal:</span>
                        <span>{formatPrice(subtotal)}</span>
                      </div>
                      {couponApplied && (
                        <div className="flex justify-between text-[#2E5A36] font-semibold">
                          <span>Royal Heirloom Courtesy (10%):</span>
                          <span>-{formatPrice(discountAmount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-[#30221D]/70">
                        <span>Insured Pan-India Shipping:</span>
                        <span className="text-[#2E5A36] font-semibold">COMPLIMENTARY</span>
                      </div>
                      <div className="flex justify-between text-base font-bold text-[#541B27] pt-2 border-t border-[#E9DDC9]">
                        <span>Estimated Total:</span>
                        <span className="font-serif">{formatPrice(finalTotal)}</span>
                      </div>
                    </div>

                    {/* Checkout Button */}
                    <button
                      onClick={handleSimulatedCheckout}
                      disabled={checkoutComplete}
                      className="w-full py-3.5 bg-[#C5A15A] hover:bg-[#D4B36D] text-[#541B27] font-bold text-xs uppercase tracking-widest rounded-sm transition-all duration-300 shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {checkoutComplete ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-[#541B27]" />
                          <span>Preparing Your Heirloom Parcel...</span>
                        </>
                      ) : (
                        <>
                          <span>PROCEED TO ROYAL CHECKOUT</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-2 text-[10px] text-[#30221D]/50 text-center">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C5A15A]" />
                      <span>Certified Silk Mark & Govt. Handloom Guarantee</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* WISHLIST DRAWER */}
      <AnimatePresence>
        {isWishlistOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="w-screen max-w-md bg-[#FAF6EE] rounded-l-[36px] border-l-2 border-y border-[#C5A15A]/60 shadow-2xl flex flex-col justify-between overflow-hidden"
              >
                {/* Header */}
                <div className="p-6 bg-[#541B27] text-[#F8F3E9] border-b border-[#C5A15A]/30 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-[#E8D7A7] fill-[#E8D7A7]" />
                    <h3 className="font-heading text-lg font-bold tracking-wider text-[#E8D7A7]">
                      YOUR WISHLIST ({wishlist.length})
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="p-1.5 text-[#E9DDC9] hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Wishlist Items List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {wishlistedProducts.length === 0 ? (
                    <div className="py-20 text-center space-y-3">
                      <Heart className="w-12 h-12 text-[#C5A15A]/60 mx-auto" />
                      <h4 className="font-heading text-lg font-bold text-[#541B27]">No favorites saved yet</h4>
                      <p className="text-xs text-[#30221D]/60 max-w-xs mx-auto">
                        Tap the heart icon on any saree to save it for your bridal or festive wishlist.
                      </p>
                    </div>
                  ) : (
                    wishlistedProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex gap-4 p-3 bg-white border border-[#E9DDC9] rounded-sm shadow-sm"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-24 object-cover rounded-sm shrink-0"
                        />
                        <div className="flex flex-col justify-between flex-grow">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 className="font-heading text-xs font-bold text-[#541B27] line-clamp-1">
                                {product.name}
                              </h4>
                              <button
                                onClick={() => handleToggleWishlist(product)}
                                className="text-red-700 hover:text-red-900 p-0.5 ml-2 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="text-[10px] text-[#C5A15A] font-semibold uppercase tracking-wider block">
                              {product.category}
                            </span>
                            <span className="text-xs font-bold text-[#541B27] font-serif block mt-1">
                              {formatPrice(product.price)}
                            </span>
                          </div>

                          <button
                            onClick={() => {
                              handleAddToCart(product, 1);
                              setIsWishlistOpen(false);
                              setIsCartOpen(true);
                            }}
                            className="mt-2 w-full py-1.5 bg-[#541B27] hover:bg-[#3A1019] text-[#E8D7A7] text-[11px] font-bold uppercase tracking-wider rounded-sm flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <ShoppingBag className="w-3 h-3 text-[#C5A15A]" />
                            Move to Bag
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer */}
                <div className="p-6 bg-white border-t border-[#E9DDC9] text-center">
                  <p className="text-xs font-serif italic text-[#C5A15A] mb-3">
                    "A curated wishlist of enduring heirloom weaves."
                  </p>
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="w-full py-2.5 border border-[#541B27] text-[#541B27] text-xs font-bold uppercase tracking-wider rounded-sm hover:bg-[#541B27] hover:text-[#E8D7A7] transition-colors"
                  >
                    Continue Exploring
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
