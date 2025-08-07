import { useState, useEffect, useCallback } from 'react';
import { contentModules, ContentModule } from '@/content';

export interface LoadingState {
  isLoading: boolean;
  hasError: boolean;
  progress: number;
  loadedModules: string[];
  error?: Error;
}

export interface ProgressiveLoadingOptions {
  priority?: 'above-fold' | 'below-fold' | 'background';
  timeout?: number;
  retries?: number;
  preloadImages?: boolean;
}

const DEFAULT_OPTIONS: ProgressiveLoadingOptions = {
  priority: 'above-fold',
  timeout: 10000,
  retries: 3,
  preloadImages: true
};

// Priority order for loading modules
const LOADING_PRIORITY = {
  'above-fold': ['hero', 'contact'],
  'below-fold': ['portfolio', 'services', 'leadCapture'],
  'background': []
};

export const useProgressiveLoading = (
  moduleIds: string[],
  options: ProgressiveLoadingOptions = {}
) => {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: true,
    hasError: false,
    progress: 0,
    loadedModules: []
  });
  
  const [contentCache, setContentCache] = useState<Record<string, any>>({});
  
  // Preload images to avoid layout shifts
  const preloadImage = useCallback((src: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
      img.src = src;
    });
  }, []);
  
  // Load content for a specific module
  const loadModule = useCallback(async (moduleId: string, retryCount = 0): Promise<any> => {
    try {
      const module = contentModules.find(m => m.id === moduleId);
      if (!module) {
        throw new Error(`Module ${moduleId} not found`);
      }
      
      // Load the dynamic content
      const content = await module.dynamicContent();
      
      // Preload images if enabled
      if (opts.preloadImages && content) {
        const imageUrls = extractImageUrls(content);
        await Promise.allSettled(imageUrls.map(preloadImage));
      }
      
      return content;
    } catch (error) {
      if (retryCount < (opts.retries || 0)) {
        console.warn(`Retrying module ${moduleId} (attempt ${retryCount + 1})`);
        return loadModule(moduleId, retryCount + 1);
      }
      throw error;
    }
  }, [opts.preloadImages, opts.retries, preloadImage]);
  
  // Extract image URLs from content for preloading
  const extractImageUrls = useCallback((content: any): string[] => {
    const urls: string[] = [];
    
    const extractFromObject = (obj: any) => {
      if (typeof obj === 'string' && (obj.startsWith('http') || obj.startsWith('data:'))) {
        if (obj.includes('image') || obj.match(/\.(jpg|jpeg|png|gif|webp|svg)(\?|$)/i)) {
          urls.push(obj);
        }
      } else if (Array.isArray(obj)) {
        obj.forEach(extractFromObject);
      } else if (obj && typeof obj === 'object') {
        Object.values(obj).forEach(extractFromObject);
      }
    };
    
    extractFromObject(content);
    return urls;
  }, []);
  
  // Load modules based on priority
  const loadModules = useCallback(async () => {
    setLoadingState(prev => ({ ...prev, isLoading: true, hasError: false }));
    
    try {
      const totalModules = moduleIds.length;
      let loadedCount = 0;
      const newCache: Record<string, any> = {};
      const loadedModuleIds: string[] = [];
      
      // Sort modules by priority
      const priorityOrder = [
        ...LOADING_PRIORITY['above-fold'],
        ...LOADING_PRIORITY['below-fold']
      ];
      
      const sortedModuleIds = moduleIds.sort((a, b) => {
        const aIndex = priorityOrder.indexOf(a);
        const bIndex = priorityOrder.indexOf(b);
        return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
      });
      
      // Load modules sequentially for above-fold, parallel for below-fold
      const aboveFoldModules = sortedModuleIds.filter(id => 
        LOADING_PRIORITY['above-fold'].includes(id)
      );
      const belowFoldModules = sortedModuleIds.filter(id => 
        LOADING_PRIORITY['below-fold'].includes(id)
      );
      
      // Load above-fold modules first (sequential for faster perceived performance)
      for (const moduleId of aboveFoldModules) {
        try {
          const content = await Promise.race([
            loadModule(moduleId),
            new Promise((_, reject) => 
              setTimeout(() => reject(new Error('Timeout')), opts.timeout)
            )
          ]);
          
          newCache[moduleId] = content;
          loadedModuleIds.push(moduleId);
          loadedCount++;
          
          setLoadingState(prev => ({
            ...prev,
            progress: (loadedCount / totalModules) * 100,
            loadedModules: [...loadedModuleIds]
          }));
          
          setContentCache(prev => ({ ...prev, [moduleId]: content }));
        } catch (error) {
          console.error(`Failed to load module ${moduleId}:`, error);
          // Continue loading other modules even if one fails
        }
      }
      
      // Load below-fold modules in parallel
      const belowFoldPromises = belowFoldModules.map(async (moduleId) => {
        try {
          const content = await Promise.race([
            loadModule(moduleId),
            new Promise((_, reject) => 
              setTimeout(() => reject(new Error('Timeout')), opts.timeout)
            )
          ]);
          
          newCache[moduleId] = content;
          loadedModuleIds.push(moduleId);
          loadedCount++;
          
          setLoadingState(prev => ({
            ...prev,
            progress: (loadedCount / totalModules) * 100,
            loadedModules: [...loadedModuleIds]
          }));
          
          setContentCache(prev => ({ ...prev, [moduleId]: content }));
          
          return { moduleId, content };
        } catch (error) {
          console.error(`Failed to load module ${moduleId}:`, error);
          return { moduleId, error };
        }
      });
      
      await Promise.allSettled(belowFoldPromises);
      
      setLoadingState(prev => ({
        ...prev,
        isLoading: false,
        progress: 100
      }));
      
    } catch (error) {
      console.error('Progressive loading failed:', error);
      setLoadingState(prev => ({
        ...prev,
        isLoading: false,
        hasError: true,
        error: error as Error
      }));
    }
  }, [moduleIds, loadModule, opts.timeout]);
  
  // Get content for a specific module
  const getModuleContent = useCallback((moduleId: string) => {
    return contentCache[moduleId];
  }, [contentCache]);
  
  // Check if a module is loaded
  const isModuleLoaded = useCallback((moduleId: string) => {
    return loadingState.loadedModules.includes(moduleId);
  }, [loadingState.loadedModules]);
  
  // Reload a specific module
  const reloadModule = useCallback(async (moduleId: string) => {
    try {
      const content = await loadModule(moduleId);
      setContentCache(prev => ({ ...prev, [moduleId]: content }));
      
      if (!loadingState.loadedModules.includes(moduleId)) {
        setLoadingState(prev => ({
          ...prev,
          loadedModules: [...prev.loadedModules, moduleId]
        }));
      }
      
      return content;
    } catch (error) {
      console.error(`Failed to reload module ${moduleId}:`, error);
      throw error;
    }
  }, [loadModule, loadingState.loadedModules]);
  
  // Start loading on mount
  useEffect(() => {
    loadModules();
  }, [loadModules]);
  
  return {
    ...loadingState,
    contentCache,
    getModuleContent,
    isModuleLoaded,
    reloadModule,
    loadModules
  };
};

// Hook for loading a single module
export const useModuleContent = (moduleId: string, options?: ProgressiveLoadingOptions) => {
  const result = useProgressiveLoading([moduleId], options);
  
  return {
    content: result.getModuleContent(moduleId),
    isLoading: result.isLoading,
    hasError: result.hasError,
    error: result.error,
    reload: () => result.reloadModule(moduleId)
  };
};

