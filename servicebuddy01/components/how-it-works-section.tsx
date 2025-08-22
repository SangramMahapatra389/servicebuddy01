import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Calendar, Wrench } from "lucide-react"

const steps = [
  {
    icon: Search,
    step: "Step 1",
    title: "Select Service",
    description: "Choose the repair service you need from our comprehensive list of electronics repair options.",
  },
  {
    icon: Calendar,
    step: "Step 2",
    title: "Book Appointment",
    description: "Schedule a convenient time for our certified technician to visit your location.",
  },
  {
    icon: Wrench,
    step: "Step 3",
    title: "Technician Visits",
    description: "Our expert technician arrives on time with all necessary tools and parts to fix your appliance.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Getting your electronics repaired is simple with our streamlined process
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="text-center relative">
              <CardHeader>
                <div className="mx-auto w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <step.icon className="w-10 h-10 text-accent" />
                </div>
                <div className="text-sm font-semibold text-accent mb-2">{step.step}</div>
                <CardTitle className="text-xl">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </CardContent>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border"></div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
