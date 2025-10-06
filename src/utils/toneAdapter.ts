export interface ToneProfile {
  emphasis: string;
  vocabulary: string[];
  testimonialType: string;
}

export const getToneForDecisionMaker = (decisionMaker?: string): ToneProfile => {
  switch(decisionMaker) {
    case 'mother':
      return {
        emphasis: 'family-honor',
        vocabulary: ['respectful', 'dignified', 'family pride', 'community standing'],
        testimonialType: 'maternal-approval'
      };
    case 'grandmother':
      return {
        emphasis: 'traditional-respect',
        vocabulary: ['cultural authenticity', 'elder wisdom', 'heritage', 'tradition'],
        testimonialType: 'elder-trust'
      };
    case 'father':
      return {
        emphasis: 'professional-competency',
        vocabulary: ['professional standards', 'technical excellence', 'investment value'],
        testimonialType: 'professional-validation'
      };
    case 'couple':
      return {
        emphasis: 'modern-balance',
        vocabulary: ['contemporary', 'artistic', 'your vision', 'personal story'],
        testimonialType: 'couple-satisfaction'
      };
    case 'council':
      return {
        emphasis: 'comprehensive-coordination',
        vocabulary: ['family coordination', 'multi-generational', 'everyone included'],
        testimonialType: 'extended-family'
      };
    default:
      return {
        emphasis: 'balanced',
        vocabulary: ['professional', 'respectful', 'beautiful'],
        testimonialType: 'general'
      };
  }
};

export const getMessagingForTone = (tone: ToneProfile, context: string): string => {
  const vocab = tone.vocabulary;
  
  switch(context) {
    case 'event-scale-intro':
      if (tone.emphasis === 'family-honor') {
        return `Help us understand your family's celebration so we can serve with ${vocab[0]} excellence`;
      }
      if (tone.emphasis === 'traditional-respect') {
        return `Tell us about your celebration—we honor ${vocab[2]} with deep respect`;
      }
      if (tone.emphasis === 'professional-competency') {
        return `Understanding your event complexity ensures ${vocab[0]} and proper resource allocation`;
      }
      return 'Understanding size helps us recommend the right coverage depth';
      
    case 'coverage-style-intro':
      if (tone.emphasis === 'family-honor') {
        return `Choose coverage that brings ${vocab[2]} to your family`;
      }
      if (tone.emphasis === 'traditional-respect') {
        return `Select documentation style that preserves your ${vocab[2]}`;
      }
      return 'How deeply do you want your story told?';
      
    default:
      return 'Let us serve your family with excellence';
  }
};
