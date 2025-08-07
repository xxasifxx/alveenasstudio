export interface PerformanceMetrics {
  // Core Web Vitals
  firstContentfulPaint?: number;
  largestContentfulPaint?: number;
  cumulativeLayoutShift?: number;
  firstInputDelay?: number;
  timeToInteractive?: number;
  
  // Progressive Loading Metrics
  placeholderDisplayTime: number;
  firstModuleLoadTime?: number;
  allModulesLoadTime?: number;
  totalLoadingTime?: number;
  
  // Connection & Context
  connectionType?: string;
  effectiveConnectionType?: string;
  deviceType: string;
  viewportSize: { width: number; height: number };
  
  // User Experience
  perceivedLoadTime: number;
  interactionReadyTime?: number;
  scrollReadyTime?: number;
  
  // Module-specific metrics
  moduleMetrics: Record<string, ModuleMetrics>;
}

export interface ModuleMetrics {
  moduleId: string;
  loadStartTime: number;
  loadEndTime?: number;
  loadDuration?: number;
  contentSize?: number;
  imageCount?: number;
  errorCount: number;
  retryCount: number;
  cacheHit: boolean;
  priority: number;
}

export interface PerformanceEvent {
  type: 'module-load-start' | 'module-load-end' | 'module-load-error' | 
        'placeholder-shown' | 'content-replaced' | 'interaction-ready' |
        'layout-shift' | 'paint' | 'navigation';
  timestamp: number;
  moduleId?: string;
  data?: any;
}

export class PerformanceMonitoringService {
  private metrics: PerformanceMetrics;
  private events: PerformanceEvent[] = [];
  private observers: Map<string, PerformanceObserver> = new Map();
  private startTime: number;
  private isMonitoring: boolean = false;

  constructor() {
    this.startTime = performance.now();
    this.metrics = {
      placeholderDisplayTime: 0,
      perceivedLoadTime: 0,
      deviceType: this.detectDeviceType(),
      viewportSize: {
        width: window.innerWidth,
        height: window.innerHeight
      },
      moduleMetrics: {}
    };
    
    this.setupPerformanceObservers();
    this.startMonitoring();
  }

  // Start performance monitoring
  startMonitoring(): void {
    if (this.isMonitoring) return;
    
    this.isMonitoring = true;
    this.recordEvent('navigation', { url: window.location.href });
    
    // Record when placeholders are first shown
    this.metrics.placeholderDisplayTime = performance.now() - this.startTime;
    this.recordEvent('placeholder-shown');
  }

  // Record a performance event
  recordEvent(type: PerformanceEvent['type'], data?: any, moduleId?: string): void {
    const event: PerformanceEvent = {
      type,
      timestamp: performance.now(),
      moduleId,
      data
    };
    
    this.events.push(event);
    this.updateMetricsFromEvent(event);
  }

  // Record module loading start
  recordModuleLoadStart(moduleId: string, priority: number): void {
    const startTime = performance.now();
    
    this.metrics.moduleMetrics[moduleId] = {
      moduleId,
      loadStartTime: startTime,
      errorCount: 0,
      retryCount: 0,
      cacheHit: false,
      priority
    };
    
    this.recordEvent('module-load-start', { priority }, moduleId);
    
    // Record first module load start
    if (!this.metrics.firstModuleLoadTime) {
      this.metrics.firstModuleLoadTime = startTime - this.startTime;
    }
  }

  // Record module loading completion
  recordModuleLoadEnd(moduleId: string, contentSize?: number, imageCount?: number, fromCache: boolean = false): void {
    const endTime = performance.now();
    const moduleMetrics = this.metrics.moduleMetrics[moduleId];
    
    if (moduleMetrics) {
      moduleMetrics.loadEndTime = endTime;
      moduleMetrics.loadDuration = endTime - moduleMetrics.loadStartTime;
      moduleMetrics.contentSize = contentSize;
      moduleMetrics.imageCount = imageCount;
      moduleMetrics.cacheHit = fromCache;
    }
    
    this.recordEvent('module-load-end', { 
      duration: moduleMetrics?.loadDuration,
      contentSize,
      imageCount,
      fromCache
    }, moduleId);
    
    // Update overall metrics
    this.updateOverallMetrics();
  }

