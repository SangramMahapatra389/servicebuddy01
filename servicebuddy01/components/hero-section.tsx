"use client"

import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary/10 to-accent/5 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Fast & Reliable Electronics Repair at Your Doorstep
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Professional repair services for AC, refrigerators, washing machines, and TV installations. Trusted by
            thousands of customers with same-day service available.
          </p>
          <Button size="lg" className="text-lg px-8 py-6" onClick={() => (window.location.href = "/booking")}>
            Book Service & Installation
          </Button>
        </div>
      </div>
    </section>
  )
}
