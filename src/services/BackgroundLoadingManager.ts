import { progressiveLoadingService } from './ProgressiveLoadingService';
import { contentModules } from '@/content';

export interface LoadingStrategy {
  name: string;
  description: string;
  moduleOrder: string[];
  priorities: Record<string, number>;
  conditions?: {
    connectionQuality?: 'fast' | 'good' | 'slow';
    deviceType?: 'mobile' | 'tablet' | 'desktop';
    timeOfDay?: 'morning' | 'afternoon' | 'evening' | 'night';
    userBehavior?: 'first-visit' | 'returning' | 'engaged';
  };
}

export interface UserContext {
  connectionQuality: 'fast' | 'good' | 'slow' | 'offline';
  deviceType: 'mobile' | 'tablet' | 'desktop';
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
  userBehavior: 'first-visit' | 'returning' | 'engaged';
  viewportSize: { width: number; height: number };
  isVisible: boolean;
  scrollPosition: number;
  interactionHistory: string[];
}

// Predefined loading strategies
export const LOADING_STRATEGIES: LoadingStrategy[] = [
  {
    name: 'fast-connection',
    description: 'Aggressive preloading for fast connections',
    moduleOrder: ['hero', 'contact', 'portfolio', 'services', 'leadCapture'],
    priorities: {
      hero: 10,
      contact: 9,
      portfolio: 8,
      services: 7,
      leadCapture: 6
    },
    conditions: {
      connectionQuality: 'fast'
    }
  },
  {
    name: 'good-connection',
    description: 'Balanced loading for good connections',
    moduleOrder: ['hero', 'contact', 'portfolio', 'services', 'leadCapture'],
    priorities: {
      hero: 10,
      contact: 8,
      portfolio: 6,
      services: 5,
      leadCapture: 4
    },
    conditions: {
      connectionQuality: 'good'
    }
  },
  {
    name: 'slow-connection',
    description: 'Conservative loading for slow connections',
    moduleOrder: ['hero', 'contact'],
    priorities: {
      hero: 10,
      contact: 7,
      portfolio: 3,
      services: 2,
      leadCapture: 1
    },
    conditions: {
      connectionQuality: 'slow'
    }
  },
  {
    name: 'mobile-first',
    description: 'Mobile-optimized loading strategy',
    moduleOrder: ['hero', 'contact', 'leadCapture', 'portfolio', 'services'],
    priorities: {
      hero: 10,
      contact: 9,
      leadCapture: 7,
      portfolio: 5,
      services: 4
    },
    conditions: {
      deviceType: 'mobile'
    }
  },
  {
    name: 'first-visit',
    description: 'Strategy for first-time visitors',
    moduleOrder: ['hero', 'portfolio', 'contact', 'services', 'leadCapture'],
    priorities: {
      hero: 10,
      portfolio: 9,
      contact: 8,
      services: 6,
      leadCapture: 5
    },
    conditions: {
      userBehavior: 'first-visit'
    }
  },
  {
    name: 'returning-user',
    description: 'Strategy for returning users',
    moduleOrder: ['hero', 'contact', 'leadCapture', 'services', 'portfolio'],
    priorities: {
      hero: 10,
      contact: 9,
      leadCapture: 8,
      services: 7,
      portfolio: 6
    },
    conditions: {
      userBehavior: 'returning'
    }
  }
];

export class BackgroundLoadingManager {
  private currentStrategy?: LoadingStrategy;
  private userContext: Partial<UserContext> = {};
  private intersectionObserver?: IntersectionObserver;
  private scrollThrottleTimer?: number;
  private isActive: boolean = true;

  constructor() {
    this.setupObservers();
    this.detectUserContext();
  }

  // Set user context and update loading strategy
  updateUserContext(context: Partial<UserContext>): void {
    this.userContext = { ...this.userContext, ...context };
    this.selectOptimalStrategy();
  }

  // Select the best loading strategy based on current context
  private selectOptimalStrategy(): void {
    const strategies = LOADING_STRATEGIES.filter(strategy => 
      this.matchesConditions(strategy.conditions || {})
    );

    // Score strategies based on how well they match current context
    const scoredStrategies = strategies.map(strategy => ({
      strategy,
      score: this.calculateStrategyScore(strategy)
    }));

    // Sort by score and select the best one
    scoredStrategies.sort((a, b) => b.score - a.score);
    
    const bestStrategy = scoredStrategies[0]?.strategy;
    
    if (bestStrategy && bestStrategy !== this.currentStrategy) {
      this.currentStrategy = bestStrategy;
      this.applyStrategy(bestStrategy);
    }
  }

  // Check if strategy conditions match current context
  private matchesConditions(conditions: LoadingStrategy['conditions']): boolean {
    if (!conditions) return true;

    return Object.entries(conditions).every(([key, value]) => {
      const contextValue = this.userContext[key as keyof UserContext];
      return !contextValue || contextValue === value;
    });
  }

  // Calculate how well a strategy matches the current context
  private calculateStrategyScore(strategy: LoadingStrategy): number {
    let score = 0;
    const conditions = strategy.conditions || {};

    // Base score
    score += 10;

    // Connection quality match
    if (conditions.connectionQuality === this.userContext.connectionQuality) {
      score += 20;
    }

    // Device type match
    if (conditions.deviceType === this.userContext.deviceType) {
      score += 15;
    }

    // User behavior match
    if (conditions.userBehavior === this.userContext.userBehavior) {
      score += 10;
    }

    // Time of day match
    if (conditions.timeOfDay === this.userContext.timeOfDay) {
      score += 5;
    }

    return score;
  }