  // Record module loading error
  recordModuleLoadError(moduleId: string, error: Error, isRetry: boolean = false): void {
    const moduleMetrics = this.metrics.moduleMetrics[moduleId];
    
    if (moduleMetrics) {
      moduleMetrics.errorCount++;
      if (isRetry) {
        moduleMetrics.retryCount++;
      }
    }
    
    this.recordEvent('module-load-error', { 
      error: error.message,
      isRetry
    }, moduleId);
  }

  // Record content replacement
  recordContentReplacement(moduleId: string, replacementDuration: number): void {
    this.recordEvent('content-replaced', { 
      replacementDuration 
    }, moduleId);
  }

  // Record when interaction is ready
  recordInteractionReady(): void {
    if (!this.metrics.interactionReadyTime) {
      this.metrics.interactionReadyTime = performance.now() - this.startTime;
      this.recordEvent('interaction-ready');
    }
  }

  // Record when scrolling is ready
  recordScrollReady(): void {
    if (!this.metrics.scrollReadyTime) {
      this.metrics.scrollReadyTime = performance.now() - this.startTime;
    }
  }

  // Update overall metrics based on module completion
  private updateOverallMetrics(): void {
    const completedModules = Object.values(this.metrics.moduleMetrics)
      .filter(m => m.loadEndTime !== undefined);
    
    if (completedModules.length > 0) {
      // Calculate total loading time
      const latestEndTime = Math.max(...completedModules.map(m => m.loadEndTime!));
      this.metrics.totalLoadingTime = latestEndTime - this.startTime;
      
      // Check if all critical modules are loaded
      const criticalModules = Object.values(this.metrics.moduleMetrics)
        .filter(m => m.priority >= 8);
      const criticalCompleted = criticalModules.filter(m => m.loadEndTime !== undefined);
      
      if (criticalCompleted.length === criticalModules.length && !this.metrics.allModulesLoadTime) {
        this.metrics.allModulesLoadTime = latestEndTime - this.startTime;
      }
    }
    
    // Update perceived load time (when first critical content is ready)
    if (!this.metrics.perceivedLoadTime) {
      const firstCriticalModule = Object.values(this.metrics.moduleMetrics)
        .filter(m => m.priority >= 9 && m.loadEndTime !== undefined)
        .sort((a, b) => a.loadStartTime - b.loadStartTime)[0];
      
      if (firstCriticalModule) {
        this.metrics.perceivedLoadTime = firstCriticalModule.loadEndTime! - this.startTime;
      }
    }
  }

  // Update metrics from performance events
  private updateMetricsFromEvent(event: PerformanceEvent): void {
    switch (event.type) {
      case 'paint':
        if (event.data?.name === 'first-contentful-paint') {
          this.metrics.firstContentfulPaint = event.timestamp;
        }
        break;
      case 'layout-shift':
        if (event.data?.value) {
          this.metrics.cumulativeLayoutShift = 
            (this.metrics.cumulativeLayoutShift || 0) + event.data.value;
        }
        break;
    }
  }

