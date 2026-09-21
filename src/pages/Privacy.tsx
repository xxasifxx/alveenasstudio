import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Camera,
  EyeOff,
  HardDrive,
  Lock,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DESK_DEPUTY, SLA_RESPONSE_WINDOW_HOURS } from "@/config/deskConfig";
import { buildWhatsAppHref, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

/**
 * §8 (Privacy & Consent) / Spec v3 G7/R-11 — Privacy, Modesty & Family Media.
 * Grounded in operational reality: Pakistani families are not asking for
 * enterprise cybersecurity — they are preventing five specific embarrassments.
 * No hallucinated claims: no "all-female grip/lighting crews" (technical crews
 * on the ground are men; heavy lights are pre-set before guests arrive), and
 * no "air-gapped female-only editing rooms" (boutique studios work from small
 * offices — clients care about walk-in discretion, not corporate fiction).
 *
 * G7/R-11: consent is declared in writing, then evidenced by the desk before
 * any frame is shown publicly. Nothing publishes on a verbal nod alone.
 *
 * TRUST-008: operator sign-off is a placeholder only — the operator has
 * NOT self-certified this page (ruling R-12). The orchestrator records
 * sign-off post hoc.
 */

const POLICY_VERSION = "Policy version 2026-09-12";

// §2.2 — the five privacy standards families actually ask for, grounded.
const STANDARDS = [
  {
    title: "The room stays free of the male gaze",
    concern:
      "The desire: female guests, cousins, and the bride want to remove their outer coverings, dance freely at the mehndi or dholki, and enjoy the party without clutching their dupattas or feeling watched by strange men behind camera viewfinders.",
    standard:
      "A competent female photographer — or two female shooters — covers the hall. Before the groom, brothers, or maternal uncles enter for the rasmaat, the photographer gives advance warning so guests can cover up. Male crew members never enter the ladies' section during segregated hours, and heavy lighting is pre-set before guests arrive or handled with ambient room light.",
  },
  {
    title: "Zero social media exhibition",
    concern:
      "The real fear: finding the bride's portrait, dance clips, or intimate family moments trending on a studio's Instagram, TikTok, or YouTube page to attract future clients.",
    standard:
      "Absolute non-exhibition by default. No “sneak peeks” on WhatsApp statuses. No using your celebration as a portfolio reel without explicit, uncoerced written sign-off from the family head or the bride.",
  },
  {
    title: "Walk-in discretion at the studio",
    concern:
      "The real fear: in many local studios, sample albums of previous clients sit on coffee tables for anyone walking in off the street, or desktop monitors face the reception desk where visitors can see running timelines.",
    standard:
      "Your project files live on password-protected drives — never open desktop screens. No printed display samples are ever made from your wedding for the studio's front desk.",
  },
  {
    title: "Direct, confidential delivery",
    concern:
      "The real fear: footage being sent via public unlisted links that can be forwarded, or physical USB drives being handed to unrelated third parties or drivers.",
    standard:
      "Master drives or private digital gallery links are delivered directly to your designated family member — usually the bride or father — with password-protected access.",
  },
  {
    title: "Raw card sovereignty & media purge",
    concern:
      "The real desire: for deeply conservative families, peace of mind comes from knowing raw footage isn't sitting on someone's hard drive indefinitely.",
    standard:
      "Receive the raw SD cards directly upon final delivery if you wish, with a formal agreement to delete project archives from studio working drives 30–60 days post-delivery, once your albums and films are approved.",
  },
];

// §2.3 — grounded, culturally fluent guarantees (revised operational language).
const GUARANTEES = [
  {
    icon: Camera,
    eyebrow: "Field Presence",
    title: "Female Camera Operators Who Understand Set Adab",
    body: "When you book ladies-only coverage, our female shooters manage the floor with complete discretion—giving your family space to celebrate freely, with advance coordination before any male family members enter the stage.",
    pin: "Backed by our bench of active, verified female professionals across Pakistan.",
  },
  {
    icon: EyeOff,
    eyebrow: "Social Media & Portfolios",
    title: "Your Family's Izzat Is Not Our Marketing Material",
    body: "We operate on a strict zero-publication standard: no Instagram reels, no TikTok clips, and no studio sample albums without explicit written permission from the family.",
    pin: "Strict compliance with our written consent standards.",
  },
  {
    icon: Lock,
    eyebrow: "Post-Production & Delivery",
    title: "Discreet Handling From Wrap to Delivery",
    body: "Project files are edited with complete privacy—never displayed to studio visitors or shared across freelance groups—and delivered directly to your nominated family contact.",
    pin: "Password-protected galleries; no printed front-desk samples.",
  },
  {
    icon: HardDrive,
    eyebrow: "Archive Control",
    title: "You Control the Archive",
    body: "Once your heirloom albums and films are approved, you can request that raw files be permanently purged from studio drives or handed over directly on physical media.",
    pin: "Master footage remains the sole property of the client.",
  },
];

// §2.5 — the most sensitive family questions, grounded and unambiguous.
const FAQS = [
  {
    question: "Can our wedding photos or reels ever end up on Instagram without our permission?",
    answer:
      "Never. Every member studio of our collective is bound by our strict written consent protocol. Unless the primary booking contact signs an explicit written consent release authorizing specific images, no supplier, shooter, or editor is permitted to post your footage on Instagram, TikTok, YouTube, or their personal portfolios. Violating this rule results in immediate de-verification and expulsion from the network.",
  },
  {
    question: "What happens if our event is mixed during the baraat entrance, but ladies-only during the mehndi dances?",
    answer:
      "The booking desk coordinates transition protocols directly in your event brief. When the venue transitions to a ladies-only segment, all male staff clear the floor completely and our female shooters take command of the floor — with lighting pre-set before the transition — so the changeover is smooth, respectful, and fully coordinated with your family organizers.",
  },
  {
    question: "Are non-disclosure agreements (NDAs) available for high-profile or diplomatic families?",
    answer:
      "Yes. For diplomatic, corporate, and public-figure families requiring bespoke confidentiality, our booking desk provides customized non-disclosure agreements. Terms can include immediate raw card handover or erasure after delivery, restricted-access editing, and signed staff NDAs.",
  },
  {
    question: "Who receives the final files and wedding films?",
    answer:
      "Final galleries, high-resolution master drives, and heirloom album proofs are delivered directly and exclusively to the primary client contact designated in the initial booking brief. Delivery links are password-protected and expirable, ensuring that only your family controls distribution.",
  },
  {
    question: "Can we take the raw footage cards back with us?",
    answer:
      "Yes. For ultra-strict families, we hand the raw SD cards directly to your designated family member at final delivery, and we formally agree to purge project archives from studio working drives within 30–60 days once your albums and films are approved.",
  },
];

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-900">
      <SEO
        title="Privacy, Modesty & Consent Charter | Photo Studio Network"
        description="Privacy-first wedding privacy standards in Pakistan: female camera operators, zero social media publication, and two-step evidenced consent."
        canonical="/privacy"
        keywords="private wedding photographer Pakistan, ladies only photographer Lahore, female wedding videographer Islamabad, modesty wedding photography Sialkot, private wedding photo consent"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy, Modesty & Consent Charter", path: "/privacy" },
        ]}
      />

      {/* §2.1 Hero */}
      <section className="bg-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-400 mb-5">
            Privacy, Modesty &amp; Family Media
          </p>
          <h1 className="font-playfair text-4xl md:text-5xl leading-tight mb-6">
            Your family&rsquo;s privacy is sacred. Our protection is absolute.
          </h1>
          <p className="text-white/75 text-lg max-w-3xl mb-4">
            A wedding celebration is an intimate gathering of family, tradition,
            and personal joy. For families who keep strict privacy and individuals who
            value discretion, our promise is simple and absolute: a hall free of
            the male gaze, media that never surfaces online, and films and
            albums that go straight into your hands.
          </p>
          <p className="text-white/60 text-sm max-w-3xl mb-8">
            Every booking across the collective is governed by our two-step
            evidenced consent model: nothing is ever published, exhibited, or
            shared without explicit, documented family authorization.{" "}
            {POLICY_VERSION}.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 text-white/90">
              <ShieldCheck className="h-4 w-4 text-yellow-400" />
              {SLA_RESPONSE_WINDOW_HOURS}-Hour Response SLA on All Inquiries
            </span>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 text-white/90">
              <Users className="h-4 w-4 text-yellow-400" />
              Active Deputy Desk ({DESK_DEPUTY.name}): Continuity Guaranteed 7 Days
              a Week
            </span>
          </div>
        </div>
      </section>

      {/* §2.2 The Five Privacy Standards (grounded) */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
          What Families Actually Ask Of Us
        </p>
        <h2 className="font-playfair text-3xl md:text-4xl mb-4">
          Five privacy standards, in plain words.
        </h2>
        <p className="text-stone-600 max-w-3xl mb-12">
          When a mother or elder requests privacy arrangements, the request is
          never about technology — it is about <em>izzat</em>. These are the
          five promises that matter, exactly as the desk honors them.
        </p>

        <div className="relative max-w-4xl">
          <div
            className="absolute left-5 top-3 bottom-3 w-px bg-stone-200 hidden sm:block"
            aria-hidden="true"
          />
          <div className="space-y-8">
            {STANDARDS.map((s, i) => (
              <div key={s.title} className="relative sm:pl-16">
                <span
                  className="hidden sm:flex absolute left-0 top-2 h-10 w-10 items-center justify-center rounded-full bg-stone-900 text-yellow-400 font-playfair text-lg"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <Card className="bg-white border-stone-200 shadow-sm">
                  <CardContent className="p-7">
                    <h3 className="font-playfair text-xl text-stone-900 mb-3">
                      {s.title}
                    </h3>
                    <p className="text-stone-500 text-sm leading-relaxed italic mb-3">
                      {s.concern}
                    </p>
                    <p className="text-stone-600 text-sm leading-relaxed">
                      {s.standard}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §2.3 The Grounded Guarantees */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
            The Four Operating Standards
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-10">
            What we promise — without the jargon.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GUARANTEES.map((s) => (
              <Card key={s.title} className="bg-[#faf9f7] border-stone-200 shadow-sm">
                <CardContent className="p-7">
                  <span className="flex items-center justify-center h-11 w-11 rounded-full bg-yellow-50 border border-yellow-200 mb-4">
                    <s.icon className="h-5 w-5 text-yellow-700" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500 mb-1">
                    {s.eyebrow}
                  </p>
                  <h3 className="font-playfair text-lg mb-2 leading-snug">{s.title}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed mb-4">{s.body}</p>
                  <p className="text-sm text-stone-700 border-t border-stone-200 pt-4">
                    <strong className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-700">
                      Operational Pin:{" "}
                    </strong>
                    {s.pin}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vault — storage, retention, access, non-disclosure */}
      <section id="vault" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-28">
        <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
          The vault
        </p>
        <h2 className="font-playfair text-3xl md:text-4xl mb-6 max-w-3xl">
          Where your photos and films are kept, and who can open them.
        </h2>
        <div className="grid gap-8 md:grid-cols-2 max-w-5xl text-stone-600 leading-relaxed">
          <div>
            <h3 className="font-playfair text-xl text-stone-900 mb-2">Storage</h3>
            <p className="text-sm">
              Raw camera cards are handed to the network after each event and copied
              into encrypted cloud storage the network controls, with a second copy
              held separately. Studios work from that copy; they do not keep the only
              set of your files.
            </p>
          </div>
          <div>
            <h3 className="font-playfair text-xl text-stone-900 mb-2">How long we keep it</h3>
            <p className="text-sm">
              Finished work stays available to you for twelve months after delivery.
              Raw files are kept for ninety days after final approval, then deleted
              unless you ask us in writing to hold them longer. You can ask for
              earlier deletion at any time.
            </p>
          </div>
          <div>
            <h3 className="font-playfair text-xl text-stone-900 mb-2">Who can access it</h3>
            <p className="text-sm">
              Only the desk and the named crew and editor on your booking. Access is
              per booking, logged, and removed when the work is signed off. Crew who
              leave the network lose access the same day.
            </p>
          </div>
          <div>
            <h3 className="font-playfair text-xl text-stone-900 mb-2">Non-disclosure</h3>
            <p className="text-sm">
              Every accredited studio and crew member signs a written non-disclosure
              covering family media. Nothing is posted, entered into competitions,
              shown to other clients or used in advertising without your written
              consent for the specific images. Breaking this removes a studio from
              the roster.
            </p>
          </div>
        </div>
      </section>



      {/* §2.4 The Founding Charter & Trade Association Partnership */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
          The Founding Charter
        </p>
        <h2 className="font-playfair text-3xl md:text-4xl leading-snug mb-6 max-w-4xl">
          Founded with the Women&rsquo;s Wing of the All Sialkot Photography and
          Movie Association
        </h2>
        <div className="max-w-3xl space-y-4 text-stone-600 leading-relaxed mb-8">
          <p>
            Professional modesty standards cannot be enforced by software
            algorithms alone. Our collective was established in close
            collaboration with the Women&rsquo;s Wing of the All Sialkot
            Photography and Movie Association, creating a formal code of
            professional ethics, set conduct, and female leadership.
          </p>
          <p>
            Our founding member is Alveena Asif, President-designate of the
            Women&rsquo;s Wing. Under her leadership, our network trains,
            accredits, and deploys female media professionals across Punjab and
            Islamabad, guaranteeing that families receive world-class visual
            craft rooted in cultural reverence (<em>adab</em>).
          </p>
        </div>
        <Link
          to="/talent/alveena"
          className="inline-flex items-center text-yellow-700 hover:text-yellow-800 text-sm font-medium"
        >
          Meet Founding Member Alveena Asif <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </section>

      {/* §2.5 Practical Scenarios & Family Questions */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
            Practical Scenarios &amp; Family Questions
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-4">
            Answered the same way the desk answers them.
          </h2>
          <p className="text-stone-600 max-w-3xl mb-10">
            The questions brides, mothers, and elders ask most — with
            unambiguous answers.
          </p>
          <Accordion type="single" collapsible className="max-w-4xl">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.question} value={`faq-${i + 1}`} className="border-stone-200">
                <AccordionTrigger className="text-left text-stone-900 hover:no-underline">
                  <span className="font-playfair text-lg pr-4">{f.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-stone-600 text-sm leading-relaxed">
                  {f.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* §2.6 Desk Handoff & Confidential Consultation */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <Card className="bg-stone-900 text-white border-stone-800 shadow-sm max-w-3xl mx-auto">
          <CardContent className="p-8 md:p-10 text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-yellow-400 mb-3">
              Confidential Briefing
            </p>
            <h2 className="font-playfair text-2xl md:text-3xl mb-4">
              Discuss your family&rsquo;s privacy requirements with our desk.
            </h2>
            <p className="text-white/70 text-sm leading-relaxed max-w-xl mx-auto mb-8">
              Whether you need female photographers for a private dholki or wish
              to review custom privacy terms, our senior desk is available seven
              days a week on WhatsApp.
            </p>
            <a
              href={buildWhatsAppHref(
                "Hello — I would like to discuss privacy requirements or privacy arrangements for our event."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-yellow-700 hover:bg-yellow-800 text-white h-12 px-8 text-base">
                <MessageCircle className="mr-2 h-4 w-4" />
                Consult the Desk on WhatsApp ({WHATSAPP_DISPLAY})
              </Button>
            </a>
          </CardContent>
        </Card>
      </section>

      {/* TRUST-008 — governance strip: version pin + operator sign-off placeholder (R-12) */}
      <section className="border-t border-stone-200 bg-[#faf9f7]">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <p className="text-xs text-stone-500">
            {POLICY_VERSION} · Two-Step Evidenced Consent Standard ·
            Operator sign-off: pending — Alveena
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Privacy;
