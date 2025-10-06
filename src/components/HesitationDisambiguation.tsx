import React from 'react';
import { motion } from 'framer-motion';

interface HesitationOption {
  id: string;
  title: string;
  description: string;
}

interface HesitationDisambiguationProps {
  title: string;
  subtitle: string;
  options: HesitationOption[];
  onOptionSelect: (optionId: string) => void;
  className?: string;
}

const HesitationDisambiguation: React.FC<HesitationDisambiguationProps> = ({
  title,
  subtitle,
  options = [],
  onOptionSelect,
  className = ""
}) => {
  if (!options || options.length === 0) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`py-16 px-4 bg-gradient-to-r from-gray-900/50 to-black/50 ${className}`}
      id="hesitation-section"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
          {title}
        </h3>
        <p className="text-xl text-gray-300 mb-12">
          {subtitle}
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => onOptionSelect(option.id)}
              className="bg-gradient-to-br from-black/60 to-gray-900/60 border border-yellow-400/20 rounded-xl p-6 text-left hover:border-yellow-400/40 transition-all duration-300 transform hover:scale-105 group"
            >
              <h4 className="text-lg font-semibold text-yellow-400 mb-3 group-hover:text-yellow-300 transition-colors">
                {option.title}
              </h4>
              <p className="text-gray-300 text-sm group-hover:text-gray-200 transition-colors">
                {option.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default HesitationDisambiguation;

