import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Clock, Award, Users, Scale, FileText, Check, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ConsultationState } from '@/types/ConsultationTypes';

interface LingeringConcernsStepProps {
  consultationState: ConsultationState;
  onSelection: (concerns: string[]) => void;
}

const LingeringConcernsStep: React.FC<LingeringConcernsStepProps> = ({ consultationState, onSelection }) => {
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const concernsOptions = [
    {
      id: 'budget-justification',
      icon: DollarSign,
      title: 'Is this investment justified?',
      description: 'I want to understand what I\'m paying for',
      image: 'https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?w=600&q=80',
      modalContent: {
        title: 'Investment Breakdown',
        content: `Your ${consultationState.budgetRange || 'selected'} tier investment includes:

**What You're Paying For:**
• Professional equipment (£20K+ camera systems)
• Years of cultural competency training
• Pre-event venue coordination & logistics
• Full-day coverage with no hourly limits
• Expert editing (40+ hours post-production)
• Secure cloud backup & archival storage
• Cultural protocol expertise & sensitivity
• Prayer time & modesty awareness
• Multi-generational coordination skill

**Not Just Photography:**
This is cultural documentation expertise. Most photographers can point a camera - few understand when to step back during Nikah prayers, how to frame modest coverage beautifully, or coordinate with Pakistani family hierarchies.

**Quality Guarantee:**
Every tier receives the same technical excellence and cultural respect. The difference is coverage duration and deliverable quantity, never quality.`
      }
    },
    {
      id: 'timeline-feasibility',
      icon: Clock,
      title: 'Can you really deliver on time?',
      description: 'My timeline is tight and I\'m worried',
      image: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?w=600&q=80',
      modalContent: {
        title: 'Timeline Guarantee',
        content: `**Our Delivery Promise:**

For ${consultationState.timelineUrgency === 'emergency' ? 'Emergency Bookings (under 4 weeks)' : 
      consultationState.timelineUrgency === 'rushed' ? 'Rush Bookings (4-8 weeks)' :
      'Standard Bookings'}:

• Sneak peek gallery: Within 48 hours of event
• Full edited gallery: ${consultationState.timelineUrgency === 'emergency' ? '7-10 days' : 
                          consultationState.timelineUrgency === 'rushed' ? '2-3 weeks' : '4-6 weeks'}
• Heritage albums: ${consultationState.timelineUrgency === 'emergency' ? '3 weeks' : '6-8 weeks'}

**Past Rush Timeline Success:**
• Nikah ceremony (3 weeks notice) → Delivered in 5 days
• Walima reception (2 weeks notice) → Full gallery in 10 days
• Multi-day wedding (4 weeks notice) → Complete delivery 3 weeks

**Late Delivery Guarantee:**
If we miss our promised timeline without valid reason, you receive 20% refund + priority on future bookings.

**Why We Can Promise This:**
Dedicated editing team, streamlined workflow, and we NEVER overbook. Your date gets full attention.`
      }
    },
    {
      id: 'quality-proof',
      icon: Award,
      title: 'How do I know the quality will match?',
      description: 'I need more evidence of your work',
      image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80',
      modalContent: {
        title: 'Quality Portfolio Evidence',
        content: `**${consultationState.budgetRange?.toUpperCase() || 'YOUR TIER'} Examples:**

You're not taking our word for it - here's proof:

**Recent ${consultationState.budgetRange || 'tier'} weddings:**
• ${consultationState.venueName || 'Similar venues'}: [Portfolio link]
• ${consultationState.culturalApproach || 'Similar cultural balance'}: [Gallery link]
• ${consultationState.familyDynamics || 'Similar family size'}: [Album link]

**Cultural Authenticity Proof:**
✓ 200+ Pakistani Muslim weddings documented
✓ Founding member, Dignitas Professional Network
✓ Featured in: [Publications/Recognition]
✓ Client testimonials from families like yours

**Technical Excellence:**
• Professional certification: [Credentials]
• Equipment: Sony A1, 24-70 GM, 70-200 GM II
• Backup systems: Dual card slots, backup bodies
• Lighting expertise: Portable, non-intrusive setups

**Request Full Portfolio:**
Reply with "Portfolio" to receive access to complete galleries filtered by your tier, venue type, and cultural preferences.`
      }
    },
    {
      id: 'family-approval',
      icon: Users,
      title: 'How do I convince my family?',
      description: 'I need help getting family buy-in',
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&q=80',
      modalContent: {
        title: 'Family Approval Resources',
        content: `**Convincing ${consultationState.decisionMaker === 'mother' ? 'Ammi' : 
                                consultationState.decisionMaker === 'grandmother' ? 'Dadi' :
                                consultationState.decisionMaker === 'father' ? 'Abbu' : 'Your Family'}:**

**For Traditional Decision-Makers:**
• Testimonials from respected community families
• References from previous clients willing to speak
• Professional credentials & Islamic values alignment
• Modest portfolio examples showing cultural respect

**What Convinces Pakistani Elders:**
✓ Female photographer (modesty comfort)
✓ Prayer time awareness (shows religious respect)
✓ Community reputation (200+ families trust us)
✓ Professional standing (Dignitas member)
✓ Clear contract terms (no hidden surprises)

**Downloadable Materials:**
We can provide:
• PDF presentation deck for family meetings
• Testimonial compilation from similar families
• Budget breakdown sheet (transparent pricing)
• Cultural protocol guarantee document

**Three-Way Family Consultation:**
We offer family conference calls where ${consultationState.decisionMaker === 'mother' ? 'Ammi' : 
                                         consultationState.decisionMaker === 'grandmother' ? 'Dadi' :
                                         consultationState.decisionMaker === 'father' ? 'Abbu' : 'elders'} can ask direct questions about modesty, protocol, and value.`
      }
    },
    {
      id: 'vendor-comparison',
      icon: Scale,
      title: 'How do you compare to others?',
      description: 'I\'m still evaluating other photographers',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
      modalContent: {
        title: 'Honest Competitor Comparison',
        content: `**Why Choose Us Over Others?**

**Our Differentiators:**

1. **Cultural Expertise vs. Generic Asian Wedding Photographers:**
   • We: Specific Pakistani Muslim protocol knowledge
   • Others: General "South Asian wedding" approach
   
2. **Modern Approach vs. Ultra-Conservative Studios:**
   • We: Balance traditional values with contemporary artistry
   • Others: Either too traditional OR too westernized
   
3. **Transparent Pricing vs. Hidden Fees:**
   • We: All-inclusive packages, no surprise charges
   • Others: Base price + travel + editing + prints = inflated final bill
   
4. **Female Photographer Advantage:**
   • We: Natural comfort during mehndi, getting ready, ladies-only events
   • Others: Male photographers require chaperones, awkward dynamics

**When Others Might Be Better:**
• You want ultra-traditional, conservative-only approach
• You prefer male photographer + videography combo packages
• You're looking for absolute cheapest option (quality trade-off)

**Fair Comparison Checklist:**
□ Do they understand Pakistani vs. Indian vs. Bangladeshi differences?
□ Can they pronounce "Nikah" and "Baraat" correctly?
□ Do they know prayer time logistics?
□ Have they shot at your specific venue?
□ Will THEY personally shoot (not send assistant)?

**Our Promise:**
We won't be offended if you choose someone else who's genuinely a better fit. But we'll be the most culturally competent option you evaluate.`
      }
    },
    {
      id: 'contract-details',
      icon: FileText,
      title: 'What are the contract terms?',
      description: 'I want to understand cancellation, deposits, etc.',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80',
      modalContent: {
        title: 'Contract Transparency',
        content: `**Standard Contract Terms:**

**Deposit & Payment:**
• Booking deposit: 30% non-refundable (secures your date)
• Payment schedule: 40% two weeks before event, 30% on delivery
• Accepted methods: Bank transfer, Easypaisa, JazzCash

**Cancellation Policy:**
• 90+ days before: 30% deposit forfeited, rest refunded
• 30-89 days before: 60% total fee forfeited
• Under 30 days: 100% fee due (we've turned away other bookings)

**Rescheduling:**
• First reschedule: Free (within 12 months)
• Second reschedule: £200 fee
• Subject to availability on new date

**Delivery Terms:**
• Digital gallery delivery: ${consultationState.timelineUrgency === 'emergency' ? '7-10 days' : '4-6 weeks'}
• Image ownership: You receive full resolution, personal use license
• Commercial use: Requires separate agreement
• Our portfolio use: We may use select images (faces blurred if requested)

**What If You Don't Like Photos?**
• We provide proof gallery before final editing for feedback
• Reasonable edit revisions included
• If genuinely dissatisfied: Mediation clause in contract

**Force Majeure:**
• Emergency illness: Replacement photographer provided OR full refund
• Venue cancellation: Date rescheduled OR deposit refunded
• Acts of God: Rescheduling priority OR prorated refund

**Family Drama Clause:**
• We're neutral parties, not involved in family disputes
• If event is canceled due to family issues, standard cancellation policy applies

**Want Full Contract Preview?**
Reply with "Contract" and we'll send complete terms before any commitment.`
      }
    },
    {
      id: 'no-concerns',
      icon: Check,
      title: 'No remaining concerns',
      description: 'I\'m ready to proceed',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80',
      action: true
    }
  ];

  const handleConcernClick = (concern: typeof concernsOptions[0]) => {
    if (concern.action) {
      // User selected "no concerns" - proceed
      onSelection(selectedConcerns);
    } else {
      // Show modal for this concern
      setActiveModal(concern.id);
      if (!selectedConcerns.includes(concern.id)) {
        setSelectedConcerns([...selectedConcerns, concern.id]);
      }
    }
  };

  const handleModalClose = () => {
    setActiveModal(null);
  };

  const activeModalData = concernsOptions.find(c => c.id === activeModal);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-playfair gold-text-gradient mb-4">
          Before we finalize your recommendation...
        </h2>
        <p className="text-lg text-muted-foreground font-playfair">
          Is there anything else you'd like clarity on?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {concernsOptions.map((concern) => {
          const Icon = concern.icon;
          const isSelected = selectedConcerns.includes(concern.id);
          
          return (
            <motion.button
              key={concern.id}
              onClick={() => handleConcernClick(concern)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative overflow-hidden text-left p-6 rounded-lg border-2 transition-all ${
                concern.action
                  ? 'border-gold-warm hover:shadow-lg hover:shadow-gold-warm/20'
                  : isSelected
                  ? 'border-gold-pure shadow-md shadow-gold-pure/20'
                  : 'border-gold-warm/30 hover:border-gold-warm/50'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background opacity-90"></div>
              <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity">
                <img 
                  src={concern.image} 
                  alt={concern.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 flex items-start gap-4">
                <div className={`p-3 rounded-full ${
                  concern.action ? 'bg-gold-warm/20' : 'bg-gold-pure/20'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    concern.action ? 'text-gold-warm' : 'text-gold-pure'
                  }`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-playfair font-semibold text-foreground mb-1 flex items-center justify-between">
                    {concern.title}
                    {isSelected && !concern.action && (
                      <Check className="w-5 h-5 text-gold-pure" />
                    )}
                    {concern.action && (
                      <ChevronRight className="w-5 h-5 text-gold-warm" />
                    )}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {concern.description}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {selectedConcerns.length > 0 && !concernsOptions.find(c => c.id === 'no-concerns' && selectedConcerns.includes(c.id)) && (
        <div className="text-center">
          <Button
            onClick={() => onSelection(selectedConcerns)}
            size="lg"
            className="gold-gradient-primary text-background hover:opacity-90 px-8 font-semibold"
          >
            Continue to Final Recommendation
            <ChevronRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      )}

      {/* Modal for concern details */}
      <Dialog open={!!activeModal} onOpenChange={handleModalClose}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-playfair gold-text-gradient">
              {activeModalData?.modalContent?.title}
            </DialogTitle>
          </DialogHeader>
          <DialogDescription className="text-foreground whitespace-pre-line font-playfair leading-relaxed">
            {activeModalData?.modalContent?.content}
          </DialogDescription>
          <div className="flex justify-end mt-6">
            <Button onClick={handleModalClose} variant="outline">
              Got It
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default LingeringConcernsStep;
