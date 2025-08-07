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
      id: 'spring-weddings',
      title: 'Spring Wedding Ceremonies',
      category: 'weddings',
      speed: 20,
      direction: 'left',
      images: [
        {
          id: 'img1',
          src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
          title: 'Garden Vows',
          season: 'Spring',
          year: '2024',
          subjects: ['Bride Fatima', 'Groom Ahmed', 'Wedding Party'],
          artisticEffects: ['Golden hour lighting', 'Shallow depth of field', 'Natural bokeh from cherry blossoms'],
          poeticDescription: 'In the garden where cherry blossoms dance with the wind, two souls pledge their eternal spring to one another, surrounded by nature\'s own confetti of falling petals.'
        },
        {
          id: 'img2',
          src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
          title: 'Mehndi Celebration',
          season: 'Spring',
          year: '2024',
          subjects: ['Bride Sarah', 'Family Members', 'Friends'],
          artisticEffects: ['Warm tungsten lighting', 'Close-up macro detail', 'Cultural pattern emphasis'],
          poeticDescription: 'Intricate henna patterns tell stories older than time, each swirl and curve a blessing written in tradition, marking the beginning of a new chapter.'
        },
        {
          id: 'img3',
          src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop',
          title: 'Sacred Exchange',
          season: 'Spring',
          year: '2024',
          subjects: ['Bride Ayesha', 'Groom Hassan'],
          artisticEffects: ['Dramatic side lighting', 'Traditional fabric textures', 'Emotional close-up'],
          poeticDescription: 'In this moment of sacred exchange, promises float like whispered prayers, binding hearts with threads stronger than the finest silk.'
        },
        {
          id: 'img4',
          src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
          title: 'Reception Joy',
          season: 'Spring',
          year: '2024',
          subjects: ['Wedding Guests', 'Couple', 'Extended Family'],
          artisticEffects: ['Motion blur from dancing', 'Colorful ambient lighting', 'Candid emotion capture'],
          poeticDescription: 'Laughter echoes through decorated halls as generations celebrate, each smile a testament to love\'s enduring power to unite families.'
        },
        {
          id: 'img5',
          src: 'https://images.unsplash.com/photo-1594736797933-d0d3960609be?w=800&h=600&fit=crop',
          title: 'Bridal Preparation',
          season: 'Spring',
          year: '2024',
          subjects: ['Bride Zara', 'Mother', 'Sisters'],
          artisticEffects: ['Soft window light', 'Mirror reflections', 'Intimate moments'],
          poeticDescription: 'In quiet moments before the ceremony, generations of wisdom pass through gentle hands preparing a daughter for her new journey.'
        },
        {
          id: 'img6',
          src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=600&fit=crop',
          title: 'Ring Exchange',
          season: 'Spring',
          year: '2024',
          subjects: ['Couple Hands', 'Wedding Rings'],
          artisticEffects: ['Macro photography', 'Shallow focus', 'Symbolic framing'],
          poeticDescription: 'Two circles of gold become eternal symbols, each reflecting infinite possibilities in the light of a new beginning.'
        }
      ]
    },
    {
      id: 'portrait-sessions',
      title: 'Personal Portrait Sessions',
      category: 'portraits',
      speed: 15,
      direction: 'right',
      images: [
        {
          id: 'img7',
          src: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=600&fit=crop',
          title: 'Professional Confidence',
          season: 'Winter',
          year: '2024',
          subjects: ['Dr. Amina Khan'],
          artisticEffects: ['Studio lighting', 'Neutral background', 'Sharp detail focus'],
          poeticDescription: 'Behind confident eyes lies a story of perseverance, each achievement reflected in the subtle curve of a knowing smile.'
        },
        {
          id: 'img8',
          src: 'https://images.unsplash.com/photo-1494790108755-2616c86ca1f5?w=800&h=600&fit=crop',
          title: 'Natural Grace',
          season: 'Autumn',
          year: '2023',
          subjects: ['Zara Ahmed'],
          artisticEffects: ['Natural window light', 'Soft shadows', 'Minimal retouching'],
          poeticDescription: 'Authenticity shines brighter than any filter, captured in moments where pretense falls away and true beauty emerges.'
        },
        {
          id: 'img9',
          src: 'https://images.unsplash.com/photo-1521575107034-e0fa0b594529?w=800&h=600&fit=crop',
          title: 'Generational Bond',
          season: 'Summer',
          year: '2024',
          subjects: ['Grandmother Khadija', 'Mother Sana', 'Daughter Maryam'],
          artisticEffects: ['Three-generation composition', 'Warm family lighting', 'Heritage emphasis'],
          poeticDescription: 'Three generations gather like links in an unbroken chain, wisdom passing from weathered hands to eager young hearts.'
        },
        {
          id: 'img10',
          src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
          title: 'Creative Expression',
          season: 'Spring',
          year: '2024',
          subjects: ['Artist Rahman'],
          artisticEffects: ['Dynamic angles', 'Creative lighting', 'Environmental context'],
          poeticDescription: 'In the studio where dreams take shape, an artist\'s passion illuminates both canvas and soul with equal intensity.'
        },
        {
          id: 'img11',
          src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=600&fit=crop',
          title: 'Quiet Strength',
          season: 'Winter',
          year: '2024',
          subjects: ['Nadia Ali'],
          artisticEffects: ['Minimalist composition', 'Subtle color grading', 'Emotional depth'],
          poeticDescription: 'Strength speaks not in shouted declarations but in the quiet confidence of someone who knows their worth.'
        }
      ]
    },
    {
      id: 'corporate-events',
      title: 'Corporate & Business Events',
      category: 'events',
      speed: 25,
      direction: 'left',
      images: [
        {
          id: 'img12',
          src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop',
          title: 'Leadership Conference',
          season: 'Fall',
          year: '2024',
          subjects: ['CEO Tariq Malik', 'Executive Team'],
          artisticEffects: ['Professional event lighting', 'Wide angle composition', 'Corporate branding focus'],
          poeticDescription: 'Vision takes shape in boardrooms where dreams transform into strategies, and handshakes seal tomorrow\'s possibilities.'
        },
        {
          id: 'img13',
          src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=600&fit=crop',
          title: 'Team Achievement',
          season: 'Winter',
          year: '2024',
          subjects: ['Marketing Team', 'Department Heads'],
          artisticEffects: ['Group dynamics capture', 'Achievement moment focus', 'Professional environment'],
          poeticDescription: 'Success is measured not in individual triumph but in the collective strength of minds working as one toward shared excellence.'
        },
        {
          id: 'img14',
          src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop',
          title: 'Innovation Summit',
          season: 'Spring',
          year: '2024',
          subjects: ['Tech Leaders', 'Startup Founders'],
          artisticEffects: ['Dynamic presentation capture', 'Technology integration', 'Forward-thinking composition'],
          poeticDescription: 'In spaces where future meets present, innovators gather to reshape tomorrow with the power of shared imagination.'
        },
        {
          id: 'img15',
          src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop',
          title: 'Networking Excellence',
          season: 'Summer',
          year: '2024',
          subjects: ['Business Professionals', 'Industry Leaders'],
          artisticEffects: ['Candid interaction capture', 'Professional networking focus', 'Natural business environment'],
          poeticDescription: 'Connections form like bridges between islands of expertise, each conversation a pathway to new possibilities.'
        }
      ]
    },
    {
      id: 'lifestyle-moments',
      title: 'Lifestyle & Family Moments',
      category: 'lifestyle',
      speed: 18,
      direction: 'right',
      images: [
        {
          id: 'img16',
          src: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&h=600&fit=crop',
          title: 'Weekend Family Time',
          season: 'Spring',
          year: '2024',
          subjects: ['Ali Family', 'Children Zain and Layla'],
          artisticEffects: ['Natural outdoor lighting', 'Candid interaction', 'Lifestyle documentation'],
          poeticDescription: 'In simple moments of togetherness, love writes its most beautiful chapters—unscripted, unposed, utterly genuine.'
        },
        {
          id: 'img17',
          src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
          title: 'Cultural Celebration',
          season: 'Summer',
          year: '2024',
          subjects: ['Extended Family', 'Children', 'Elderly Relatives'],
          artisticEffects: ['Festival lighting', 'Cultural elements', 'Multi-generational composition'],
          poeticDescription: 'Heritage lives in the laughter of children during Eid, where tradition passes like sweet dates from elder hands to younger souls.'
        },
        {
          id: 'img18',
          src: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=800&h=600&fit=crop',
          title: 'Home Stories',
          season: 'Winter',
          year: '2024',
          subjects: ['Hassan Family', 'Daily Life Moments'],
          artisticEffects: ['Intimate home lighting', 'Documentary style', 'Authentic moments'],
          poeticDescription: 'Home is where stories unfold naturally, each room holding memories that matter more than any grand occasion.'
        },
        {
          id: 'img19',
          src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=600&fit=crop',
          title: 'Personal Journey',
          season: 'Autumn',
          year: '2024',
          subjects: ['Individual Lifestyle', 'Personal Growth'],
          artisticEffects: ['Reflective composition', 'Personal space documentation', 'Introspective lighting'],
          poeticDescription: 'Every personal journey deserves documentation, each step forward a testament to growth and self-discovery.'
        }
      ]
    }
  ];

  return (
    <section className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-ballet gold-text-gradient mb-6">
            Portfolio Reels
          </h2>
          <p className="text-xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
            Each reel moves at its own rhythm, telling unique stories through motion
          </p>
        </div>

        <div className="space-y-8">
          {filmReels.map((reel) => (
            <InfiniteFilmReel
              key={reel.id}
              reel={reel}
              onImageClick={setSelectedImage}
            />
          ))}
        </div>
      </div>

      {/* Enhanced Mobile-Optimized Image Detail Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="max-w-4xl w-full bg-black border border-yellow-400/20 rounded-xl p-4 md:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile-first responsive layout */}
            <div className="flex flex-col md:grid md:grid-cols-2 gap-4 md:gap-8">
              {/* Enhanced image with advanced mobile touch support */}
              <div className="relative">
                <EnhancedTouchImage
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-64 md:h-96 object-cover rounded-lg"
                />
                {/* Mobile close button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-2 right-2 md:hidden bg-black/80 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg touch-manipulation"
                  style={{ minHeight: '44px', minWidth: '44px' }}
                  aria-label="Close image details"
                >
                  ×
                </button>
              </div>
              
              <div className="text-white">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl md:text-2xl font-playfair text-yellow-400">{selectedImage.title}</h3>
                  {/* Desktop close button */}
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="hidden md:block text-gray-400 hover:text-white text-2xl"
                    aria-label="Close image details"
                  >
                    ×
                  </button>
                </div>
                
                <p className="font-playfair italic text-gray-300 mb-6 leading-relaxed text-sm md:text-base">
                  {selectedImage.poeticDescription}
                </p>
                
                <div className="space-y-3 md:space-y-4 text-sm">
                  <div>
                    <span className="text-yellow-400">Context:</span> {selectedImage.season} {selectedImage.year}
                  </div>
                  <div>
                    <span className="text-yellow-400">Subjects:</span> {selectedImage.subjects.join(', ')}
                  </div>
                  <div>
                    <span className="text-yellow-400">Artistic Effects:</span> {selectedImage.artisticEffects.join(', ')}
                  </div>
                </div>
              </div>
            </div>
            <motion.button
              className="mt-6 px-6 py-3 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition-colors touch-manipulation font-medium"
              style={{ minHeight: '44px', minWidth: '120px' }}
              onClick={() => setSelectedImage(null)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Close Sacred Moment details"
            >
              Close Sacred Moment
            </motion.button>
          </div>
        </div>
      )}
    </section>
  );
};

