
import React from "react";
import AlbumSlide from "./AlbumSlide";

// Album data with expanded authentic Alveena Asif wedding photos
const albumPages = [
  {
    event: "Complete Wedding Journey",
    images: [
      "/generated/alveena-nikah-prayer.jpg",
      "/generated/meraas-film-house-couple-stage.jpg",
      "/generated/saraab-pictures-baraat-entry.jpg",
      "/generated/sarhad-studio-family-group.jpg",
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
    event: "Traditional Elegance",
    images: [
      "/generated/mahtaab-studio-bride-portrait.jpg",
      "/generated/meraas-film-house-groom-portrait.jpg",
      "/generated/chinar-light-bride-portrait.jpg",
      "/generated/alveena-three-generations.jpg",
    ],
    narrative: (
      <>
        <h3 className="text-2xl md:text-3xl font-bold mb-2 text-yellow-200 font-playfair">
          Celebration of Dreams
        </h3>
        <p className="mb-2 text-gray-100 font-playfair">
          From intimate moments to grand celebrations. We capture every detail that makes your wedding uniquely yours.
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
    event: "Modern & Classic Blend",
    images: [
      "/generated/darbar-films-bride-portrait.jpg",
      "/generated/darbar-films-haveli-courtyard.jpg",
      "/generated/kohsar-frames-couple-outdoor.jpg",
    ],
    narrative: (
      <>
        <h3 className="text-2xl md:text-3xl font-bold mb-2 text-yellow-200 font-playfair">
          Timeless Elegance
        </h3>
        <p className="mb-2 text-gray-100 font-playfair">
          Every detail of your bridal journey, from mehndi to grand entrance, captured with artistic excellence.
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
    event: "Family Heritage Celebration",
    images: [
      "/generated/qamar-studio-family-group.jpg",
      "/generated/alveena-family-group.jpg",
      "/generated/anjuman-cinema-baraat-entry.jpg",
      "/generated/bandar-light-couple-outdoor.jpg",
    ],
    narrative: (
      <>
        <h3 className="text-2xl md:text-3xl font-bold mb-2 text-yellow-200 font-playfair">
          Generations United
        </h3>
        <p className="mb-2 text-gray-100 font-playfair">
          Honoring family bonds and cultural heritage. Capturing the love that flows through generations.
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
