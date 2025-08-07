import { useState, useEffect, useCallback } from 'react';

export type ConnectionQuality = 'fast' | 'good' | 'slow' | 'offline';

export interface ConnectionInfo {
  quality: ConnectionQuality;
  effectiveType?: string;
  downlink?: number;
  rtt?: number;
  saveData?: boolean;
  isOnline: boolean;
  adaptiveStrategy: 'full' | 'optimized' | 'minimal';
}

// Network Information API types (not in standard TypeScript)
interface NetworkInformation extends EventTarget {
  effectiveType?: '4g' | '3g' | '2g' | 'slow-2g';
  downlink?: number;
  rtt?: number;
  saveData?: boolean;
  addEventListener(type: 'change', listener: () => void): void;
  removeEventListener(type: 'change', listener: () => void): void;
}

declare global {
  interface Navigator {
    connection?: NetworkInformation;
    mozConnection?: NetworkInformation;
    webkitConnection?: NetworkInformation;
  }
}

const getConnectionQuality = (connection?: NetworkInformation): ConnectionQuality => {
  if (!connection) {
    // Fallback: assume good connection if no API available
    return 'good';
  }
  
  const { effectiveType, downlink, rtt, saveData } = connection;
  
  // If user has enabled data saver, treat as slow
  if (saveData) {
    return 'slow';
  }
  
  // Use effective connection type if available
  if (effectiveType) {
    switch (effectiveType) {
      case '4g':
        return 'fast';
      case '3g':
        return 'good';
      case '2g':
      case 'slow-2g':
        return 'slow';
      default:
        return 'good';
    }
  }
  
  // Use downlink speed (Mbps) and RTT (ms) if available
  if (downlink !== undefined && rtt !== undefined) {
    if (downlink >= 5 && rtt <= 100) {
      return 'fast';
    } else if (downlink >= 1.5 && rtt <= 300) {
      return 'good';
    } else {
      return 'slow';
    }
  }
  
  return 'good';
};

const getAdaptiveStrategy = (quality: ConnectionQuality, isOnline: boolean): 'full' | 'optimized' | 'minimal' => {
  if (!isOnline) {
    return 'minimal';
  }
  
  switch (quality) {
    case 'fast':
      return 'full';
    case 'good':
      return 'optimized';
    case 'slow':
      return 'minimal';
    case 'offline':
      return 'minimal';
    default:
      return 'optimized';
  }
};

export const useConnectionQuality = () => {
  const [connectionInfo, setConnectionInfo] = useState<ConnectionInfo>(() => {
    const isOnline = navigator.onLine;
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const quality = isOnline ? getConnectionQuality(connection) : 'offline';
    
    return {
      quality,
      effectiveType: connection?.effectiveType,
      downlink: connection?.downlink,
      rtt: connection?.rtt,
      saveData: connection?.saveData,
      isOnline,
      adaptiveStrategy: getAdaptiveStrategy(quality, isOnline)
    };
  });
  
  const updateConnectionInfo = useCallback(() => {
    const isOnline = navigator.onLine;
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const quality = isOnline ? getConnectionQuality(connection) : 'offline';
    
    setConnectionInfo({
      quality,
      effectiveType: connection?.effectiveType,
      downlink: connection?.downlink,
      rtt: connection?.rtt,
      saveData: connection?.saveData,
      isOnline,
      adaptiveStrategy: getAdaptiveStrategy(quality, isOnline)
    });
  }, []);
  
  useEffect(() => {
    // Listen for online/offline events
    const handleOnline = () => updateConnectionInfo();
    const handleOffline = () => updateConnectionInfo();
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    // Listen for connection changes
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection) {
      connection.addEventListener('change', updateConnectionInfo);
    }
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      
      if (connection) {
        connection.removeEventListener('change', updateConnectionInfo);
      }
    };
  }, [updateConnectionInfo]);
  
  // Get loading strategy based on connection quality
  const getLoadingStrategy = useCallback(() => {
    switch (connectionInfo.adaptiveStrategy) {
      case 'full':
        return {
          preloadImages: true,
          imageQuality: 'high',
          parallelLoading: true,
          timeout: 15000,
          retries: 3
        };
      case 'optimized':
        return {
          preloadImages: true,
          imageQuality: 'medium',
          parallelLoading: false,
          timeout: 10000,
          retries: 2
        };
      case 'minimal':
        return {
          preloadImages: false,
          imageQuality: 'low',
          parallelLoading: false,
          timeout: 5000,
          retries: 1
        };
      default:
        return {
          preloadImages: true,
          imageQuality: 'medium',
          parallelLoading: false,
          timeout: 10000,
          retries: 2
        };
    }
  }, [connectionInfo.adaptiveStrategy]);
  
  // Get image URL with appropriate quality
  const getOptimizedImageUrl = useCallback((baseUrl: string, quality: 'low' | 'medium' | 'high' = 'medium') => {
    if (!baseUrl.includes('unsplash.com')) {
      return baseUrl;
    }
    
    // Extract dimensions from existing URL or use defaults
    const urlParams = new URLSearchParams(baseUrl.split('?')[1] || '');
    const currentW = urlParams.get('w') || '800';
    const currentH = urlParams.get('h') || '600';
    
    let width: string, height: string;
    
    switch (quality) {
      case 'low':
        width = Math.floor(parseInt(currentW) * 0.5).toString();
        height = Math.floor(parseInt(currentH) * 0.5).toString();
        break;
      case 'medium':
        width = Math.floor(parseInt(currentW) * 0.75).toString();
        height = Math.floor(parseInt(currentH) * 0.75).toString();
        break;
      case 'high':
      default:
        width = currentW;
        height = currentH;
        break;
    }
    
    // Rebuild URL with optimized dimensions
    const baseUrlWithoutParams = baseUrl.split('?')[0];
    return `${baseUrlWithoutParams}?w=${width}&h=${height}&fit=crop&q=${quality === 'low' ? '60' : quality === 'medium' ? '75' : '85'}`;
  }, []);
  
  // Check if we should show reduced quality content
  const shouldReduceQuality = useCallback(() => {
    return connectionInfo.quality === 'slow' || connectionInfo.saveData || !connectionInfo.isOnline;
  }, [connectionInfo]);
  
  // Get recommended timeout for requests
  const getRecommendedTimeout = useCallback(() => {
    switch (connectionInfo.quality) {
      case 'fast':
        return 15000;
      case 'good':
        return 10000;
      case 'slow':
        return 5000;
      case 'offline':
        return 1000;
      default:
        return 10000;
    }
  }, [connectionInfo.quality]);
  
  return {
    ...connectionInfo,
    getLoadingStrategy,
    getOptimizedImageUrl,
    shouldReduceQuality,
    getRecommendedTimeout,
    updateConnectionInfo
  };
};