  // Apply the selected loading strategy
  private applyStrategy(strategy: LoadingStrategy): void {
    console.log(`Applying loading strategy: ${strategy.name}`);

    // Clear any existing tasks for modules not in this strategy
    const strategyModules = new Set(strategy.moduleOrder);
    contentModules.forEach(module => {
      if (!strategyModules.has(module.id)) {
        progressiveLoadingService.clearCache(module.id);
      }
    });

    // Load modules according to strategy
    strategy.moduleOrder.forEach((moduleId, index) => {
      const priority = strategy.priorities[moduleId] || (10 - index);
      
      // Add delay for non-critical modules to avoid overwhelming the connection
      if (priority < 8) {
        setTimeout(() => {
          if (this.isActive && this.currentStrategy === strategy) {
            progressiveLoadingService.addTask(moduleId, priority);
          }
        }, index * 500);
      } else {
        progressiveLoadingService.addTask(moduleId, priority);
      }
    });
  }

  // Detect user context from browser APIs and user behavior
  private detectUserContext(): void {
    // Detect device type
    this.userContext.deviceType = this.detectDeviceType();
    
    // Detect time of day
    this.userContext.timeOfDay = this.detectTimeOfDay();
    
    // Detect user behavior (simplified)
    this.userContext.userBehavior = this.detectUserBehavior();
    
    // Detect viewport size
    this.userContext.viewportSize = {
      width: window.innerWidth,
      height: window.innerHeight
    };

    // Initial visibility
    this.userContext.isVisible = !document.hidden;
    
    // Initial scroll position
    this.userContext.scrollPosition = window.scrollY;

    this.selectOptimalStrategy();
  }

  // Detect device type based on screen size and user agent
  private detectDeviceType(): 'mobile' | 'tablet' | 'desktop' {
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

  // Detect time of day
  private detectTimeOfDay(): 'morning' | 'afternoon' | 'evening' | 'night' {
    const hour = new Date().getHours();
    
    if (hour >= 6 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 21) return 'evening';
    return 'night';
  }

  // Detect user behavior (simplified - in real app would use analytics)
  private detectUserBehavior(): 'first-visit' | 'returning' | 'engaged' {
    const hasVisited = localStorage.getItem('hasVisited');
    const sessionStart = sessionStorage.getItem('sessionStart');
    
    if (!hasVisited) {
      localStorage.setItem('hasVisited', 'true');
      return 'first-visit';
    }
    
    if (sessionStart && Date.now() - parseInt(sessionStart) > 300000) { // 5 minutes
      return 'engaged';
    }
    
    return 'returning';
  }

  // Setup observers for dynamic context updates
  private setupObservers(): void {
    // Intersection Observer for visibility tracking
    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.target === document.body) {
            this.userContext.isVisible = entry.isIntersecting;
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe body for visibility
    if (document.body) {
      this.intersectionObserver.observe(document.body);
    }

    // Scroll tracking (throttled)
    window.addEventListener('scroll', () => {
      if (this.scrollThrottleTimer) {
        clearTimeout(this.scrollThrottleTimer);
      }
      
      this.scrollThrottleTimer = window.setTimeout(() => {
        this.userContext.scrollPosition = window.scrollY;
        
        // Trigger strategy re-evaluation on significant scroll
        if (window.scrollY > window.innerHeight) {
          this.selectOptimalStrategy();
        }
      }, 100);
    });

    // Visibility change tracking
    document.addEventListener('visibilitychange', () => {
      this.userContext.isVisible = !document.hidden;
      
      if (document.hidden) {
        this.pause();
      } else {
        this.resume();
      }
    });

    // Resize tracking
    window.addEventListener('resize', () => {
      this.userContext.viewportSize = {
        width: window.innerWidth,
        height: window.innerHeight
      };
      this.userContext.deviceType = this.detectDeviceType();
      this.selectOptimalStrategy();
    });

    // Connection change tracking (if supported)
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      connection.addEventListener('change', () => {
        // Connection quality would be updated by useConnectionQuality hook
        this.selectOptimalStrategy();
      });
    }
  }

  // Pause background loading
  pause(): void {
    this.isActive = false;
    progressiveLoadingService.pause();
  }

  // Resume background loading
  resume(): void {
    this.isActive = true;
    progressiveLoadingService.resume();
    this.selectOptimalStrategy();
  }

  // Force a specific strategy
  forceStrategy(strategyName: string): void {
    const strategy = LOADING_STRATEGIES.find(s => s.name === strategyName);
    if (strategy) {
      this.currentStrategy = strategy;
      this.applyStrategy(strategy);
    }
  }

  // Get current strategy info
  getCurrentStrategy(): LoadingStrategy | undefined {
    return this.currentStrategy;
  }

  // Get user context
  getUserContext(): Partial<UserContext> {
    return { ...this.userContext };
  }

  // Cleanup
  destroy(): void {
    this.isActive = false;
    
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    
    if (this.scrollThrottleTimer) {
      clearTimeout(this.scrollThrottleTimer);
    }
  }
}

// Global manager instance
export const backgroundLoadingManager = new BackgroundLoadingManager();

