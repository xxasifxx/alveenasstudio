import CityLandingPage from "@/components/CityLandingPage";

const RawalpindiWedding = () => (
  <CityLandingPage
    path="/rawalpindi-wedding-photographer"
    title="Wedding Photographer Rawalpindi | PC & Bahria Town"
    description="Verified wedding photographers in Rawalpindi. Pearl Continental, Army Auditorium, Bahria Town coverage. Nikah, mehndi & walima — deposit held until delivery."
    keywords="wedding photographer Rawalpindi, Rawalpindi wedding photography, Pearl Continental Rawalpindi wedding, Army Auditorium photographer, Saddar wedding photographer, Bahria Town Rawalpindi photographer, mehndi photographer Pindi, nikah photographer Rawalpindi"
    city="Rawalpindi"
    service="Wedding"
    h1="Wedding Photography in Rawalpindi"
    heroImage="/generated/meraas-film-house-groom-portrait.jpg"
    intro="Rawalpindi weddings carry a deep-rooted family pride that the network knows how to honour — from the regimental dignity of the Army Auditorium to the close-knit warmth of Saddar's old family homes. Whether your celebration is at Pearl Continental Rawalpindi, a banquet hall in Bahria Town, or a heritage residence in Cantt, verified members of the Photo Studio Network bring cinematic photography rooted in Punjabi tradition and Islamic respect."
    quoteIds={["syed-wedding-2023", "malik-mehndi-2024", "qureshi-bridal-2024"]}
    benefits={[
      { title: "Military-family savvy", body: "Members have covered numerous Army Auditorium and PAF Officers' Mess weddings. They respect protocol, ranks and ceremony." },
      { title: "Twin-city coverage", body: "Mehndi in Pindi, walima in Islamabad? One member team, unified style — and no extra travel charges within the twin cities." },
      { title: "Booked with confidence", body: "Every booking runs through the network desk. Your deposit is held centrally and released only on delivery — no handshake risk." },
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
    faqs={[
      { q: "Do you cover military-family weddings at Army Auditorium or Officers' Messes?", a: "Yes — network members have extensive experience with regimental protocol, including dress codes, seating arrangements, and the ceremonial moments unique to military weddings." },
      { q: "Are Rawalpindi and Islamabad covered as twin cities?", a: "Yes. Travel between Rawalpindi and Islamabad within the same wedding is included at no extra charge." },
      { q: "Do you offer ladies-only photographers in Pindi?", a: "Yes — the network's women-only crews are available for privacy-observing functions throughout Rawalpindi." },
      { q: "How does booking, deposit and cancellation work?", a: "Bookings run through the network desk. Your deposit secures the date and is held by the network — released only on delivery. Cancellation terms are confirmed in writing with your match, and genuine emergencies are always handled fairly." },
      { q: "Do you have backup photographers if there's an emergency?", a: "Always. The desk keeps verified backup members on call, and every member carries full equipment redundancy. Your day will be covered." },
    ]}
    geo={{ lat: "33.5651", lng: "73.0169" }}
  />
);

export default RawalpindiWedding;
