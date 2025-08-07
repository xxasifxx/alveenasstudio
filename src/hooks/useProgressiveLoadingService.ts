import { useState, useEffect, useCallback, useRef } from 'react';
import { progressiveLoadingService, LoadingQueue } from '@/services/ProgressiveLoadingService';
import { useConnectionQuality } from './useConnectionQuality';

export interface UseProgressiveLoadingServiceOptions {
  autoStart?: boolean;
  priority?: number;
  preloadRelated?: boolean;
  adaptToPriority?: boolean;
}

export interface ProgressiveLoadingState {
  content: any;
  isLoading: boolean;
  hasError: boolean;
  error?: Error;
  progress: number;
  status: 'not-started' | 'pending' | 'loading' | 'completed' | 'failed';
  retryCount: number;
}

// Hook for loading a single module
export const useProgressiveModule = (
  moduleId: string,
  options: UseProgressiveLoadingServiceOptions = {}
) => {
  const { autoStart = true, priority = 5, adaptToPriority = true } = options;
  const { adaptiveStrategy } = useConnectionQuality();
  
  const [state, setState] = useState<ProgressiveLoadingState>({
    content: null,
    isLoading: false,
    hasError: false,
    progress: 0,
    status: 'not-started',
    retryCount: 0
  });

  const unsubscribeRef = useRef<(() => void) | null>(null);

  // Adapt priority based on connection quality
  const getAdaptedPriority = useCallback(() => {
    if (!adaptToPriority) return priority;
    
    switch (adaptiveStrategy) {
      case 'full':
        return priority + 2;
      case 'optimized':
        return priority;
      case 'minimal':
        return Math.max(1, priority - 2);
      default:
        return priority;
    }
  }, [priority, adaptiveStrategy, adaptToPriority]);

  // Load the module
  const loadModule = useCallback(() => {
    const adaptedPriority = getAdaptedPriority();
    progressiveLoadingService.addTask(moduleId, adaptedPriority);
    
    setState(prev => ({
      ...prev,
      isLoading: true,
      hasError: false,
      status: 'pending'
    }));
  }, [moduleId, getAdaptedPriority]);

  // Retry loading
  const retry = useCallback(() => {
    progressiveLoadingService.clearCache(moduleId);
    loadModule();
  }, [moduleId, loadModule]);

  // Update state based on service status
  const updateState = useCallback(() => {
    const content = progressiveLoadingService.getContent(moduleId);
    const status = progressiveLoadingService.getLoadingStatus(moduleId);
    
    setState(prev => ({
      ...prev,
      content,
      status,
      isLoading: status === 'loading' || status === 'pending',
      hasError: status === 'failed',
      progress: status === 'completed' ? 100 : status === 'loading' ? 50 : 0
    }));
  }, [moduleId]);

  // Set up subscription to content updates
  useEffect(() => {
    // Clean up previous subscription
    if (unsubscribeRef.current) {
      unsubscribeRef.current();
    }

    // Subscribe to module content updates
    unsubscribeRef.current = progressiveLoadingService.subscribe(moduleId, (content) => {
      setState(prev => ({
        ...prev,
        content,
        isLoading: false,
        hasError: false,
        status: 'completed',
        progress: 100
      }));
    });

    // Initial state update
    updateState();

    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
      }
    };
  }, [moduleId, updateState]);

  // Auto-start loading if enabled
  useEffect(() => {
    if (autoStart && !progressiveLoadingService.isCached(moduleId)) {
      const status = progressiveLoadingService.getLoadingStatus(moduleId);
      if (status === 'not-started') {
        loadModule();
      }
    }
  }, [autoStart, moduleId, loadModule]);

  return {
    ...state,
    loadModule,
    retry,
    isCached: progressiveLoadingService.isCached(moduleId)
  };
};

