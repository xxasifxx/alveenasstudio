import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { progressiveLoadingService } from '@/services/ProgressiveLoadingService';
import { backgroundLoadingManager } from '@/services/BackgroundLoadingManager';
import { domReplacementService } from '@/services/DOMReplacementService';
import { performanceMonitoringService } from '@/services/PerformanceMonitoringService';
import { useConnectionQuality } from '@/hooks/useConnectionQuality';

export interface ProgressiveLoadingContextValue {
  // Service instances
  loadingService: typeof progressiveLoadingService;
  backgroundManager: typeof backgroundLoadingManager;
  domReplacer: typeof domReplacementService;
  performanceMonitor: typeof performanceMonitoringService;
  
  // Global state
  isInitialized: boolean;
  globalLoadingState: {
    isLoading: boolean;
    progress: number;
    completedModules: string[];
    failedModules: string[];
    activeStrategy?: string;
  };
  
  // Performance metrics
  performanceMetrics: {
    perceivedLoadTime: number;
    totalLoadingTime?: number;
    performanceScore: number;
  };
  
  // Control methods
  preloadModules: (moduleIds: string[], priority?: number) => void;
  forceStrategy: (strategyName: string) => void;
  pauseLoading: () => void;
  resumeLoading: () => void;
  clearCache: (moduleId?: string) => void;
}

const ProgressiveLoadingContext = createContext<ProgressiveLoadingContextValue | null>(null);

export interface ProgressiveLoadingProviderProps {
  children: ReactNode;
  autoStart?: boolean;
  enablePerformanceMonitoring?: boolean;
  enableBackgroundLoading?: boolean;
  debugMode?: boolean;
}

export const ProgressiveLoadingProvider: React.FC<ProgressiveLoadingProviderProps> = ({
  children,
  autoStart = true,
  enablePerformanceMonitoring = true,
  enableBackgroundLoading = true,
  debugMode = false
}) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [globalLoadingState, setGlobalLoadingState] = useState({
    isLoading: false,
    progress: 0,
    completedModules: [] as string[],
    failedModules: [] as string[],
    activeStrategy: undefined as string | undefined
  });
  
  const [performanceMetrics, setPerformanceMetrics] = useState({
    perceivedLoadTime: 0,
    totalLoadingTime: undefined as number | undefined,
    performanceScore: 100
  });

  const { quality, adaptiveStrategy } = useConnectionQuality();

  // Initialize services
  useEffect(() => {
    const initialize = async () => {
      try {
        // Update background manager with connection quality
        backgroundLoadingManager.updateUserContext({
          connectionQuality: quality,
          adaptiveStrategy
        });

        // Subscribe to loading queue changes
        const unsubscribeQueue = progressiveLoadingService.subscribeToQueue((queue) => {
          const stats = progressiveLoadingService.getQueueStats();
          const currentStrategy = backgroundLoadingManager.getCurrentStrategy();
          
          setGlobalLoadingState({
            isLoading: stats.pending > 0 || stats.active > 0,
            progress: stats.totalProcessed > 0 
              ? (stats.completed / (stats.completed + stats.failed + stats.pending + stats.active)) * 100 
              : 0,
            completedModules: queue.completedTasks.map(t => t.moduleId),
            failedModules: queue.failedTasks.map(t => t.moduleId),
            activeStrategy: currentStrategy?.name
          });
        });

        // Update performance metrics periodically
        const updatePerformanceMetrics = () => {
          if (enablePerformanceMonitoring) {
            const summary = performanceMonitoringService.getPerformanceSummary();
            setPerformanceMetrics({
              perceivedLoadTime: summary.perceivedLoadTime,
              totalLoadingTime: summary.totalLoadingTime,
              performanceScore: summary.performanceScore
            });
          }
        };

        const performanceInterval = setInterval(updatePerformanceMetrics, 1000);

        setIsInitialized(true);

        // Cleanup function
        return () => {
          unsubscribeQueue();
          clearInterval(performanceInterval);
        };
      } catch (error) {
        console.error('Failed to initialize progressive loading:', error);
      }
    };

    initialize();
  }, [quality, adaptiveStrategy, enablePerformanceMonitoring]);

  // Auto-start loading if enabled
  useEffect(() => {
    if (autoStart && isInitialized && enableBackgroundLoading) {
      // Let the background manager handle initial loading strategy
      console.log('Progressive loading auto-started');
    }
  }, [autoStart, isInitialized, enableBackgroundLoading]);

  // Debug logging
  useEffect(() => {
    if (debugMode) {
      console.log('Progressive Loading State:', {
        isInitialized,
        globalLoadingState,
        performanceMetrics,
        connectionQuality: quality,
        adaptiveStrategy
      });
    }
  }, [debugMode, isInitialized, globalLoadingState, performanceMetrics, quality, adaptiveStrategy]);

  // Context value
  const contextValue: ProgressiveLoadingContextValue = {
    // Service instances
    loadingService: progressiveLoadingService,
    backgroundManager: backgroundLoadingManager,
    domReplacer: domReplacementService,
    performanceMonitor: performanceMonitoringService,
    
    // Global state
    isInitialized,
    globalLoadingState,
    performanceMetrics,
    
    // Control methods
    preloadModules: (moduleIds: string[], priority = 5) => {
      progressiveLoadingService.preloadModules(moduleIds, priority);
    },
    
    forceStrategy: (strategyName: string) => {
      backgroundLoadingManager.forceStrategy(strategyName);
    },
    
    pauseLoading: () => {
      progressiveLoadingService.pause();
      backgroundLoadingManager.pause();
    },
    
    resumeLoading: () => {
      progressiveLoadingService.resume();
      backgroundLoadingManager.resume();
    },
    
    clearCache: (moduleId?: string) => {
      if (moduleId) {
        progressiveLoadingService.clearCache(moduleId);
      } else {
        progressiveLoadingService.clearAllCache();
      }
    }
  };

  return (
    <ProgressiveLoadingContext.Provider value={contextValue}>
      {children}
      {debugMode && <ProgressiveLoadingDebugPanel />}
    </ProgressiveLoadingContext.Provider>
  );
};

