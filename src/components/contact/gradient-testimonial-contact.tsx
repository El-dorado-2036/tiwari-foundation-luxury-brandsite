"use client"

import { ChevronDown } from "lucide-react"

function GradientTestimonialContact() {
    return (
      <div className="relative isolate bg-primary-dark px-6 py-24 sm:py-32 lg:px-8 overflow-hidden">
        {/* Rich textured background pattern */}
        <div className="absolute inset-0 -z-10">
          {/* Subtle geometric pattern for heritage feel */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 size-full opacity-10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="heritage-pattern"
                x="0"
                y="0"
                width="100"
                height="100"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-warm-gold"/>
                <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-warm-gold"/>
                <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="0.2" className="text-warm-gold"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#heritage-pattern)" />
          </svg>
          
          {/* Gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-br from-deep-brown/50 via-primary-dark to-secondary-dark"></div>
        </div>

        <div className="mx-auto max-w-xl lg:max-w-4xl">
          <h2 className="text-4xl font-bold tracking-tight text-pretty text-accent-gold sm:text-5xl font-[var(--font-display)]">
            Connect with Our Executive Team
          </h2>
          <p className="mt-2 text-lg/8 text-cream">
            Experience the distinction of working directly with our leadership team. Submit your executive consultation request below.
          </p>
          <div className="mt-16 flex flex-col gap-16 sm:gap-y-20 lg:flex-row">
            <form action="#" method="POST" className="lg:flex-auto">
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="full-name" className="block text-sm/6 font-semibold text-cream">
                    Full Name
                  </label>
                  <div className="mt-2.5">
                    <input
                      id="full-name"
                      name="full-name"
                      type="text"
                      autoComplete="name"
                      className="block w-full rounded-lg bg-deep-brown/50 border-2 border-warm-gold/30 px-3.5 py-2.5 text-base text-cream outline-none backdrop-blur-sm placeholder:text-warm-gray focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="organization" className="block text-sm/6 font-semibold text-cream">
                    Organization
                  </label>
                  <div className="mt-2.5">
                    <input
                      id="organization"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      className="block w-full rounded-lg bg-deep-brown/50 border-2 border-warm-gold/30 px-3.5 py-2.5 text-base text-cream outline-none backdrop-blur-sm placeholder:text-warm-gray focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm/6 font-semibold text-cream">
                    Phone
                  </label>
                  <div className="mt-2.5">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className="block w-full rounded-lg bg-deep-brown/50 border-2 border-warm-gold/30 px-3.5 py-2.5 text-base text-cream outline-none backdrop-blur-sm placeholder:text-warm-gray focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm/6 font-semibold text-cream">
                    Email Address
                  </label>
                  <div className="mt-2.5">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="block w-full rounded-lg bg-deep-brown/50 border-2 border-warm-gold/30 px-3.5 py-2.5 text-base text-cream outline-none backdrop-blur-sm placeholder:text-warm-gray focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="service-interest" className="block text-sm/6 font-semibold text-cream">
                    Service Interest
                  </label>
                  <div className="mt-2.5 relative">
                    <select
                      id="service-interest"
                      name="service-interest"
                      className="block w-full rounded-lg bg-deep-brown/50 border-2 border-warm-gold/30 px-3.5 py-2.5 text-base text-cream outline-none backdrop-blur-sm focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 shadow-lg transition-all duration-300 appearance-none"
                    >
                      <option value="">Select a service</option>
                      <option value="executive-consulting">Executive Consulting</option>
                      <option value="strategic-advisory">Strategic Advisory</option>
                      <option value="heritage-preservation">Heritage Preservation</option>
                      <option value="private-foundation">Private Foundation Services</option>
                      <option value="investment-advisory">Investment Advisory</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-warm-gray pointer-events-none" />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-sm/6 font-semibold text-cream">
                    Message
                  </label>
                  <div className="mt-2.5">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Please share details about your requirements and how our executive team can assist you..."
                      className="block w-full rounded-lg bg-deep-brown/50 border-2 border-warm-gold/30 px-3.5 py-2.5 text-base text-cream outline-none backdrop-blur-sm placeholder:text-warm-gray focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 shadow-lg transition-all duration-300"
                      defaultValue={''}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-10">
                <button
                  type="submit"
                  className="block w-full rounded-lg bg-accent-gold px-3.5 py-3 text-center text-sm font-semibold text-primary-dark shadow-xl hover:bg-warm-gold hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold transition-all duration-300 transform hover:scale-[1.02]"
                >
                  Request Executive Consultation
                </button>
              </div>
              <p className="mt-4 text-sm/6 text-warm-gray">
                By submitting this form, you agree to our{' '}
                <a href="#" className="font-semibold text-accent-gold hover:text-warm-gold transition-colors">
                  privacy policy
                </a>
                {' '}and{' '}
                <a href="#" className="font-semibold text-accent-gold hover:text-warm-gold transition-colors">
                  terms of service
                </a>
                .
              </p>
            </form>
            <div className="lg:mt-6 lg:w-80 lg:flex-none">
              <div className="flex items-center gap-3 mb-10">
                {/* Elegant company emblem */}
                <div className="w-12 h-12 bg-gradient-to-br from-accent-gold to-warm-gold rounded-full flex items-center justify-center shadow-xl border-2 border-warm-gold/50">
                  <div className="w-8 h-8 bg-primary-dark rounded-full flex items-center justify-center">
                    <span className="text-accent-gold font-bold text-xs font-[var(--font-display)]">TF</span>
                  </div>
                </div>
                <div>
                  <span className="text-xl font-bold text-accent-gold font-[var(--font-display)]">Tiwari Foundation</span>
                  <div className="text-sm text-warm-gray">Private Limited</div>
                </div>
              </div>
  
              <figure className="mt-10">
                <blockquote className="text-lg/8 font-semibold text-cream font-[var(--font-display)]">
                  <p>
                    "Experience the distinction of working with a foundation that values heritage, innovation, 
                    and absolute excellence in every client interaction."
                  </p>
                </blockquote>
                <figcaption className="mt-10">
                  <div className="text-base font-semibold text-accent-gold font-[var(--font-display)]">Commitment to Excellence Since Establishment</div>
                  <div className="text-sm/6 text-warm-gray mt-1">Our unwavering dedication to distinguished service</div>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    )
  }  

  export { GradientTestimonialContact };