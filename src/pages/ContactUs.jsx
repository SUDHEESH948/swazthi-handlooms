import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  ArrowRight,
  ExternalLink
} from "lucide-react";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "Bridal Trousseau Consultation",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        inquiryType: "Bridal Trousseau Consultation",
        message: ""
      });
      setTimeout(() => {
        setIsSubmitted(false);
      }, 6000);
    }, 1000);
  };

  const FLAGSHIP_STORES = [
    {
      city: "Kochi, Kerala",
      name: "Swazthi Palace Road Flagship Atelier",
      address: "Swazthi Heritage Palace, Palace Road, Mattancherry, Fort Kochi, Kerala 682002",
      phone: "+91 484 235 6789",
      hours: "Mon – Sat: 10:00 AM – 8:00 PM IST",
      mapUrl: "https://maps.google.com/?q=Fort+Kochi+Kerala",
      featured: true
    },
    {
      city: "Bengaluru, Karnataka",
      name: "Swazthi Bridal Lounge",
      address: "The Heritage Colonnade, 42 MG Road, Bengaluru, Karnataka 560001",
      phone: "+91 80 4123 4567",
      hours: "Mon – Sun: 10:30 AM – 8:30 PM IST",
      mapUrl: "https://maps.google.com/?q=MG+Road+Bangalore",
      featured: false
    },
    {
      city: "Chennai, Tamil Nadu",
      name: "Swazthi Kanchipuram Pavilion",
      address: "Panagal Park Square, T. Nagar, Chennai, Tamil Nadu 600017",
      phone: "+91 44 2834 9876",
      hours: "Mon – Sun: 10:00 AM – 8:30 PM IST",
      mapUrl: "https://maps.google.com/?q=Panagal+Park+T+Nagar+Chennai",
      featured: false
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#24060C] text-[#F8F3E9] pt-24 pb-20 overflow-hidden text-left">
      {/* Background Ambient Glow */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(120, 25, 45, 0.35) 0%, rgba(36, 6, 12, 0.95) 75%, #140206 100%)"
        }}
      />
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="contactZari" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 10 M 0 0 L 10 10" fill="none" stroke="#C5A15A" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#contactZari)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">

        {/* 1. Page Header */}
        <div className="text-center space-y-3 pt-6">
          <div className="flex items-center justify-center gap-3">
            <div className="w-2 h-2 rotate-45 bg-[#C5A15A]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-[#C5A15A] font-sans">
              ATELIER CONCIERGE & APPOINTMENTS
            </span>
            <div className="w-2 h-2 rotate-45 bg-[#C5A15A]" />
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight text-[#F8F3E9]">
            Connect With Our Curators
          </h1>

          <p className="text-sm sm:text-base text-[#E9DDC9]/80 max-w-2xl mx-auto font-sans font-light">
            Whether you seek a bespoke wedding trousseau consultation, custom zari weaving, or private showroom styling, our master curators are at your service.
          </p>
        </div>

        {/* 2. Contact Form & WhatsApp Concierge Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Interactive Contact Form (Col 1-7) */}
          <div className="lg:col-span-7 bg-[#2E0716] border-2 border-[#C5A15A]/50 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
            <div className="space-y-2 mb-6">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C5A15A] font-bold block">
                ATELIER ENQUIRY FORM
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8F3E9]">
                Send a Message to Our Styling Team
              </h2>
            </div>

            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/60 text-emerald-200 flex items-center gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-xs font-sans">
                  <strong>Thank you! Your enquiry has been received.</strong> Our head bridal curator will contact you within 4 business hours.
                </div>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#E8D7A7] font-semibold block mb-1.5 font-sans">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ananya Nair"
                    className="w-full px-4 py-3 rounded-xl bg-[#20040E] border border-[#C5A15A]/40 text-xs text-[#F8F3E9] placeholder-[#E9DDC9]/30 focus:outline-none focus:border-[#E8D7A7]"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#E8D7A7] font-semibold block mb-1.5 font-sans">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. ananya@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#20040E] border border-[#C5A15A]/40 text-xs text-[#F8F3E9] placeholder-[#E9DDC9]/30 focus:outline-none focus:border-[#E8D7A7]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#E8D7A7] font-semibold block mb-1.5 font-sans">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98470 00000"
                    className="w-full px-4 py-3 rounded-xl bg-[#20040E] border border-[#C5A15A]/40 text-xs text-[#F8F3E9] placeholder-[#E9DDC9]/30 focus:outline-none focus:border-[#E8D7A7]"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#E8D7A7] font-semibold block mb-1.5 font-sans">
                    Inquiry Type
                  </label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#20040E] border border-[#C5A15A]/40 text-xs text-[#E8D7A7] focus:outline-none focus:border-[#E8D7A7] cursor-pointer"
                  >
                    <option value="Bridal Trousseau Consultation">Bridal Trousseau Consultation</option>
                    <option value="Custom Zari Weave Order">Custom Zari Weave Order</option>
                    <option value="Kerala Kasavu Wedding Inquiry">Kerala Kasavu Wedding Inquiry</option>
                    <option value="Showroom Appointment">Showroom Private Appointment</option>
                    <option value="International Shipping Inquiry">International Shipping Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#E8D7A7] font-semibold block mb-1.5 font-sans">
                  Your Message or Special Request *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about your wedding date, color preferences, or specific sarees you wish to inspect..."
                  className="w-full px-4 py-3 rounded-xl bg-[#20040E] border border-[#C5A15A]/40 text-xs text-[#F8F3E9] placeholder-[#E9DDC9]/30 focus:outline-none focus:border-[#E8D7A7] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#C5A15A] hover:bg-[#E8D7A7] text-[#300C1B] font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span>SENDING YOUR MESSAGE...</span>
                ) : (
                  <>
                    <span>SUBMIT CONCIERGE ENQUIRY</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Instant WhatsApp & Direct Channels (Col 8-12) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Direct Concierge Card */}
            <div className="bg-gradient-to-br from-[#1C3B2B] to-[#0E2017] border-2 border-emerald-500/60 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2 text-emerald-300">
                  <MessageSquare className="w-5 h-5" />
                  <span className="text-[11px] uppercase font-bold tracking-[0.25em]">
                    INSTANT BRIDAL ASSISTANCE
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold text-white leading-tight">
                  Chat Directly on WhatsApp
                </h3>

                <p className="text-xs text-emerald-100/80 font-sans leading-relaxed">
                  Connect instantly with our master saree draping stylists for live video calls, close-up pallu pictures, and immediate availability checks.
                </p>

                <a
                  href="https://wa.me/919847012345?text=Hello%20Swazthi%20Handlooms,%20I%20would%20like%20to%20inquire%20about%20your%20handloom%20saree%20collection."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-[#091D13] font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <span>Chat on WhatsApp (+91 98470 12345)</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Direct Contact Channels Card */}
            <div className="bg-[#2E0716] border border-[#C5A15A]/45 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#C5A15A] block">
                DIRECT CONTACT CHANNELS
              </span>

              <div className="space-y-4 font-sans text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#3B0C23] border border-[#C5A15A]/50 flex items-center justify-center text-[#C5A15A] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#E8D7A7] font-semibold block">Phone Support</span>
                    <a href="tel:+919847012345" className="text-[#E9DDC9]/80 hover:text-white transition-colors block">
                      +91 98470 12345 (Bridal Desk)
                    </a>
                    <a href="tel:+914842356789" className="text-[#E9DDC9]/80 hover:text-white transition-colors block">
                      +91 484 235 6789 (Kochi Atelier)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#3B0C23] border border-[#C5A15A]/50 flex items-center justify-center text-[#C5A15A] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#E8D7A7] font-semibold block">Email Concierge</span>
                    <a href="mailto:concierge@swazthi.com" className="text-[#E9DDC9]/80 hover:text-white transition-colors block">
                      concierge@swazthi.com
                    </a>
                    <a href="mailto:weddings@swazthi.com" className="text-[#E9DDC9]/80 hover:text-white transition-colors block">
                      weddings@swazthi.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#3B0C23] border border-[#C5A15A]/50 flex items-center justify-center text-[#C5A15A] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#E8D7A7] font-semibold block">Atelier Hours</span>
                    <span className="text-[#E9DDC9]/80 block">Monday – Saturday: 10:00 AM – 8:00 PM IST</span>
                    <span className="text-[#C5A15A] text-[11px] block mt-0.5">Sundays by private bridal appointment</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* 3. Physical Flagship Store Locations & Interactive Map */}
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A15A] font-bold block">
              HERITAGE SHOWROOMS
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-[#F8F3E9]">
              Visit Our Flagship Boutiques
            </h2>
            <p className="text-sm text-[#E9DDC9]/75 font-sans">
              Experience the tactile luxury of our handloom drapes in person. Walk-ins and private appointments are welcome.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FLAGSHIP_STORES.map((store) => (
              <div
                key={store.city}
                className={`p-6 rounded-2xl bg-[#2D0715] border ${store.featured ? "border-[#C5A15A] shadow-[0_0_25px_rgba(197,161,90,0.3)]" : "border-[#C5A15A]/40"} shadow-xl flex flex-col justify-between space-y-4 text-left`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#3B0C23] text-[#E8D7A7] border border-[#C5A15A]/40">
                      {store.city}
                    </span>
                    {store.featured && (
                      <span className="text-[9px] uppercase font-bold tracking-wider text-[#C5A15A]">
                        ✦ Primary Flagship
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading text-lg font-bold text-[#F8F3E9]">
                    {store.name}
                  </h3>

                  <p className="text-xs text-[#E9DDC9]/75 font-sans leading-relaxed flex items-start gap-2 pt-1">
                    <MapPin className="w-4 h-4 text-[#C5A15A] shrink-0 mt-0.5" />
                    <span>{store.address}</span>
                  </p>

                  <div className="pt-2 text-[11px] text-[#E9DDC9]/70 font-sans space-y-1">
                    <div><strong>Phone:</strong> {store.phone}</div>
                    <div><strong>Hours:</strong> {store.hours}</div>
                  </div>
                </div>

                <a
                  href={store.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C5A15A] hover:text-[#E8D7A7] transition-colors pt-2 border-t border-[#C5A15A]/20"
                >
                  <span>Open in Google Maps</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Social Media Connections */}
        <section className="rounded-3xl bg-[#310A16] border border-[#C5A15A]/40 p-8 sm:p-12 text-center space-y-6">
          <div className="space-y-2 max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A15A] font-bold block">
              JOIN OUR WEAVING COMMUNITY
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#F8F3E9]">
              Follow Swazthi Handlooms Online
            </h2>
            <p className="text-xs sm:text-sm text-[#E9DDC9]/75 font-sans">
              Watch behind-the-loom videos, bridal styling reels, and upcoming loom drops across our social channels.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#20040E] border border-[#C5A15A]/40 text-xs font-sans text-[#E8D7A7] hover:bg-[#C5A15A] hover:text-[#20040E] transition-all flex items-center gap-2"
            >
              <span>Instagram (@swazthihandlooms)</span>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#20040E] border border-[#C5A15A]/40 text-xs font-sans text-[#E8D7A7] hover:bg-[#C5A15A] hover:text-[#20040E] transition-all flex items-center gap-2"
            >
              <span>Facebook (/swazthihandlooms)</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#20040E] border border-[#C5A15A]/40 text-xs font-sans text-[#E8D7A7] hover:bg-[#C5A15A] hover:text-[#20040E] transition-all flex items-center gap-2"
            >
              <span>YouTube (Swazthi Handloom Stories)</span>
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#20040E] border border-[#C5A15A]/40 text-xs font-sans text-[#E8D7A7] hover:bg-[#C5A15A] hover:text-[#20040E] transition-all flex items-center gap-2"
            >
              <span>Pinterest (@swazthiwoven)</span>
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
