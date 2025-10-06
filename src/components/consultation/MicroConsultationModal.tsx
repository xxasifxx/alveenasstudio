import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Award, Clock, Shield, Users, DollarSign, Heart } from 'lucide-react';

interface MicroConsultationModalProps {
  type: 'budget-dignity' | 'quality-proof' | 'timeline-guarantee' | 'cultural-respect' | 'family-approval' | 'venue-expertise';
  isOpen: boolean;
  onClose: () => void;
  context?: any;
}

const MicroConsultationModal: React.FC<MicroConsultationModalProps> = ({ type, isOpen, onClose, context }) => {
  const consultations = {
    'budget-dignity': {
      icon: DollarSign,
      title: 'Bronze Dignity Philosophy',
      content: `**Why "Bronze Dignity"?**

Your family's love is equally precious regardless of budget. We named it "Bronze Dignity" to make clear: this isn't "cheap photography" or "budget option."

**What Bronze Dignity Means:**
• Same professional equipment (£20K+ Sony systems)
• Same cultural competency and respect
• Same technical excellence and editing standards
• Same warmth and family treatment

**What's Different:**
• Coverage hours (6 hours vs. 10+ hours)
• Deliverable quantity (300 photos vs. 600+)
• Album options (digital vs. luxury print)

**Quality is NEVER compromised. Coverage duration is scaled.**

**Past Bronze Dignity Families:**
"We felt honored, not discounted. Alveena treated our Nikah with the same reverence as any grand wedding." — Fatima's family, ₨85K Bronze package

**The Guarantee:**
If you feel treated differently because of budget tier, 100% refund. Your dignity matters more than our profit.`
    },
    'quality-proof': {
      icon: Award,
      title: 'Quality Evidence',
      content: `**Technical Credentials:**
• Professional Certification: PCP (Professional Commercial Photographer)
• Equipment: Sony A1, 24-70mm GM, 70-200mm GM II
• Backup systems: Dual card slots, backup camera bodies
• Lighting: Godox AD600 portable strobes

**Pakistani Muslim Wedding Expertise:**
• 200+ Muslim weddings documented
• Founding Member, Dignitas Professional Network
• Cultural protocol training (prayer times, modesty framing)
• Featured in: [List publications]

**Your Tier Examples:**
${context?.budgetRange === 'bronze' ? 
  '• Bronze gallery: [Link to Bronze portfolio]\n• Intimate celebrations: [Examples]\n• Authentic moments: [Gallery]' :
  context?.budgetRange === 'gold' ?
  '• Gold gallery: [Link to Gold portfolio]\n• Multi-ceremony coverage: [Examples]\n• Comprehensive albums: [Gallery]' :
  '• Platinum gallery: [Link to Platinum portfolio]\n• Grand celebrations: [Examples]\n• Cinematic films: [Gallery]'
}

**Community Testimonials:**
"Alveena understood our family dynamics instantly." — Dr. Ahmed's family
"The only photographer who knew when to step back during Nikah." — Ayesha's celebration

**Request Full Portfolio:**
Reply "Portfolio" to WhatsApp to receive complete galleries filtered by your budget tier and cultural preferences.`
    },
    'timeline-guarantee': {
      icon: Clock,
      title: 'Delivery Timeline Guarantee',
      content: `**Our Promise:**

${context?.timelineUrgency === 'emergency' ?
  '**Emergency Booking (Under 4 weeks):**\n• Sneak peek: 48 hours\n• Full gallery: 7-10 days\n• Rush fee: ₨15,000 (worth it for quality)' :
  context?.timelineUrgency === 'rushed' ?
  '**Rush Booking (4-8 weeks):**\n• Sneak peek: 48 hours\n• Full gallery: 2-3 weeks\n• No rush fee' :
  '**Standard Timeline:**\n• Sneak peek: 48 hours\n• Full gallery: 4-6 weeks\n• Heritage albums: 8-10 weeks'
}

**Past Rush Success Stories:**
• Nikah (3 weeks notice) → Delivered in 5 days
• Walima (2 weeks notice) → Full gallery in 10 days  
• Multi-day wedding (4 weeks notice) → Complete in 3 weeks

**Why We Can Promise This:**
✓ Dedicated editing team (not just me)
✓ Streamlined workflow perfected over 200+ weddings
✓ We NEVER overbook (your date = full attention)
✓ Cloud-based delivery (instant access, no shipping delays)

**Late Delivery Guarantee:**
If we miss our timeline without valid reason:
• 20% automatic refund
• Priority on any future bookings
• Complimentary digital album upgrade

**Valid Delays:**
• Acts of God (natural disasters)
• Family-caused delays (late photo selections)
• Force majeure events

Quality is never sacrificed for speed. We've perfected both.`
    },
    'cultural-respect': {
      icon: Heart,
      title: 'Cultural Protocol Guarantee',
      content: `**Why Cultural Competency Matters:**

Generic "Asian wedding photographers" often miss:
• When to step back during Nikah prayers
• Modest framing during ladies-only events
• Respecting elder hierarchies
• Understanding Pakistani vs. Indian vs. Bangladeshi differences

**Our Cultural Protocols:**

**Prayer Time Awareness:**
✓ Pre-event mosque/venue walkthrough
✓ Namaz timing coordination with event flow
✓ Respectful distance during prayers
✓ No intrusive flash during religious moments

**Modesty & Privacy:**
✓ Female photographer advantage (natural comfort)
✓ Ladies-only event coverage available
✓ Hijab-friendly framing and angles
✓ Family approval before portfolio use (faces blurred if requested)

**Family Dynamics:**
✓ Understanding Ammi/Dadi as decision-maker
✓ Respecting elder authority
✓ Multi-generational coordination
✓ Community standing sensitivity

**Traditional Ritual Knowledge:**
✓ Mehndi ceremony significance
✓ Baraat entrance protocol
✓ Nikah ceremony sanctity
✓ Walima reception traditions

**The Difference:**
Other photographers: "Where should I stand?"
Us: "I know exactly when to disappear and when to capture."

**Community Validation:**
"Alveena was the first photographer who understood that Dadi's approval mattered more than the couple's." — Professional family, Lahore`
    },
    'family-approval': {
      icon: Users,
      title: 'Convincing Your Family',
      content: `**Resources for Family Buy-In:**

${context?.decisionMaker === 'mother' ?
  '**Convincing Ammi:**\n• Female photographer = modesty comfort\n• 200+ families trust us = community validation\n• Professional credentials = competency proof\n• Cultural respect guarantee = family honor preserved' :
  context?.decisionMaker === 'grandmother' ?
  '**Convincing Dadi:**\n• Traditional values respected\n• Elder testimonials available\n• Modest portfolio examples\n• Prayer time awareness proven' :
  context?.decisionMaker === 'father' ?
  '**Convincing Abbu:**\n• Transparent pricing (no hidden fees)\n• Professional credentials\n• ROI on quality investment\n• Contract clarity' :
  '**Convincing Family Council:**\n• Multi-generational testimonials\n• Community standing proof\n• Professional reputation\n• Cultural competency evidence'
}

**Downloadable Materials:**
We provide:
• PDF presentation deck for family meetings
• Testimonial compilation from similar families  
• Budget breakdown sheet (transparent pricing)
• Cultural protocol guarantee document
• Sample contract preview (before commitment)

**Three-Way Family Consultation:**
We offer family conference calls where ${context?.decisionMaker === 'mother' ? 'Ammi' : context?.decisionMaker === 'grandmother' ? 'Dadi' : 'elders'} can:
• Ask direct questions about modesty/protocol
• Hear our cultural competency firsthand
• Discuss investment value openly
• Meet me virtually before committing

**What Convinces Pakistani Elders:**
✓ Community reputation (200+ families)
✓ Female photographer (comfort + modesty)
✓ Islamic values alignment
✓ Professional standing (Dignitas member)
✓ References from respected families

**Client References Available:**
We can connect you with past families similar to yours who are willing to vouch for our work and cultural respect.

Reply "Family Consultation" to schedule a call with decision-makers included.`
    },
    'venue-expertise': {
      icon: Shield,
      title: 'Venue Technical Expertise',
      content: `**Local Venue Knowledge:**

${context?.venueName ? 
  `**${context.venueName} - We Know This Venue:**\n• Past weddings documented: [Number]\n• Lighting challenges identified: [Specific]\n• Best photo locations: [Mapped]\n• Coordination with venue staff: [Established]` :
  '**Common Venue Challenges We Solve:**'
}

**Lighting Expertise:**
• Low-light indoor halls → Portable lighting (non-intrusive)
• Harsh outdoor sunlight → Timing + positioning strategies
• Mixed lighting (fluorescent + natural) → Color correction mastery
• Dim banquet halls → High-ISO capability + flash technique

**Space Constraints:**
• Small venues/tight spaces → Wide-angle lens work
• Crowded guest areas → Telephoto for candid moments
• Limited movement → Strategic positioning pre-planned

**Multi-Venue Coordination:**
• Home → Mosque → Banquet hall timing
• Travel logistics between venues
• Equipment setup/breakdown efficiency
• No missed moments during transitions

**Unique Venue Types:**
✓ Home celebrations (intimate lighting)
✓ Outdoor gardens (weather backup plans)
✓ Hotel ballrooms (working with venue restrictions)
✓ Mosque ceremonies (cultural protocol mastery)
✓ Banquet halls (crowd management)

**Pre-Event Venue Walkthrough:**
For Gold/Platinum tiers, we offer:
• 1-2 hour pre-event venue visit
• Lighting test shots
• Timeline coordination with venue staff
• Backup plan development
• Best angle mapping

**The Technical Edge:**
Generic photographers: "I'll figure it out on the day"
Us: "I've already mapped your venue's sweet spots"

${context?.venueChallenges && context.venueChallenges.length > 0 ?
  `\n**Your Specific Challenges:**\n${context.venueChallenges.map((c: string) => `• ${c} → [Specific solution]`).join('\n')}` :
  ''
}

Equipment backup ensures technical failures never ruin your day.`
    }
  };

  const consultation = consultations[type];
  const Icon = consultation.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-primary/10">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <DialogTitle className="text-2xl font-playfair text-primary">
              {consultation.title}
            </DialogTitle>
          </div>
        </DialogHeader>
        <DialogDescription className="text-foreground whitespace-pre-line font-playfair leading-relaxed text-base">
          {consultation.content}
        </DialogDescription>
        <div className="flex justify-end mt-6 gap-3">
          <Button onClick={onClose} className="bg-primary hover:bg-primary/90">
            Got It - Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MicroConsultationModal;
