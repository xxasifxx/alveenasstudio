import { useEffect, useRef, useState } from 'react';

interface PerformanceMetrics {
  firstContentfulPaint: number | null;
  largestContentfulPaint: number | null;
  cumulativeLayoutShift: number | null;
  firstInputDelay: number | null;
  loadTime: number | null;
  imageLoadCount: number;
  totalImages: number;
}

export const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    firstContentfulPaint: null,
    largestContentfulPaint: null,
    cumulativeLayoutShift: null,
    firstInputDelay: null,
    loadTime: null,
    imageLoadCount: 0,
    totalImages: 0
  });

  const startTime = useRef<number>(performance.now());
  const observer = useRef<PerformanceObserver | null>(null);

  useEffect(() => {
    // Track Core Web Vitals
    if ('PerformanceObserver' in window) {
      // Largest Contentful Paint
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1] as any;
        setMetrics(prev => ({
          ...prev,
          largestContentfulPaint: lastEntry.startTime
        }));
      });

      // Cumulative Layout Shift
      const clsObserver = new PerformanceObserver((list) => {
        let clsValue = 0;
        for (const entry of list.getEntries() as any[]) {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        }
        setMetrics(prev => ({
          ...prev,
          cumulativeLayoutShift: clsValue
        }));
      });

      // First Input Delay
      const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as any[]) {
          setMetrics(prev => ({
            ...prev,
            firstInputDelay: entry.processingStart - entry.startTime
          }));
        }
      });

      try {
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        clsObserver.observe({ entryTypes: ['layout-shift'] });
        fidObserver.observe({ entryTypes: ['first-input'] });
      } catch (e) {
        console.warn('Performance Observer not fully supported:', e);
      }

      observer.current = lcpObserver;

      return () => {
        lcpObserver.disconnect();
        clsObserver.disconnect();
        fidObserver.disconnect();
      };
    }
  }, []);

  useEffect(() => {
    // Track First Contentful Paint
    if ('performance' in window && 'getEntriesByType' in performance) {
      const paintEntries = performance.getEntriesByType('paint');
      const fcpEntry = paintEntries.find(entry => entry.name === 'first-contentful-paint');
      
      if (fcpEntry) {
        setMetrics(prev => ({
          ...prev,
          firstContentfulPaint: fcpEntry.startTime
        }));
      }
    }

    // Track total load time
    const handleLoad = () => {
      const loadTime = performance.now() - startTime.current;
      setMetrics(prev => ({
        ...prev,
        loadTime
      }));
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  // Track image loading
  const trackImageLoad = () => {
    setMetrics(prev => ({
      ...prev,
      imageLoadCount: prev.imageLoadCount + 1
    }));
  };

  const setTotalImages = (count: number) => {
    setMetrics(prev => ({
      ...prev,
      totalImages: count
    }));
  };

  // Calculate performance score (0-100)
  const getPerformanceScore = (): number => {
    const { firstContentfulPaint, largestContentfulPaint, cumulativeLayoutShift, firstInputDelay } = metrics;
    
    let score = 100;
    
    // FCP scoring (target: <1.8s)
    if (firstContentfulPaint) {
      if (firstContentfulPaint > 3000) score -= 25;
      else if (firstContentfulPaint > 1800) score -= 15;
    }
    
    // LCP scoring (target: <2.5s)
    if (largestContentfulPaint) {
      if (largestContentfulPaint > 4000) score -= 25;
      else if (largestContentfulPaint > 2500) score -= 15;
    }
    
    // CLS scoring (target: <0.1)
    if (cumulativeLayoutShift !== null) {
      if (cumulativeLayoutShift > 0.25) score -= 25;
      else if (cumulativeLayoutShift > 0.1) score -= 15;
    }
    
    // FID scoring (target: <100ms)
    if (firstInputDelay) {
      if (firstInputDelay > 300) score -= 25;
      else if (firstInputDelay > 100) score -= 15;
    }
    
    return Math.max(0, score);
  };

  // Get loading progress percentage
  const getLoadingProgress = (): number => {
    if (metrics.totalImages === 0) return 100;
    return Math.round((metrics.imageLoadCount / metrics.totalImages) * 100);
  };

  // Log performance metrics (development only)
  const logMetrics = () => {
    if (process.env.NODE_ENV === 'development') {
      console.group('🚀 Performance Metrics');
      console.log('First Contentful Paint:', metrics.firstContentfulPaint ? `${metrics.firstContentfulPaint.toFixed(2)}ms` : 'Not measured');
      console.log('Largest Contentful Paint:', metrics.largestContentfulPaint ? `${metrics.largestContentfulPaint.toFixed(2)}ms` : 'Not measured');
      console.log('Cumulative Layout Shift:', metrics.cumulativeLayoutShift !== null ? metrics.cumulativeLayoutShift.toFixed(4) : 'Not measured');
      console.log('First Input Delay:', metrics.firstInputDelay ? `${metrics.firstInputDelay.toFixed(2)}ms` : 'Not measured');
      console.log('Total Load Time:', metrics.loadTime ? `${metrics.loadTime.toFixed(2)}ms` : 'Not measured');
      console.log('Images Loaded:', `${metrics.imageLoadCount}/${metrics.totalImages}`);
      console.log('Performance Score:', `${getPerformanceScore()}/100`);
      console.groupEnd();
    }
  };

  return {
    metrics,
    trackImageLoad,
    setTotalImages,
    getPerformanceScore,
    getLoadingProgress,
    logMetrics
  };
};

export default usePerformanceMonitor;