  // Setup performance observers for Core Web Vitals
  private setupPerformanceObservers(): void {
    // Paint timing observer
    if ('PerformanceObserver' in window) {
      try {
        const paintObserver = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            if (entry.name === 'first-contentful-paint') {
              this.metrics.firstContentfulPaint = entry.startTime;
              this.recordEvent('paint', { name: entry.name, value: entry.startTime });
            }
          });
        });
        paintObserver.observe({ entryTypes: ['paint'] });
        this.observers.set('paint', paintObserver);
      } catch (e) {
        console.warn('Paint observer not supported');
      }

      // Layout shift observer
      try {
        const layoutShiftObserver = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry: any) => {
            if (entry.hadRecentInput) return; // Ignore user-initiated shifts
            
            this.recordEvent('layout-shift', { value: entry.value });
          });
        });
        layoutShiftObserver.observe({ entryTypes: ['layout-shift'] });
        this.observers.set('layout-shift', layoutShiftObserver);
      } catch (e) {
        console.warn('Layout shift observer not supported');
      }

      // Largest Contentful Paint observer
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          this.metrics.largestContentfulPaint = lastEntry.startTime;
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        this.observers.set('lcp', lcpObserver);
      } catch (e) {
        console.warn('LCP observer not supported');
      }
    }

    // First Input Delay (using event listeners)
    const firstInputHandler = (event: Event) => {
      if (this.metrics.firstInputDelay === undefined) {
        this.metrics.firstInputDelay = performance.now() - event.timeStamp;
        
        // Remove listeners after first input
        ['mousedown', 'keydown', 'touchstart', 'pointerdown'].forEach(type => {
          document.removeEventListener(type, firstInputHandler, true);
        });
      }
    };

    ['mousedown', 'keydown', 'touchstart', 'pointerdown'].forEach(type => {
      document.addEventListener(type, firstInputHandler, true);
    });
  }

  // Detect device type
  private detectDeviceType(): string {
    const width = window.innerWidth;
    const userAgent = navigator.userAgent.toLowerCase();

    if (width <= 768 || /mobile|android|iphone/.test(userAgent)) {
      return 'mobile';
    } else if (width <= 1024 || /tablet|ipad/.test(userAgent)) {
      return 'tablet';
    } else {
      return 'desktop';
    }
  }

  // Get current metrics
  getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  // Get performance events
  getEvents(): PerformanceEvent[] {
    return [...this.events];
  }

  // Get module-specific metrics
  getModuleMetrics(moduleId: string): ModuleMetrics | undefined {
    return this.metrics.moduleMetrics[moduleId];
  }

  // Get performance summary
  getPerformanceSummary() {
    const completedModules = Object.values(this.metrics.moduleMetrics)
      .filter(m => m.loadEndTime !== undefined);
    
    const failedModules = Object.values(this.metrics.moduleMetrics)
      .filter(m => m.errorCount > 0);

    const averageLoadTime = completedModules.length > 0
      ? completedModules.reduce((sum, m) => sum + (m.loadDuration || 0), 0) / completedModules.length
      : 0;

    return {
      // Core metrics
      perceivedLoadTime: this.metrics.perceivedLoadTime,
      totalLoadingTime: this.metrics.totalLoadingTime,
      placeholderDisplayTime: this.metrics.placeholderDisplayTime,
      
      // Core Web Vitals
      firstContentfulPaint: this.metrics.firstContentfulPaint,
      largestContentfulPaint: this.metrics.largestContentfulPaint,
      cumulativeLayoutShift: this.metrics.cumulativeLayoutShift,
      firstInputDelay: this.metrics.firstInputDelay,
      
      // Module statistics
      totalModules: Object.keys(this.metrics.moduleMetrics).length,
      completedModules: completedModules.length,
      failedModules: failedModules.length,
      averageLoadTime,
      
      // Performance score (0-100)
      performanceScore: this.calculatePerformanceScore()
    };
  }

  // Calculate overall performance score
  private calculatePerformanceScore(): number {
    let score = 100;
    
    // Deduct for slow perceived load time
    if (this.metrics.perceivedLoadTime > 2000) {
      score -= Math.min(30, (this.metrics.perceivedLoadTime - 2000) / 100);
    }
    
    // Deduct for layout shifts
    if (this.metrics.cumulativeLayoutShift && this.metrics.cumulativeLayoutShift > 0.1) {
      score -= Math.min(20, this.metrics.cumulativeLayoutShift * 100);
    }
    
    // Deduct for failed modules
    const failedCount = Object.values(this.metrics.moduleMetrics)
      .filter(m => m.errorCount > 0).length;
    score -= failedCount * 10;
    
    // Bonus for fast placeholder display
    if (this.metrics.placeholderDisplayTime < 100) {
      score += 5;
    }
    
    return Math.max(0, Math.min(100, score));
  }

  // Export metrics for analytics
  exportMetrics(): string {
    return JSON.stringify({
      metrics: this.getMetrics(),
      events: this.getEvents(),
      summary: this.getPerformanceSummary(),
      timestamp: Date.now(),
      url: window.location.href,
      userAgent: navigator.userAgent
    }, null, 2);
  }

  // Stop monitoring and cleanup
  stopMonitoring(): void {
    this.isMonitoring = false;
    
    // Disconnect all observers
    this.observers.forEach(observer => observer.disconnect());
    this.observers.clear();
  }
}

// Global service instance
export const performanceMonitoringService = new PerformanceMonitoringService();

