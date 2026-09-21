import CityLandingPage from "@/components/CityLandingPage";

const LahoreWedding = () => (
  <CityLandingPage
    path="/lahore-wedding-photographer"
    title="Wedding Photographer Lahore | Nikah, Mehndi & Walima"
    description="Verified wedding photographers in Lahore. DHA, Bahria Town, Gulberg & heritage venues. Nikah, mehndi, baraat & walima coverage — deposit held until delivery."
    keywords="wedding photographer Lahore, Lahore wedding photography, mehndi photographer Lahore, walima photographer DHA, baraat photography Bahria Town, nikah photographer Lahore, Lahore Fort wedding, Pearl Continental Lahore wedding"
    city="Lahore"
    service="Wedding"
    h1="Wedding Photography in Lahore"
    heroImage="/lovable-uploads/couple-chandeliers-backdrop.jpg"
    intro="From the gilded halls of Pearl Continental to the moonlit courtyards of Lahore Fort, the Photo Studio Network documents Lahori weddings with the cultural depth and editorial eye families remember for generations. Whether your celebration spans DHA, Bahria Town, Gulberg or the Walled City, every nikah, mehndi, baraat and walima is handled by a verified member of the network — with the discretion, modesty and reverence Lahori families expect."
    quoteIds={["khan-nikah-2024", "malik-mehndi-2024", "syed-wedding-2023"]}
    benefits={[
      { title: "Cultural fluency", body: "Members work in Urdu and Punjabi and understand prayer-time considerations, modesty preferences, and the subtle hierarchies of extended Lahori families." },
      { title: "Venue specialists", body: "The network knows the lighting at Royal Palm, the timings at Faletti's, and the hidden corners of Mughal heritage sites — no wasted shoot time." },
      { title: "Booked with confidence", body: "Every booking runs through the network desk. Your deposit is held centrally and released only on delivery — no handshake risk." },
    ]}
    venues={[
      { name: "Pearl Continental Lahore", note: "Mall Road luxury venue — full ballroom & suites coverage" },
      { name: "Royal Palm Golf Club", note: "Outdoor mehndi & baraat magic, especially at sunset" },
      { name: "Faletti's Hotel", note: "Heritage walima venue with Mughal-era charm" },
      { name: "DHA Phase 5 / 6 / 8", note: "Private home weddings & farmhouse celebrations" },
      { name: "Bahria Town Lahore", note: "Grand Jamia Mosque nikah, banquet halls & farmhouses" },
      { name: "Gulberg & Model Town", note: "Boutique hotels, family lawns and historic homes" },
      { name: "Lahore Fort & Badshahi", note: "Pre-wedding shoots in Mughal heritage settings" },
      { name: "Shalimar Gardens", note: "Garden ceremonies with imperial backdrops" },
      { name: "Walled City havelis", note: "Intimate authentic ceremonies in restored havelis" },
    ]}
    faqs={[
      { q: "Do you cover ladies-only wedding events in Lahore?", a: "Yes. The network includes women-only crews for privacy-observing functions across Lahore. All ladies-only coverage is delivered exclusively to the bride's family with strict privacy controls." },
      { q: "How early should we book a Lahore wedding photographer?", a: "For peak season (October–March) we recommend 4–6 months ahead. Off-season weddings can often be accommodated on shorter notice — send your brief and the desk will confirm the same day." },
      { q: "Do you travel to suburban Lahore venues like Bedian Road or Raiwind?", a: "Absolutely. Travel within Lahore district is included. Members regularly cover farmhouses on Bedian Road, Raiwind Road and the Defence Raya farms." },
      { q: "Do you offer cinematic videography alongside photography?", a: "Yes. Members shoot both photography and film, and highlight reels or full-length cinematic films can be added to any booking — tell the desk what you want in your brief." },
      { q: "How does booking and payment work?", a: "You send one brief, the desk matches you with a verified member, and your deposit is held by the network — released only on delivery. Rates are advised on enquiry, matched to your coverage and budget band." },
      { q: "What is your typical delivery timeline after a Lahore wedding?", a: "Sneak previews within 48 hours, full edited gallery within 3–4 weeks, album proofs within 6 weeks." },
    ]}
    geo={{ lat: "31.5204", lng: "74.3587" }}
  />
);

export default LahoreWedding;
