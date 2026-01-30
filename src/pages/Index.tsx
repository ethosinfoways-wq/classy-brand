import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import WhyClassyWe from "@/components/WhyClassyWe";
import ConsultationSection from "@/components/ConsultationSection";
import SocialProof from "@/components/SocialProof";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

const Index = () => {
  // Logo can be passed as prop when uploaded
  // For now, using text-based logo as placeholder
  const logoSrc = undefined;

  return (
    <div className="min-h-screen bg-background">
      <Header logoSrc={logoSrc} />
      <main>
        <HeroSection />
        <CategoriesSection />
        <WhyClassyWe />
        <ConsultationSection />
        <SocialProof />
        <FAQSection />
      </main>
      <Footer logoSrc={logoSrc} />
    </div>
  );
};

export default Index;