// Debug panel component
const ProgressiveLoadingDebugPanel: React.FC = () => {
  const context = useContext(ProgressiveLoadingContext);
  const [isVisible, setIsVisible] = useState(false);

  if (!context) return null;

  const { globalLoadingState, performanceMetrics } = context;

  return (
    <>
      {/* Debug toggle button */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="fixed bottom-4 left-4 z-50 bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-mono"
        style={{ fontSize: '12px' }}
      >
        PL Debug
      </button>

      {/* Debug panel */}
      {isVisible && (
        <div className="fixed bottom-16 left-4 z-50 bg-black/90 text-white p-4 rounded-lg max-w-sm text-xs font-mono">
          <div className="mb-2 font-bold">Progressive Loading Debug</div>
          
          <div className="mb-2">
            <div>Status: {globalLoadingState.isLoading ? 'Loading' : 'Idle'}</div>
            <div>Progress: {Math.round(globalLoadingState.progress)}%</div>
            <div>Strategy: {globalLoadingState.activeStrategy || 'None'}</div>
          </div>
          
          <div className="mb-2">
            <div>Completed: {globalLoadingState.completedModules.length}</div>
            <div>Failed: {globalLoadingState.failedModules.length}</div>
          </div>
          
          <div className="mb-2">
            <div>Perceived Load: {Math.round(performanceMetrics.perceivedLoadTime)}ms</div>
            <div>Total Load: {performanceMetrics.totalLoadingTime ? Math.round(performanceMetrics.totalLoadingTime) + 'ms' : 'N/A'}</div>
            <div>Score: {Math.round(performanceMetrics.performanceScore)}/100</div>
          </div>
          
          <div className="flex gap-1 mt-2">
            <button
              onClick={() => context.pauseLoading()}
              className="bg-red-600 px-2 py-1 rounded text-xs"
            >
              Pause
            </button>
            <button
              onClick={() => context.resumeLoading()}
              className="bg-green-600 px-2 py-1 rounded text-xs"
            >
              Resume
            </button>
            <button
              onClick={() => context.clearCache()}
              className="bg-yellow-600 px-2 py-1 rounded text-xs"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </>
  );
};

// Hook to use progressive loading context
export const useProgressiveLoading = () => {
  const context = useContext(ProgressiveLoadingContext);
  if (!context) {
    throw new Error('useProgressiveLoading must be used within a ProgressiveLoadingProvider');
  }
  return context;
};

// Hook for easy module loading
export const useProgressiveModule = (moduleId: string, priority = 5) => {
  const context = useProgressiveLoading();
  const [content, setContent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Check if already cached
    const cachedContent = context.loadingService.getContent(moduleId);
    if (cachedContent) {
      setContent(cachedContent);
      setIsLoading(false);
      return;
    }

    // Subscribe to module loading
    const unsubscribe = context.loadingService.subscribe(moduleId, (loadedContent) => {
      setContent(loadedContent);
      setIsLoading(false);
      setHasError(false);
    });

    // Start loading if not already started
    const status = context.loadingService.getLoadingStatus(moduleId);
    if (status === 'not-started') {
      context.loadingService.addTask(moduleId, priority);
    }

    // Check for errors
    if (status === 'failed') {
      setHasError(true);
      setIsLoading(false);
    }

    return unsubscribe;
  }, [moduleId, priority, context.loadingService]);

  const retry = () => {
    setHasError(false);
    setIsLoading(true);
    context.loadingService.clearCache(moduleId);
    context.loadingService.addTask(moduleId, priority);
  };

  return {
    content,
    isLoading,
    hasError,
    retry,
    isCached: context.loadingService.isCached(moduleId)
  };
};