interface InfiniteFilmReelProps {
  reel: FilmReelData;
  onImageClick: (image: ImageData) => void;
}

const InfiniteFilmReel: React.FC<InfiniteFilmReelProps> = ({ reel, onImageClick }) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, scrollLeft: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();

  const ITEM_WIDTH = 280;
  const GAP = 16;
  const TOTAL_ITEM_WIDTH = ITEM_WIDTH + GAP;

  // Create triple array for seamless infinite loop
  const tripleImages = [...reel.images, ...reel.images, ...reel.images];
  const maxScroll = reel.images.length * TOTAL_ITEM_WIDTH;

  // Auto-scroll animation
  useEffect(() => {
    if (isDragging) return;

    const animate = () => {
      setScrollPosition(prev => {
        const direction = reel.direction === 'left' ? 1 : -1;
        const newPosition = prev + (reel.speed * direction * 0.016); // 60fps
        
        // Reset position for infinite loop
        if (direction > 0 && newPosition >= maxScroll) {
          return newPosition - maxScroll;
        } else if (direction < 0 && newPosition <= -maxScroll) {
          return newPosition + maxScroll;
        }
        
        return newPosition;
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isDragging, reel.speed, reel.direction, maxScroll]);

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX,
      scrollLeft: scrollPosition
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - dragStart.x;
    const newPosition = dragStart.scrollLeft - deltaX;
    
    // Handle infinite loop boundaries
    if (newPosition >= maxScroll) {
      setScrollPosition(newPosition - maxScroll);
      setDragStart({ x: e.clientX, scrollLeft: newPosition - maxScroll });
    } else if (newPosition <= -maxScroll) {
      setScrollPosition(newPosition + maxScroll);
      setDragStart({ x: e.clientX, scrollLeft: newPosition + maxScroll });
    } else {
      setScrollPosition(newPosition);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Enhanced touch handlers for mobile optimization
  const handleTouchStart = (e: React.TouchEvent) => {
    // Prevent default to avoid scrolling conflicts on mobile
    e.preventDefault();
    setIsDragging(true);
    setDragStart({
      x: e.touches[0].clientX,
      scrollLeft: scrollPosition
    });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    
    // Prevent default scrolling behavior
    e.preventDefault();
    
    const deltaX = e.touches[0].clientX - dragStart.x;
    const newPosition = dragStart.scrollLeft - deltaX;
    
    // Enhanced infinite loop handling with smoother transitions
    if (newPosition >= maxScroll) {
      setScrollPosition(newPosition - maxScroll);
      setDragStart({ x: e.touches[0].clientX, scrollLeft: newPosition - maxScroll });
    } else if (newPosition <= -maxScroll) {
      setScrollPosition(newPosition + maxScroll);
      setDragStart({ x: e.touches[0].clientX, scrollLeft: newPosition + maxScroll });
    } else {
      setScrollPosition(newPosition);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    // Add momentum scrolling for better mobile feel
    e.preventDefault();
    setIsDragging(false);
    
    // Optional: Add momentum/inertia scrolling here
    // This could be enhanced with velocity calculation for natural feel
  };

  return (
    <div className="relative mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-playfair text-yellow-400">{reel.title}</h3>
        <div className="text-sm text-gray-400">
          {reel.direction === 'left' ? '←' : '→'} Auto-scrolling at {reel.speed}px/s
        </div>
      </div>
      
      <div
        ref={containerRef}
        className="overflow-hidden bg-black/50 rounded-xl border border-yellow-400/20 p-4 cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex gap-4 will-change-transform"
          style={{
            transform: `translateX(-${scrollPosition}px)`,
            width: `${tripleImages.length * TOTAL_ITEM_WIDTH}px`
          }}
        >
          {tripleImages.map((image, index) => (
            <motion.div
              key={`${image.id}-${index}`}
              className="flex-shrink-0 w-64 h-40 cursor-pointer relative group touch-manipulation"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }} // Mobile tap feedback
              onClick={() => !isDragging && onImageClick(image)}
              style={{ 
                pointerEvents: isDragging ? 'none' : 'auto',
                // Ensure minimum touch target size for mobile accessibility
                minHeight: '44px',
                minWidth: '44px'
              }}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover rounded-lg border border-yellow-400/30"
                draggable={false}
              />
              
              {/* Film perforations */}
              <div className="absolute left-0 top-0 bottom-0 w-4 bg-black/80 flex flex-col justify-evenly items-center">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="w-2 h-1 bg-yellow-400/60 rounded-full" />
                ))}
              </div>
              
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                <div className="text-center text-white">
                  <p className="font-playfair italic text-sm">{image.title}</p>
                  <p className="text-xs text-gray-300">{image.season} {image.year}</p>
                  <p className="text-xs text-yellow-400 mt-1">Click to view</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Enhanced Touch Image Component with Pinch-to-Zoom
interface EnhancedTouchImageProps {
  src: string;
  alt: string;
  className?: string;
}

const EnhancedTouchImage: React.FC<EnhancedTouchImageProps> = ({ src, alt, className }) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isZoomed, setIsZoomed] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);
  const [initialDistance, setInitialDistance] = useState(0);
  const [initialScale, setInitialScale] = useState(1);

  // Calculate distance between two touch points
  const getDistance = (touches: React.TouchList) => {
    if (touches.length < 2) return 0;
    const touch1 = touches[0];
    const touch2 = touches[1];
    return Math.sqrt(
      Math.pow(touch2.clientX - touch1.clientX, 2) + 
      Math.pow(touch2.clientY - touch1.clientY, 2)
    );
  };

  // Handle pinch-to-zoom start
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const distance = getDistance(e.touches);
      setInitialDistance(distance);
      setInitialScale(scale);
    }
  };

  // Handle pinch-to-zoom move
  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && initialDistance > 0) {
      e.preventDefault();
      const currentDistance = getDistance(e.touches);
      const scaleChange = currentDistance / initialDistance;
      const newScale = Math.max(1, Math.min(3, initialScale * scaleChange));
      
      setScale(newScale);
      setIsZoomed(newScale > 1);
    }
  };

  // Handle touch end
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length < 2) {
      setInitialDistance(0);
      setInitialScale(scale);
    }
  };

  // Double tap to zoom
  const handleDoubleClick = () => {
    if (isZoomed) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
      setIsZoomed(false);
    } else {
      setScale(2);
      setIsZoomed(true);
    }
  };

  // Reset zoom when image changes
  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setIsZoomed(false);
  }, [src]);

  return (
    <div
      ref={imageRef}
      className={`relative overflow-hidden ${className}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onDoubleClick={handleDoubleClick}
      style={{ touchAction: isZoomed ? 'none' : 'auto' }}
    >
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        style={{
          scale,
          x: position.x,
          y: position.y,
        }}
        animate={{
          scale,
          x: position.x,
          y: position.y,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30
        }}
        drag={isZoomed}
        dragConstraints={imageRef}
        dragElastic={0.1}
        onDrag={(_, info) => {
          if (isZoomed) {
            setPosition({
              x: info.offset.x,
              y: info.offset.y
            });
          }
        }}
      />
      
      {/* Zoom indicator for mobile users */}
      {!isZoomed && (
        <div className="absolute bottom-2 left-2 md:hidden bg-black/60 text-white text-xs px-2 py-1 rounded">
          Double tap to zoom
        </div>
      )}
      
      {/* Reset zoom button when zoomed */}
      {isZoomed && (
        <button
          onClick={() => {
            setScale(1);
            setPosition({ x: 0, y: 0 });
            setIsZoomed(false);
          }}
          className="absolute bottom-2 left-2 bg-yellow-400 text-black text-xs px-3 py-1 rounded touch-manipulation"
          style={{ minHeight: '32px' }}
          aria-label="Reset zoom"
        >
          Reset Zoom
        </button>
      )}
    </div>
  );
};

export default FilmReelPortfolio;
