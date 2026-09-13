import React from "react";
import { Link } from "react-router-dom";
import { Aperture, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { buildWhatsAppHref, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/whatsapp";

/** Minimal two-line footer: wordmark + phone/WhatsApp only. */
const SiteFooter: React.FC = () => (
  <footer className="bg-white border-t border-stone-200 text-stone-600">
    <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <Link to="/" className="flex items-center gap-2 text-stone-900">
        <Aperture className="h-5 w-5 text-yellow-700" />
        <span className="font-playfair text-lg">
          Photo Studio <span className="text-yellow-700">Network</span>
        </span>
      </Link>
      <div className="flex items-center gap-5 text-sm">
        <Link
          to="/trust"
          className="inline-flex items-center gap-1.5 hover:text-yellow-800"
        >
          <ShieldCheck className="h-4 w-4 text-yellow-700" />
          Trust
        </Link>
        <a
          href={buildWhatsAppHref("Hello — I'd like to ask about booking through the Photo Studio Network.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 hover:text-yellow-800"
        >
          <MessageCircle className="h-4 w-4 text-yellow-700" />
          WhatsApp {WHATSAPP_DISPLAY}
        </a>
        <a href={`tel:+${WHATSAPP_NUMBER}`} className="inline-flex items-center gap-1.5 hover:text-yellow-800">
          <Phone className="h-4 w-4 text-yellow-700" />
          Call
        </a>
      </div>
    </div>
    <div className="border-t border-stone-100 py-3">
      <p className="text-center text-xs text-stone-500">
        © {new Date().getFullYear()} Photo Studio Network · photo-studio.online · Deposits held by the network, released on delivery.
      </p>
    </div>
  </footer>
);

export default SiteFooter;
