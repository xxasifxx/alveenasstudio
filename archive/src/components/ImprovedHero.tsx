import React from 'react';
import HeroBubbles from './HeroBubbles';
import { HeroContent } from '@/content/HeroContent';

interface ImprovedHeroProps {
  content?: HeroContent;
  onBubbleClick?: (category: string) => void;
}

const ImprovedHero: React.FC<ImprovedHeroProps> = ({ content, onBubbleClick }) => {
  return <HeroBubbles content={content} onBubbleClick={onBubbleClick} />;
};

export default ImprovedHero;
