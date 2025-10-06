import ConsultationFlow from "@/components/consultation/ConsultationFlow";
import FloatingContactButton from '../components/FloatingContactButton';

const Index = () => {
  const handleContactClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pt-20">
      <FloatingContactButton onContactClick={handleContactClick} />
      <div id="consultation">
        <ConsultationFlow />
      </div>
    </div>
  );
};

export default Index;
