import { Camera, MapPin, MessageSquare, Phone } from "lucide-react";
import { contact, whatsappEnquiryUrl } from "../data/contact";

const contactLinks = [
  { icon: Phone, label: "Call us", detail: contact.phone, href: contact.phoneHref },
  { icon: MessageSquare, label: "Chat on WhatsApp", detail: contact.phone, href: whatsappEnquiryUrl, external: true },
  { icon: Camera, label: "Follow us on Instagram", detail: contact.instagramHandle, href: contact.instagramUrl, external: true },
];

export default function ContactUs() {
  return (
    <div className="w-full min-h-screen bg-[#24060C] text-[#F8F3E9] pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="text-center space-y-3 pt-6">
          <h1 className="font-heading text-4xl sm:text-6xl font-bold">
            Contact Swazthi Handlooms
          </h1>
          <p className="text-[#E9DDC9]/80">
            Ask about our sarees, bridal collections, or visiting our store in Tirur.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {contactLinks.map(({ icon: Icon, label, detail, href, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="rounded-2xl border border-[#C5A15A]/50 bg-[#2E0716] p-6 flex flex-col items-start gap-2 hover:border-[#E8D7A7] transition-colors"
            >
              <Icon className="w-5 h-5 text-[#C5A15A]" aria-hidden="true" />
              <span className="font-semibold text-[#E8D7A7]">{label}</span>
              <span className="text-sm text-[#E9DDC9]/80">{detail}</span>
            </a>
          ))}
        </div>

        <section className="grid overflow-hidden rounded-3xl border border-[#C5A15A]/50 bg-[#2E0716] sm:grid-cols-2">
          <div className="self-center space-y-4 p-6 sm:p-10">
            <h2 className="font-heading text-3xl font-bold">Visit our Tirur store</h2>
            <p className="text-[#E9DDC9]/80">{contact.address}</p>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C5A15A] px-5 py-3 font-semibold text-[#300C1B] hover:bg-[#E8D7A7] transition-colors"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Open in Google Maps
            </a>
          </div>
          <img
            src="/saree/contact-kasavu-full-length.jpg"
            alt="Full-length view of a cream Kerala kasavu saree with a gold border"
            className="block h-auto w-full self-center"
          />
        </section>
      </div>
    </div>
  );
}
