import React from "react";
import { Link } from "react-router-dom";
import { Instagram, MessageCircle, Phone, Mail, MapPin } from "lucide-react";

const SiteFooter: React.FC = () => (
  <footer className="bg-black border-t border-yellow-400/20 text-gray-300">
    <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
      <div>
        <h3 className="font-ballet text-3xl gold-text-gradient mb-3">Photo Studio</h3>
        <p className="text-sm text-gray-400 leading-relaxed">
          Wedding, family and real estate photography across Pakistan's Golden Triangle — Lahore, Islamabad and Rawalpindi.
        </p>
        <div className="mt-4 flex gap-3">
          <a aria-label="WhatsApp" href="https://wa.me/923460346072" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">
            <MessageCircle className="h-5 w-5" />
          </a>
          <a aria-label="Instagram" href="https://instagram.com/alveenasphotography" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">
            <Instagram className="h-5 w-5" />
          </a>
          <a aria-label="Phone" href="tel:+923460346072" className="text-yellow-400 hover:text-yellow-300">
            <Phone className="h-5 w-5" />
          </a>
        </div>
      </div>

      <div>
        <h4 className="text-yellow-400 font-playfair uppercase tracking-wider text-sm mb-3">Wedding Photography</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/lahore-wedding-photographer" className="hover:text-yellow-400">Wedding Photographer Lahore</Link></li>
          <li><Link to="/islamabad-wedding-photographer" className="hover:text-yellow-400">Wedding Photographer Islamabad</Link></li>
          <li><Link to="/rawalpindi-wedding-photographer" className="hover:text-yellow-400">Wedding Photographer Rawalpindi</Link></li>
          <li><Link to="/ladies-only-events" className="hover:text-yellow-400">Ladies-Only Events</Link></li>
          <li><Link to="/platinum-wedding-fit" className="hover:text-yellow-400">Platinum Wedding</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-yellow-400 font-playfair uppercase tracking-wider text-sm mb-3">Family & Commercial</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/family-photographer-lahore" className="hover:text-yellow-400">Family Photographer Lahore</Link></li>
          <li><Link to="/family-photographer-islamabad" className="hover:text-yellow-400">Family Photographer Islamabad</Link></li>
          <li><Link to="/real-estate-photography-islamabad" className="hover:text-yellow-400">Real Estate Islamabad</Link></li>
          <li><Link to="/property-marketing-partnership" className="hover:text-yellow-400">Real Estate Lahore</Link></li>
          <li><Link to="/atelier" className="hover:text-yellow-400">The Atelier</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-yellow-400 font-playfair uppercase tracking-wider text-sm mb-3">Areas We Serve</h4>
        <p className="text-xs text-gray-500 leading-relaxed">
          DHA Phase 1–8 · Bahria Town · Gulberg · Model Town · Defence · Cantt · F-6 · F-7 · F-8 · F-10 · F-11 · Blue Area · Saidpur · Saddar · Lalkurti · Chaklala · Adyala · Royal Palm · Pearl Continental · Serena · Marriott
        </p>
        <div className="mt-4 flex items-start gap-2 text-xs text-gray-400">
          <MapPin className="h-4 w-4 text-yellow-400 mt-0.5" />
          <span>Punjab, Pakistan · Available across the Golden Triangle</span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
          <Mail className="h-4 w-4 text-yellow-400" />
          <a href="mailto:hello@photo-studio.online" className="hover:text-yellow-400">hello@photo-studio.online</a>
        </div>
      </div>
    </div>

    <div className="border-t border-yellow-400/10 py-5 text-center text-xs text-gray-500">
      © {new Date().getFullYear()} Photo Studio · photo-studio.online · All rights reserved.
    </div>
  </footer>
);

export default SiteFooter;