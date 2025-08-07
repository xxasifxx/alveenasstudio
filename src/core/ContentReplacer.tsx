import React, { useEffect, useRef, useState, ReactNode } from 'react';

interface ContentReplacerProps {
  isLoading: boolean;
  placeholder: ReactNode;
  children: ReactNode;
  transitionDuration?: number;
  fadeTransition?: boolean;
  maintainLayout?: boolean;
  className?: string;
}

interface TransitionState {
  phase: 'placeholder' | 'transitioning' | 'content';
  opacity: number;
}

const ContentReplacer: React.FC<ContentReplacerProps> = ({
  isLoading,
  placeholder,
  children,
  transitionDuration = 300,
  fadeTransition = true,
  maintainLayout = true,
  className = ''
}) => {
  const [transitionState, setTransitionState] = useState<TransitionState>({
    phase: 'placeholder',
    opacity: 1
  });
  
  const containerRef = useRef<HTMLDivElement>(null);
  const placeholderRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  // Handle transition from placeholder to content
  useEffect(() => {
    if (!isLoading && transitionState.phase === 'placeholder') {
      // Start transition
      setTransitionState({ phase: 'transitioning', opacity: 1 });
      
      if (fadeTransition) {
        // Fade out placeholder
        setTimeout(() => {
          setTransitionState({ phase: 'transitioning', opacity: 0 });
        }, 50);
        
        // Show content
        setTimeout(() => {
          setTransitionState({ phase: 'content', opacity: 1 });
        }, transitionDuration);
      } else {
        // Direct replacement
        setTransitionState({ phase: 'content', opacity: 1 });
      }
    }
  }, [isLoading, transitionState.phase, fadeTransition, transitionDuration]);
  
  // Measure and maintain layout dimensions to prevent shifts
  const [dimensions, setDimensions] = useState<{ width?: number; height?: number }>({});
  
  useEffect(() => {
    if (maintainLayout && placeholderRef.current && transitionState.phase === 'placeholder') {
      const rect = placeholderRef.current.getBoundingClientRect();
      setDimensions({
        width: rect.width,
        height: rect.height
      });
    }
  }, [maintainLayout, transitionState.phase]);
  
  const containerStyle: React.CSSProperties = {
    position: 'relative',
    ...(maintainLayout && dimensions.width && dimensions.height ? {
      minWidth: dimensions.width,
      minHeight: dimensions.height
    } : {}),
    transition: fadeTransition ? `opacity ${transitionDuration}ms ease-in-out` : undefined
  };
  
  const placeholderStyle: React.CSSProperties = {
    opacity: transitionState.phase === 'placeholder' ? 1 : transitionState.opacity,
    transition: fadeTransition ? `opacity ${transitionDuration}ms ease-in-out` : undefined,
    position: transitionState.phase === 'content' ? 'absolute' : 'relative',
    top: 0,
    left: 0,
    width: '100%',
    pointerEvents: transitionState.phase === 'content' ? 'none' : 'auto'
  };
  
  const contentStyle: React.CSSProperties = {
    opacity: transitionState.phase === 'content' ? 1 : 0,
    transition: fadeTransition ? `opacity ${transitionDuration}ms ease-in-out` : undefined,
    position: transitionState.phase === 'placeholder' ? 'absolute' : 'relative',
    top: 0,
    left: 0,
    width: '100%',
    pointerEvents: transitionState.phase === 'content' ? 'auto' : 'none'
  };
  
  return (
    <div 
      ref={containerRef}
      className={`content-replacer ${className}`}
      style={containerStyle}
    >
      {/* Placeholder content */}
      <div
        ref={placeholderRef}
        style={placeholderStyle}
        className="placeholder-content"
      >
        {placeholder}
      </div>
      
      {/* Actual content */}
      <div
        ref={contentRef}
        style={contentStyle}
        className="dynamic-content"
      >
        {children}
      </div>
    </div>
  );
};

// Specialized replacer for images with progressive loading
interface ImageReplacerProps {
  src: string;
  placeholderSrc: string;
  alt: string;
  className?: string;
  onLoad?: () => void;
  onError?: (error: Error) => void;
}

export const ImageReplacer: React.FC<ImageReplacerProps> = ({
  src,
  placeholderSrc,
  alt,
  className = '',
  onLoad,
  onError
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  
  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };
  
  const handleError = (error: Error) => {
    setHasError(true);
    onError?.(error);
  };
  
  return (
    <ContentReplacer
      isLoading={!isLoaded && !hasError}
      placeholder={
        <img
          src={placeholderSrc}
          alt={`${alt} (loading)`}
          className={`${className} placeholder-image`}
        />
      }
      className={className}
    >
      <img
        src={src}
        alt={alt}
        className={className}
        onLoad={handleLoad}
        onError={(e) => handleError(new Error(`Failed to load image: ${src}`))}
      />
    </ContentReplacer>
  );
};

// Specialized replacer for text content
interface TextReplacerProps {
  isLoading: boolean;
  placeholder?: string;
  children: ReactNode;
  className?: string;
  skeletonLines?: number;
}

export const TextReplacer: React.FC<TextReplacerProps> = ({
  isLoading,
  placeholder = 'Loading...',
  children,
  className = '',
  skeletonLines = 1
}) => {
  const skeletonPlaceholder = (
    <div className="text-skeleton">
      {Array.from({ length: skeletonLines }, (_, i) => (
        <div
          key={i}
          className={`bg-gray-700/30 rounded animate-pulse mb-2 ${
            i === skeletonLines - 1 ? 'w-3/4' : 'w-full'
          }`}
          style={{ height: '1.2em' }}
        />
      ))}
    </div>
  );
  
  return (
    <ContentReplacer
      isLoading={isLoading}
      placeholder={skeletonPlaceholder}
      className={className}
    >
      {children}
    </ContentReplacer>
  );
};

// Specialized replacer for lists/grids
interface ListReplacerProps {
  isLoading: boolean;
  itemCount: number;
  children: ReactNode;
  className?: string;
  itemClassName?: string;
}

export const ListReplacer: React.FC<ListReplacerProps> = ({
  isLoading,
  itemCount,
  children,
  className = '',
  itemClassName = ''
}) => {
  const skeletonItems = Array.from({ length: itemCount }, (_, i) => (
    <div
      key={i}
      className={`bg-gray-700/30 rounded animate-pulse ${itemClassName}`}
      style={{ minHeight: '3rem' }}
    >
      <div className="bg-gray-600/50 rounded h-4 w-3/4 mt-2 ml-2" />
      <div className="bg-gray-600/30 rounded h-3 w-1/2 mt-1 ml-2" />
    </div>
  ));
  
  return (
    <ContentReplacer
      isLoading={isLoading}
      placeholder={<div className={className}>{skeletonItems}</div>}
      className={className}
    >
      {children}
    </ContentReplacer>
  );
};

export default ContentReplacer;

