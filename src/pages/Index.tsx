import UrgencyBar from "@/components/UrgencyBar";
import HeroSection from "@/components/HeroSection";
import SalesVideoSection from "@/components/SalesVideoSection";
import CompatibilitySection from "@/components/CompatibilitySection";
import RecipeCarousel from "@/components/RecipeCarousel";
import VSLSection from "@/components/VSLSection";
import NutriSection from "@/components/NutriSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BonusSection from "@/components/BonusSection";
import OfferSection from "@/components/OfferSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import DeliverySection from "@/components/DeliverySection";
import FAQSection from "@/components/FAQSection";
import FooterSection from "@/components/FooterSection";
import SalesNotification from "@/components/SalesNotification";
const Index = () => (
  <div className="prime-page min-h-screen overflow-x-hidden">
    <UrgencyBar />
    <div className="pt-[37px] md:pt-10">
      <HeroSection />
      <SalesVideoSection />
      <RecipeCarousel />
      <VSLSection />
      <NutriSection />
      <CompatibilitySection />
      <DeliverySection />
      <TestimonialsSection />
      <BonusSection />
      <OfferSection />
      <GuaranteeSection />
      <FAQSection />
      <FooterSection />
    </div>
    <SalesNotification />
  </div>
);
export default Index;
