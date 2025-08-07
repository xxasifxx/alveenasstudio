import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
  priority?: boolean;
  onLoad?: () => void;
  onError?: () => void;
  onClick?: () => void;
  draggable?: boolean;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  placeholder,
  priority = false,
  onLoad,
  onError,
  onClick,
  draggable = false
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Enhanced Intersection Observer for intelligent lazy loading
  useEffect(() => {
    if (priority) return; // Skip lazy loading for priority images

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        // Enhanced preloading distance for better perceived performance
        rootMargin: '100px 0px 100px 0px', // Start loading 100px before/after image comes into view
        threshold: [0, 0.1, 0.25] // Multiple thresholds for better detection
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    observerRef.current = observer;

    return () => {
      observer.disconnect();
    };
  }, [priority]);

  // Intelligent preloading for critical images
  useEffect(() => {
    if (priority && src) {
      // Preload critical images immediately
      const preloadLink = document.createElement('link');
      preloadLink.rel = 'preload';
      preloadLink.as = 'image';
      preloadLink.href = getOptimizedImageUrl(src, 'webp');
      preloadLink.type = 'image/webp';
      document.head.appendChild(preloadLink);

      // Cleanup preload link
      return () => {
        if (document.head.contains(preloadLink)) {
          document.head.removeChild(preloadLink);
        }
      };
    }
  }, [priority, src]);

  // Generate optimized image URLs
  const getOptimizedImageUrl = (originalUrl: string, format: 'webp' | 'avif' | 'jpg' = 'webp') => {
    if (originalUrl.includes('unsplash.com')) {
      // Add format and quality parameters for Unsplash
      const url = new URL(originalUrl);
      url.searchParams.set('fm', format);
      url.searchParams.set('q', '85'); // High quality but optimized
      url.searchParams.set('auto', 'format,compress');
      return url.toString();
    }
    return originalUrl;
  };

  const handleImageLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleImageError = () => {
    setHasError(true);
    onError?.();
  };

  // Enhanced placeholder with sophisticated ornate styling
  const PlaceholderComponent = () => (
    <div className={`${className} bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-400/20 flex items-center justify-center relative overflow-hidden`}>
      {/* Enhanced ornate loading animation with GPU acceleration */}
      <div 
        className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent animate-shimmer"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      />
      
      {/* Ornate border decoration */}
      <div className="absolute inset-2 border border-yellow-400/10 rounded-sm" />
      <div className="absolute inset-4 border border-yellow-400/5 rounded-sm" />
      
      {/* Sacred moments loading icon with enhanced styling */}
      <div className="text-yellow-400/60 text-center relative z-10">
        <div className="w-8 h-8 mx-auto mb-2 border-2 border-yellow-400/40 border-t-yellow-400 rounded-full animate-spin gpu-accelerated" />
        <p className="text-xs font-playfair italic opacity-80">Preparing sacred moment...</p>
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent mt-2" />
      </div>
    </div>
  );

  // Error state with ornate styling
  const ErrorComponent = () => (
    <div className={`${className} bg-gradient-to-br from-gray-800 to-gray-900 border border-red-400/20 flex items-center justify-center`}>
      <div className="text-red-400/60 text-center">
        <div className="w-8 h-8 mx-auto mb-2 text-red-400/60">
          <svg fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </div>
        <p className="text-xs font-playfair italic">Image unavailable</p>
      </div>
    </div>
  );

  if (hasError) {
    return <ErrorComponent />;
  }

  if (!isInView) {
    return <div ref={imgRef}><PlaceholderComponent /></div>;
  }

  return (
    <div ref={imgRef} className="relative">
      {/* Show placeholder while loading */}
      {!isLoaded && <PlaceholderComponent />}
      
      {/* Progressive image loading with multiple formats */}
      <picture>
        {/* AVIF format for modern browsers */}
        <source 
          srcSet={getOptimizedImageUrl(src, 'avif')} 
          type="image/avif" 
        />
        
        {/* WebP format for most browsers */}
        <source 
          srcSet={getOptimizedImageUrl(src, 'webp')} 
          type="image/webp" 
        />
        
        {/* Fallback JPEG */}
        <motion.img
          src={getOptimizedImageUrl(src, 'jpg')}
          alt={alt}
          className={`${className} ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
          onLoad={handleImageLoad}
          onError={handleImageError}
          onClick={onClick}
          draggable={draggable}
          loading={priority ? 'eager' : 'lazy'}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ 
            opacity: isLoaded ? 1 : 0,
            scale: isLoaded ? 1 : 1.02
          }}
          transition={{ 
            duration: 0.3,
            ease: "easeOut"
          }}
          style={{
            // GPU acceleration
            transform: 'translate3d(0, 0, 0)',
            willChange: isLoaded ? 'auto' : 'opacity, transform'
          }}
        />
      </picture>
    </div>
  );
};

export default OptimizedImage;
