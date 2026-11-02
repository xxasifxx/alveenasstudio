import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import HeroShowroom from "@/components/home/HeroShowroom";
import DirectoryStrip from "@/components/home/DirectoryStrip";
import StudioSuite from "@/components/home/StudioSuite";
import LedgerItem from "@/components/home/LedgerItem";
import IntakeBar from "@/components/home/IntakeBar";
import { spotlightStudios } from "@/data/suppliers";
import { lookupVisitorCity, nearbyCities } from "@/lib/visitorCity";
import { buildWhatsAppHref } from "@/lib/whatsapp";
import { copy } from "@/i18n";
import { DIGNITAS_EVENTS_URL, DIGNITAS_EVENTS_LABEL } from "@/lib/consortium";


/** Plain-language reasons to book through the desk rather than a cheap ad. */
const T = copy({
  en: {
    seoTitle: "Photo Studio Network | Accredited Wedding Studios Across Pakistan",
    seoDesc:
      "Browse accredited Pakistani wedding studios, open their albums, and book dates through a desk that holds your deposit until delivery.",
    seoKeywords:
      "wedding photographer Pakistan, accredited wedding studios, ladies only photographer Lahore, women only wedding photography, photo studio network Sialkot, book wedding studio Islamabad",
    home: "Home",
    founderPre: "Founded by ",
    founderName: "Alveena Asif",
    founderPost:
      ", President of the Women\u2019s Wing of the All Sialkot Photography and Movie Association. Every studio listed here is accredited by the network.",
    featuredEyebrow: "Featured this month",
    featuredH2: "Studios the desk is putting forward right now.",
    featuredSub: "Chosen from the directory on delivery record and client feedback.",
    protectionsH2: "What you get that a cheap advert cannot give you.",
    protections: [
      {
        title: "Someone always turns up",
        claim: "If your photographer falls ill, another accredited crew takes the date.",
        detail:
          "Every accredited studio is part of the same roster. If a shooter cannot make your day, the desk sends a crew of the same standard at the agreed price. You are not left calling around the night before.",
        to: "/trust",
        linkLabel: "How cover works",
      },
      {
        title: "Spare cameras on hand",
        claim: "The network keeps backup bodies and lights ready for member crews.",
        detail:
          "Gear fails. Shared equipment is held centrally and can reach a hall the same day, so a dead camera or a blown light does not end your coverage.",
        to: "/trust",
        linkLabel: "What the network holds",
      },
      {
        title: "Your date for delivery, in writing",
        claim: "Photos and film land when promised, and we chase the edit.",
        detail:
          "Delivery dates go on the booking, not in a chat. If editing runs slow, the desk follows it up for you and the shared editing bench can take the work on.",
        to: "/trust",
        linkLabel: "Delivery terms",
      },
      {
        title: "The price you agreed",
        claim: "No new charges on the day, and no fee to get your own files.",
        detail:
          "Coverage, crew and deliverables are written down before you pay. Studios cannot add charges mid-event, and your raw files are yours without an extra invoice.",
        to: "/pricing",
        linkLabel: "See the rate card",
      },
      {
        title: "Female crews, strict privacy",
        claim: "Women-only teams for segregated halls, and nothing posted online.",
        detail:
          "Ask for a female crew and you get one. Nothing from your event is published anywhere unless your family asks us to.",
        to: "/ladies-only-crews",
        linkLabel: "Female crews",
      },
      {
        title: "Your deposit sits with us",
        claim: "Money moves to the studio as the work is delivered.",
        detail:
          "You pay the desk, not a stranger\u2019s account. Funds are released against delivery, which is why booking through us is safer than paying a studio up front.",
        to: "/trust",
        linkLabel: "Deposit terms",
      },
      {
        title: "Your film, kept for good",
        claim: "Vaulted permanently — and old family tapes and DVDs digitized.",
        detail:
          "A freelancer hands you a Drive link that expires in 30 days. The desk vaults your event film and photos permanently, and can digitize the family's old tapes and DVDs into the same archive.",
        to: "/trust",
        linkLabel: "The Heritage Vault",
      },
    ],
    vaultEyebrow: "The Heritage Vault",
    vaultH2: "Your film does not expire with a download link.",
    vaultBody:
      "Your event film and photographs are kept permanently — beyond a temporary transfer link — and the family's old tapes and DVDs can be digitized into the same archive.",
    vaultLink: "How the vault works",
    bridgeH2: "One desk for the whole event.",
    bridgeBody:
      "Venues, decor, catering and hospitality can run through the desk too. Tell the desk what you're planning and it coordinates the lot.",
    bridgeCta: "Tell the desk about my event",
  },
  ur: {
    seoTitle: "Photo Studio Network | پاکستان بھر کے منظور شدہ ویڈنگ سٹوڈیو",
    seoDesc:
      "منظور شدہ پاکستانی ویڈنگ سٹوڈیو دیکھیں، ان کے البم کھولیں، اور تاریخ ایسے ڈیسک کے ذریعے بک کریں جو ڈیلیوری تک آپ کا ایڈوانس اپنے پاس رکھتا ہے۔",
    seoKeywords:
      "شادی فوٹوگرافر لاہور، ویڈنگ فوٹوگرافر پاکستان، خواتین فوٹوگرافر، لیڈیز فوٹوگرافر سیالکوٹ، مہندی فوٹوگرافی، بارات ویڈیو، ولیمہ فوٹوگرافر اسلام آباد",
    home: "ہوم",
    founderPre: "نیٹ ورک کی بانی ",
    founderName: "الوینہ آصف",
    founderPost:
      " ہیں، جو آل سیالکوٹ فوٹوگرافی اینڈ مووی ایسوسی ایشن کے ویمن ونگ کی صدر ہیں۔ یہاں موجود ہر سٹوڈیو نیٹ ورک سے منظور شدہ ہے۔",
    featuredEyebrow: "اس مہینے نمایاں",
    featuredH2: "وہ سٹوڈیو جنہیں ڈیسک اس وقت آگے رکھ رہا ہے۔",
    featuredSub: "ڈیلیوری کے ریکارڈ اور کلائنٹس کی رائے دیکھ کر ڈائریکٹری سے چنے گئے۔",
    protectionsH2: "وہ چیزیں جو ایک سستا اشتہار آپ کو نہیں دے سکتا۔",
    protections: [
      {
        title: "کوئی نہ کوئی ضرور پہنچے گا",
        claim: "اگر آپ کا فوٹوگرافر بیمار ہو جائے تو نیٹ ورک کی دوسری منظور شدہ ٹیم وہ تاریخ سنبھال لیتی ہے۔",
        detail:
          "ہر منظور شدہ سٹوڈیو ایک ہی روسٹر کا حصہ ہے۔ اگر کوئی فوٹوگرافر آپ کے دن نہ آ سکے تو ڈیسک اسی معیار کی ٹیم طے شدہ ریٹ پر بھیجتا ہے۔ شادی سے ایک رات پہلے آپ کو ادھر ادھر فون نہیں کرنے پڑتے۔",
        to: "/trust",
        linkLabel: "بیک اپ کیسے کام کرتا ہے",
      },
      {
        title: "اضافی کیمرے ہر وقت تیار",
        claim: "نیٹ ورک ممبر ٹیموں کے لیے بیک اپ کیمرے اور لائٹس تیار رکھتا ہے۔",
        detail:
          "سامان خراب ہو جاتا ہے۔ مشترکہ سامان ایک جگہ رکھا جاتا ہے اور اسی دن ہال تک پہنچ سکتا ہے، اس لیے ایک کیمرہ یا لائٹ خراب ہونے سے آپ کی کوریج نہیں رکتی۔",
        to: "/trust",
        linkLabel: "نیٹ ورک کے پاس کیا کیا ہے",
      },
      {
        title: "ڈیلیوری کی تاریخ لکھ کر",
        claim: "تصویریں اور ویڈیو وعدے کے دن ملتی ہیں، اور ایڈیٹنگ کے پیچھے ہم لگے رہتے ہیں۔",
        detail:
          "ڈیلیوری کی تاریخ بکنگ پر لکھی جاتی ہے، صرف چیٹ میں نہیں۔ اگر ایڈیٹنگ میں دیر ہو تو ڈیسک آپ کی طرف سے پیچھا کرتا ہے، اور ضرورت پڑے تو نیٹ ورک کی ایڈیٹنگ ٹیم کام سنبھال لیتی ہے۔",
        to: "/trust",
        linkLabel: "ڈیلیوری کی شرائط",
      },
      {
        title: "جو ریٹ طے ہوا، وہی",
        claim: "شادی والے دن کوئی نیا خرچہ نہیں، اور اپنی فائلیں لینے کی کوئی فیس نہیں۔",
        detail:
          "کوریج، ٹیم اور ڈیلیوری کی تفصیل پیمنٹ سے پہلے لکھی جاتی ہے۔ سٹوڈیو تقریب کے دوران چارجز نہیں بڑھا سکتے، اور آپ کی را فائلیں آپ کی ہیں، ان کا الگ بل نہیں بنتا۔",
        to: "/pricing",
        linkLabel: "ریٹ کارڈ دیکھیں",
      },
      {
        title: "خواتین کی ٹیم، پوری پرائیویسی",
        claim: "الگ ہال کے لیے صرف خواتین کی ٹیم، اور کچھ بھی آن لائن پوسٹ نہیں ہوتا۔",
        detail:
          "خواتین کی ٹیم مانگیں تو خواتین کی ٹیم ہی آئے گی۔ آپ کی تقریب کی کوئی تصویر کہیں شیئر نہیں ہوتی جب تک آپ کی فیملی خود نہ کہے۔",
        to: "/ladies-only-crews",
        linkLabel: "خواتین کی ٹیم",
      },
      {
        title: "آپ کا ایڈوانس ہمارے پاس",
        claim: "پیسے سٹوڈیو کو اسی حساب سے جاتے ہیں جیسے جیسے کام ڈیلیور ہوتا ہے۔",
        detail:
          "آپ پیمنٹ ڈیسک کو کرتے ہیں، کسی انجان اکاؤنٹ میں نہیں۔ رقم ڈیلیوری کے حساب سے آگے جاتی ہے، اسی لیے ہمارے ذریعے بکنگ سٹوڈیو کو پہلے سے پیسے دینے سے زیادہ محفوظ ہے۔",
        to: "/trust",
        linkLabel: "ایڈوانس کی شرائط",
      },
      {
        title: "آپ کی فلم، ہمیشہ کے لیے محفوظ",
        claim: "فلم اور تصویریں مستقل والٹ میں — پرانی ٹیپیں اور DVDs بھی ڈیجیٹل۔",
        detail:
          "فری لانسر 30 دن والا ڈرائیو لنک دیتا ہے۔ ڈیسک آپ کی تقریب کی فلم اور تصویریں مستقل محفوظ رکھتا ہے، اور فیملی کی پرانی ٹیپیں اور DVDs بھی اسی آرکائیو میں ڈیجیٹل کر سکتا ہے۔",
        to: "/trust",
        linkLabel: "ہیریٹیج والٹ",
      },
    ],
    vaultEyebrow: "ہیریٹیج والٹ",
    vaultH2: "آپ کی فلم کسی لنک کی میعاد پر ختم نہیں ہوتی۔",
    vaultBody:
      "تقریب کی فلم اور تصویریں مستقل محفوظ رہتی ہیں — عارضی لنک سے آگے — اور فیملی کی پرانی ٹیپیں اور DVDs بھی اسی آرکائیو میں ڈیجیٹل ہو سکتی ہیں۔",
    vaultLink: "والٹ کیسے کام کرتی ہے",
    bridgeH2: "پوری تقریب کے لیے ایک ہی ڈیسک۔",
    bridgeBody:
      "ہال، ڈیکور، کھانا اور مہمان نوازی بھی ڈیسک کے ذریعے ہو سکتے ہیں۔ ڈیسک کو بتائیں کیا کرنا ہے، باقی وہی سنبھالے گا۔",
    bridgeCta: "ڈیسک کو اپنی تقریب بتائیں",
  },
});

