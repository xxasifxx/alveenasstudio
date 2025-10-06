import { ConsultationState } from '@/types/ConsultationTypes';

interface NarrativeContext {
  entryMotivation?: string;
  referredBy?: string;
  previousVendorIssues?: string[];
  decisionMaker?: string;
  primaryPainPoint?: string;
  venueName?: string;
  venueChallenges?: string[];
  timelineUrgency?: string;
  budgetRange?: string;
  familyDynamics?: string;
  culturalApproach?: string;
  religiousRequirements?: string[];
  privacyNeeds?: string;
  scaleReason?: string;
  prioritiesRanked?: string[];
  hesitations?: string[];
  budgetMismatch?: boolean;
  expectedTier?: string;
  dignitasQualified?: boolean;
  recommendedTier: string;
  serviceType?: string;
}

export const generateGreeting = (decisionMaker?: string): string => {
  const greetings: Record<string, string> = {
    mother: "Assalamu Alaikum! Ammi, I'm honored you're considering us for your family's celebration.",
    grandmother: "Assalamu Alaikum! Dadi, it's a privilege to be entrusted with preserving your family's legacy.",
    father: "Assalamu Alaikum! I appreciate you taking the time to evaluate our services professionally.",
    couple: "Assalamu Alaikum! So excited to potentially be part of your journey together.",
    council: "Assalamu Alaikum! I understand multiple family members are involved in this important decision.",
    discussing: "Assalamu Alaikum! Thank you for exploring our services together as a family."
  };
  
  return greetings[decisionMaker || ''] || "Assalamu Alaikum!";
};

const buildReferralTrustTransfer = (referredBy?: string): string => {
  if (!referredBy) return '';
  return `I'm delighted that ${referredBy}'s family recommended us to you. That trust means everything to me.`;
};

const buildTraumaValidation = (issues?: string[]): string => {
  if (!issues || issues.length === 0) return '';
  
  const issueResolutions: Record<string, string> = {
    'missed-moments': 'We use multi-angle coverage and anticipatory positioning. You will never hear "we missed it."',
    'late-delivery': 'Our contract guarantees delivery timeline. Late = automatic compensation.',
    'unprofessional': 'Family-first approach, respectful coordination, zero drama tolerance.',
    'poor-quality': 'See our portfolio—our technical standards are non-negotiable.',
    'communication': 'WhatsApp direct line. Responses within 2 hours during planning phase.',
    'cultural-insensitivity': 'Deep cultural protocol training. Prayer times, modesty framing, elder respect—we know this by heart.',
    'overpriced': 'Transparent pricing, no hidden fees. Contract clearly states what you get.',
    'broken-promises': 'Our contract is detailed and specific. We deliver exactly what we promise, in writing.'
  };
  
  let response = `I'm so glad you found us after that difficult experience. You shared concerns about ${issues.slice(0, 2).join(' and ')}.\n\n**This won't happen again. Here's how:**\n\n`;
  
  issues.forEach(issue => {
    const resolution = issueResolutions[issue] || `We have specific protocols to prevent ${issue}.`;
    response += `• **${issue.replace(/-/g, ' ')}:** ${resolution}\n`;
  });
  
  response += `\nI understand how devastating it is when cultural protocols are disregarded. We're here to rebuild that trust with specific guarantees.`;
  
  return response;
};

const buildUrgencyReassurance = (urgency?: string): string => {
  if (urgency === 'emergency' || urgency === 'rushed') {
    return `I know your timeline feels tight, but quality will not be compromised. I've handled rush bookings before with the same excellence and cultural sensitivity.`;
  }
  return '';
};

const buildVenueIntelligence = (venueName?: string, challenges?: string[]): string => {
  if (!venueName) return '';
  
  let response = `Since you're celebrating at ${venueName}, I want you to know I've documented beautiful weddings there before.`;
  
  if (challenges && challenges.length > 0) {
    response += ` I'm aware of ${challenges.join(' and ')} - we have specific solutions for these challenges.`;
  }
  
  return response;
};

const buildBudgetDignityEmphasis = (budgetRange?: string): string => {
  if (budgetRange === 'bronze') {
    return `Let me be clear: Bronze Dignity isn't 'budget photography' - it's professional excellence accessible to every family. Your celebration deserves the same cultural respect and technical skill as our Platinum celebrations.`;
  }
  return '';
};

const buildCulturalBalanceStrength = (approach?: string): string => {
  const messages: Record<string, string> = {
    'very-traditional': 'Your commitment to traditional values is something I deeply respect and know how to honor through every frame.',
    'mixed': 'Your preference for balancing traditional values with contemporary style is exactly where I thrive. Your family\'s authenticity will shine through.',
    'mostly-modern': 'Your modern aesthetic with respectful nods to tradition is my specialty - think contemporary editorial that still honors cultural roots.',
    'progressive': 'Your progressive, contemporary vision is exciting! We can create bold, artistic work while maintaining the cultural essence that matters.'
  };
  
  return messages[approach || ''] || '';
};

const buildFamilyDynamicsUnderstanding = (dynamics?: string): string => {
  const messages: Record<string, string> = {
    'close-immediate': 'Working with close-knit immediate families is beautiful - the intimacy shines through every photograph.',
    'large-extended': 'Large extended families require coordination finesse - I\'ve documented multi-generational celebrations and know how to honor everyone\'s presence.',
    'multiple-branches': 'With multiple family branches involved, I understand the importance of capturing each group\'s unique dynamics.',
    'professional-community': 'Professional families have specific expectations around documentation quality - I respect that this isn\'t just personal, it\'s professional reputation.',
    'community-standing': 'Your family\'s standing in the community means this coverage needs to reflect dignity and excellence befitting your reputation.'
  };
  
  return messages[dynamics || ''] || '';
};

