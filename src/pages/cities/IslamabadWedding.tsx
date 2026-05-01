import CityLandingPage from "@/components/CityLandingPage";

const IslamabadWedding = () => (
  <CityLandingPage
    path="/islamabad-wedding-photographer"
    title="Wedding Photographer Islamabad | Serena, Marriott & F-Sectors"
    description="Premier wedding photographer in Islamabad. Serena, Marriott, Monal & F-sector coverage. Nikah, mehndi & walima with cultural sensitivity. From PKR 95,000."
    keywords="wedding photographer Islamabad, Islamabad wedding photography, Serena Hotel wedding, Marriott Islamabad photographer, F-7 wedding photographer, F-8 wedding photographer, mehndi photographer Islamabad, walima photographer Bahria Town Islamabad, nikah photographer Islamabad"
    city="Islamabad"
    service="Wedding"
    h1="Wedding Photography in Islamabad"
    intro="Islamabad weddings deserve photography as refined as the city itself. From the Margalla-framed terraces of Serena Hotel to the diplomatic enclave's most discreet residences, we deliver editorial-grade coverage with the privacy, professionalism and cultural fluency expected by Islamabad's most particular families. Every shoot is planned with venue logistics, prayer timings and family hierarchy in mind."
    benefits={[
      { title: "Discretion guaranteed", body: "We routinely work with diplomatic, government and corporate families in Islamabad. NDAs available; photos shared only with you." },
      { title: "Margalla light mastery", body: "Islamabad's golden hour against the Margallas is unmatched — and timing it perfectly is our craft." },
      { title: "Multi-venue logistics", body: "Mehndi in F-7, nikah in Bahria Town, walima at the Marriott? Single-team coverage, seamless coordination." },
    ]}
    venues={[
      { name: "Serena Hotel Islamabad", note: "Luxury indoor & outdoor wedding venues with Margalla views" },
      { name: "Islamabad Marriott", note: "Grand ballrooms for 500+ guest walimas" },
      { name: "Monal Restaurant", note: "Iconic mountainside engagements & couple sessions" },
      { name: "Saidpur Village", note: "Heritage backdrop for intimate nikah ceremonies" },
      { name: "Bahria Town Islamabad", note: "Banquet halls, Grand Mosque nikah & farmhouse weddings" },
      { name: "DHA Islamabad", note: "Private residence weddings with full event production" },
      { name: "F-6, F-7, F-8 sectors", note: "Embassy-area homes & boutique venues" },
      { name: "Centaurus & Kohinoor", note: "Modern banquet halls and rooftop ceremonies" },
      { name: "Faisal Mosque", note: "Iconic backdrop for couple portraits" },
    ]}
    packages={[
      {
        name: "Essential Nikah",
        price: "PKR 95,000",
        features: ["4-hour Nikah coverage", "180 edited photos", "Online gallery", "USB delivery"],
      },
      {
        name: "Capital Signature",
        price: "PKR 185,000",
        features: ["Mehndi + Nikah/Baraat", "450 edited photos", "Highlight reel (3 min)", "Premium album", "Two photographers"],
        highlight: true,
      },
      {
        name: "Diplomatic Collection",
        price: "PKR 320,000+",
        features: ["Full multi-day coverage", "800+ edited photos", "Cinematic 8-min film", "Designer album", "Discretion package & NDA", "Drone (where permitted)"],
      },
    ]}
    testimonials={[
      { name: "Sara & Adnan", venue: "Serena Hotel, Islamabad", quote: "They navigated three venues and 600 guests without ever feeling intrusive. Magazine-quality results." },
      { name: "The Sheikh family", venue: "Bahria Town, Islamabad", quote: "From mehndi to walima, every cultural detail was honoured. Our parents felt truly seen." },
      { name: "Mariam & Faisal", venue: "Marriott Islamabad", quote: "Discreet, professional, world-class. Our diplomatic guests were genuinely impressed." },
    ]}
    faqs={[
      { q: "Can you cover diplomatic or government family weddings with discretion?", a: "Yes. We regularly sign NDAs and work with restricted-access venues across the diplomatic enclave. Only you control distribution of your photos." },
      { q: "Do you provide ladies-only photography in Islamabad?", a: "Yes — our female team handles purdah-observing functions across Islamabad with full privacy and modesty protocols." },
      { q: "How do you handle multi-venue Islamabad weddings (mehndi in F-sector, walima in Bahria Town)?", a: "Single coordinated team, one consistent visual style, and pre-event venue scouting at every location. Travel within Islamabad/Rawalpindi is included." },
      { q: "Do you offer same-day edited previews for social media?", a: "Yes — our Signature and Diplomatic packages include same-day Instagram-ready edits delivered before the event ends." },
      { q: "How far in advance should we book?", a: "For Serena, Marriott or peak-season (Oct–Mar) dates: 5–6 months ahead. Off-season often available with 6–8 weeks notice." },
    ]}
    geo={{ lat: "33.6844", lng: "73.0479" }}
    serviceType="WeddingPhotography"
  />
);

export default IslamabadWedding;