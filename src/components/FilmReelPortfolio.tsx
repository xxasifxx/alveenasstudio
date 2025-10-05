import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface ImageData {
  id: string;
  src: string;
  title: string;
  season: string;
  year: string;
  subjects: string[];
  artisticEffects: string[];
  poeticDescription: string;
}

interface FilmReelData {
  id: string;
  title: string;
  category: 'weddings' | 'portraits' | 'events' | 'lifestyle';
  images: ImageData[];
  speed: number; // pixels per second
  direction: 'left' | 'right';
}

const FilmReelPortfolio = () => {
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);

  const filmReels: FilmReelData[] = [
    {
      id: 'wedding-ceremonies',
      title: 'Wedding Ceremonies',
      category: 'weddings',
      speed: 20,
      direction: 'left',
      images: [
        {
          id: 'wedding1',
          src: '/lovable-uploads/wedding-venue-chandeliers.jpg',
          title: 'Sacred Venue',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Wedding Venue', 'Elegant Decor', 'Sacred Space'],
          artisticEffects: ['Golden hour lighting', 'Architectural beauty', 'Cultural elegance'],
          poeticDescription: 'Where golden chandeliers witness sacred promises, and every corner whispers tales of eternal love.'
        },
        {
          id: 'wedding2',
          src: '/lovable-uploads/wedding-couple-portrait.jpg',
          title: 'United in Love',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Bride', 'Groom', 'Sacred Bond'],
          artisticEffects: ['Intimate portraiture', 'Cultural authenticity', 'Emotional depth'],
          poeticDescription: 'Two souls, one journey - captured in a moment that reflects the depth of Pakistani wedding traditions.'
        },
        {
          id: 'wedding3',
          src: '/lovable-uploads/baraat-family-entrance.jpg',
          title: 'Grand Entrance',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Baraat', 'Family', 'Celebration'],
          artisticEffects: ['Dynamic motion', 'Cultural celebration', 'Family bonds'],
          poeticDescription: 'The groom arrives with pride as families unite in celebration, honoring traditions passed through generations.'
        },
        {
          id: 'wedding4',
          src: '/lovable-uploads/couple-sparklers-entry.jpg',
          title: 'Sparkling Celebration',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Couple', 'Grand Entry', 'Celebration'],
          artisticEffects: ['Dramatic lighting', 'Motion capture', 'Cinematic composition'],
          poeticDescription: 'Amidst a shower of sparks, love illuminates the night as two hearts begin their shared journey.'
        },
        {
          id: 'wedding5',
          src: '/lovable-uploads/bride-mehndi-closeup.jpg',
          title: 'Bridal Elegance',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Bride', 'Mehndi', 'Traditional Beauty'],
          artisticEffects: ['Close-up detail', 'Cultural artistry', 'Intimate beauty'],
          poeticDescription: 'Intricate mehndi patterns tell stories of tradition, blessing, and the beautiful journey ahead.'
        },
        {
          id: 'wedding6',
          src: '/lovable-uploads/family-group-portrait.jpg',
          title: 'Family United',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Extended Family', 'Celebration', 'Unity'],
          artisticEffects: ['Group portraiture', 'Family bonds', 'Generational love'],
          poeticDescription: 'When families unite in celebration, every face tells a story of love, hope, and shared dreams.'
        }
      ]
    },
    {
      id: 'family-portraits',
      title: 'Family Portraits',
      category: 'portraits',
      speed: 25,
      direction: 'right',
      images: [
        {
          id: 'family1',
          src: '/lovable-uploads/family-group-portrait.jpg',
          title: 'Generations Together',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Multi-generational Family', 'Unity', 'Heritage'],
          artisticEffects: ['Classic portraiture', 'Family bonds', 'Cultural authenticity'],
          poeticDescription: 'Three generations stand together, each face a chapter in the beautiful story of family heritage.'
        },
        {
          id: 'family2',
          src: '/lovable-uploads/family-intimate-moment.jpg',
          title: 'Intimate Moments',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Family', 'Candid Moments', 'Love'],
          artisticEffects: ['Natural light', 'Emotional capture', 'Authentic moments'],
          poeticDescription: 'In quiet moments of togetherness, families reveal their deepest bonds and purest love.'
        },
        {
          id: 'family3',
          src: '/lovable-uploads/wedding-couple-portrait.jpg',
          title: 'Couple\'s Journey',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Couple', 'Love Story', 'Partnership'],
          artisticEffects: ['Romantic lighting', 'Intimate composition', 'Emotional depth'],
          poeticDescription: 'Every couple has a unique story - we capture the authenticity that makes yours special.'
        }
      ]
    },
    {
      id: 'special-events',
      title: 'Special Events',
      category: 'events',
      speed: 22,
      direction: 'left',
      images: [
        {
          id: 'event1',
          src: '/lovable-uploads/baraat-family-entrance.jpg',
          title: 'Baraat Procession',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Baraat', 'Family Celebration', 'Cultural Event'],
          artisticEffects: ['Dynamic capture', 'Cultural authenticity', 'Celebration energy'],
          poeticDescription: 'The baraat arrives with music and joy, as families celebrate the sacred union with pride.'
        },
        {
          id: 'event2',
          src: '/lovable-uploads/couple-sparklers-entry.jpg',
          title: 'Grand Reception',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Reception', 'Celebration', 'Grand Entry'],
          artisticEffects: ['Dramatic lighting', 'Motion blur', 'Cinematic moments'],
          poeticDescription: 'Under a canopy of light, the couple makes their grand entrance into a new chapter of life.'
        },
        {
          id: 'event3',
          src: '/lovable-uploads/wedding-venue-chandeliers.jpg',
          title: 'Venue Elegance',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Venue', 'Decor', 'Ambiance'],
          artisticEffects: ['Architectural photography', 'Ambient lighting', 'Cultural aesthetics'],
          poeticDescription: 'Every venue tells its own story through the careful details that make each celebration unique.'
        }
      ]
    },
    {
      id: 'cultural-moments',
      title: 'Cultural Moments',
      category: 'lifestyle',
      speed: 18,
      direction: 'right',
      images: [
        {
          id: 'cultural1',
          src: '/lovable-uploads/bride-mehndi-closeup.jpg',
          title: 'Mehndi Artistry',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Bride', 'Mehndi', 'Tradition'],
          artisticEffects: ['Macro detail', 'Cultural celebration', 'Traditional art'],
          poeticDescription: 'Ancient traditions of henna art connect generations through beautiful patterns of blessing.'
        },
        {
          id: 'cultural2',
          src: '/lovable-uploads/family-intimate-moment.jpg',
          title: 'Family Bonds',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Family', 'Multi-generational', 'Heritage'],
          artisticEffects: ['Natural moments', 'Emotional depth', 'Authentic connection'],
          poeticDescription: 'Where Dadi\'s wisdom meets Ammi\'s love - capturing the chain of Pakistani family heritage.'
        },
        {
          id: 'cultural3',
          src: '/lovable-uploads/wedding-couple-portrait.jpg',
          title: 'Modern Tradition',
          season: 'All Seasons',
          year: '2024',
          subjects: ['Couple', 'Cultural Blend', 'Contemporary'],
          artisticEffects: ['Classic with modern twist', 'Cultural respect', 'Timeless elegance'],
          poeticDescription: 'Honoring tradition while embracing the contemporary - the perfect blend of past and present.'
        }
      ]
    }
  ];

  // Image Detail Modal
  // Infinite Film Reel Component
  // Enhanced Touch Image Component with Pinch-to-Zoom

  return (
    <section id="portfolio" className="w-full bg-gradient-to-br from-black via-gray-900 to-black py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.h2 
          className="text-5xl md:text-6xl font-ballet gold-text-gradient text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Our Portfolio
        </motion.h2>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-6"></div>
        <motion.p 
          className="text-xl text-gray-300 font-playfair italic text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Authentic moments from Pakistani weddings and celebrations, captured with cultural understanding and artistic excellence
        </motion.p>
      </div>

      <div className="space-y-16">
        {filmReels.map((reel, index) => (
          <motion.div
            key={reel.id}
            initial={{ opacity: 0, x: reel.direction === 'left' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <InfiniteFilmReel 
              {...reel} 
              onImageClick={(image) => setSelectedImage(image)}
            />
          </motion.div>
        ))}
      </div>

      {/* Image Detail Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div 
            className="max-w-5xl w-full bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-2xl overflow-hidden border border-yellow-400/30 shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <EnhancedTouchImage 
                src={selectedImage.src} 
                alt={selectedImage.title}
              />
              
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm text-white rounded-full p-3 hover:bg-black transition-colors z-10"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-8">
              <h3 className="text-3xl font-playfair gold-text-gradient mb-2">{selectedImage.title}</h3>
              <p className="text-gray-400 mb-4">{selectedImage.season} {selectedImage.year}</p>
              
              <p className="text-gray-300 font-playfair italic leading-relaxed mb-6">
                "{selectedImage.poeticDescription}"
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-yellow-400 font-semibold mb-2">Featured Subjects</h4>
                  <ul className="space-y-1">
                    {selectedImage.subjects.map((subject, idx) => (
                      <li key={idx} className="text-gray-300">• {subject}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-yellow-400 font-semibold mb-2">Artistic Techniques</h4>
                  <ul className="space-y-1">
                    {selectedImage.artisticEffects.map((effect, idx) => (
                      <li key={idx} className="text-gray-300">• {effect}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

// Infinite Film Reel Component
const InfiniteFilmReel: React.FC<FilmReelData & { onImageClick: (image: ImageData) => void }> = ({
  title,
  images,
  speed,
  direction,
  onImageClick
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const animationRef = useRef<number>();

  // Duplicate images for seamless loop
  const duplicatedImages = [...images, ...images, ...images];

  useEffect(() => {
    const container = containerRef.current;
    if (!container || isDragging) return;

    let currentScroll = container.scrollLeft;
    const maxScroll = container.scrollWidth / 3;
    
    const animate = () => {
      if (direction === 'left') {
        currentScroll += speed / 60;
        if (currentScroll >= maxScroll * 2) {
          currentScroll = maxScroll;
        }
      } else {
        currentScroll -= speed / 60;
        if (currentScroll <= 0) {
          currentScroll = maxScroll;
        }
      }
      
      container.scrollLeft = currentScroll;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [speed, direction, isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (containerRef.current?.offsetLeft || 0));
    setScrollLeft(containerRef.current?.scrollLeft || 0);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (containerRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (containerRef.current) {
      containerRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - (containerRef.current?.offsetLeft || 0));
    setScrollLeft(containerRef.current?.scrollLeft || 0);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - (containerRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (containerRef.current) {
      containerRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  return (
    <div className="mb-12">
      <h3 className="text-3xl font-playfair text-yellow-400 mb-6 px-6">{title}</h3>
      
      <div
        ref={containerRef}
        className="overflow-x-hidden cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchMove={handleTouchMove}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="flex gap-6 w-max px-6">
          {duplicatedImages.map((image, index) => (
            <div
              key={`${image.id}-${index}`}
              className="flex-shrink-0 w-80 h-60 relative group rounded-xl overflow-hidden border-2 border-yellow-400/20 hover:border-yellow-400/60 transition-all duration-300 cursor-pointer"
              onClick={() => onImageClick(image)}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                draggable="false"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h4 className="text-white font-playfair text-lg mb-1">{image.title}</h4>
                  <p className="text-gray-300 text-sm">{image.season} {image.year}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Enhanced Touch Image Component with Pinch-to-Zoom
const EnhancedTouchImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [lastTap, setLastTap] = useState(0);
  
  const imageRef = useRef<HTMLDivElement>(null);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY * -0.01;
    const newScale = Math.min(Math.max(1, scale + delta), 4);
    setScale(newScale);
    
    if (newScale === 1) {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleDoubleTap = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    
    if (now - lastTap < DOUBLE_TAP_DELAY) {
      if (scale === 1) {
        setScale(2);
      } else {
        setScale(1);
        setPosition({ x: 0, y: 0 });
      }
    }
    
    setLastTap(now);
  };

  const resetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div 
      ref={imageRef}
      className="relative w-full h-[60vh] bg-black overflow-hidden"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onClick={handleDoubleTap}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain transition-transform duration-200"
        style={{
          transform: `scale(${scale}) translate(${position.x / scale}px, ${position.y / scale}px)`,
          cursor: scale > 1 ? 'grab' : 'zoom-in'
        }}
        draggable="false"
      />
      
      {scale > 1 && (
        <button
          onClick={resetZoom}
          className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-black transition-colors"
        >
          Reset Zoom
        </button>
      )}
      
      {scale === 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm">
          Double-tap or scroll to zoom
        </div>
      )}
    </div>
  );
};

export default FilmReelPortfolio;