const buildTierRecommendationReasoning = (context: NarrativeContext): string => {
  const tier = context.recommendedTier;
  const reasons: string[] = [];
  
  if (context.venueChallenges && context.venueChallenges.length > 0) {
    reasons.push('venue challenges addressed');
  }
  
  if (context.familyDynamics === 'large-extended' || context.familyDynamics === 'multiple-branches') {
    reasons.push('comprehensive multi-generational coverage');
  }
  
  if (context.culturalApproach) {
    reasons.push('cultural balance expertise');
  }
  
  if (context.timelineUrgency === 'emergency' || context.timelineUrgency === 'rushed') {
    reasons.push('expedited delivery timeline');
  }
  
  if (context.prioritiesRanked && context.prioritiesRanked.includes('cultural-authenticity')) {
    reasons.push('deep cultural competency');
  }
  
  return reasons.length > 0 
    ? `Why ${tier.charAt(0).toUpperCase() + tier.slice(1)}: ${reasons.join(', ')}.`
    : '';
};

const buildHesitationResolutionSummary = (hesitations?: string[]): string => {
  if (!hesitations || hesitations.length === 0) return '';
  
  return `Throughout our consultation, you raised important concerns - each one has been addressed with specific solutions and evidence.`;
};

export const buildNarrative = (context: NarrativeContext): string => {
  const sections: string[] = [];
  
  // 1. Opening greeting
  sections.push(generateGreeting(context.decisionMaker));
  
  // 2. Entry motivation acknowledgment
  if (context.entryMotivation === 'referred') {
    sections.push(buildReferralTrustTransfer(context.referredBy));
  } else if (context.entryMotivation === 'trauma') {
    sections.push(buildTraumaValidation(context.previousVendorIssues));
  } else if (context.entryMotivation === 'urgent') {
    sections.push(buildUrgencyReassurance(context.timelineUrgency));
  }
  
  // 3. Decision-maker respect
  if (context.decisionMaker === 'mother') {
    sections.push('Ammi, I understand that family honor and respectful treatment are paramount in this decision.');
  } else if (context.decisionMaker === 'grandmother') {
    sections.push('Dadi, your wisdom in choosing the right photographer to preserve family legacy is valued.');
  } else if (context.decisionMaker === 'father') {
    sections.push('Abbu, I respect your need for professional competency and transparent investment details.');
  }
  
  // 4. Pain point resolution callbacks
  if (context.primaryPainPoint === 'venue' && context.venueName) {
    sections.push(buildVenueIntelligence(context.venueName, context.venueChallenges));
  }
  
  if (context.primaryPainPoint === 'budget-concern') {
    sections.push(buildBudgetDignityEmphasis(context.budgetRange));
  }
  
  if (context.primaryPainPoint === 'timeline') {
    sections.push(buildUrgencyReassurance(context.timelineUrgency));
  }
  
  // 5. Cultural fit emphasis
  if (context.culturalApproach) {
    sections.push(buildCulturalBalanceStrength(context.culturalApproach));
  }
  
  // 6. Family dynamics coordination
  if (context.familyDynamics) {
    sections.push(buildFamilyDynamicsUnderstanding(context.familyDynamics));
  }
  
  // 7. Tier recommendation reasoning
  const reasoning = buildTierRecommendationReasoning(context);
  if (reasoning) {
    sections.push(reasoning);
  }
  
  // 8. Hesitation resolution summary
  if (context.hesitations && context.hesitations.length > 0) {
    sections.push(buildHesitationResolutionSummary(context.hesitations));
  }
  
  // 9. Budget mismatch education (if applicable)
  if (context.budgetMismatch && context.expectedTier) {
    sections.push(`I understand you were hoping for ${context.expectedTier} tier coverage. Let me explain the specific differences and why the recommended tier best serves your needs.`);
  }
  
  // 10. Dignitas invitation (if qualified)
  if (context.dignitasQualified) {
    sections.push(`Based on your values around cultural authenticity, artistic excellence, and family legacy preservation, you may qualify for our Dignitas Digital Heritage OS. This isn't just wedding photography - this is multi-generational family archive building.`);
  }
  
  return sections.filter(s => s.length > 0).join('\n\n');
};

export const generateRecommendation = (state: ConsultationState, recommendedTier: string) => {
  const narrative = buildNarrative({
    entryMotivation: state.entryMotivation,
    referredBy: state.referredBy,
    previousVendorIssues: state.previousVendorIssues,
    decisionMaker: state.decisionMaker,
    primaryPainPoint: state.primaryPainPoint,
    venueName: state.venueName,
    venueChallenges: state.venueChallenges,
    timelineUrgency: state.timelineUrgency,
    budgetRange: state.budgetRange,
    familyDynamics: state.familyDynamics,
    culturalApproach: state.culturalApproach,
    religiousRequirements: state.religiousRequirements,
    privacyNeeds: state.privacyNeeds,
    scaleReason: state.scaleReason,
    prioritiesRanked: state.prioritiesRanked,
    hesitations: state.hesitations,
    budgetMismatch: state.budgetMismatch,
    expectedTier: state.expectedTier,
    dignitasQualified: state.dignitasQualified,
    recommendedTier,
    serviceType: state.serviceType
  });
  
  return {
    tier: recommendedTier,
    narrative
  };
};
