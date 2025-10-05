import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  heroConsultationContent, 
  timelineQuestion, 
  valuesQuestion,
  ConsultationQuestion,
  ConsultationOption 
} from '@/content/HeroConsultationContent';

interface ConsultationResponse {
  questionId: string;
  optionId: string;
  category: string;
  filterTags: string[];
}

const HeroConsultation: React.FC = () => {
  const [consultationStep, setConsultationStep] = useState<'entry' | 'timeline' | 'values' | 'results'>('entry');
  const [responses, setResponses] = useState<ConsultationResponse[]>([]);

  const handleOptionSelect = (question: ConsultationQuestion, option: ConsultationOption) => {
    const response: ConsultationResponse = {
      questionId: question.id,
      optionId: option.id,
      category: option.category,
      filterTags: option.filterTags
    };

    setResponses(prev => [...prev, response]);

    // Progress to next step
    if (consultationStep === 'entry') {
      setConsultationStep('timeline');
    } else if (consultationStep === 'timeline') {
      setConsultationStep('results');
    }
  };

  const handleViewPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsAppConsultation = () => {
    const motivation = responses.find(r => r.questionId === 'entry_motivation');
    const timeline = responses.find(r => r.questionId === 'refinement_timeline');
    
    let message = "Hi Alveena! I'm interested in your photography services.";
    
    if (motivation && timeline) {
      const motivationLabels: Record<string, string> = {
        'wedding': 'wedding photography',
        'professional_family': 'professional family portraits',
        'cultural_celebrations': 'cultural celebration photography',
        'heritage_documentation': 'heritage documentation'
      };
      
      const timelineLabels: Record<string, string> = {
        'immediate': 'within 3 months',
        'moderate': '3-6 months',
        'flexible': '6+ months'
      };
      
      message = `Hi Alveena! I'm interested in ${motivationLabels[motivation.optionId]} for an event ${timelineLabels[timeline.optionId]}. I'd love to discuss how your Dignitas expertise can help capture our family's special moments.`;
    }
    
    const whatsappUrl = `https://wa.me/923460346072?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const renderQuestion = (question: ConsultationQuestion) => (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-yellow-400 mb-3 text-center">
        {question.question}
      </h2>
      {question.subtitle && (
        <p className="text-gray-400 text-center mb-8 font-playfair italic">
          {question.subtitle}
        </p>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option) => (
          <motion.button
            key={option.id}
            onClick={() => handleOptionSelect(question, option)}
            className="group relative bg-black/40 backdrop-blur-sm border border-yellow-400/30 rounded-lg p-6 text-left hover:border-yellow-400/60 hover:bg-yellow-400/5 transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-playfair text-yellow-400 mb-1 group-hover:text-yellow-300 transition-colors">
                  {option.label}
                </h3>
                {option.sublabel && (
                  <p className="text-sm text-gray-400 font-playfair italic">
                    {option.sublabel}
                  </p>
                )}
              </div>
              <ChevronRight className="w-5 h-5 text-yellow-400/50 group-hover:text-yellow-400 group-hover:translate-x-1 transition-all" />
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );

  const renderResults = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto text-center"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-yellow-400 mb-4">
        Perfect! Let's discuss your vision
      </h2>
      <p className="text-gray-300 font-playfair italic mb-8 leading-relaxed">
        Based on your preferences, we can create a customized photography experience 
        that honors your family's story with the cultural authenticity and professional 
        excellence that defines Dignitas service.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button 
          size="lg" 
          onClick={handleWhatsAppConsultation}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-semibold"
        >
          Schedule Private Consultation via WhatsApp
        </Button>
        <Button 
          size="lg" 
          variant="outline"
          onClick={handleViewPortfolio}
          className="border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 px-8 py-6 text-lg"
        >
          View Curated Portfolio
        </Button>
      </div>
    </motion.div>
  );

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden flex items-center">
      {/* Dignitas Credentials Badge */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-black/60 backdrop-blur-md border border-yellow-400/40 rounded-full px-6 py-3"
        >
          <Award className="w-5 h-5 text-yellow-400" />
          <span className="text-yellow-400 font-playfair text-sm md:text-base font-semibold">
            {heroConsultationContent.credentials.badge}
          </span>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full px-6 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          {/* Hero Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h1 className="text-6xl md:text-8xl font-ballet gold-text-gradient mb-4 py-12 px-8 overflow-visible leading-relaxed">
              {heroConsultationContent.mainTitle}
            </h1>
            <p className="text-xl md:text-2xl text-yellow-400 font-playfair font-semibold mb-2">
              {heroConsultationContent.credentials.tagline}
            </p>
            <p className="text-base md:text-lg text-gray-300 font-playfair italic max-w-2xl mx-auto">
              {heroConsultationContent.credentials.subtitle}
            </p>
          </motion.div>

          {/* Consultation Flow */}
          <AnimatePresence mode="wait">
            {consultationStep === 'entry' && renderQuestion(heroConsultationContent.entryQuestion)}
            {consultationStep === 'timeline' && renderQuestion(timelineQuestion)}
            {consultationStep === 'results' && renderResults()}
          </AnimatePresence>

          {/* Secondary Path */}
          {consultationStep === 'entry' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-center mt-8"
            >
              <button
                onClick={handleViewPortfolio}
                className="text-gray-400 hover:text-yellow-400 font-playfair italic text-sm transition-colors duration-300"
              >
                {heroConsultationContent.secondaryPath.label}
              </button>
            </motion.div>
          )}

          {/* Back Navigation */}
          {(consultationStep === 'timeline' || consultationStep === 'results') && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-8"
            >
              <button
                onClick={() => {
                  if (consultationStep === 'timeline') {
                    setConsultationStep('entry');
                    setResponses([]);
                  } else if (consultationStep === 'results') {
                    setConsultationStep('timeline');
                    setResponses(prev => prev.slice(0, -1));
                  }
                }}
                className="text-gray-400 hover:text-yellow-400 font-playfair text-sm transition-colors duration-300"
              >
                ← Go back
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Subtle Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 right-1/4 w-40 h-40 border border-yellow-400/10 rounded-full"></div>
        <div className="absolute bottom-1/3 left-1/4 w-28 h-28 border-2 border-yellow-400/15 rounded-full"></div>
        <div className="absolute top-1/2 left-1/6 w-20 h-20 border border-yellow-400/8 rounded-full"></div>
      </div>
    </section>
  );
};

export default HeroConsultation;
