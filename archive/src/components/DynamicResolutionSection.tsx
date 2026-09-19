import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ResolutionContent {
  title: string;
  content: React.ReactNode;
  ctaText: string;
  ctaLink: string;
}

interface DynamicResolutionSectionProps {
  selectedHesitation: string;
  resolutionContent: Record<string, ResolutionContent>;
  className?: string;
}

const DynamicResolutionSection: React.FC<DynamicResolutionSectionProps> = ({
  selectedHesitation,
  resolutionContent,
  className = ""
}) => {
  const content = resolutionContent[selectedHesitation];

  if (!content) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`py-16 px-4 ${className}`}
      id="dynamic-content"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
            {content.title}
          </h3>
          <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
            {content.content}
            <a
              href={content.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 mt-8"
            >
              {content.ctaText}
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default DynamicResolutionSection;

