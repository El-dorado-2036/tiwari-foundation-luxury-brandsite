import { Handshake } from "lucide-react";
import React from "react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const testimonials = [
  {
    logo: {
      src: "https://api.dicebear.com/9.x/initials/svg?seed=HHG&backgroundColor=d4af37&textColor=1a1611",
      alt: "Heritage Holdings Group logo",
      width: 60,
      height: 40,
    },
    quote:
      "Tiwari Foundation's commitment to excellence and heritage-driven approach has transformed our investment portfolio. Their personalized service and strategic insights are unmatched.",
    author: {
      name: "Victoria Sterling",
      role: "Managing Director, Heritage Holdings Group",
      image: "https://api.dicebear.com/9.x/adventurer/svg?seed=Victoria%20Sterling",
    },
  },
  {
    logo: {
      src: "https://api.dicebear.com/9.x/initials/svg?seed=MCP&backgroundColor=f4e4a6&textColor=1a1611",
      alt: "Meridian Capital Partners logo",
      width: 60,
      height: 40,
    },
    quote:
      "The AI-powered personalization and executive portal access have streamlined our operations significantly. Their attention to detail and premium service delivery exceed expectations.",
    author: {
      name: "James Richardson",
      role: "Chief Executive, Meridian Capital Partners",
      image: "https://api.dicebear.com/9.x/adventurer/svg?seed=James%20Richardson",
    },
  },
  {
    logo: {
      src: "https://api.dicebear.com/9.x/initials/svg?seed=PDC&backgroundColor=d4af37&textColor=1a1611",
      alt: "Platinum Development Corp logo",
      width: 60,
      height: 40,
    },
    quote:
      "From 3D virtual showrooms to concierge-level support, every interaction with Tiwari Foundation reflects their commitment to distinction and innovation.",
    author: {
      name: "Alexandra Chen",
      role: "Principal, Platinum Development Corp",
      image: "https://api.dicebear.com/9.x/adventurer/svg?seed=Alexandra%20Chen",
    },
  },
];

const CompanyLogoTestimonials = () => {
  return (
    <section className="py-32 bg-background">
      <div className="border-y border-warm-gold">
        <div className="container flex flex-col gap-6 border-x border-warm-gold py-4 max-lg:border-x lg:py-8">
          <h2 className="text-3xl font-[var(--font-display)] leading-tight tracking-tight text-accent-gold md:text-4xl lg:text-6xl">
            Trusted by Industry Leaders
          </h2>
          <p className="max-w-[600px] tracking-[-0.32px] text-cream">
            Our distinguished clientele represents the pinnacle of excellence across various sectors.
          </p>
        </div>
      </div>

      <div className="container mt-10 grid gap-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Card
            key={index}
            className="flex flex-col gap-6 rounded-md bg-card border border-warm-gold p-6 shadow-sm hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-center h-16 w-24 rounded-md bg-warm-gold/10 border border-warm-gold/20">
              <img
                src={testimonial.logo.src}
                alt={testimonial.logo.alt}
                width={testimonial.logo.width}
                height={testimonial.logo.height}
                className="object-contain rounded"
              />
            </div>

            <blockquote className="text-cream text-lg font-normal italic font-[var(--font-body)]">{`"${testimonial.quote}"`}</blockquote>

            <div className="mt-auto flex items-center gap-4">
              <img
                src={testimonial.author.image}
                alt={`${testimonial.author.name}'s profile picture`}
                width={48}
                height={48}
                className="rounded-full object-cover border-2 border-warm-gold/30"
              />
              <div>
                <p className="text-lg tracking-[-0.36px] text-accent-gold font-medium font-[var(--font-display)]">
                  {testimonial.author.name}
                </p>
                <p className="text-warm-gray font-[var(--font-body)]">
                  {testimonial.author.role}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-12 h-8 w-full border-y border-warm-gold md:h-12 lg:h-[112px]">
        <div className="container h-full w-full border-x border-warm-gold"></div>
      </div>
    </section>
  );
};

export { CompanyLogoTestimonials };