
import React from "react";
import AlbumSlide from "./AlbumSlide";

// Album data with reliable Unsplash stock images
const albumPages = [
  {
    event: "Nikkah/Baraat Celebration",
    images: [
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800",
      "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=800",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=800",
    ],
    narrative: (
      <>
        <h3 className="text-2xl md:text-3xl font-bold mb-2 text-yellow-200 font-playfair">
          Sacred Promises in Golden Light
        </h3>
        <p className="mb-2 text-gray-100 font-playfair">
          Traditional ceremonies captured with reverence and artistry. Every ritual, every emotion preserved in timeless beauty.
          <br />
          <span className="block mt-2 text-yellow-400 font-semibold">
            Investment: Gold Package (200–400K PKR)
          </span>
        </p>
      </>
    ),
    finalStatement: (
      <span>Heritage and love, beautifully intertwined.</span>
    ),
    layoutType: 'infinite' as const,
  },
  {
    event: "Royal Destination Wedding",
    images: [
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800",
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800",
      "https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?q=80&w=800",
      "https://images.unsplash.com/photo-1507217633297-c9815ce2c860?q=80&w=800",
    ],
    narrative: (
      <>
        <h3 className="text-2xl md:text-3xl font-bold mb-2 text-yellow-200 font-playfair">
          Palace of Dreams
        </h3>
        <p className="mb-2 text-gray-100 font-playfair">
          Destination weddings in breathtaking venues. From historic palaces to modern luxury resorts, we capture your story against the world's most beautiful backdrops.
          <br />
          <span className="block mt-2 text-yellow-400 font-semibold">
            Investment: Platinum Exclusive (800K–1.5M+ PKR)
          </span>
        </p>
      </>
    ),
    finalStatement: (
      <span>Where dreams become legendary memories.</span>
    ),
    layoutType: 'split' as const,
  },
  {
    event: "Modern Minimalist Elegance",
    images: [
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800",
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?q=80&w=800",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800",
    ],
    narrative: (
      <>
        <h3 className="text-2xl md:text-3xl font-bold mb-2 text-yellow-200 font-playfair">
          Contemporary Sophistication
        </h3>
        <p className="mb-2 text-gray-100 font-playfair">
          Clean lines meet pure emotion. Modern couples choosing sophistication over excess, where every detail speaks volumes through its simplicity.
          <br />
          <span className="block mt-2 text-yellow-400 font-semibold">
            Investment: Signature Contemporary (350–600K PKR)
          </span>
        </p>
      </>
    ),
    finalStatement: (
      <span>Elegance in its purest form.</span>
    ),
    layoutType: 'masonry' as const,
  },
  {
    event: "Cultural Heritage Celebration",
    images: [
      "https://images.unsplash.com/photo-1617972882850-ac7040b98737?q=80&w=800",
      "https://images.unsplash.com/photo-1604604245986-dd2b8df9837b?q=80&w=800",
      "https://images.unsplash.com/photo-1630526720753-aa4e986c41c4?q=80&w=800",
      "https://images.unsplash.com/photo-1630526738582-6bb75e3ff35a?q=80&w=800",
    ],
    narrative: (
      <>
        <h3 className="text-2xl md:text-3xl font-bold mb-2 text-yellow-200 font-playfair">
          Traditions Reimagined
        </h3>
        <p className="mb-2 text-gray-100 font-playfair">
          Ancient rituals through a contemporary lens. Honoring cultural heritage while creating fresh, artistic interpretations of timeless ceremonies.
          <br />
          <span className="block mt-2 text-yellow-400 font-semibold">
            Investment: Cultural Premium (450–750K PKR)
          </span>
        </p>
      </>
    ),
    finalStatement: (
      <span>Past and future united in celebration.</span>
    ),
    layoutType: 'circular' as const,
  },
];

const FeaturedWeddingAlbum = () => {
  return (
    <section
      id="featured-album"
      className="relative w-full bg-gradient-to-br from-black via-gray-900 to-black"
    >
      <div className="w-full max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-playfair mb-8 text-yellow-200">
            Signature Collections
          </h2>
          <p className="text-yellow-100/80 text-lg md:text-xl font-playfair max-w-3xl mx-auto">
            Each collection represents our commitment to storytelling through artistry. 
            Limited availability ensures every couple receives our undivided attention.
          </p>
        </div>
        
        <div className="space-y-20">
          {albumPages.map((page, idx) => (
            <AlbumSlide
              key={idx}
              event={page.event}
              images={page.images}
              narrative={page.narrative}
              isActive={true}
              finalStatement={page.finalStatement}
              layoutType={page.layoutType}
            />
          ))}
        </div>
        
        <div className="text-center mt-20 p-8 bg-gradient-to-r from-yellow-900/20 to-yellow-800/20 rounded-2xl border border-yellow-700/30">
          <p className="text-yellow-300 text-lg font-playfair">
            <span className="block font-semibold mb-2">
              Ready to create your signature collection?
            </span>
            Limited bookings available. Each wedding is a unique masterpiece.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWeddingAlbum;
