import React, { useEffect, useState } from 'react';
import { ProgressiveLoadingProvider, useProgressiveLoading, useProgressiveModule } from '@/providers/ProgressiveLoadingProvider';
import { useConnectionQuality } from '@/hooks/useConnectionQuality';
import ContentReplacer, { ImageReplacer, TextReplacer } from '@/core/ContentReplacer';
import { HeroPlaceholder, ContactPlaceholder, PortfolioPlaceholder } from '@/components/PlaceholderWrapper';

// Example: Enhanced Hero Section with Infrastructure
const InfrastructureHeroSection: React.FC = () => {
  const { content, isLoading, hasError, retry } = useProgressiveModule('hero', 10);
  const { getOptimizedImageUrl, shouldReduceQuality } = useConnectionQuality();
  const { performanceMonitor } = useProgressiveLoading();

  useEffect(() => {
    // Record when hero section becomes interactive
    if (!isLoading && content) {
      performanceMonitor.recordInteractionReady();
    }
  }, [isLoading, content, performanceMonitor]);

  if (hasError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="text-center">
          <h2 className="text-2xl text-white mb-4">Failed to load content</h2>
          <button 
            onClick={retry}
            className="bg-yellow-500 text-black px-6 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
          >
            Retry Loading
          </button>
        </div>
      </div>
    );
  }

  return (
    <ContentReplacer
      isLoading={isLoading}
      placeholder={<HeroPlaceholder />}
      className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8 text-center">
        <TextReplacer
          isLoading={isLoading}
          className="text-6xl md:text-8xl font-ballet gold-text-gradient mb-6"
        >
          <h1>{content?.mainTitle}</h1>
        </TextReplacer>
        
        <TextReplacer
          isLoading={isLoading}
          skeletonLines={2}
          className="text-xl md:text-2xl text-gray-300 font-playfair italic mb-12 max-w-2xl"
        >
          <p>{content?.subtitle}</p>
        </TextReplacer>
        
        <ContentReplacer
          isLoading={isLoading}
          placeholder={
            <div className="bg-gray-600/40 rounded-lg px-12 py-4 animate-pulse">
              <div className="bg-gray-500/50 rounded h-6 w-32"></div>
            </div>
          }
        >
          <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-4 text-xl font-semibold transition-all duration-300 hover:scale-105">
            {content?.ctaText}
          </button>
        </ContentReplacer>
      </div>
      
      {/* Progressive Bubbles with Infrastructure */}
      <div className="absolute inset-0">
        {content?.bubbles?.map((bubble: any, index: number) => (
          <div
            key={bubble.id}
            className="absolute"
            style={{ left: bubble.position.x, top: bubble.position.y }}
          >
            <ImageReplacer
              src={getOptimizedImageUrl(bubble.image, shouldReduceQuality() ? 'low' : 'medium')}
              placeholderSrc="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjMzc0MTUxIiByeD0iNDAiLz4KPHN2ZyB4PSIzMiIgeT0iMzIiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM2QjcyODQiIHN0cm9rZS13aWR0aD0iMiI+CjxwYXRoIGQ9Im05IDlhMyAzIDAgMSAwIDYgMGEzIDMgMCAwIDAtNiAwIi8+CjxwYXRoIGQ9Im0xNyAyMWEzNSAzNSAwIDAgMC0xMCAwIi8+Cjwvc3ZnPgo8L3N2Zz4K"
              alt={bubble.title}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-yellow-400/50 shadow-lg shadow-yellow-400/20 hover:scale-110 transition-transform duration-300"
              onLoad={() => {
                // Record image load for performance monitoring
                performanceMonitor.recordEvent('content-replaced', { 
                  type: 'bubble-image',
                  moduleId: 'hero',
                  bubbleId: bubble.id
                });
              }}
            />
          </div>
        ))}
      </div>
    </ContentReplacer>
  );
};

