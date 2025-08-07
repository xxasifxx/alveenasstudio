import React from 'react';
import { useProgressiveLoading, useConnectionQuality } from '@/hooks';
import ContentReplacer, { ImageReplacer, TextReplacer, ListReplacer } from '@/core/ContentReplacer';
import { HeroPlaceholder, ContactPlaceholder, PortfolioPlaceholder } from '@/components/PlaceholderWrapper';
import { heroContent, contactContent, portfolioContent } from '@/content';

// Example: Hero Section with Progressive Loading
const ProgressiveHeroSection: React.FC = () => {
  const { getModuleContent, isModuleLoaded } = useProgressiveLoading(['hero']);
  const { getOptimizedImageUrl, shouldReduceQuality } = useConnectionQuality();
  
  const content = getModuleContent('hero') || heroContent;
  const isLoaded = isModuleLoaded('hero');
  
  return (
    <ContentReplacer
      isLoading={!isLoaded}
      placeholder={<HeroPlaceholder />}
      className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8 text-center">
        <TextReplacer
          isLoading={!isLoaded}
          className="text-6xl md:text-8xl font-ballet gold-text-gradient mb-6"
        >
          <h1>{content.mainTitle}</h1>
        </TextReplacer>
        
        <TextReplacer
          isLoading={!isLoaded}
          skeletonLines={2}
          className="text-xl md:text-2xl text-gray-300 font-playfair italic mb-12 max-w-2xl"
        >
          <p>{content.subtitle}</p>
        </TextReplacer>
        
        <ContentReplacer
          isLoading={!isLoaded}
          placeholder={
            <div className="bg-gray-600/40 rounded-lg px-12 py-4 animate-pulse">
              <div className="bg-gray-500/50 rounded h-6 w-32"></div>
            </div>
          }
        >
          <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-4 text-xl font-semibold transition-all duration-300 hover:scale-105">
            {content.ctaText}
          </button>
        </ContentReplacer>
      </div>
      
      {/* Progressive Bubbles */}
      <div className="absolute inset-0">
        {content.bubbles.map((bubble, index) => (
          <div
            key={bubble.id}
            className="absolute"
            style={{ left: bubble.position.x, top: bubble.position.y }}
          >
            <ImageReplacer
              src={getOptimizedImageUrl(bubble.image, shouldReduceQuality() ? 'low' : 'medium')}
              placeholderSrc="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjMzc0MTUxIiByeD0iNDAiLz4KPHN2ZyB4PSIzMiIgeT0iMzIiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM2QjcyODQiIHN0cm9rZS13aWR0aD0iMiI+CjxwYXRoIGQ9Im05IDlhMyAzIDAgMSAwIDYgMGEzIDMgMCAwIDAtNiAwIi8+CjxwYXRoIGQ9Im0xNyAyMWEzNSAzNSAwIDAgMC0xMCAwIi8+Cjwvc3ZnPgo8L3N2Zz4K"
              alt={bubble.title}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-yellow-400/50 shadow-lg shadow-yellow-400/20"
            />
          </div>
        ))}
      </div>
    </ContentReplacer>
  );
};

// Example: Contact Section with Progressive Loading
const ProgressiveContactSection: React.FC = () => {
  const { getModuleContent, isModuleLoaded } = useProgressiveLoading(['contact']);
  const content = getModuleContent('contact') || contactContent;
  const isLoaded = isModuleLoaded('contact');
  
  return (
    <ContentReplacer
      isLoading={!isLoaded}
      placeholder={<ContactPlaceholder />}
      className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <TextReplacer
            isLoading={!isLoaded}
            className="text-6xl font-ballet gold-text-gradient mb-6"
          >
            <h2>{content.sectionTitle}</h2>
          </TextReplacer>
          
          <TextReplacer
            isLoading={!isLoaded}
            skeletonLines={2}
            className="text-2xl text-gray-300 font-playfair italic max-w-3xl mx-auto"
          >
            <p>{content.subtitle}</p>
          </TextReplacer>
        </div>
        
        <ListReplacer
          isLoading={!isLoaded}
          itemCount={4}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          itemClassName="h-32"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.contactMethods.map((method) => {
              const Icon = method.icon;
              return (
                <div
                  key={method.type}
                  className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg p-6 text-center hover:border-yellow-400/50 transition-all duration-300 hover:scale-105"
                >
                  <Icon className={`w-8 h-8 mx-auto mb-4 ${method.color}`} />
                  <h3 className="text-white font-semibold mb-2">{method.title}</h3>
                  <p className={`font-medium mb-1 ${method.color}`}>{method.value}</p>
                  <p className="text-gray-400 text-sm">{method.description}</p>
                </div>
              );
            })}
          </div>
        </ListReplacer>
      </div>
    </ContentReplacer>
  );
};

