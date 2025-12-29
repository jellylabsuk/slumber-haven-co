import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { ShoppingFlowSection } from "@/components/home/ShoppingFlowSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CustomerGallerySection } from "@/components/home/CustomerGallerySection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <BenefitsSection />
      <CategoriesSection />
      <ShoppingFlowSection />
      <FeaturedProductsSection />
      <TestimonialsSection />
      <CustomerGallerySection />
    </Layout>
  );
};

export default Index;