// Example: Smart Contact Section with Background Loading
const InfrastructureContactSection: React.FC = () => {
  const { content, isLoading } = useProgressiveModule('contact', 8);
  const { preloadModules } = useProgressiveLoading();

  // Preload related modules when contact section loads
  useEffect(() => {
    if (!isLoading && content) {
      // Preload lead capture form since users might want to contact
      preloadModules(['leadCapture'], 6);
    }
  }, [isLoading, content, preloadModules]);

  return (
    <ContentReplacer
      isLoading={isLoading}
      placeholder={<ContactPlaceholder />}
      className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <TextReplacer
            isLoading={isLoading}
            className="text-6xl font-ballet gold-text-gradient mb-6"
          >
            <h2>{content?.sectionTitle}</h2>
          </TextReplacer>
          
          <TextReplacer
            isLoading={isLoading}
            skeletonLines={2}
            className="text-2xl text-gray-300 font-playfair italic max-w-3xl mx-auto"
          >
            <p>{content?.subtitle}</p>
          </TextReplacer>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content?.contactMethods?.map((method: any) => {
            const Icon = method.icon;
            return (
              <ContentReplacer
                key={method.type}
                isLoading={isLoading}
                placeholder={
                  <div className="bg-gray-800/30 rounded-lg p-6 h-32 animate-pulse">
                    <div className="bg-gray-700/50 rounded w-8 h-8 mx-auto mb-4"></div>
                    <div className="bg-gray-700/50 rounded h-4 w-16 mx-auto mb-2"></div>
                    <div className="bg-gray-700/50 rounded h-3 w-24 mx-auto"></div>
                  </div>
                }
              >
                <a
                  href={method.link}
                  className="block bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg p-6 text-center hover:border-yellow-400/50 transition-all duration-300 hover:scale-105"
                >
                  <Icon className={`w-8 h-8 mx-auto mb-4 ${method.color}`} />
                  <h3 className="text-white font-semibold mb-2">{method.title}</h3>
                  <p className={`font-medium mb-1 ${method.color}`}>{method.value}</p>
                  <p className="text-gray-400 text-sm">{method.description}</p>
                </a>
              </ContentReplacer>
            );
          })}
        </div>
      </div>
    </ContentReplacer>
  );
};

