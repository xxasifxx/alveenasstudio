import React, { ReactNode } from 'react';
import { staticPlaceholders, placeholderImages, StaticPlaceholderData } from '@/placeholders/StaticContent';

interface PlaceholderWrapperProps {
  sectionId: string;
  children?: ReactNode;
  isLoading?: boolean;
  className?: string;
}

interface PlaceholderItemProps {
  data: StaticPlaceholderData;
  index?: number;
}

const PlaceholderItem: React.FC<PlaceholderItemProps> = ({ data, index = 0 }) => {
  const baseClassName = `placeholder-item animate-pulse ${data.className || ''}`;
  
  switch (data.type) {
    case 'text':
      return (
        <div className={baseClassName}>
          <div className="bg-gray-700/30 rounded h-6 w-3/4 mb-2"></div>
          {typeof data.content === 'string' && data.content.length > 50 && (
            <div className="bg-gray-700/20 rounded h-4 w-1/2"></div>
          )}
        </div>
      );
      
    case 'image':
      return (
        <div className={`${baseClassName} bg-gray-700/30 rounded overflow-hidden`} style={data.dimensions}>
          <img 
            src={typeof data.content === 'string' ? data.content : placeholderImages.photoSmall}
            alt="Loading..."
            className="w-full h-full object-cover opacity-50"
          />
        </div>
      );
      
    case 'button':
      return (
        <div className={`${baseClassName} bg-gray-600/40 rounded-lg px-6 py-3 inline-block`}>
          <div className="bg-gray-500/50 rounded h-5 w-24"></div>
        </div>
      );
      
    case 'form':
      return (
        <div className={baseClassName}>
          {Array.isArray(data.content) && data.content.map((field, idx) => (
            <div key={idx} className="mb-4">
              <div className="bg-gray-700/30 rounded h-4 w-20 mb-2"></div>
              <div className="bg-gray-800/50 border border-gray-600 rounded-lg h-12 w-full"></div>
            </div>
          ))}
        </div>
      );
      
    case 'list':
      return (
        <div className={baseClassName}>
          {Array.isArray(data.content) && data.content.map((item, idx) => (
            <div key={idx} className="bg-gray-700/30 rounded h-8 mb-2 flex items-center px-3">
              <div className="bg-gray-600/50 rounded h-4 w-16"></div>
            </div>
          ))}
        </div>
      );
      
    default:
      return (
        <div className={`${baseClassName} bg-gray-700/30 rounded h-12`}>
          <div className="bg-gray-600/50 rounded h-6 w-1/2 mt-3 ml-3"></div>
        </div>
      );
  }
};

const PlaceholderWrapper: React.FC<PlaceholderWrapperProps> = ({ 
  sectionId, 
  children, 
  isLoading = true,
  className = ''
}) => {
  const placeholderData = staticPlaceholders[sectionId] || [];
  
  if (!isLoading && children) {
    return <div className={className}>{children}</div>;
  }
  
  return (
    <div className={`placeholder-wrapper ${className}`} data-section={sectionId}>
      {placeholderData.map((data, index) => (
        <PlaceholderItem key={data.id} data={data} index={index} />
      ))}
      
      {/* Shimmer effect overlay */}
      <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer pointer-events-none"></div>
    </div>
  );
};

// Specific placeholder components for each section
export const HeroPlaceholder: React.FC<{ isLoading?: boolean; children?: ReactNode }> = ({ 
  isLoading = true, 
  children 
}) => (
  <PlaceholderWrapper 
    sectionId="hero" 
    isLoading={isLoading} 
    className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden"
  >
    {children}
  </PlaceholderWrapper>
);

export const ContactPlaceholder: React.FC<{ isLoading?: boolean; children?: ReactNode }> = ({ 
  isLoading = true, 
  children 
}) => (
  <PlaceholderWrapper 
    sectionId="contact" 
    isLoading={isLoading} 
    className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative"
  >
    {children}
  </PlaceholderWrapper>
);

export const PortfolioPlaceholder: React.FC<{ isLoading?: boolean; children?: ReactNode }> = ({ 
  isLoading = true, 
  children 
}) => (
  <PlaceholderWrapper 
    sectionId="portfolio" 
    isLoading={isLoading} 
    className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900"
  >
    {children}
  </PlaceholderWrapper>
);

export const ServicesPlaceholder: React.FC<{ isLoading?: boolean; children?: ReactNode }> = ({ 
  isLoading = true, 
  children 
}) => (
  <PlaceholderWrapper 
    sectionId="services" 
    isLoading={isLoading} 
    className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black"
  >
    {children}
  </PlaceholderWrapper>
);

export const LeadCapturePlaceholder: React.FC<{ isLoading?: boolean; children?: ReactNode }> = ({ 
  isLoading = true, 
  children 
}) => (
  <PlaceholderWrapper 
    sectionId="leadCapture" 
    isLoading={isLoading} 
    className="bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8 rounded-lg"
  >
    {children}
  </PlaceholderWrapper>
);

export default PlaceholderWrapper;

