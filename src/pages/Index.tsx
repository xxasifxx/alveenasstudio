import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Camera,
  HardDrive,
  ShieldCheck,
  Users,
} from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { activeSuppliers, BADGE_LABELS, CRAFT_LABELS } from "@/data/suppliers";
import { featuredWork } from "@/data/work";
import { publishableQuotes } from "@/data/quoteRegistry";

const CITY_LINKS = [
  { path: "/lahore-wedding-photographer", city: "Lahore", label: "Heritage Havelis, DHA Estates & Grand Ballrooms" },
  { path: "/islamabad-wedding-photographer", city: "Islamabad", label: "Margalla Terraces, Diplomatic Protocol & Serenas" },
  { path: "/rawalpindi-wedding-photographer", city: "Rawalpindi", label: "Cantt Traditions, Officers' Messes & Family Lawns" },
];

const HOW_IT_WORKS = [
  {
    icon: CalendarCheck,
    title: "1. Locked Dates & Firm Price Floors",
    body: "Solo studios frequently take small deposits and swap themselves out when a higher-paying shaadi comes along. Our collective enforces verified rate floors and confirmed crew locks. The lead artist you book is the artist on your stage.",
  },
  {
    icon: HardDrive,
    title: "2. The Anti-Hostage Data Vault",
    body: "The greatest wedding photography nightmare isn't the shoot — it's waiting six months while a studio ghosts your calls. Original raw camera files are ingested into our central network vault immediately after wrap. Your footage is never trapped on an unbacked hard drive.",
  },
  {
    icon: ShieldCheck,
    title: "3. Protected Milestone Escrow",
    body: "Never hand over 100% upfront on a handshake. Funds are secured in clear milestones. Production fees clear when raw media hits the vault, and final balances release only when you review and approve your heirloom films and albums.",
  },
];

