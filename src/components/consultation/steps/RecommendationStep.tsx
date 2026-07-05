import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check, MessageCircle } from 'lucide-react';
import ContinuousImageStrip from '@/components/ContinuousImageStrip';
import { ConsultationState } from '@/types/ConsultationTypes';
import { tierCalculator } from '@/services/TierCalculator';
import { getValidatedRecommendation } from '@/config/RecommendationConfig';
import { generateRecommendation } from '@/utils/narrativeBuilder';
import { generateIntelligentWhatsAppMessage } from '@/utils/whatsappMessageBuilder';
import { budgetTierVisuals } from '@/content/ConsultationVisuals';

interface RecommendationStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const RecommendationStep: React.FC<RecommendationStepProps> = ({ consultationState }) => {
  // Calculate recommended tier using TierCalculator
  const calculation = tierCalculator.calculate(consultationState);
  const serviceType = consultationState.serviceType || 'wedding';
  
  // Get validated recommendation from config
  const recommendation = getValidatedRecommendation(serviceType, calculation.recommendedTier);
  
  // Generate personalized narrative
  const narrativeData = generateRecommendation(
    consultationState,
    calculation.recommendedTier
  );
  
  // Get visual assets for tier (budgetTierVisuals uses bronze/gold/premium keys, not service types)
  const tierKey = calculation.recommendedTier === 'silver' ? 'gold' : calculation.recommendedTier;
  const tierVisuals = budgetTierVisuals[tierKey as 'bronze' | 'gold' | 'premium'] || budgetTierVisuals.gold;
  
  const handleWhatsAppContact = () => {
    const message = consultationState.serviceType === 'adventure'
      ? `Hi Alveena! I'm interested in Dignitas Luxury Adventures. ${consultationState.adventureDestination ? `Destination: ${consultationState.adventureDestination}` : ''} I'd love to discuss creating a custom adventure experience.`
      : generateIntelligentWhatsAppMessage(
          consultationState,
          calculation.recommendedTier,
          recommendation.title,
          recommendation.investment
        );
    
    const whatsappUrl = `https://wa.me/923275324081?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-6xl mx-auto"
    >
      {/* Visual Showcase */}
      <div className="mb-12">
        <ContinuousImageStrip
          images={tierVisuals.stripImages}
          narratives={tierVisuals.narratives}
          duration={60000}
          maxWidth={1200}
          maxHeight={600}
        />
      </div>

      {/* Recommendation Card */}
      <div className="bg-black/60 backdrop-blur-xl rounded-2xl border border-primary/40 p-8 md:p-12 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-playfair text-primary mb-3 font-bold">
            {recommendation.title}
          </h2>
          <p className="text-xl text-primary/80 font-playfair italic mb-2">
            {recommendation.subtitle}
          </p>
          <p className="text-2xl font-playfair text-primary font-semibold">
            {recommendation.investment}
          </p>
        </div>

        <div className="mb-8">
          <p className="text-lg text-foreground/90 font-playfair leading-relaxed text-center max-w-3xl mx-auto">
            {recommendation.description}
          </p>
        </div>

        {/* Recommendation Reasoning */}
        {calculation.reasoning && (
          <div className="bg-black/40 rounded-xl p-6 mb-8 border border-primary/20">
            <h3 className="text-lg font-playfair text-primary mb-3 font-semibold">
              Why This Recommendation
            </h3>
            <p className="text-sm text-foreground/80 font-playfair mb-4">
              {calculation.reasoning}
            </p>
            <div className="flex flex-wrap gap-2">
              {calculation.factors.map((factor, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-playfair"
                >
                  <Check className="w-3 h-3 text-primary" />
                  {factor.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        {recommendation.features && recommendation.features.length > 0 && (
          <div className="grid md:grid-cols-2 gap-3 mb-8">
            {recommendation.features.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-sm text-foreground/80 font-playfair"
              >
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        )}

        {/* Narrative Summary */}
        {narrativeData.narrative && (
          <div className="bg-black/40 rounded-xl p-6 mb-8 border border-primary/20">
            <p className="text-sm text-foreground/80 font-playfair leading-relaxed">
              {narrativeData.narrative}
            </p>
          </div>
        )}

        {/* CTA */}
        <div className="text-center">
          <Button
            onClick={handleWhatsAppContact}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-lg font-playfair"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            {recommendation.cta}
          </Button>
          <p className="text-xs text-muted-foreground font-playfair mt-4">
            Opens WhatsApp with your personalized consultation details
          </p>
        </div>
      </div>

      {/* Confidence & Alternatives */}
      {calculation.alternativeTiers && calculation.alternativeTiers.length > 0 && (
        <div className="text-center text-sm text-muted-foreground font-playfair">
          <p className="mb-2">
            Confidence Level: {Math.round(calculation.confidence * 100)}%
          </p>
          <p>
            Alternative tiers to consider: {calculation.alternativeTiers.map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(', ')}
          </p>
        </div>
      )}
    </motion.div>
  );
};

export default RecommendationStep;