// Hook for loading multiple modules
export const useProgressiveModules = (
  moduleIds: string[],
  options: UseProgressiveLoadingServiceOptions = {}
) => {
  const { autoStart = true, priority = 5 } = options;
  const { adaptiveStrategy } = useConnectionQuality();
  
  const [states, setStates] = useState<Record<string, ProgressiveLoadingState>>({});
  const [globalState, setGlobalState] = useState({
    isLoading: false,
    progress: 0,
    completedCount: 0,
    totalCount: moduleIds.length
  });

  const unsubscribeRefs = useRef<Record<string, (() => void) | null>>({});

  // Load all modules
  const loadModules = useCallback(() => {
    const adaptedPriority = adaptiveStrategy === 'full' ? priority + 2 :
                           adaptiveStrategy === 'minimal' ? Math.max(1, priority - 2) :
                           priority;

    moduleIds.forEach(moduleId => {
      if (!progressiveLoadingService.isCached(moduleId)) {
        progressiveLoadingService.addTask(moduleId, adaptedPriority);
      }
    });
  }, [moduleIds, priority, adaptiveStrategy]);

  // Update individual module state
  const updateModuleState = useCallback((moduleId: string) => {
    const content = progressiveLoadingService.getContent(moduleId);
    const status = progressiveLoadingService.getLoadingStatus(moduleId);
    
    setStates(prev => ({
      ...prev,
      [moduleId]: {
        content,
        status,
        isLoading: status === 'loading' || status === 'pending',
        hasError: status === 'failed',
        progress: status === 'completed' ? 100 : status === 'loading' ? 50 : 0,
        retryCount: 0 // TODO: Get from service
      }
    }));
  }, []);

  // Update global state
  const updateGlobalState = useCallback(() => {
    const completedCount = moduleIds.filter(id => 
      progressiveLoadingService.getLoadingStatus(id) === 'completed'
    ).length;
    
    const isLoading = moduleIds.some(id => {
      const status = progressiveLoadingService.getLoadingStatus(id);
      return status === 'loading' || status === 'pending';
    });

    const progress = (completedCount / moduleIds.length) * 100;

    setGlobalState({
      isLoading,
      progress,
      completedCount,
      totalCount: moduleIds.length
    });
  }, [moduleIds]);

  // Set up subscriptions
  useEffect(() => {
    // Clean up previous subscriptions
    Object.values(unsubscribeRefs.current).forEach(unsubscribe => {
      if (unsubscribe) unsubscribe();
    });
    unsubscribeRefs.current = {};

    // Subscribe to each module
    moduleIds.forEach(moduleId => {
      unsubscribeRefs.current[moduleId] = progressiveLoadingService.subscribe(moduleId, () => {
        updateModuleState(moduleId);
        updateGlobalState();
      });
      
      // Initial state update
      updateModuleState(moduleId);
    });

    updateGlobalState();

    return () => {
      Object.values(unsubscribeRefs.current).forEach(unsubscribe => {
        if (unsubscribe) unsubscribe();
      });
    };
  }, [moduleIds, updateModuleState, updateGlobalState]);

  // Auto-start loading if enabled
  useEffect(() => {
    if (autoStart) {
      loadModules();
    }
  }, [autoStart, loadModules]);

  return {
    states,
    globalState,
    loadModules,
    getModuleState: (moduleId: string) => states[moduleId],
    getModuleContent: (moduleId: string) => states[moduleId]?.content,
    isModuleLoaded: (moduleId: string) => states[moduleId]?.status === 'completed'
  };
};

// Hook for monitoring the global loading queue
export const useLoadingQueue = () => {
  const [queue, setQueue] = useState<LoadingQueue>({
    tasks: [],
    completedTasks: [],
    failedTasks: []
  });

  const [stats, setStats] = useState({
    pending: 0,
    active: 0,
    completed: 0,
    failed: 0,
    cached: 0,
    totalProcessed: 0
  });

  useEffect(() => {
    const unsubscribe = progressiveLoadingService.subscribeToQueue((newQueue) => {
      setQueue(newQueue);
      setStats(progressiveLoadingService.getQueueStats());
    });

    return unsubscribe;
  }, []);

  return {
    queue,
    stats,
    pause: () => progressiveLoadingService.pause(),
    resume: () => progressiveLoadingService.resume(),
    clearCache: (moduleId?: string) => {
      if (moduleId) {
        progressiveLoadingService.clearCache(moduleId);
      } else {
        progressiveLoadingService.clearAllCache();
      }
    },
    preloadModules: (moduleIds: string[], priority?: number) => {
      progressiveLoadingService.preloadModules(moduleIds, priority);
    }
  };
};

