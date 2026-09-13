import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  MessageCircle,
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
import { SLA_RESPONSE_WINDOW_HOURS } from "@/config/deskConfig";

const CITY_LINKS = [
  { path: "/lahore-wedding-photographer", city: "Lahore", label: "Wedding photographers in Lahore" },
  { path: "/islamabad-wedding-photographer", city: "Islamabad", label: "Wedding photographers in Islamabad" },
  { path: "/rawalpindi-wedding-photographer", city: "Rawalpindi", label: "Wedding photographers in Rawalpindi" },
];

const HOW_IT_WORKS = [
  {
    icon: MessageCircle,
    title: "Tell the desk",
    body: "Two minutes on WhatsApp — your city, occasion and dates. A person reads every request.",
  },
  {
    icon: Users,
    title: "Get matched",
    body: `The desk replies within ${SLA_RESPONSE_WINDOW_HOURS} hours during business hours with verified photographers who fit your occasion and city.`,
  },
  {
    icon: ShieldCheck,
    title: "Book with confidence",
    body: "Your deposit is held by the network and released to your photographer only when the work is delivered.",
  },
];

const Index: React.FC = () => {
  const suppliers = activeSuppliers();
  const workPreview = featuredWork().slice(0, 6);
  const quotes = publishableQuotes().slice(0, 3);

  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-900">
      <SEO
        title="Photo Studio Network | Verified Photographers in Pakistan"
        description={`Verified wedding photographers, filmmakers and portrait artists across Pakistan. One desk, real people, replies within ${SLA_RESPONSE_WINDOW_HOURS} hours during business hours — deposit held until delivery.`}
        canonical="/"
        keywords="verified photographer Pakistan, wedding photographer Sialkot, ladies only photographer, photographer network Lahore Islamabad, book filmmaker Pakistan"
        breadcrumbs={[{ name: "Home", path: "/" }]}
      />

      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center">
        <img
          src="/lovable-uploads/bride-red-bridal-closeup.jpg"
          alt="Bride in red photographed by a Photo Studio Network member"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />
        <div className="relative max-w-6xl mx-auto px-6 w-full py-32">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-yellow-300 mb-5">
              Photo Studio Network
            </p>
            <h1 className="font-playfair text-4xl md:text-6xl text-white leading-tight mb-6">
              Verified photographers and filmmakers across Pakistan.
            </h1>
            <p className="text-white/85 text-lg md:text-xl mb-8 max-w-xl">
              One desk, real people — first reply within {SLA_RESPONSE_WINDOW_HOURS} hours
              during business hours. Book through the network and your deposit is held by
              us — released to your photographer only on delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/match">
                <Button className="bg-yellow-700 hover:bg-yellow-800 text-white h-12 px-8 text-base">
                  Get matched <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/talent">
                <Button
                  variant="outline"
                  className="border-white/60 bg-black/60 text-white hover:bg-black/80 hover:text-white h-12 px-8 text-base"
                >
                  Browse the network
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-yellow-400" /> Verified suppliers
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-yellow-400" /> Deposit held until delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="h-4 w-4 text-yellow-400" /> {`Reply within ${SLA_RESPONSE_WINDOW_HOURS}h in business hours`}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Directory preview */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">The network</p>
            <h2 className="font-playfair text-3xl md:text-4xl">Accredited photographers &amp; filmmakers</h2>
          </div>
          <Link to="/talent" className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-yellow-800 hover:text-yellow-900">
            See the full network <ArrowRight className="h-4 w-4" />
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
          See the full network <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Work preview */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">Recent work</p>
              <h2 className="font-playfair text-3xl md:text-4xl">Credited, always</h2>
            </div>
            <Link to="/work" className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-yellow-800 hover:text-yellow-900">
              All work <ArrowRight className="h-4 w-4" />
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
            All work <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3 text-center">How booking works</p>
        <h2 className="font-playfair text-3xl md:text-4xl text-center mb-12">
          A desk that answers, and holds your deposit.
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
              Start — two minutes <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Cities */}
      <section className="bg-white border-y border-stone-200 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">Where we work</p>
          <h2 className="font-playfair text-3xl mb-8">City desks</h2>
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
            The network works across Pakistan — Sialkot, Gujranwala, Faisalabad, Multan, Karachi and beyond.{" "}
            <Link to="/match" className="text-yellow-800 font-medium hover:underline">
              Start with your city →
            </Link>
          </p>
        </div>
      </section>

      {/* Quote strip — G7/R-11: renders only when consent + evidence are on file */}
      {quotes.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-20">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3 text-center">In their words</p>
          <h2 className="font-playfair text-3xl md:text-4xl text-center mb-12">
            Families who trusted the network.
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

      {/* Founding note */}
      <section className="bg-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="overflow-hidden rounded-lg">
            <img
              src="/lovable-uploads/bride-traditional-jewelry.jpg"
              alt="Bridal portrait in traditional jewellery"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-yellow-400 mb-4">The founding</p>
            <h2 className="font-playfair text-3xl md:text-4xl mb-6 leading-snug">
              Founded with the Women&rsquo;s Wing of the All Sialkot Movie &amp; Photographer Association.
            </h2>
            <p className="text-white/70 leading-relaxed mb-4">
              Many of the photographers families already trust are women working
              ladies-only occasions. The network gives them a desk that answers the
              phone, holds deposits honestly, and pays on delivery.
            </p>
            <p className="text-white/70 leading-relaxed mb-8">
              Our founding member is Alveena Asif, President-designate of the Women&rsquo;s Wing.
            </p>
            <Link
              to="/talent/alveena"
              className="inline-flex items-center gap-2 text-yellow-400 font-medium hover:text-yellow-300"
            >
              <Camera className="h-4 w-4" /> Meet Alveena <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Index;
