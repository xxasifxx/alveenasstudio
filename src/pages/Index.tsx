import { useState } from 'react';
import ConsultationModal from "@/components/consultation/ConsultationModal";
import FloatingContactButton from '../components/FloatingContactButton';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Index = () => {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-black/95 to-black flex items-center justify-center p-8">
      <FloatingContactButton onContactClick={() => setIsConsultationOpen(true)} />
      
      <div className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-ballet gold-text-gradient mb-8 overflow-visible leading-loose py-6">
          Alveena Asif
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-playfair text-primary mb-6 font-semibold">
          Where Your Sacred Moments Become Timeless Heritage
        </h2>
        
        <p className="text-lg md:text-xl text-muted-foreground font-playfair italic mb-12 leading-relaxed">
          Courtier-level photography for Pakistan's modern families—where cultural authenticity meets artistic excellence
        </p>

        <Button 
          size="lg" 
          onClick={() => setIsConsultationOpen(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-lg font-playfair font-semibold"
        >
          Begin Your Journey
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>

      <ConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={() => setIsConsultationOpen(false)} 
      />
    </div>
  );
};

export default Index;
