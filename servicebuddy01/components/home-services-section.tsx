"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Wrench, Drill, Cable, Hammer } from "lucide-react"
import { useRouter } from "next/navigation"

export function HomeServicesSection() {
  const router = useRouter()

  const services = [
    {
      icon: Zap,
      title: "Basic Electrician Work",
      description:
        "Professional electrical services for your home including switch installations, socket board repairs, and basic wiring solutions. We handle all types of electrical fixtures and ensure safe, code-compliant installations.",
      serviceType: "electrician",
    },
    {
      icon: Wrench,
      title: "Plumber on Call",
      description:
        "24/7 plumbing services for emergency repairs, pipe installations, leak fixes, and bathroom fittings. Our certified plumbers handle everything from minor repairs to complete plumbing system installations.",
      serviceType: "plumber",
    },
    {
      icon: Drill,
      title: "Wall Drilling",
      description:
        "Precision wall drilling services for mounting TVs, shelves, artwork, and fixtures. We use professional tools to ensure clean holes without damaging your walls or electrical wiring behind them.",
      serviceType: "drilling",
    },
    {
      icon: Cable,
      title: "House Wiring",
      description:
        "Complete house wiring solutions including new installations, rewiring old homes, circuit upgrades, and electrical panel installations. All work is done following safety standards and local electrical codes.",
      serviceType: "wiring",
    },
    {
      icon: Hammer,
      title: "Carpentry Work",
      description:
        "Custom carpentry services including furniture repairs, cabinet installations, door and window fittings, and custom woodwork. Our skilled carpenters deliver quality craftsmanship for all your home improvement needs.",
      serviceType: "carpentry",
    },
  ]

  const handleServiceClick = (serviceType: string, serviceTitle: string) => {
    router.push(`/booking?service=${serviceType}&title=${encodeURIComponent(serviceTitle)}`)
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Home Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional home maintenance and repair services delivered by skilled technicians
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card
                key={index}
                className="h-full hover:shadow-lg transition-shadow cursor-pointer hover:scale-105 transition-transform"
                onClick={() => handleServiceClick(service.serviceType, service.title)}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">{service.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
