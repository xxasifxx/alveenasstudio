import { useState, useEffect } from 'react';

interface ScrollDetectionOptions {
  primaryCtaId?: string;
  hesitationSectionId?: string;
  lastChanceOffset?: number;
}

interface ScrollDetectionState {
  showHesitationOptions: boolean;
  showLastChance: boolean;
}

export const useScrollDetection = (
  selectedHesitation: string | null,
  options: ScrollDetectionOptions = {}
): ScrollDetectionState => {
  const {
    primaryCtaId = 'primary-cta',
    hesitationSectionId = 'hesitation-section',
    lastChanceOffset = -200
  } = options;

  const [showHesitationOptions, setShowHesitationOptions] = useState(false);
  const [showLastChance, setShowLastChance] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show hesitation options when user scrolls past primary CTA
      const primaryCTA = document.getElementById(primaryCtaId);
      if (primaryCTA && !selectedHesitation) {
        const rect = primaryCTA.getBoundingClientRect();
        if (rect.bottom < 0) {
          setShowHesitationOptions(true);
        }
      }

      // Show last chance when user scrolls past hesitation content
      const hesitationSection = document.getElementById(hesitationSectionId);
      if (hesitationSection) {
        const rect = hesitationSection.getBoundingClientRect();
        if (rect.bottom < lastChanceOffset) {
          setShowLastChance(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedHesitation, primaryCtaId, hesitationSectionId, lastChanceOffset]);

  return {
    showHesitationOptions,
    showLastChance
  };
};

export default useScrollDetection;

