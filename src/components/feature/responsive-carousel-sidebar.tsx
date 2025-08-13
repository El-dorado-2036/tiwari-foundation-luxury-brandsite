"use client";

import { Brain, Building, UserCheck, ConciergeBell } from "lucide-react";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const features = [
  {
    id: "feature-1",
    title: "AI-Powered Personalization",
    description:
      "Intelligent service customization that adapts to your preferences and requirements, delivering precisely tailored executive experiences.",
    icon: Brain,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "feature-2",
    title: "3D Virtual Showrooms",
    description: "Immersive property and product experiences featuring cutting-edge 3D visualization technology for discerning clients.",
    icon: Building,
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "feature-3",
    title: "Executive Client Portals",
    description:
      "Secure, personalized dashboard access providing comprehensive oversight of your investments and exclusive member privileges.",
    icon: UserCheck,
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "feature-4",
    title: "Concierge Services",
    description:
      "White-glove client support and coordination ensuring every detail of your executive experience exceeds expectations.",
    icon: ConciergeBell,
    image:
      "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?q=80&w=1973&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const ResponsiveCarouselSidebar = () => {
  const [selection, setSelection] = useState(0);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  const handleSelection = (index: number) => {
    setSelection(index);
    const mobileCarousel = document.querySelector(".snap-x.snap-mandatory");
    if (mobileCarousel) {
      const slides = Array.from(mobileCarousel.children);
      if (slides[index]) {
        slides[index].scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  };

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    carouselApi.scrollTo(selection);
  }, [carouselApi, selection]);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateSelection = () => {
      setSelection(carouselApi.selectedScrollSnap());
    };
    carouselApi.on("select", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);

  return (
    <section className="py-12 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center md:mb-12">
          <Badge variant="outline" className="mb-3 border-warm-gold text-warm-gold bg-deep-brown/50">
            Premium Excellence
          </Badge>
          <h2 className="text-3xl leading-tight font-bold md:text-4xl lg:text-5xl text-accent-gold font-display">
            Executive Services & Premium Features
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-cream md:mt-4 md:text-base">
            Experience unparalleled luxury and sophistication with our exclusive suite of 
            executive services, designed for the most discerning members.
          </p>
        </div>

        <div className="overflow-visible">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:gap-8 lg:gap-16">
            {/* Mobile Image Carousel - Moved to top for mobile */}
            <div className="scrollbar-none flex snap-x snap-mandatory gap-3 overflow-x-auto [-ms-overflow-style:'none'] [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden">
              {features.map((feature, i) => (
                <div
                  key={feature.id}
                  className="relative h-[min(30rem,65vh)] w-[min(100%,100vw)] shrink-0 cursor-pointer snap-center overflow-hidden rounded-xl border border-warm-gold/30"
                  onClick={() => handleSelection(i)}
                >
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/70 to-transparent px-4 py-5">
                    <div>
                      <h3 className="text-lg font-semibold text-accent-gold font-display">
                        {feature.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-cream">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Indicators */}
            <div className="mb-4 flex justify-center gap-2 md:hidden">
              {features.map((_, i) => (
                <button
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    selection === i
                      ? "w-8 bg-gradient-to-r from-accent-gold to-warm-gold shadow-lg shadow-accent-gold/25"
                      : "w-1.5 bg-warm-gray hover:bg-warm-gold/50"
                  }`}
                  onClick={() => handleSelection(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Feature List */}
            <div className="md:w-1/2 lg:w-2/5">
              <ul className="grid grid-cols-1 gap-3 md:flex md:flex-col md:gap-2">
                {features.map((feature, i) => {
                  const isSelected = selection === i;
                  return (
                    <li
                      key={feature.id}
                      className={`group relative flex cursor-pointer rounded-xl border px-4 py-3 transition-all duration-300 md:px-5 md:py-4 ${
                        isSelected
                          ? "border-warm-gold bg-deep-brown shadow-lg shadow-accent-gold/10"
                          : "border-transparent hover:border-warm-gold/50 hover:bg-deep-brown/50"
                      }`}
                      data-open={isSelected ? "true" : undefined}
                      onClick={() => handleSelection(i)}
                    >
                      <div className="flex w-full items-start gap-3 md:gap-4">
                        <div
                          className={`flex aspect-square w-9 shrink-0 items-center justify-center rounded-lg transition-colors md:w-10 ${
                            isSelected
                              ? "bg-accent-gold text-primary shadow-lg shadow-accent-gold/25"
                              : "bg-warm-gray/20 text-warm-gray"
                          }`}
                        >
                          <feature.icon className="size-4 md:size-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3
                            className={`mb-1 text-sm font-semibold transition-colors font-display md:text-base lg:text-lg ${
                              isSelected
                                ? "text-accent-gold"
                                : "text-cream"
                            }`}
                          >
                            {feature.title}
                          </h3>
                          <p className="line-clamp-2 text-xs text-warm-gray transition-all md:text-sm md:group-data-open:opacity-100 lg:text-sm">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Desktop Image Carousel */}
            <div className="relative hidden md:block md:w-1/2 lg:w-3/5">
              <div className="overflow-hidden rounded-xl border border-warm-gold/30 shadow-2xl shadow-accent-gold/10">
                <Carousel
                  setApi={setCarouselApi}
                  className="aspect-4/5 max-h-[500px] w-full md:aspect-3/4 lg:aspect-4/5 [&>div]:h-full"
                  opts={{
                    loop: true,
                  }}
                >
                  <CarouselContent className="mx-0 h-full w-full">
                    {features.map((feature) => (
                      <CarouselItem key={feature.id} className="px-0">
                        <div className="relative h-full w-full overflow-hidden">
                          <img
                            src={feature.image}
                            alt={feature.title}
                            className="h-full w-full object-cover object-center transition-transform duration-500"
                          />
                          <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent p-6">
                            <h3 className="text-xl font-semibold text-accent-gold font-display">
                              {feature.title}
                            </h3>
                            <p className="mt-2 text-sm text-cream">
                              {feature.description}
                            </p>
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>

              {/* Carousel indicators */}
              <div className="mt-4 flex justify-center gap-2">
                {features.map((_, i) => (
                  <button
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      selection === i
                        ? "w-8 bg-gradient-to-r from-accent-gold to-warm-gold shadow-lg shadow-accent-gold/25"
                        : "w-1.5 bg-warm-gray hover:bg-warm-gold/50"
                    }`}
                    onClick={() => handleSelection(i)}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { ResponsiveCarouselSidebar };