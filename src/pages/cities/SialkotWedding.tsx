import CityLandingPage from "@/components/CityLandingPage";

const SialkotWedding = () => (
  <CityLandingPage
    path="/sialkot-wedding-photographer"
    title="Sialkot Wedding Photographer | Nikah, Mehndi & Walima"
    description="Verified wedding photographers in Sialkot — the network's founding city. Chenab Club, Paris Road halls & Kotli Loharan farmhouses. Deposit held until delivery."
    keywords="wedding photographer Sialkot, Sialkot wedding photography, nikah photographer Sialkot, mehndi photographer Sialkot, walima photographer Sialkot, Chenab Club wedding photographer, Paris Road marriage hall photography, Kotli Loharan farmhouse wedding, Daska wedding photographer, Sambrial wedding coverage, ladies only photographer Sialkot"
    city="Sialkot"
    service="Wedding"
    h1="Wedding Photography in Sialkot"
    heroImage="/lovable-uploads/nikah-ceremony-prayer.jpg"
    intro="Sialkot is where the Photo Studio Network began — and where its standards are set. From the lawns of Chenab Club to the marriage halls of Paris Road and the farmhouses of Kotli Loharan, the network documents Sialkoti weddings with the dignity, modesty and craft this city's families deserve. The network works hand-in-hand with the All Sialkot Photography and Movie Association, so every member listed here is known by name and reputation — not just a profile on a page."
    quoteIds={["khan-nikah-2024", "malik-mehndi-2024", "ahmed-heritage-2023", "syed-wedding-2023"]}
    benefits={[
      { title: "The founding city", body: "The network was founded in Sialkot and its founding members sit within the All Sialkot Photography and Movie Association. Local bookings get first priority and the closest attention." },
      { title: "Women-only crews", body: "Sialkot families value privacy, and the network answers. Women-only crews cover ladies-only mehndi and dholki nights with complete privacy — footage delivered to the family alone." },
      { title: "Booked with confidence", body: "Every booking runs through the network desk. Your deposit is held centrally and released only on delivery — no handshake risk with a stranger." },
    ]}
    venues={[
      { name: "Chenab Club Sialkot", note: "The city's premier club — lawns, halls & formal receptions" },
      { name: "Paris Road marriage halls", note: "The classic shaadi strip — every major hall covered" },
      { name: "Ugoki Road banquet venues", note: "Modern banquet halls for large walima gatherings" },
      { name: "Kotli Loharan farmhouses", note: "Destination-style celebrations on the city's edge" },
      { name: "Daska Road venues", note: "Family lawns and halls serving greater Sialkot" },
      { name: "Sambrial", note: "Community halls & private weddings on the Wazirabad side" },
      { name: "Sialkot Cantt", note: "Cantonment residences and officers' functions" },
      { name: "Iqbal Manzil & old city", note: "Heritage backdrops for pre-wedding couple sessions" },
    ]}
    faqs={[
      { q: "Are these photographers local to Sialkot?", a: "Yes — the network was founded in Sialkot, and its core members live and work here. The desk also arranges coverage in Daska, Sambrial, Wazirabad and surrounding areas by verified members who know the venues." },
      { q: "Do you offer ladies-only wedding coverage in Sialkot?", a: "Yes. Women-only crews are available for privacy-observing functions — mehndi, dholki and ladies-only walimas. Nothing is shared publicly; everything is delivered to the family in confidence." },
      { q: "How does booking and payment work?", a: "You send one brief, the desk matches you with a verified member, and your deposit is held by the network — released only on delivery. Rates are advised on enquiry, matched to your coverage and budget band." },
      { q: "Can you cover multi-day events across Sialkot and nearby towns?", a: "Yes. Nikah in the city, mehndi in Daska, walima at a Kotli Loharan farmhouse — one coordinated member team with a consistent style across every event." },
      { q: "Do you provide cinematic videography as well as photography?", a: "Yes. Members shoot both stills and film; highlight reels and full-length cinematic films can be added to any booking — mention it in your brief." },
      { q: "How soon should we book for a peak-season date?", a: "For peak season (October–March) and Chenab Club dates, 3–4 months ahead is wise. Off-season and weekday dates are often available at shorter notice — the desk replies the same day." },
    ]}
    geo={{ lat: "32.4945", lng: "74.5229" }}
  />
);

export default SialkotWedding;
