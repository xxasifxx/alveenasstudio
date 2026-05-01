import CityLandingPage from "@/components/CityLandingPage";

const IslamabadFamily = () => (
  <CityLandingPage
    path="/family-photographer-islamabad"
    title="Family Photographer Islamabad | Margalla & F-Sector Sessions"
    description="Islamabad family photographer for newborn, maternity & multi-generational portraits. F-sectors, DHA, Bahria Town & Margalla outdoor sessions. From PKR 28,000."
    keywords="family photographer Islamabad, family portrait Islamabad, newborn photographer Islamabad, maternity photographer Islamabad, F-7 family shoot, F-8 family photographer, Margalla Hills family portraits, kids photographer Islamabad"
    city="Islamabad"
    service="Family"
    h1="Family Photography in Islamabad"
    intro="Islamabad's clean skylines, Margalla forests and serene F-sector homes make it the most beautiful family portrait backdrop in Pakistan. From a newborn's first weeks in your F-7 home to a grand Eid gathering at the in-laws' DHA residence, we deliver portraits that feel like the family — not stiff studio versions of them."
    benefits={[
      { title: "Outdoor light specialists", body: "Daman-e-Koh, Saidpur, Lake View — we know exactly when each location glows." },
      { title: "Comfortable with privacy", body: "Many Islamabad families prefer photos that won't be shared online. We honour that absolutely." },
      { title: "Calm with children", body: "Toddlers, teenagers, sleeping newborns — gentle direction, no forced smiles." },
    ]}
    venues={[
      { name: "Your F-sector home", note: "F-6, F-7, F-8, F-10, F-11 — indoor and garden portraits" },
      { name: "Daman-e-Koh / Pir Sohawa", note: "Sunset family portraits with Islamabad below" },
      { name: "Saidpur Village", note: "Heritage cobblestones and traditional aesthetics" },
      { name: "Rawal Lake", note: "Lakeside family sessions in golden hour" },
      { name: "Lok Virsa Museum grounds", note: "Cultural backdrops for heritage-themed portraits" },
      { name: "Our Islamabad atelier", note: "Climate-controlled studio sessions" },
    ]}
    packages={[
      {
        name: "Mini Session",
        price: "PKR 28,000",
        features: ["1-hour shoot", "30 edited photos", "Online gallery", "1 location"],
      },
      {
        name: "Family Signature",
        price: "PKR 60,000",
        features: ["2.5-hour shoot", "80 edited photos", "Outfit changes", "1 fine art print 16x20", "2 locations"],
        highlight: true,
      },
      {
        name: "Heritage Family Collection",
        price: "PKR 120,000+",
        features: ["Half-day coverage", "150+ edited photos", "Designer family album", "Wall art print set", "Multi-generational coordination"],
      },
    ]}
    testimonials={[
      { name: "The Hassan family", venue: "F-7, Islamabad", quote: "Three generations on a chilly morning at Daman-e-Koh — they made it joyful, fast, and stunning." },
      { name: "Saima & Tariq", venue: "DHA Islamabad", quote: "Our newborn session was so peaceful. Baby slept through it all and the photos are heart-stopping." },
      { name: "The Ahmed family", venue: "Saidpur Village", quote: "An Eid heritage shoot that captures who our family really is. We'll book again every year." },
    ]}
    faqs={[
      { q: "Do you do family sessions in Margalla National Park?", a: "Yes — Daman-e-Koh, Pir Sohawa, and the trail-3 viewpoint are all in our regular rotation. We arrive early to secure prime spots." },
      { q: "Can you keep our family photos completely private?", a: "Absolutely. We do not post any client images without explicit written consent. Your gallery is password-protected and yours alone." },
      { q: "Do you offer maternity or newborn photography?", a: "Yes. Maternity sessions in studio or outdoors; newborn sessions at home in the first 14 days for safety and comfort." },
      { q: "How do you handle large extended families (15+ people)?", a: "Pre-session call to plan groupings, dedicated assistant on the day, and an organised shot-list so every combination is captured efficiently." },
      { q: "Delivery timeline?", a: "Sneak peek within 5 days, full gallery within 3 weeks." },
    ]}
    geo={{ lat: "33.6844", lng: "73.0479" }}
    serviceType="FamilyPortraits"
  />
);

export default IslamabadFamily;