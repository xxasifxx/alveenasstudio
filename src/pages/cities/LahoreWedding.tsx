import CityLandingPage from "@/components/CityLandingPage";

const LahoreWedding = () => (
  <CityLandingPage
    path="/lahore-wedding-photographer"
    title="Wedding Photographer Lahore | Nikah, Mehndi & Walima"
    description="Top wedding photographer in Lahore. DHA, Bahria Town, Gulberg & heritage venues. Nikah, mehndi, baraat & walima coverage. Packages from PKR 85,000."
    keywords="wedding photographer Lahore, Lahore wedding photography, mehndi photographer Lahore, walima photographer DHA, baraat photography Bahria Town, nikah photographer Lahore, Lahore Fort wedding, Pearl Continental Lahore wedding"
    city="Lahore"
    service="Wedding"
    h1="Wedding Photography in Lahore"
    intro="From the gilded halls of Pearl Continental to the moonlit courtyards of Lahore Fort, we've documented hundreds of Lahori weddings with the cultural depth and editorial eye that families remember for generations. Whether your celebration spans DHA, Bahria Town, Gulberg or the Walled City, every nikah, mehndi, baraat and walima is handled with the discretion, modesty and reverence Lahori families expect."
    benefits={[
      { title: "Cultural fluency", body: "Fluent in Urdu and Punjabi. We understand prayer-time considerations, modesty preferences, and the subtle hierarchies of extended Lahori families." },
      { title: "Venue specialists", body: "We know the lighting at Royal Palm, the timings at Faletti's, and the hidden corners of Mughal heritage sites — no wasted shoot time." },
      { title: "Editorial finish", body: "Magazine-grade colour grading and album design. Cinematic films optional. Delivered on schedule, every time." },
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
    packages={[
      {
        name: "Essential Nikah",
        price: "PKR 85,000",
        features: ["4-hour Nikah coverage", "150 edited photos", "Online gallery", "USB delivery"],
      },
      {
        name: "Signature Wedding",
        price: "PKR 165,000",
        features: ["Mehndi + Nikah/Baraat coverage", "400 edited photos", "Highlight reel (3 min)", "Premium album", "Two photographers"],
        highlight: true,
      },
      {
        name: "Heritage Collection",
        price: "PKR 290,000+",
        features: ["Full 3-event coverage", "800+ edited photos", "Cinematic 8-min film", "Designer hardcover album", "Drone (where permitted)", "Same-day social previews"],
      },
    ]}
    testimonials={[
      { name: "Ayesha & Bilal", venue: "Royal Palm, Lahore", quote: "They captured every dua, every glance between our families. The album feels like an heirloom already." },
      { name: "The Khan family", venue: "DHA Phase 6, Lahore", quote: "Respectful, punctual, and genuinely artistic. The mehndi photos brought Ammi to tears." },
      { name: "Hira & Usman", venue: "Pearl Continental, Lahore", quote: "Editorial-quality work without the awkward posing. Our walima film is cinema." },
    ]}
    faqs={[
      { q: "Do you cover ladies-only wedding events in Lahore?", a: "Yes. We have a female photography team specifically for purdah-observing functions across Lahore. All ladies-only coverage is delivered exclusively to the bride's family with strict privacy controls." },
      { q: "How early should we book a Lahore wedding photographer?", a: "For peak season (October–March) we recommend booking 4–6 months ahead. Off-season weddings can often be accommodated on shorter notice." },
      { q: "Do you travel to suburban Lahore venues like Bedian Road or Raiwind?", a: "Absolutely. Travel within Lahore district is included. We regularly cover farmhouses on Bedian Road, Raiwind Road and the Defence Raya farms." },
      { q: "Do you offer cinematic videography alongside photography?", a: "Yes. Our Signature and Heritage collections include highlight reels, and full-length cinematic films can be added to any package." },
      { q: "What is your typical delivery timeline after a Lahore wedding?", a: "Sneak previews within 48 hours, full edited gallery within 3–4 weeks, album proofs within 6 weeks." },
    ]}
    geo={{ lat: "31.5204", lng: "74.3587" }}
    serviceType="WeddingPhotography"
  />
);

export default LahoreWedding;