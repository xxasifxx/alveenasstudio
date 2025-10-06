import { ConsultationFlow } from "@/components/consultation/ConsultationFlow";
import FloatingContactButton from '../components/FloatingContactButton';

const Index = () => {
  const handleContactClick = () => {
    // Scroll to consultation if needed
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <FloatingContactButton onContactClick={handleContactClick} />
      <ConsultationFlow />
    </div>
  );
};

export default Index;
