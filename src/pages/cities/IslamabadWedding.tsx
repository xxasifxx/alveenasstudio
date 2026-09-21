import CityLandingPage from "@/components/CityLandingPage";

const IslamabadWedding = () => (
  <CityLandingPage
    path="/islamabad-wedding-photographer"
    title="Islamabad Wedding Photographer | Serena & Marriott"
    description="Verified wedding photographers in Islamabad. Serena, Marriott, Monal & F-sector coverage. Nikah, mehndi & walima — deposit held until delivery."
    keywords="wedding photographer Islamabad, Islamabad wedding photography, Serena Hotel wedding, Marriott Islamabad photographer, F-7 wedding photographer, F-8 wedding photographer, mehndi photographer Islamabad, walima photographer Bahria Town Islamabad, nikah photographer Islamabad"
    city="Islamabad"
    service="Wedding"
    h1="Wedding Photography in Islamabad"
    heroImage="/lovable-uploads/wedding-couple-portrait.jpg"
    intro="Islamabad weddings deserve photography as refined as the city itself. From the Margalla-framed terraces of Serena Hotel to the diplomatic enclave's most discreet residences, verified members of the Photo Studio Network deliver editorial-grade coverage with the privacy, professionalism and cultural fluency expected by Islamabad's most particular families. Every shoot is planned with venue logistics, prayer timings and family hierarchy in mind."
    quoteIds={["khan-nikah-2024", "syed-wedding-2023", "qureshi-bridal-2024"]}
    benefits={[
      { title: "Discretion guaranteed", body: "Members routinely work with diplomatic, government and corporate families in Islamabad. NDAs are available; photos are shared only with you." },
      { title: "Margalla light mastery", body: "Islamabad's golden hour against the Margallas is unmatched — and timing it perfectly is the network's craft." },
      { title: "Booked with confidence", body: "Every booking runs through the network desk. Your deposit is held centrally and released only on delivery — no handshake risk." },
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
    faqs={[
      { q: "Can you cover diplomatic or government family weddings with discretion?", a: "Yes. Members regularly sign NDAs and work with restricted-access venues across the diplomatic enclave. Only you control distribution of your photos." },
      { q: "Do you provide ladies-only photography in Islamabad?", a: "Yes. The network includes women-only crews for privacy-observing functions across Islamabad, with full privacy and modesty protocols." },
      { q: "How do you handle multi-venue Islamabad weddings (mehndi in F-sector, walima in Bahria Town)?", a: "One coordinated member team, one consistent visual style, and pre-event venue scouting at every location. Travel within Islamabad/Rawalpindi is included." },
      { q: "Do you offer same-day edited previews for social media?", a: "Yes — same-day Instagram-ready edits can be added to any booking. Tell the desk you want social previews when you send your brief." },
      { q: "How does booking and payment work?", a: "You send one brief, the desk matches you with a verified member, and your deposit is held by the network — released only on delivery. Rates are advised on enquiry, matched to your coverage and budget band." },
      { q: "How far in advance should we book?", a: "For Serena, Marriott or peak-season (Oct–Mar) dates: 5–6 months ahead. Off-season dates are often available at shorter notice — the desk replies the same day." },
    ]}
    geo={{ lat: "33.6844", lng: "73.0479" }}
  />
);

export default IslamabadWedding;
