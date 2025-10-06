import { ConsultationState } from '@/types/ConsultationTypes';

const capitalize = (str?: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

const getEventScaleLabel = (scale?: string): string => {
  const labels: Record<string, string> = {
    'Intimate gathering (up to 50 guests)': 'Intimate gathering (up to 50 guests)',
    'Medium celebration (100-150 guests)': 'Medium celebration (100-150 guests)',
    'Large wedding (200+ guests)': 'Large wedding (200+ guests)',
    'Grand affair (300+ guests)': 'Grand affair (300+ guests)'
  };
  return labels[scale || ''] || scale || 'Not specified';
};

const getTimelineLabel = (urgency?: string): string => {
  const labels: Record<string, string> = {
    'emergency': 'Emergency (under 4 weeks)',
    'rushed': 'Rushed (4-8 weeks)',
    'comfortable': 'Comfortable (3-6 months)',
    'planning-ahead': 'Planning ahead (6+ months)'
  };
  return labels[urgency || ''] || urgency || 'Not specified';
};

const getDecisionMakerLabel = (maker?: string): string => {
  const labels: Record<string, string> = {
    'mother': 'My mother (Ammi)',
    'grandmother': 'My grandmother (Dadi)',
    'father': 'My father (Abbu)',
    'couple': 'We are deciding together as a couple',
    'council': 'Multiple family members (family council)',
    'discussing': 'Still discussing within family'
  };
  return labels[maker || ''] || maker || 'Not specified';
};

const getFamilyDynamicsLabel = (dynamics?: string): string => {
  const labels: Record<string, string> = {
    'close-immediate': 'Close-knit immediate family',
    'large-extended': 'Large extended family involved',
    'multiple-branches': 'Multiple family branches',
    'professional-community': 'Professional community family',
    'community-standing': 'Family with community standing'
  };
  return labels[dynamics || ''] || dynamics || '';
};

const getCulturalApproachLabel = (approach?: string): string => {
  const labels: Record<string, string> = {
    'very-traditional': 'Very traditional values',
    'mixed': 'Mix of traditional and modern',
    'mostly-modern': 'Mostly modern with some traditions',
    'progressive': 'Progressive and contemporary'
  };
  return labels[approach || ''] || approach || '';
};

const getPrivacyNeedsLabel = (privacy?: string): string => {
  const labels: Record<string, string> = {
    'strict-gender-separation': 'Strict gender separation required',
    'ladies-only-preferred': 'Ladies-only coverage preferred',
    'flexible': 'Flexible with cultural respect',
    'not-applicable': 'Not applicable'
  };
  return labels[privacy || ''] || '';
};

const getHesitationResolutionLabel = (hesitation: string): string => {
  const labels: Record<string, string> = {
    'budget-justification': 'Budget dignity - I feel confident that quality won\'t be compromised at our investment level',
    'timeline-feasibility': 'Timeline concerns - You provided delivery guarantees and past success stories',
    'quality-proof': 'Quality assurance - Portfolio examples at my tier level addressed this',
    'family-approval': 'Family approval - You provided testimonials from similar families which will help',
    'vendor-comparison': 'Vendor comparison - Your cultural expertise and transparent pricing stand out',
    'contract-details': 'Contract transparency - Clear terms and cancellation policies reviewed'
  };
  return labels[hesitation] || hesitation;
};

export const generateIntelligentWhatsAppMessage = (
  state: ConsultationState,
  recommendedTier: string,
  recommendedPackage: string,
  investment: string
): string => {
  const sections: string[] = [];
  
  // 1. Cultural Greeting
  sections.push("Assalamu Alaikum Alveena,\n");
  sections.push("I just completed your consultation on the website. Here's what we discussed:\n");
  
  // 2. My Situation Section
  sections.push("━━━━━━━━━━━━━━━━━━━━━");
  sections.push("📋 MY SITUATION");
  sections.push("━━━━━━━━━━━━━━━━━━━━━\n");
  
  // Entry motivation context
  if (state.entryMotivation === 'referred' && state.referredBy) {
    sections.push(`🎯 How I Found You: Referred by ${state.referredBy}'s family after seeing their ${state.serviceType || 'photography'}`);
  } else if (state.entryMotivation === 'trauma') {
    sections.push(`🎯 How I Found You: Recovering from previous photographer experience, seeking trust rebuilding`);
  } else if (state.entryMotivation === 'urgent') {
    sections.push(`🎯 How I Found You: Urgent timeline booking, need fast coordination`);
  } else {
    sections.push(`🎯 How I Found You: Exploring your services for ${state.serviceType || 'photography'}`);
  }
  
  sections.push(`📅 Service Needed: ${capitalize(state.serviceType || 'Wedding Photography')}`);
  sections.push(`📍 Event Scale: ${getEventScaleLabel(state.eventScale)}`);
  sections.push(`⏰ Timeline: ${getTimelineLabel(state.timelineUrgency || state.timeline)}`);
  sections.push(`💰 Budget Range: ${capitalize(state.budgetRange || state.budget || 'Discussing')} tier`);
  
  // 3. Decision-Making Section
  if (state.decisionMaker) {
    sections.push("\n━━━━━━━━━━━━━━━━━━━━━");
    sections.push("👥 DECISION-MAKING");
    sections.push("━━━━━━━━━━━━━━━━━━━━━\n");
    sections.push(`👤 Primary Decision-Maker: ${getDecisionMakerLabel(state.decisionMaker)}`);
    if (state.familyDynamics) {
      sections.push(`🏡 Family Dynamics: ${getFamilyDynamicsLabel(state.familyDynamics)}`);
    }
  }
  
  // 4. Priorities Section
  if (state.prioritiesRanked && state.prioritiesRanked.length > 0) {
    sections.push("\n━━━━━━━━━━━━━━━━━━━━━");
    sections.push("🎯 WHAT MATTERS MOST TO US");
    sections.push("━━━━━━━━━━━━━━━━━━━━━\n");
    state.prioritiesRanked.slice(0, 3).forEach((priority, idx) => {
      const icons = ['⭐', '🎨', '👨‍👩‍👧‍👦', '📸', '🎬'];
      sections.push(`${idx + 1}. ${icons[idx] || '•'} ${priority}`);
    });
  }
  
  // 5. Specific Needs Addressed Section
  const specificNeeds: string[] = [];
  
  if (state.venueName) {
    specificNeeds.push(`📍 Venue: ${state.venueName} - You mentioned knowing the lighting challenges and best angles`);
  }
  
  if (state.culturalApproach) {
    specificNeeds.push(`🕌 Cultural Balance: ${getCulturalApproachLabel(state.culturalApproach)} (exactly your specialty!)`);
  }
  
  if (state.religiousRequirements && state.religiousRequirements.length > 0) {
    specificNeeds.push(`🙏 Religious Requirements: ${state.religiousRequirements.join(', ')}`);
  }
  
  if (state.privacyNeeds && state.privacyNeeds !== 'not-applicable') {
    specificNeeds.push(`👥 Privacy Needs: ${getPrivacyNeedsLabel(state.privacyNeeds)}`);
  }
  
  if (state.venueChallenges && state.venueChallenges.length > 0) {
    specificNeeds.push(`⚠️ Venue Challenges: ${state.venueChallenges.join(', ')} - You provided solutions`);
  }
  
  if (specificNeeds.length > 0) {
    sections.push("\n━━━━━━━━━━━━━━━━━━━━━");
    sections.push("💡 SPECIFIC NEEDS YOU ADDRESSED");
    sections.push("━━━━━━━━━━━━━━━━━━━━━\n");
    sections.push(...specificNeeds);
  }
  
  // 6. Concerns Resolved Section
  if (state.hesitations && state.hesitations.length > 0) {
    sections.push("\n━━━━━━━━━━━━━━━━━━━━━");
    sections.push("✅ CONCERNS YOU RESOLVED");
    sections.push("━━━━━━━━━━━━━━━━━━━━━\n");
    state.hesitations.forEach(hesitation => {
      sections.push(`• ${getHesitationResolutionLabel(hesitation)}`);
    });
  }
  
  // 7. Recommendation Section
  sections.push("\n━━━━━━━━━━━━━━━━━━━━━");
  sections.push("📦 YOUR RECOMMENDATION");
  sections.push("━━━━━━━━━━━━━━━━━━━━━\n");
  
  sections.push(`Package: ${recommendedPackage}`);
  sections.push(`Investment: ${investment}`);
  
  // Build reasoning
  const reasons: string[] = [];
  if (state.venueChallenges && state.venueChallenges.length > 0) {
    reasons.push('venue challenges addressed');
  }
  if (state.familyDynamics === 'large-extended') {
    reasons.push('comprehensive multi-generational coverage');
  }
  if (state.culturalApproach) {
    reasons.push('cultural balance expertise');
  }
  
  if (reasons.length > 0) {
    sections.push(`Why This Tier: ${reasons.join(', ')}`);
  }
  
  // 8. Dignitas Qualifier
  if (state.dignitasQualified) {
    sections.push(`\n🌟 Dignitas Qualification: Based on my values and vision, I may qualify for your Digital Heritage OS. I'd love to learn more!`);
  }
  
  // 9. Call to Action
  sections.push("\n━━━━━━━━━━━━━━━━━━━━━\n");
  sections.push("When can we schedule a call to discuss next steps?");
  
  // Decision-maker involvement note
  if (state.decisionMaker === 'mother') {
    sections.push("\nAmmi wants to be part of the conversation to ensure cultural protocols are honored and family honor is preserved.");
  } else if (state.decisionMaker === 'grandmother') {
    sections.push("\nDadi wants to be involved to ensure traditional values and family reputation are respected.");
  } else if (state.decisionMaker === 'father') {
    sections.push("\nAbbu wants to discuss the investment logistics and professional competency details.");
  } else if (state.decisionMaker === 'council') {
    sections.push("\nMultiple family members will be involved in the final decision, so coordination may be needed.");
  }
  
  sections.push("\nJazakAllah khair!");
  
  return sections.join("\n");
};
