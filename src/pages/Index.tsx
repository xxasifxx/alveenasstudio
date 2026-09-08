import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import HeroPortfolioTeaser from '@/components/HeroPortfolioTeaser';
import PackageBuilder from '@/components/PackageBuilder';
import EnhancedContactSection from '@/components/EnhancedContactSection';
import FloatingContactButton from '@/components/FloatingContactButton';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import TrustStrip from '@/components/TrustStrip';
import CategoryTiles from '@/components/CategoryTiles';
import StandardTiers from '@/components/StandardTiers';
import TalentGrid from '@/components/talent/TalentGrid';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Search,
  GraduationCap,
  Heart,
  UserPlus,
  ArrowRight,
} from 'lucide-react';
import {
  TALENT_ROSTER,
  SERVICE_CITIES,
  CITY_LABELS,
  TALENT_CATEGORIES,
  CATEGORY_LABELS,
} from '@/data/talentRoster';

interface PackageSelection {
  eventType: string;
  tier: string;
  days: number;
  services: string[];
  estimatedPrice: number;
  originalPrice?: number;
  discount?: {
    type: string;
    percentage: number;
    savings: number;
  };
  priceRange: { min: number; max: number };
}

const Index = () => {
  const [selectedPackage, setSelectedPackage] = useState<PackageSelection | undefined>();
  const [showContactForm, setShowContactForm] = useState(false);

  // Hero choosers — compile straight into /talent query params.
  const [heroCity, setHeroCity] = useState('any');
  const [heroDiscipline, setHeroDiscipline] = useState('any');
  const [heroCrew, setHeroCrew] = useState('any');
  const navigate = useNavigate();

  const handleFindCrews = () => {
    const params = new URLSearchParams();
    if (heroCity !== 'any') params.set('city', heroCity);
    if (heroDiscipline !== 'any') params.set('category', heroDiscipline);
    if (heroCrew === 'all-female') params.set('allFemale', 'true');
    const qs = params.toString();
    navigate(qs ? `/talent?${qs}` : '/talent');
  };

  const handlePackageSelect = (packageData: PackageSelection) => {
    setSelectedPackage(packageData);
  };

  const handleConsultationRequest = () => {
    setShowContactForm(true);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 300);
  };

  const handleContactClick = () => {
    if (selectedPackage) {
      handleConsultationRequest();
    } else {
      setShowContactForm(true);
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title="The Accredited Talent Network — PCP Standard Photography & Film | Photo Studio"
        description="The public home of the PCP Standard: accredited photographers and videographers across Sialkot, Lahore, Islamabad & Rawalpindi. Ladies-only crews, audited gear, deposits held under central governance."
        canonical="/"
        keywords="accredited photographer Pakistan, PCP Standard, ladies only wedding photographer, videographer Sialkot, governed booking deposit, all female camera crew Lahore, wedding photographer Islamabad, certified drone operator Rawalpindi"
      />
      <FloatingContactButton onContactClick={handleContactClick} />

      {/* Institutional hero — three choosers compiling a /talent deep link */}
      <section className="relative overflow-hidden border-b border-yellow-400/10 bg-black">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(250,204,21,0.08),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="relative container mx-auto px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
              The Accredited Talent Network
            </p>
            <h1 className="mt-5 font-playfair text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Accredited crews.{' '}
              <span className="gold-text-gradient">Governed bookings.</span> Verified delivery.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
              The public home of the PCP Standard — an audited roster of photographers and
              videographers across the Golden Triangle, booked through a desk where deposits are
              held under central governance and released on verified delivery.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl rounded-xl border border-yellow-400/20 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8">
            <p className="text-center text-sm font-medium text-gray-300">
              Tell us what you're producing — we'll take you straight to the accredited crews.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="hero-city"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-400"
                >
                  Where
                </label>
                <Select value={heroCity} onValueChange={setHeroCity}>
                  <SelectTrigger id="hero-city" className="h-12 w-full border-yellow-400/25 bg-black text-white">
                    <SelectValue placeholder="Any city" />
                  </SelectTrigger>
                  <SelectContent className="border-yellow-400/25 bg-gray-900 text-white">
                    <SelectItem value="any">Any city</SelectItem>
                    {SERVICE_CITIES.map((city) => (
                      <SelectItem key={city} value={city}>
                        {CITY_LABELS[city]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label
                  htmlFor="hero-discipline"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-400"
                >
                  Production
                </label>
                <Select value={heroDiscipline} onValueChange={setHeroDiscipline}>
                  <SelectTrigger
                    id="hero-discipline"
                    className="h-12 w-full border-yellow-400/25 bg-black text-white"
                  >
                    <SelectValue placeholder="Any discipline" />
                  </SelectTrigger>
                  <SelectContent className="border-yellow-400/25 bg-gray-900 text-white">
                    <SelectItem value="any">Any discipline</SelectItem>
                    {TALENT_CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>
                        {CATEGORY_LABELS[category]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label
                  htmlFor="hero-crew"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-400"
                >
                  Crew
                </label>
                <Select value={heroCrew} onValueChange={setHeroCrew}>
                  <SelectTrigger id="hero-crew" className="h-12 w-full border-yellow-400/25 bg-black text-white">
                    <SelectValue placeholder="Any accredited crew" />
                  </SelectTrigger>
                  <SelectContent className="border-yellow-400/25 bg-gray-900 text-white">
                    <SelectItem value="any">Any accredited crew</SelectItem>
                    <SelectItem value="all-female">All-female crew (Women's Wing)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-6 text-center">
              <Button
                onClick={handleFindCrews}
                size="lg"
                className="bg-yellow-400 px-8 py-4 text-base font-semibold text-black hover:bg-yellow-300"
              >
                <Search className="mr-2 h-5 w-5" />
                Find accredited crews
              </Button>
              <p className="mt-3 text-xs text-gray-500">
                Prefer to talk first?{' '}
                <Link to="/talent" className="text-yellow-400 underline-offset-2 hover:underline">
                  Browse the full directory
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Governance guarantees */}
      <TrustStrip />

      {/* Portfolio teaser — instant visual proof */}
      <HeroPortfolioTeaser />

      {/* Disciplines */}
      <CategoryTiles />

      {/* Roster preview */}
      <section aria-label="Accredited roster preview" className="border-y border-yellow-400/10 bg-white/[0.02]">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
              The Roster
            </p>
            <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">
              Who you can book today
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              A live view of the accredited directory. Where the roster is thin, it says so — the
              guild reviews applications continuously.
            </p>
          </div>
          <TalentGrid profiles={TALENT_ROSTER} className="mt-10" />
          <div className="mt-8 text-center">
            <Button asChild variant="outline" className="border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10">
              <Link to="/talent">
                Open the full talent directory
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Accreditation tiers */}
      <StandardTiers />

      {/* City quick-links — keyword-rich internal linking */}
      <section aria-label="Service areas" className="bg-black border-y border-yellow-400/10 py-10 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-yellow-400/80 text-xs uppercase tracking-widest font-playfair mb-3">Now booking</p>
          <h2 className="font-playfair text-2xl md:text-3xl text-white mb-6">
            Accredited coverage across the Golden Triangle
          </h2>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <Link to="/lahore-wedding-photographer" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Wedding Photographer · Lahore
            </Link>
            <Link to="/islamabad-wedding-photographer" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Wedding Photographer · Islamabad
            </Link>
            <Link to="/rawalpindi-wedding-photographer" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Wedding Photographer · Rawalpindi
            </Link>
            <Link to="/family-photographer-lahore" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Family Portraits · Lahore
            </Link>
            <Link to="/family-photographer-islamabad" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Family Portraits · Islamabad
            </Link>
            <Link to="/real-estate-photography-islamabad" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Real Estate · Islamabad
            </Link>
          </div>
        </div>
      </section>

      {/* Production Brief — price the production before enquiring */}
      <section id="packages" className="py-16 px-4 md:px-8 bg-gradient-to-b from-black to-black/95">
        <div className="max-w-6xl mx-auto">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
              Production Brief
            </p>
            <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">
              Price your production before you enquire
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Compile a Production Brief — event, tier, coverage days, and add-ons — and the desk
              receives a structured, comparable brief instead of a vague enquiry.
            </p>
          </div>
          <PackageBuilder
            audience="general"
            context={{ sourcePath: '/' }}
            onPackageSelect={handlePackageSelect}
          />
        </div>
      </section>

      {/* Gentle CTA after package selection */}
      {selectedPackage && !showContactForm && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12 px-4"
        >
          <div className="max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-playfair text-foreground mb-4">
              Ready to hand your brief to the desk?
            </h3>
            <p className="text-muted-foreground mb-6">
              Share this brief with your family, and when you're ready,
              we'll match it against the accredited roster.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleConsultationRequest}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Schedule Consultation
            </Button>
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-primary"
              onClick={() => window.print()}
            >
              Save This Brief
            </Button>
          </div>
        </motion.section>
      )}

      {/* The institution — three doors */}
      <section aria-label="The institution" className="border-t border-yellow-400/10 bg-white/[0.02]">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
              More Than a Studio
            </p>
            <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">
              The institution behind the roster
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Link
              to="/institute"
              className="group rounded-lg border border-yellow-400/15 bg-black p-6 transition-colors hover:border-yellow-400/40"
            >
              <GraduationCap className="h-6 w-6 text-yellow-400" aria-hidden="true" />
              <h3 className="mt-4 font-playfair text-xl font-semibold text-white">The Institute</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                The PCP Standard framework, the Sialkot Apprenticeship Program, and the masterclass
                calendar.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-400">
                Read the standard
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
            <Link
              to="/ladies-only-crews"
              className="group rounded-lg border border-rose-400/25 bg-rose-400/[0.04] p-6 transition-colors hover:border-rose-300/50"
            >
              <Heart className="h-6 w-6 text-rose-300" aria-hidden="true" />
              <h3 className="mt-4 font-playfair text-xl font-semibold text-white">Ladies-Only Crews</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                All-female crews under the Women's Wing safe-booking protocol — remote-first,
                privacy-default.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-300">
                See the protocol
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
            <Link
              to="/join-guild"
              className="group rounded-lg border border-yellow-400/15 bg-black p-6 transition-colors hover:border-yellow-400/40"
            >
              <UserPlus className="h-6 w-6 text-yellow-400" aria-hidden="true" />
              <h3 className="mt-4 font-playfair text-xl font-semibold text-white">Join the Guild</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                Camera audit, certification, and listing in the public directory. Applications
                reviewed within 5 business days.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-400">
                Apply to the guild
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      {showContactForm && (
        <div id="contact">
          <EnhancedContactSection
            audience="general"
            clientType="wedding"
            packageSelection={selectedPackage}
          />
        </div>
      )}

      <SiteFooter />
    </div>
  );
};

export default Index;
