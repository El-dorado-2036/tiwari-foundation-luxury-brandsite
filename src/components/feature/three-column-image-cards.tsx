"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const businessVerticals = [
  {
    title: "Financial Services",
    description:
      "Comprehensive wealth management, investment advisory, and financial planning services tailored for high-net-worth individuals and institutional clients.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Real Estate Development",
    description:
      "Premium property development and investment opportunities in prime locations, combining heritage craftsmanship with modern innovation.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Technology Solutions",
    description:
      "Cutting-edge AI-powered solutions and digital transformation services designed for enterprise-level clients and exclusive partnerships.",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=1225&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const ThreeColumnImageCards = () => {
  return (
    <section className="py-32 bg-background">
      <div className="container">
        <div className="m-auto mb-24 max-w-xl text-center">
          <h2 className="mb-6 text-3xl font-semibold lg:text-5xl text-accent-gold font-display">
            Our Business Verticals
          </h2>
          <p className="m-auto max-w-3xl text-lg lg:text-xl text-cream">
            Delivering excellence across diverse industries with unmatched expertise and heritage-driven innovation.
          </p>
          <div className="mt-8 flex flex-col items-center space-y-2">
            <Button
              className="rounded-xl bg-accent-gold text-primary-dark hover:bg-warm-gold transition-colors"
              size="lg"
            >
              View All Services
            </Button>
          </div>
        </div>
        <div className="mt-11 grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {businessVerticals.map((vertical, index) => (
            <Card key={index} className="border border-warm-gold/20 pt-0 bg-card hover:bg-card/80 transition-all duration-300 hover:shadow-lg hover:shadow-accent-gold/10 group">
              <img
                src={vertical.image}
                alt={vertical.title}
                className="aspect-video w-full rounded-t-xl object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-6">
                <h3 className="mb-3 font-semibold text-lg text-accent-gold font-display">{vertical.title}</h3>
                <p className="text-cream/90 leading-relaxed">{vertical.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export { ThreeColumnImageCards };