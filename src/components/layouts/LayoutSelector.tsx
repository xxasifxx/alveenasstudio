
import React from 'react';
import InfiniteLoopLayout from './InfiniteLoopLayout';
import SplitScreenLayout from './SplitScreenLayout';
import MasonryGridLayout from './MasonryGridLayout';
import CircularCarouselLayout from './CircularCarouselLayout';
import ContinuousImageStrip from '../ContinuousImageStrip';

interface LayoutSelectorProps {
  layoutType: 'infinite' | 'split' | 'masonry' | 'circular' | 'continuous';
  images: string[];
  title: string;
  description: React.ReactNode;
  finalStatement?: React.ReactNode;
  blurbs?: string[];
}

const LayoutSelector = ({ layoutType, images, title, description, finalStatement, blurbs }: LayoutSelectorProps) => {
  const narrativeSegments = blurbs && blurbs.length > 0 
    ? blurbs.map((blurb, index) => (
        <div key={index}>
          {index === 0 && (
            <div className="mb-3">
              {description}
            </div>
          )}
          <div className="text-xs md:text-sm text-white/90 leading-tight">
            {blurb}
          </div>
        </div>
      ))
    : [description];

  const finalStatements = blurbs && blurbs.length > 0
    ? blurbs.map((_, index) => index === blurbs.length - 1 ? finalStatement : null)
    : [finalStatement];

  switch (layoutType) {
    case 'infinite':
      return (
        <InfiniteLoopLayout
          images={images}
          title={title}
          description={description}
          finalStatement={finalStatement}
        />
      );
    case 'split':
      return (
        <SplitScreenLayout
          images={images}
          title={title}
          description={description}
          finalStatement={finalStatement}
        />
      );
    case 'masonry':
      return (
        <MasonryGridLayout
          images={images}
          title={title}
          description={description}
          finalStatement={finalStatement}
        />
      );
    case 'circular':
      return (
        <CircularCarouselLayout
          images={images}
          title={title}
          description={description}
          finalStatement={finalStatement}
        />
      );
    case 'continuous':
    default:
      return (
        <div className="flex items-center justify-center h-[75vh] min-h-[440px] md:h-[80vh]">
          <div className="w-full max-w-[1400px] px-4">
            <ContinuousImageStrip
              images={images}
              narratives={narrativeSegments}
              finalStatements={finalStatements}
              duration={45}
              maxWidth={900}
              maxHeight={500}
            />
          </div>
        </div>
      );
  }
};

export default LayoutSelector;
