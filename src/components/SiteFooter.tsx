import React from "react";
import { Link } from "react-router-dom";
import { Instagram, MessageCircle, Phone, Mail, MapPin, ExternalLink } from "lucide-react";

const SiteFooter: React.FC = () => (
  <footer className="bg-black border-t border-yellow-400/20 text-gray-300">
    <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
      {/* Identity */}
      <div>
        <h3 className="font-ballet text-3xl gold-text-gradient mb-1">The Accredited</h3>
        <h3 className="font-ballet text-3xl gold-text-gradient mb-3">Talent Network</h3>
        <p className="text-sm text-gray-400 leading-relaxed">
          PCP Standard accredited photographers and videographers across Pakistan's
          Golden Triangle — Sialkot, Lahore, Islamabad and Rawalpindi — booked through
          one governed network desk.
        </p>
        <div className="mt-4 flex gap-3">
          <a aria-label="WhatsApp" href="https://wa.me/923275324081" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">
            <MessageCircle className="h-5 w-5" />
          </a>
          <a aria-label="Instagram" href="https://instagram.com/alveenasphotography" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">
            <Instagram className="h-5 w-5" />
          </a>
          <a aria-label="Phone" href="tel:+923275324081" className="text-yellow-400 hover:text-yellow-300">
            <Phone className="h-5 w-5" />
          </a>
        </div>
      </div>

      {/* The Network */}
      <div>
        <h4 className="text-yellow-400 font-playfair uppercase tracking-wider text-sm mb-3">The Network</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/talent" className="hover:text-yellow-400">Talent Directory</Link></li>
          <li><Link to="/ladies-only-crews" className="hover:text-yellow-400">Ladies-Only Crews</Link></li>
          <li><Link to="/institute" className="hover:text-yellow-400">The Institute</Link></li>
          <li><Link to="/join-guild" className="hover:text-yellow-400">Join the Guild</Link></li>
          <li>
            <a href="https://dignitas-events.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-yellow-400">
              Dignitas Atelier <ExternalLink className="h-3 w-3" />
            </a>
          </li>
          <li><Link to="/pcp-certification" className="hover:text-yellow-400">PCP Certification</Link></li>
        </ul>
      </div>

      {/* City Hubs */}
      <div>
        <h4 className="text-yellow-400 font-playfair uppercase tracking-wider text-sm mb-3">City Hubs</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/lahore-wedding-photographer" className="hover:text-yellow-400">Wedding Photographer Lahore</Link></li>
          <li><Link to="/islamabad-wedding-photographer" className="hover:text-yellow-400">Wedding Photographer Islamabad</Link></li>
          <li><Link to="/rawalpindi-wedding-photographer" className="hover:text-yellow-400">Wedding Photographer Rawalpindi</Link></li>
          <li><Link to="/family-photographer-lahore" className="hover:text-yellow-400">Family Photographer Lahore</Link></li>
          <li><Link to="/family-photographer-islamabad" className="hover:text-yellow-400">Family Photographer Islamabad</Link></li>
          <li><Link to="/real-estate-photography-islamabad" className="hover:text-yellow-400">Real Estate Islamabad</Link></li>
        </ul>
      </div>

      {/* The Guild Desk */}
      <div>
        <h4 className="text-yellow-400 font-playfair uppercase tracking-wider text-sm mb-3">The Guild Desk</h4>
        <p className="text-xs text-gray-500 leading-relaxed">
          DHA Phase 1–8 · Bahria Town · Gulberg · Model Town · Defence · Cantt · F-6 · F-7 · F-8 · F-10 · F-11 · Blue Area · Saidpur · Saddar · Lalkurti · Chaklala · Adyala · Royal Palm · Pearl Continental · Serena · Marriott
        </p>
        <div className="mt-4 flex items-start gap-2 text-xs text-gray-400">
          <MapPin className="h-4 w-4 text-yellow-400 mt-0.5" />
          <span>Punjab, Pakistan · Serving the Golden Triangle &amp; Sialkot</span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
          <Mail className="h-4 w-4 text-yellow-400" />
          <a href="mailto:hello@photo-studio.online" className="hover:text-yellow-400">hello@photo-studio.online</a>
        </div>
      </div>
    </div>

    {/* Governance terms */}
    <div className="border-t border-yellow-400/10 py-5 px-6">
      <p className="text-center text-xs text-gray-500 max-w-3xl mx-auto leading-relaxed">
        Deposits are held under central governance and released only on verified delivery.
        Every booking is delivered under the PCP Standard — audited equipment, dual-media
        recording, and association-backed accountability.
      </p>
      <p className="text-center text-xs text-gray-500 mt-3">
        © {new Date().getFullYear()} The Accredited Talent Network · photo-studio.online · All rights reserved.
      </p>
    </div>
  </footer>
);

export default SiteFooter;
