import CityLandingPage from "@/components/CityLandingPage";

const RawalpindiWedding = () => (
  <CityLandingPage
    path="/rawalpindi-wedding-photographer"
    title="Wedding Photographer Rawalpindi | Pearl Continental & Bahria"
    description="Trusted wedding photographer in Rawalpindi. Pearl Continental Rwp, Army Auditorium, Bahria Town & Saddar coverage. Nikah, mehndi & walima from PKR 85,000."
    keywords="wedding photographer Rawalpindi, Rawalpindi wedding photography, Pearl Continental Rawalpindi wedding, Army Auditorium photographer, Saddar wedding photographer, Bahria Town Rawalpindi photographer, mehndi photographer Pindi, nikah photographer Rawalpindi"
    city="Rawalpindi"
    service="Wedding"
    h1="Wedding Photography in Rawalpindi"
    intro="Rawalpindi weddings carry a deep-rooted family pride that we know how to honour — from the regimental dignity of the Army Auditorium to the close-knit warmth of Saddar's old family homes. Whether your celebration is at Pearl Continental Rawalpindi, a banquet hall in Bahria Town, or a heritage residence in Cantt, we bring cinematic photography rooted in Punjabi tradition and Islamic respect."
    benefits={[
      { title: "Military-family savvy", body: "We've covered numerous Army Auditorium and PAF Officers' Mess weddings. We respect protocol, ranks and ceremony." },
      { title: "Twin-city coverage", body: "Mehndi in Pindi, walima in Islamabad? One team, unified style — and no extra travel charges within the twin cities." },
      { title: "Old-Pindi craftsmanship", body: "We know the alleyways, lighting and family dynamics of Saddar, Lalkurti and the cantonment by heart." },
    ]}
    venues={[
      { name: "Pearl Continental Rawalpindi", note: "The Mall — premier ballroom and outdoor lawn coverage" },
      { name: "Army Auditorium / GHQ", note: "Regimental weddings handled with full protocol" },
      { name: "Bahria Town Rawalpindi", note: "Phase 4–8 banquet halls & farmhouses" },
      { name: "DHA Rawalpindi", note: "Private home weddings with garden ceremonies" },
      { name: "Saddar & Lalkurti", note: "Heritage family homes & traditional functions" },
      { name: "Cantt area", note: "PAF Officers' Mess and military-family residences" },
      { name: "Gulrez & Chaklala", note: "Mid-size banquet halls and family lawns" },
      { name: "Ayub Park", note: "Outdoor pre-wedding shoots with greenery" },
      { name: "Adyala Road farmhouses", note: "Large-capacity destination-style celebrations" },
    ]}
    packages={[
      {
        name: "Essential Nikah",
        price: "PKR 85,000",
        features: ["4-hour Nikah coverage", "150 edited photos", "Online gallery", "USB delivery"],
      },
      {
        name: "Pindi Signature",
        price: "PKR 165,000",
        features: ["Mehndi + Nikah/Baraat", "400 edited photos", "Highlight reel (3 min)", "Premium album", "Two photographers"],
        highlight: true,
      },
      {
        name: "Heritage Collection",
        price: "PKR 285,000+",
        features: ["Full 3-event coverage", "800+ edited photos", "Cinematic 8-min film", "Designer hardcover album", "Drone (where permitted)", "Same-day social previews"],
      },
    ]}
    testimonials={[
      { name: "Maham & Zain", venue: "Pearl Continental, Rawalpindi", quote: "They captured the joy of three days without us ever feeling watched. True craftsmen." },
      { name: "Captain & Mrs. Raza", venue: "Army Auditorium, Rawalpindi", quote: "Protocol-aware, respectful, and the photos are simply stunning. Highly recommended for military families." },
      { name: "Aisha & Hamza", venue: "Bahria Town, Rawalpindi", quote: "From mehndi henna closeups to baraat dance shots — every emotion preserved." },
    ]}
    faqs={[
      { q: "Do you cover military-family weddings at Army Auditorium or Officers' Messes?", a: "Yes — we have extensive experience with regimental protocol, including dress codes, seating arrangements, and the ceremonial moments unique to military weddings." },
      { q: "Are Rawalpindi and Islamabad covered as twin cities?", a: "Yes. Travel between Rawalpindi and Islamabad within the same wedding is included at no extra charge." },
      { q: "Do you offer ladies-only photographers in Pindi?", a: "Yes — our female team is available for purdah-observing functions throughout Rawalpindi." },
      { q: "What's the deposit and cancellation policy?", a: "30% deposit secures your date. Full refund if cancelled 60+ days before; 50% retained for 30–60 day cancellations. We're always reasonable for genuine emergencies." },
      { q: "Do you have backup photographers if there's an emergency?", a: "Always. Every booking has a designated backup team and full equipment redundancy. Your day will be covered." },
    ]}
    geo={{ lat: "33.5651", lng: "73.0169" }}
    serviceType="WeddingPhotography"
  />
);

export default RawalpindiWedding;