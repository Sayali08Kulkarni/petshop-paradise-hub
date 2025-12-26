import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { CategorySection } from '@/components/home/CategorySection';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { AquariumBanner } from '@/components/home/AquariumBanner';
import { TestimonialSection } from '@/components/home/TestimonialSection';
import { NewsletterSection } from '@/components/home/NewsletterSection';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <AquariumBanner />
      <TestimonialSection />
      <NewsletterSection />
    </Layout>
  );
};

export default Index;