const Index: React.FC = () => {
  const suppliers = activeSuppliers();
  const workPreview = featuredWork().slice(0, 6);
  const quotes = publishableQuotes().slice(0, 3);

  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-900">
      <SEO
        title="Photo Studio Network | Pakistan's Premier Visual Studios"
        description="Book Pakistan's finest wedding studios and filmmakers. Guaranteed calendar locks, anti-hostage data vault, female photographers, and protected milestone escrow."
        canonical="/"
        keywords="wedding photographer Pakistan, luxury shaadi filmmakers, ladies only photographer Lahore, purdah wedding photography, photo studio network Sialkot, book wedding studio Islamabad"
        breadcrumbs={[{ name: "Home", path: "/" }]}
      />

      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center">
        <img
          src="/lovable-uploads/bride-red-bridal-closeup.jpg"
          alt="Traditional Pakistani bride in handcrafted red lehenga, captured by an accredited Photo Studio Network member"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />
        <div className="relative max-w-6xl mx-auto px-6 w-full py-32">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-yellow-300 mb-5">
              Photo Studio Network
            </p>
            <h1 className="font-playfair text-4xl md:text-6xl text-white leading-tight mb-6">
              Pakistan&rsquo;s finest visual storytellers. Backed by complete
              production security.
            </h1>
            <p className="text-white/85 text-lg md:text-xl mb-8 max-w-xl">
              Book verified studios and cinematic filmmakers across Pakistan. Your
              dates are locked, your team is fully equipped, and your investment is
              held in protected milestone escrow — released only as your finished
              films and albums are delivered into your hands.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/match">
                <Button className="bg-yellow-700 hover:bg-yellow-800 text-white h-12 px-8 text-base">
                  Match My Occasion <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/talent">
                <Button
                  variant="outline"
                  className="border-white/60 bg-black/60 text-white hover:bg-black/80 hover:text-white h-12 px-8 text-base"
                >
                  Explore the Collective
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-yellow-400" /> Protected Milestone Escrow
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HardDrive className="h-4 w-4 text-yellow-400" /> Anti-Hostage Ingest Vault
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-yellow-400" /> Dedicated Female Camera Operators
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Directory preview */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">The Collective</p>
            <h2 className="font-playfair text-3xl md:text-4xl">The Accredited Studios</h2>
          </div>
          <Link to="/talent" className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-yellow-800 hover:text-yellow-900">
            Explore All Studios <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suppliers.slice(0, 3).map((s) => (
            <Link key={s.slug} to={`/talent/${s.slug}`} className="group">
              <Card className="bg-white border-stone-200 overflow-hidden shadow-sm h-full group-hover:shadow-md transition-shadow">
                <div className="aspect-[4/3] overflow-hidden bg-stone-200">
                  <img
                    src={s.gallery[0]}
                    alt={`${s.name} — ${s.headline}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-playfair text-xl">{s.name}</h3>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${
                        s.badge === 'network-verified'
                          ? 'bg-green-50 text-green-800 border border-green-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      <BadgeCheck className="h-3 w-3" />
                      {BADGE_LABELS[s.badge]}
                    </span>
                  </div>
                  <p className="text-stone-600 text-sm mb-3">{s.headline}</p>
                  <p className="text-xs text-stone-500">
                    {s.homeCity} · {s.crafts.map((c) => CRAFT_LABELS[c]).slice(0, 2).join(' · ')}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <Link to="/talent" className="sm:hidden inline-flex items-center gap-1 text-sm font-medium text-yellow-800 mt-6">
          Explore All Studios <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Work preview */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">The Visual Archive</p>
              <h2 className="font-playfair text-3xl md:text-4xl">Crafted for Generations</h2>
            </div>
            <Link to="/work" className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-yellow-800 hover:text-yellow-900">
              View Complete Archive <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {workPreview.map((w) => (
              <Link key={w.id} to="/work" className="group relative overflow-hidden rounded-lg bg-stone-200">
                <img
                  src={w.src}
                  alt={w.title}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-8">
                  <p className="text-white text-sm font-medium">{w.title}</p>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/work" className="sm:hidden inline-flex items-center gap-1 text-sm font-medium text-yellow-800 mt-6">
            View Complete Archive <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* The three structural guarantees */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3 text-center">The Collective Standard</p>
        <h2 className="font-playfair text-3xl md:text-4xl text-center mb-12">
          Three structural guarantees. Zero compromise on your day.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS.map((s, i) => (
            <Card key={s.title} className="bg-white border-stone-200 shadow-sm">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center justify-center h-11 w-11 rounded-full bg-yellow-50 border border-yellow-200">
                    <s.icon className="h-5 w-5 text-yellow-700" />
                  </span>
                  <span className="font-playfair text-3xl text-stone-300">{i + 1}</span>
                </div>
                <h3 className="font-playfair text-xl mb-2">{s.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{s.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/match">
            <Button className="bg-yellow-700 hover:bg-yellow-800 text-white h-12 px-8 text-base">
              Match My Occasion <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Regional city desks */}
      <section className="bg-white border-y border-stone-200 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">Regional Production Desks</p>
          <h2 className="font-playfair text-3xl mb-8">Active Desks Across Pakistan</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CITY_LINKS.map((c) => (
              <Link
                key={c.path}
                to={c.path}
                className="group flex items-center justify-between bg-[#faf9f7] border border-stone-200 rounded-lg px-5 py-4 hover:border-yellow-700 transition-colors"
              >
                <div>
                  <p className="font-playfair text-lg text-stone-900">{c.city}</p>
                  <p className="text-xs text-stone-500">{c.label}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-stone-400 group-hover:text-yellow-700 group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>
          <p className="text-sm text-stone-500 mt-6">
            The collective mobilizes complete production crews across Pakistan —
            including our founding hub in Sialkot, Gujranwala, Faisalabad, Multan,
            and Karachi.{" "}
            <Link to="/match" className="text-yellow-800 font-medium hover:underline">
              Connect with Your Regional Desk →
            </Link>
          </p>
        </div>
      </section>

      {/* Quote strip — G7/R-11: renders only when consent + evidence are on file */}
      {quotes.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-20">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3 text-center">Client Proof</p>
          <h2 className="font-playfair text-3xl md:text-4xl text-center mb-12">
            Captured with Reverence &amp; Complete Discretion.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quotes.map((q) => (
              <Card key={q.id} className="bg-white border-stone-200 shadow-sm">
                <CardContent className="p-8 flex flex-col h-full">
                  <p className="font-playfair text-lg leading-relaxed text-stone-800 mb-6">
                    &ldquo;{q.quote}&rdquo;
                  </p>
                  <p className="mt-auto text-xs text-stone-500 uppercase tracking-wide">{q.attribution}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Founding charter */}
      <section className="bg-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="overflow-hidden rounded-lg">
            <img
              src="/lovable-uploads/bride-traditional-jewelry.jpg"
              alt="Traditional bridal portrait photographed with complete modesty by a female photographer"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-yellow-400 mb-4">The Founding Charter</p>
            <h2 className="font-playfair text-3xl md:text-4xl mb-6 leading-snug">
              Purdah &amp; Discretion, Without Compromise.
            </h2>
            <p className="text-white/70 leading-relaxed mb-4">
              Founded in collaboration with the Women&rsquo;s Wing of the All
              Sialkot Movie &amp; Photographer Association, our network fields
              dedicated female photographers for ladies-only functions.
            </p>
            <p className="text-white/70 leading-relaxed mb-8">
              Female shooters manage the ladies&rsquo; hall with advance
              coordination before the rasmaat, your celebration is never
              published online, and your films and albums are delivered straight
              into your family&rsquo;s hands.
            </p>
            <Link
              to="/talent/alveena"
              className="inline-flex items-center gap-2 text-yellow-400 font-medium hover:text-yellow-300"
            >
              <Camera className="h-4 w-4" /> Meet Founding Member Alveena Asif <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Index;
