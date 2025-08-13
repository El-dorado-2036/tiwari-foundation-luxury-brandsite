import { GlassmorphicHero } from "@/components/heros/glassmorphic-hero";
import { ThreeColumnImageCards } from "@/components/feature/three-column-image-cards";
import { ResponsiveCarouselSidebar } from "@/components/feature/responsive-carousel-sidebar";
import { CompanyLogoTestimonials } from "@/components/testimonials/company-logo-testimonials";
import { GradientTestimonialContact } from "@/components/contact/gradient-testimonial-contact";
import { NewsletterFooter } from "@/components/footers/newsletter-footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <GlassmorphicHero />
      <ThreeColumnImageCards />
      <ResponsiveCarouselSidebar />
      <CompanyLogoTestimonials />
      <GradientTestimonialContact />
      <NewsletterFooter />
    </main>
  );
}