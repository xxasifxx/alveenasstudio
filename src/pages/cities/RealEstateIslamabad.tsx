import CityLandingPage from "@/components/CityLandingPage";

const RealEstateIslamabad = () => (
  <CityLandingPage
    path="/real-estate-photography-islamabad"
    title="Real Estate Photographer Islamabad | Property Photos PKR 3,500"
    description="Professional real estate photography in Islamabad from PKR 3,500. F-sectors, DHA, Bahria Town. Drone, virtual staging, next-day delivery for Zameen.com listings."
    keywords="real estate photographer Islamabad, property photographer Islamabad, Zameen listing photos Islamabad, F-7 property photographer, DHA Islamabad real estate photos, Bahria Town property photography, drone photography Islamabad real estate"
    city="Islamabad"
    service="Real Estate"
    h1="Real Estate Photography in Islamabad"
    intro="Listings on Zameen.com and OLX with professional photography sell up to 3× faster. We provide same-week, next-day-delivery property photography across Islamabad — F-sectors, DHA, Bahria Town, Gulberg Greens — for agents, developers and property owners. Wide-angle interiors, drone exteriors, twilight shots and virtual staging available."
    benefits={[
      { title: "Next-day delivery", body: "Edited, ready-to-upload photos within 24 hours of the shoot. Get listings live faster." },
      { title: "Volume-friendly pricing", body: "Per-property pricing from PKR 3,500. Volume packages for active agents from 10 properties/month." },
      { title: "Listing-optimised", body: "Wide-angle, properly exposed interiors that match Zameen.com & graana.com guidelines for premium placement." },
    ]}
    venues={[
      { name: "F-6, F-7, F-8, F-10, F-11", note: "Diplomatic-area homes & apartments" },
      { name: "DHA Islamabad", note: "Phase 1–5 villas, townhouses and plots" },
      { name: "Bahria Town Islamabad", note: "Bahria Enclave, Phase 1–8 properties" },
      { name: "Gulberg Greens & Residencia", note: "Modern homes & farmhouses" },
      { name: "Blue Area & Centaurus", note: "Commercial & retail spaces" },
      { name: "PWD, Soan Gardens", note: "Mid-segment family housing" },
    ]}
    packages={[
      {
        name: "Listing Standard",
        price: "PKR 3,500 / property",
        features: ["20 edited interior + exterior photos", "Wide-angle lens", "Next-day delivery", "Web-optimised + print-ready"],
      },
      {
        name: "Velocity 15 (Volume)",
        price: "PKR 45,000 / 15 properties",
        features: ["15 properties bundle (PKR 3,000 each)", "Priority scheduling", "Drone exterior on every property", "24-hour delivery", "Dedicated account manager"],
        highlight: true,
      },
      {
        name: "Premium Listing",
        price: "PKR 12,500 / property",
        features: ["Wide-angle interiors + drone", "Twilight exterior shot", "Virtual staging (3 rooms)", "Walkthrough video reel", "Floor plan illustration"],
      },
    ]}
    testimonials={[
      { name: "Imran K.", venue: "Real Estate Agent, F-11", quote: "My listings get inquiries 3× faster since switching to Photo Studio. Delivery is always next-day." },
      { name: "Bahria Estate Co.", venue: "Bahria Town Islamabad", quote: "The Velocity 15 package covers our weekly listing pipeline perfectly. Volume pricing made it a no-brainer." },
      { name: "Sana M.", venue: "Property Developer, DHA", quote: "Our pre-launch campaign needed twilight + drone shots and they delivered cinema-grade work in 48 hours." },
    ]}
    faqs={[
      { q: "How quickly can you photograph a property after I book?", a: "Standard turnaround: shoot within 48 hours of booking, photos delivered next day. Same-day shoots available with PKR 1,500 rush surcharge." },
      { q: "Do you provide drone photography in Islamabad?", a: "Yes — for areas where drone flight is permitted (most of DHA, Bahria, Gulberg Greens). Restricted zones near red-zone, airports and government areas excluded by law." },
      { q: "Can I get a volume discount for multiple properties?", a: "Yes. Velocity 15 pricing brings per-property cost to PKR 3,000. For agencies with 30+ listings/month, contact us for custom enterprise pricing." },
      { q: "Do you provide virtual staging?", a: "Yes — empty rooms can be digitally furnished with realistic furniture in your chosen style. PKR 1,500 per room." },
      { q: "Are photos optimised for Zameen.com and Graana?", a: "Yes — we deliver in both web-optimised (for fast listing upload) and print-ready (for brochures) formats." },
    ]}
    geo={{ lat: "33.6844", lng: "73.0479" }}
    serviceType="RealEstatePhotography"
  />
);

export default RealEstateIslamabad;