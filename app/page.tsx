import HeroSection from "@/components/sections/HeroSection";
import ProductHighlights from "@/components/sections/ProductHighlights";
import HELYESSpotlight from "@/components/sections/HELYESSpotlight";
import DJTestimonials from "@/components/sections/DJTestimonials";
import EarasersSection from "@/components/sections/EarasersSection";
import EmailSignup from "@/components/sections/EmailSignup";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductHighlights />
      <HELYESSpotlight />
      <DJTestimonials />
      <EarasersSection />
      <EmailSignup />
    </>
  );
}
