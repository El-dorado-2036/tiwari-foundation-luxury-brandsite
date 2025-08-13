"use client"

import { ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const GlassmorphicHero = () => {
  return (
    <section className="relative py-32 bg-gradient-to-br from-background via-secondary to-deep-brown/20">
      <div className="overflow-hidden border-b border-warm-gold/30">
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 opacity-10 bg-gradient-to-r from-transparent via-warm-gold/5 to-transparent"></div>
        
        <div className="container">
          <div className="mx-auto flex max-w-5xl flex-col items-center">
            <div className="z-10 items-center text-center bg-deep-brown/40 backdrop-blur-sm rounded-2xl p-12 border border-warm-gold/20 shadow-2xl">
              <h1 className="mb-4 text-4xl font-semibold text-pretty lg:text-7xl font-display text-accent-gold">
                Tiwari Foundation Private Limited
              </h1>
              <h2 className="mb-8 text-xl lg:text-2xl font-display text-warm-gold/90">
                Excellence Through Heritage, Innovation Through Legacy
              </h2>
              <p className="mx-auto max-w-3xl text-cream/90 lg:text-xl leading-relaxed">
                A distinguished private foundation delivering exceptional value across diverse business verticals. Since our establishment, we have maintained the highest standards of service, integrity, and innovation for our exclusive clientele.
              </p>
              <div className="mt-14 flex w-full flex-col justify-center gap-3 sm:flex-row">
                <Button className="group transition-all rounded-full w-48 duration-300 hover:scale-105 hover:shadow-lg bg-accent-gold text-primary hover:bg-accent-gold/90">
                  Explore Our Verticals
                  <ChevronRight className="ml-2 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  variant="ghost"
                  className="group transition-all duration-300 hover:bg-warm-gold/20 hover:scale-105 text-cream border-warm-gold/30 hover:border-warm-gold/50"
                >
                  Executive Access
                  <ChevronRight className="ml-2 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
          <div className="relative mt-28">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent rounded-[2rem] z-10" />
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.1&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Sophisticated office environment reflecting Tiwari Foundation's heritage and establishment"
              className="mx-auto max-h-[700px] w-full max-w-7xl rounded-[2rem] object-cover shadow-2xl ring-1 ring-warm-gold/30 transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export { GlassmorphicHero };