// Example: Portfolio Section with Progressive Loading
const ProgressivePortfolioSection: React.FC = () => {
  const { getModuleContent, isModuleLoaded } = useProgressiveLoading(['portfolio']);
  const { getOptimizedImageUrl, shouldReduceQuality } = useConnectionQuality();
  const content = getModuleContent('portfolio') || portfolioContent;
  const isLoaded = isModuleLoaded('portfolio');
  
  return (
    <ContentReplacer
      isLoading={!isLoaded}
      placeholder={<PortfolioPlaceholder />}
      className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <TextReplacer
            isLoading={!isLoaded}
            className="text-5xl font-ballet gold-text-gradient mb-4"
          >
            <h2>{content.sectionTitle}</h2>
          </TextReplacer>
          
          <TextReplacer
            isLoading={!isLoaded}
            className="text-xl text-gray-300 font-playfair italic"
          >
            <p>{content.sectionSubtitle}</p>
          </TextReplacer>
        </div>
        
        {/* Category Tabs */}
        <ListReplacer
          isLoading={!isLoaded}
          itemCount={4}
          className="flex flex-wrap justify-center gap-4 mb-8"
          itemClassName="h-12 w-24"
        >
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {content.categories.map((category) => (
              <button
                key={category.id}
                className="px-6 py-3 rounded-full border border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10 transition-all duration-300"
              >
                {category.name}
              </button>
            ))}
          </div>
        </ListReplacer>
        
        {/* Portfolio Images */}
        <ListReplacer
          isLoading={!isLoaded}
          itemCount={4}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          itemClassName="aspect-[4/3]"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {content.categories[0]?.images.map((image, index) => (
              <ImageReplacer
                key={index}
                src={getOptimizedImageUrl(image, shouldReduceQuality() ? 'low' : 'medium')}
                placeholderSrc="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDIwMCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMTUwIiBmaWxsPSIjMzc0MTUxIi8+CjxzdmcgeD0iODQiIHk9IjU5IiB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNkI3Mjg0IiBzdHJva2Utd2lkdGg9IjIiPgo8cGF0aCBkPSJtOSA5YTMgMyAwIDEgMCA2IDBhMyAzIDAgMCAwLTYgMCIvPgo8cGF0aCBkPSJtMTcgMjFhMzUgMzUgMCAwIDAtMTAgMCIvPgo8L3N2Zz4KPC9zdmc+Cg=="
                alt={`Portfolio image ${index + 1}`}
                className="w-full h-full object-cover rounded-lg hover:scale-105 transition-transform duration-300"
              />
            ))}
          </div>
        </ListReplacer>
      </div>
    </ContentReplacer>
  );
};

// Example: Complete Progressive Page
const ProgressivePageExample: React.FC = () => {
  const { quality, adaptiveStrategy, isOnline } = useConnectionQuality();
  const { isLoading, progress, loadedModules } = useProgressiveLoading([
    'hero', 'contact', 'portfolio', 'services', 'leadCapture'
  ]);
  
  return (
    <div className="progressive-page">
      {/* Loading indicator */}
      {isLoading && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm">
          <div className="h-1 bg-gray-700">
            <div 
              className="h-full bg-gradient-to-r from-yellow-500 to-yellow-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-center py-2 text-yellow-400 text-sm">
            Loading... {Math.round(progress)}% 
            {!isOnline && ' (Offline Mode)'}
            {quality === 'slow' && ' (Optimizing for slow connection)'}
          </div>
        </div>
      )}
      
      {/* Connection quality indicator */}
      <div className="fixed bottom-4 right-4 z-40 bg-gray-800/90 backdrop-blur-sm rounded-lg px-3 py-2 text-xs text-gray-300">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${
            quality === 'fast' ? 'bg-green-400' :
            quality === 'good' ? 'bg-yellow-400' :
            quality === 'slow' ? 'bg-orange-400' :
            'bg-red-400'
          }`} />
          <span>{quality} connection ({adaptiveStrategy} mode)</span>
        </div>
        <div className="text-xs text-gray-400 mt-1">
          Loaded: {loadedModules.join(', ')}
        </div>
      </div>
      
      {/* Progressive sections */}
      <ProgressiveHeroSection />
      <ProgressiveContactSection />
      <ProgressivePortfolioSection />
    </div>
  );
};

export default ProgressivePageExample;
export {
  ProgressiveHeroSection,
  ProgressiveContactSection,
  ProgressivePortfolioSection
};

