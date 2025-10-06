import { ConsultationState } from '@/types/ConsultationTypes';

export interface TierCalculationFactor {
  name: string;
  weight: number;
  value: number;
  description?: string;
}

export interface TierCalculationResult {
  recommendedTier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'custom';
  confidence: number; // 0-1 score
  totalScore: number;
  factors: TierCalculationFactor[];
  alternativeTiers?: string[];
  reasoning?: string;
}

export class TierCalculator {
  calculate(state: ConsultationState): TierCalculationResult {
    const serviceType = state.serviceType || 'wedding';
    
    switch (serviceType) {
      case 'wedding':
        return this.calculateWeddingTier(state);
      case 'atelier':
        return this.calculateAtelierTier(state);
      case 'adventure':
        return this.calculateAdventureTier(state);
      case 'family':
        return this.calculateFamilyTier(state);
      case 'cultural':
        return this.calculateCulturalTier(state);
      default:
        console.error(`Unknown service type: ${serviceType}, defaulting to wedding calculation`);
        return this.calculateWeddingTier(state);
    }
  }
  
  private calculateWeddingTier(state: ConsultationState): TierCalculationResult {
    const factors: TierCalculationFactor[] = [];
    let totalScore = 0;
    
    // Event scale (reduced weight per audit M-1)
    const scaleScores: Record<string, number> = {
      'Intimate gathering (up to 50 guests)': 0,
      'Family celebration (50-150 guests)': 0.5,
      'Large celebration (150-300 guests)': 1,
      'Grand celebration (300+ guests)': 1.5
    };
    const scaleScore = scaleScores[state.eventScale || ''] || 0;
    const scaleWeight = 0.25;
    factors.push({ 
      name: 'Event Scale', 
      weight: scaleWeight, 
      value: scaleScore,
      description: state.eventScale 
    });
    totalScore += scaleScore * scaleWeight;
    
    // Priority weight (increased per audit)
    const highValuePriorities = ['cultural-authenticity', 'artistic-excellence', 'family-inclusion', 'comprehensive-coverage'];
    const priorities = state.prioritiesRanked || state.priorities || [];
    const priorityCount = priorities.filter(p => highValuePriorities.includes(p)).length;
    const priorityScore = priorityCount * 0.75;
    const priorityWeight = 0.35;
    factors.push({ 
      name: 'Priorities', 
      weight: priorityWeight, 
      value: priorityScore,
      description: `${priorityCount} high-value priorities selected`
    });
    totalScore += priorityScore * priorityWeight;
    
    // Family dynamics weight
    const familyScores: Record<string, number> = {
      'professional-community': 1,
      'large-extended': 0.75,
      'multiple-branches': 0.75,
      'intimate-immediate': 0
    };
    const familyScore = familyScores[state.familyDynamics || ''] || 0;
    const familyWeight = 0.2;
    factors.push({ 
      name: 'Family Dynamics', 
      weight: familyWeight, 
      value: familyScore,
      description: state.familyDynamics 
    });
    totalScore += familyScore * familyWeight;
    
    // Venue challenges
    const venueScore = (state.venueChallenges?.length || 0) > 2 ? 1 : 0;
    const venueWeight = 0.1;
    factors.push({ 
      name: 'Venue Challenges', 
      weight: venueWeight, 
      value: venueScore,
      description: `${state.venueChallenges?.length || 0} challenges identified`
    });
    totalScore += venueScore * venueWeight;
    
    // Timeline urgency
    const urgencyScore = ['emergency', 'rushed'].includes(state.timelineUrgency || '') ? 1 : 0;
    const urgencyWeight = 0.1;
    factors.push({ 
      name: 'Timeline Urgency', 
      weight: urgencyWeight, 
      value: urgencyScore,
      description: state.timelineUrgency 
    });
    totalScore += urgencyScore * urgencyWeight;
    
    // Cultural depth bonus (per audit C-2)
    if (state.culturalApproach === 'very-traditional' && priorities.includes('cultural-authenticity')) {
      const culturalScore = 1;
      factors.push({ 
        name: 'Cultural Depth', 
        weight: 0.15, 
        value: culturalScore,
        description: 'Traditional approach with cultural priority'
      });
      totalScore += culturalScore * 0.15;
    }
    
    // Elder decision-maker bonus (per audit C-2)
    if (['grandmother', 'mother'].includes(state.decisionMaker || '') && state.culturalApproach === 'very-traditional') {
      const elderScore = 1;
      factors.push({ 
        name: 'Matriarchal Honor', 
        weight: 0.1, 
        value: elderScore,
        description: 'Elder-led decisions reflect family dignity values'
      });
      totalScore += elderScore * 0.1;
    }
    
    // Map score to tier (adjusted thresholds per audit M-1)
    let recommendedTier: 'bronze' | 'silver' | 'gold' | 'platinum';
    let reasoning: string;
    
    if (totalScore <= 2) {
      recommendedTier = 'bronze';
      reasoning = 'Focused on essential ceremony coverage with dignity and honor';
    } else if (totalScore <= 4.5) {
      recommendedTier = 'silver';
      reasoning = 'Complete day coverage capturing the full journey';
    } else if (totalScore <= 7) {
      recommendedTier = 'gold';
      reasoning = 'Premium multi-event documentation preserving family legacy';
    } else {
      recommendedTier = 'platinum';
      reasoning = 'Comprehensive family archive with unlimited coverage';
    }
    
    return {
      recommendedTier,
      confidence: this.calculateConfidence(factors),
      totalScore,
      factors,
      alternativeTiers: this.getAlternativeTiers(recommendedTier, ['bronze', 'silver', 'gold', 'platinum']),
      reasoning
    };
  }
  