// Example: Performance-Aware Portfolio Section
const InfrastructurePortfolioSection: React.FC = () => {
  const { content, isLoading } = useProgressiveModule('portfolio', 6);
  const { getOptimizedImageUrl, shouldReduceQuality } = useConnectionQuality();
  const { performanceMonitor } = useProgressiveLoading();

  useEffect(() => {
    if (!isLoading && content) {
      // Record portfolio load completion
      performanceMonitor.recordModuleLoadEnd(
        'portfolio',
        JSON.stringify(content).length,
        content.categories?.reduce((sum: number, cat: any) => sum + cat.images.length, 0)
      );
    }
  }, [isLoading, content, performanceMonitor]);

  return (
    <ContentReplacer
      isLoading={isLoading}
      placeholder={<PortfolioPlaceholder />}
      className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <TextReplacer
            isLoading={isLoading}
            className="text-5xl font-ballet gold-text-gradient mb-4"
          >
            <h2>{content?.sectionTitle}</h2>
          </TextReplacer>
          
          <TextReplacer
            isLoading={isLoading}
            className="text-xl text-gray-300 font-playfair italic"
          >
            <p>{content?.sectionSubtitle}</p>
          </TextReplacer>
        </div>
        
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {content?.categories?.map((category: any) => (
            <ContentReplacer
              key={category.id}
              isLoading={isLoading}
              placeholder={
                <div className="bg-gray-700/30 rounded-full px-6 py-3 animate-pulse">
                  <div className="bg-gray-600/50 rounded h-4 w-16"></div>
                </div>
              }
            >
              <button className="px-6 py-3 rounded-full border border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10 transition-all duration-300">
                {category.name}
              </button>
            </ContentReplacer>
          ))}
        </div>
        
        {/* Portfolio Images with Smart Loading */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {content?.categories?.[0]?.images?.map((image: string, index: number) => (
            <ImageReplacer
              key={index}
              src={getOptimizedImageUrl(image, shouldReduceQuality() ? 'low' : 'medium')}
              placeholderSrc="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDIwMCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMTUwIiBmaWxsPSIjMzc0MTUxIi8+CjxzdmcgeD0iODQiIHk9IjU5IiB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNkI3Mjg0IiBzdHJva2Utd2lkdGg9IjIiPgo8cGF0aCBkPSJtOSA5YTMgMyAwIDEgMCA2IDBhMyAzIDAgMCAwLTYgMCIvPgo8cGF0aCBkPSJtMTcgMjFhMzUgMzUgMCAwIDAtMTAgMCIvPgo8L3N2Zz4KPC9zdmc+Cg=="
              alt={`Portfolio image ${index + 1}`}
              className="w-full h-full object-cover rounded-lg hover:scale-105 transition-transform duration-300"
              onLoad={() => {
                performanceMonitor.recordEvent('content-replaced', {
                  type: 'portfolio-image',
                  moduleId: 'portfolio',
                  imageIndex: index
                });
              }}
            />
          ))}
        </div>
      </div>
    </ContentReplacer>
  );
};

// Example: Complete Progressive Infrastructure Demo
const ProgressiveInfrastructureDemo: React.FC = () => {
  return (
    <ProgressiveLoadingProvider
      autoStart={true}
      enablePerformanceMonitoring={true}
      enableBackgroundLoading={true}
      debugMode={true} // Enable debug panel
    >
      <div className="progressive-infrastructure-demo">
        <InfrastructureHeroSection />
        <InfrastructureContactSection />
        <InfrastructurePortfolioSection />
        
        {/* Global Loading Indicator */}
        <GlobalLoadingIndicator />
        
        {/* Performance Summary */}
        <PerformanceSummary />
      </div>
    </ProgressiveLoadingProvider>
  );
};

// Global Loading Indicator Component
const GlobalLoadingIndicator: React.FC = () => {
  const { globalLoadingState, performanceMetrics } = useProgressiveLoading();

  if (!globalLoadingState.isLoading) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="h-1 bg-gray-700">
        <div 
          className="h-full bg-gradient-to-r from-yellow-500 to-yellow-600 transition-all duration-300"
          style={{ width: `${globalLoadingState.progress}%` }}
        />
      </div>
      <div className="text-center py-2 text-yellow-400 text-sm">
        Loading... {Math.round(globalLoadingState.progress)}%
        {globalLoadingState.activeStrategy && (
          <span className="ml-2 text-gray-400">({globalLoadingState.activeStrategy})</span>
        )}
      </div>
    </div>
  );
};

// Performance Summary Component
const PerformanceSummary: React.FC = () => {
  const { performanceMetrics, globalLoadingState } = useProgressiveLoading();
  const [isVisible, setIsVisible] = useState(false);

  // Only show after loading is complete
  if (globalLoadingState.isLoading) return null;

  return (
    <>
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="fixed bottom-4 right-4 z-40 bg-green-600 text-white px-3 py-2 rounded-lg text-sm"
      >
        Performance: {Math.round(performanceMetrics.performanceScore)}/100
      </button>

      {isVisible && (
        <div className="fixed bottom-16 right-4 z-40 bg-black/90 text-white p-4 rounded-lg max-w-sm text-sm">
          <div className="font-bold mb-2">Performance Summary</div>
          <div className="space-y-1">
            <div>Perceived Load: {Math.round(performanceMetrics.perceivedLoadTime)}ms</div>
            {performanceMetrics.totalLoadingTime && (
              <div>Total Load: {Math.round(performanceMetrics.totalLoadingTime)}ms</div>
            )}
            <div>Score: {Math.round(performanceMetrics.performanceScore)}/100</div>
            <div>Completed: {globalLoadingState.completedModules.length} modules</div>
            {globalLoadingState.failedModules.length > 0 && (
              <div className="text-red-400">Failed: {globalLoadingState.failedModules.length}</div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ProgressiveInfrastructureDemo;
export {
  InfrastructureHeroSection,
  InfrastructureContactSection,
  InfrastructurePortfolioSection,
  GlobalLoadingIndicator,
  PerformanceSummary
};