const Index: React.FC = () => {
  // Paint a spotlight straight away, then re-pick around the visitor's own city.
  const [studios, setStudios] = React.useState(() => spotlightStudios());
  const [openAlbum, setOpenAlbum] = React.useState<string | null>(null);

  React.useEffect(() => {
    let live = true;
    lookupVisitorCity().then((city) => {
      if (!live || !city) return;
      setStudios(spotlightStudios(nearbyCities(city)));
    });
    return () => {
      live = false;
    };
  }, []);



  return (
    <div className="min-h-screen bg-background text-ink font-barlow">
      <SEO
        title={T.seoTitle}
        description={T.seoDesc}
        canonical="/"
        keywords={T.seoKeywords}
        breadcrumbs={[{ name: T.home, path: "/" }]}
      />

      <HeroShowroom />

      {/* Where the network comes from — one line, stated plainly */}
      <section className="border-b border-sand bg-ink">
        <p className="mx-auto max-w-6xl px-6 py-4 text-[13px] leading-relaxed text-background/90">
          {T.founderPre}
          <Link to="/talent/alveena" className="text-bronze-on-ink underline">
            {T.founderName}
          </Link>
          {T.founderPost}
        </p>
      </section>

      <DirectoryStrip />

      {/* Featured studios — an earned spotlight from the directory */}
      <section id="studios" className="pt-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm uppercase tracking-[0.12em] text-muted-foreground">
            {T.featuredEyebrow}
          </p>
          <h2 className="mt-3 max-w-2xl font-newsreader text-[1.9rem] leading-[1.1] md:text-4xl">
            {T.featuredH2}
          </h2>
          <p className="mt-3 max-w-xl text-[15px] text-muted-foreground">
            {T.featuredSub}
          </p>
        </div>
        <div className="mt-10">
          {studios.map((s, i) => (
            <StudioSuite
              key={s.slug}
              studio={s}
              position={i + 1}
              albumOpen={openAlbum === s.slug}
              onAlbumOpenChange={(open) => setOpenAlbum(open ? s.slug : null)}
            />
          ))}

        </div>
      </section>

      {/* Why book through the desk */}
      <section className="border-y border-sand bg-sand/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="max-w-2xl font-newsreader text-[1.9rem] leading-[1.1] md:text-4xl">
            {T.protectionsH2}
          </h2>
          <div className="mt-12">
            {T.protections.map((p, i) => (
              <LedgerItem key={p.title} index={i + 1} lead={i === 0} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* §2 beat 5 — the Heritage Vault, explained in its own beat */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm uppercase tracking-[0.12em] text-muted-foreground">
          {T.vaultEyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl font-newsreader text-[1.9rem] leading-[1.1] md:text-4xl">
          {T.vaultH2}
        </h2>
        <p className="mt-4 max-w-xl text-[15px] text-muted-foreground">
          {T.vaultBody}
        </p>
        <Link
          to="/trust"
          className="mt-5 inline-flex items-center gap-1 text-sm text-bronze hover:underline"
        >
          {T.vaultLink}
        </Link>
      </section>

      {/* §2 beat 6 — the slim bridge: one quiet line, one prepared WhatsApp message */}
      <section className="border-y border-sand bg-sand/40">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="max-w-2xl font-newsreader text-[1.9rem] leading-[1.1] md:text-4xl">
            {T.bridgeH2}
          </h2>
          <p className="mt-4 max-w-xl text-[15px] text-muted-foreground">
            {T.bridgeBody}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href={buildWhatsAppHref(
                "Hello — I want more than photography for my event. Can the desk coordinate the hall, decor, food and guest arrangements?",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm text-background hover:bg-bronze transition-colors"
            >
              {T.bridgeCta}
            </a>
            <a
              href={DIGNITAS_EVENTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-ink underline underline-offset-4 hover:text-bronze"
            >
              {DIGNITAS_EVENTS_LABEL}
            </a>
          </div>
        </div>
      </section>

      <IntakeBar />

      <SiteFooter />
    </div>
  );
};

export default Index;