  private calculateAtelierTier(state: ConsultationState): TierCalculationResult {
    const factors: TierCalculationFactor[] = [];
    
    // Atelier tiers based on session scope, not event complexity
    const scaleScores: Record<string, number> = {
      'individual': 0,
      'small-family': 1,
      'extended': 2,
      'multi-generational': 3
    };
    
    const score = scaleScores[state.eventScale || 'individual'] || 1;
    factors.push({ 
      name: 'Session Scope', 
      weight: 1, 
      value: score,
      description: state.eventScale 
    });
    
    // Atelier has NO silver tier
    let recommendedTier: 'bronze' | 'gold' | 'platinum';
    let reasoning: string;
    
    if (score === 0) {
      recommendedTier = 'bronze';
      reasoning = 'Individual or couple studio portraits';
    } else if (score <= 2) {
      recommendedTier = 'gold';
      reasoning = 'Family portrait experience with extended groupings';
    } else {
      recommendedTier = 'platinum';
      reasoning = 'Complete multi-generational legacy archive';
    }
    
    return {
      recommendedTier,
      confidence: 0.95,
      totalScore: score,
      factors,
      alternativeTiers: this.getAlternativeTiers(recommendedTier, ['bronze', 'gold', 'platinum']),
      reasoning
    };
  }
  
  private calculateAdventureTier(state: ConsultationState): TierCalculationResult {
    // Adventure is always custom pricing
    return {
      recommendedTier: 'custom',
      confidence: 1,
      totalScore: 0,
      factors: [{ 
        name: 'Adventure Type', 
        weight: 1, 
        value: 1,
        description: 'All adventure photography is custom-priced based on destination and scope'
      }],
      reasoning: 'Custom adventure photography package tailored to your specific destination and vision'
    };
  }
  
  private calculateFamilyTier(state: ConsultationState): TierCalculationResult {
    const factors: TierCalculationFactor[] = [];
    let totalScore = 0;
    
    // Family session scope
    const scaleScores: Record<string, number> = {
      'Intimate gathering (up to 50 guests)': 0,
      'Family celebration (50-150 guests)': 1,
      'Large celebration (150-300 guests)': 2,
      'Grand celebration (300+ guests)': 3
    };
    const scaleScore = scaleScores[state.eventScale || ''] || 0;
    factors.push({ 
      name: 'Family Size', 
      weight: 0.6, 
      value: scaleScore,
      description: state.eventScale 
    });
    totalScore += scaleScore * 0.6;
    
    // Coverage context
    const coverageScores: Record<string, number> = {
      'essential-moments': 0,
      'storytelling': 1,
      'cinematic': 2,
      'comprehensive': 2
    };
    const coverageScore = coverageScores[state.coverageStyle || ''] || 0;
    factors.push({ 
      name: 'Coverage Style', 
      weight: 0.4, 
      value: coverageScore,
      description: state.coverageStyle 
    });
    totalScore += coverageScore * 0.4;
    
    // Map to tier
    let recommendedTier: 'bronze' | 'silver' | 'gold' | 'platinum';
    let reasoning: string;
    
    if (totalScore <= 1) {
      recommendedTier = 'bronze';
      reasoning = 'Classic family portrait session';
    } else if (totalScore <= 2.5) {
      recommendedTier = 'silver';
      reasoning = 'Extended family documentation';
    } else if (totalScore <= 4) {
      recommendedTier = 'gold';
      reasoning = 'Complete family legacy session';
    } else {
      recommendedTier = 'platinum';
      reasoning = 'Multi-event family archive';
    }
    
    return {
      recommendedTier,
      confidence: this.calculateConfidence(factors),
      totalScore,
      factors,
      alternativeTiers: this.getAlternativeTiers(recommendedTier, ['bronze', 'silver', 'gold', 'platinum']),
      reasoning
    };
  }
  
  private calculateCulturalTier(state: ConsultationState): TierCalculationResult {
    // Cultural events use same logic as weddings
    return this.calculateWeddingTier(state);
  }
  
  private calculateConfidence(factors: TierCalculationFactor[]): number {
    // Confidence based on number of factors considered
    const totalWeight = factors.reduce((sum, f) => sum + f.weight, 0);
    const normalizedWeight = Math.min(totalWeight, 1);
    return Math.max(0.7, normalizedWeight); // Minimum 70% confidence
  }
  
  private getAlternativeTiers(recommended: string, validTiers: string[]): string[] {
    const alternatives: string[] = [];
    const index = validTiers.indexOf(recommended);
    
    if (index > 0) alternatives.push(validTiers[index - 1]); // One tier down
    if (index < validTiers.length - 1) alternatives.push(validTiers[index + 1]); // One tier up
    
    return alternatives;
  }
}

export const tierCalculator = new TierCalculator();
