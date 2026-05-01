import CityLandingPage from "@/components/CityLandingPage";

const LahoreFamily = () => (
  <CityLandingPage
    path="/family-photographer-lahore"
    title="Family Photographer Lahore | Multi-Generational Portraits"
    description="Lahore family photographer specialising in multi-generational portraits, newborn shoots & milestone sessions. DHA, Gulberg, Model Town. From PKR 25,000."
    keywords="family photographer Lahore, family portrait Lahore, newborn photographer Lahore, maternity photographer Lahore, multi-generational family photo Lahore, family photoshoot DHA, family photographer Gulberg, kids photographer Lahore"
    city="Lahore"
    service="Family"
    h1="Family Photography in Lahore"
    intro="Some moments deserve more than a phone snap. Whether it's three generations gathered for Eid, a newborn's first weeks, or a milestone birthday in your DHA garden, we create timeless family portraits that honour the bonds between Dadi, Ammi, and the next generation. Every session is unhurried, culturally aware, and tailored to your family's comfort."
    benefits={[
      { title: "Multi-generational expertise", body: "Posing 12 family members from toddlers to grandparents takes care, patience and gentle direction. We've done it hundreds of times." },
      { title: "Home or studio", body: "We come to your home in DHA, Gulberg or Model Town — or host you at our atelier. Whichever feels most natural." },
      { title: "Heirloom-quality prints", body: "Beyond digital files, we deliver museum-grade fine art prints and bound albums your grandchildren will treasure." },
    ]}
    venues={[
      { name: "Your DHA / Defence home", note: "Garden, drawing-room and lifestyle portraits at home" },
      { name: "Gulberg residences", note: "Indoor heritage homes with classic Lahori architecture" },
      { name: "Model Town", note: "Spacious lawns perfect for large family gatherings" },
      { name: "Lawrence Gardens (Bagh-e-Jinnah)", note: "Outdoor sessions amid heritage trees" },
      { name: "Race Course Park", note: "Greenery and natural light for relaxed portraits" },
      { name: "Our Lahore atelier", note: "Studio sessions with controlled light & backdrops" },
    ]}
    packages={[
      {
        name: "Mini Session",
        price: "PKR 25,000",
        features: ["1-hour shoot", "30 edited photos", "Online gallery", "1 location"],
      },
      {
        name: "Family Signature",
        price: "PKR 55,000",
        features: ["2.5-hour shoot", "80 edited photos", "Outfit changes", "1 fine art print 16x20", "2 locations"],
        highlight: true,
      },
      {
        name: "Heritage Family Collection",
        price: "PKR 110,000+",
        features: ["Half-day coverage", "150+ edited photos", "Designer family album", "Wall art print set", "Multi-generational coordination"],
      },
    ]}
    testimonials={[
      { name: "The Malik family", venue: "DHA Phase 5, Lahore", quote: "Three generations, twelve people, two giggling toddlers — and they got every shot we hoped for." },
      { name: "Hina & family", venue: "Gulberg, Lahore", quote: "Our newborn session was so calm and gentle. The photos are beyond anything we imagined." },
      { name: "The Qureshi family", venue: "Model Town, Lahore", quote: "An Eid family portrait that we'll be framing for our drawing room forever." },
    ]}
    faqs={[
      { q: "Can you photograph elderly relatives with limited mobility?", a: "Absolutely. We adapt to wheelchairs, seated arrangements, and shorter session windows so our most beloved elders can be honoured comfortably." },
      { q: "Do you offer newborn or maternity photography in Lahore?", a: "Yes. Newborn sessions happen at your home in the first 14 days. Maternity shoots can be in our atelier or outdoors at heritage gardens." },
      { q: "How long does a typical family session take?", a: "Mini sessions: 1 hour. Signature: 2.5 hours including outfit changes. Heritage: half-day with breaks." },
      { q: "What should our family wear?", a: "We send a styling guide once booked — typically coordinated palettes (not matching) with cultural attire welcome and encouraged." },
      { q: "When will we receive the edited photos?", a: "Sneak previews within 1 week. Full gallery within 3 weeks. Albums within 5–6 weeks." },
    ]}
    geo={{ lat: "31.5204", lng: "74.3587" }}
    serviceType="FamilyPortraits"
  />
);

export default LahoreFamily;