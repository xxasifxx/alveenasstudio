import { useState, useEffect } from 'react';

interface UseIntersectionObserverOptions {
  threshold?: number;
  rootMargin?: string;
}

export const useIntersectionObserver = (
  options: UseIntersectionObserverOptions = {}
) => {
  const [visibleElements, setVisibleElements] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleElements(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { 
        threshold: options.threshold ?? 0.1,
        rootMargin: options.rootMargin 
      }
    );

    // Observe all elements with IDs
    const elementsToObserve = document.querySelectorAll('[id]');
    elementsToObserve.forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);

  return visibleElements;
};

