"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import {
  Snowflake,
  Refrigerator,
  WashingMachineIcon as Washing,
  Tv,
  Wrench,
  Settings,
  Battery,
  Zap,
  Droplets,
  Flame,
  ChefHat,
  Fan,
  Camera,
  Wind,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

const services = [
  {
    icon: Snowflake,
    title: "AC Repair",
    description:
      "Complete air conditioning repair and maintenance services. From cooling issues to electrical problems, we fix it all.",
  },
  {
    icon: Refrigerator,
    title: "Refrigerator Repair",
    description:
      "Expert refrigerator repair services for all brands. Temperature issues, compressor problems, and more.",
  },
  {
    icon: Washing,
    title: "Washing Machine Repair",
    description:
      "Professional washing machine repair for all types. Drainage, spinning, and electrical issues resolved quickly.",
  },
  {
    icon: Tv,
    title: "TV Installation",
    description:
      "Professional TV mounting and installation services. Wall mounting, cable management, and setup included.",
  },
  {
    icon: Battery,
    title: "Inverter & Battery",
    description:
      "Complete inverter and battery services. Installation, repair, and maintenance for uninterrupted power supply.",
  },
  {
    icon: Zap,
    title: "Stabilizer",
    description:
      "Voltage stabilizer repair and installation services. Protect your appliances from power fluctuations.",
  },
  {
    icon: Droplets,
    title: "Water Purifier",
    description: "Water purifier installation, repair, and maintenance. RO, UV, and UF systems serviced by experts.",
  },
  {
    icon: Flame,
    title: "Geyser",
    description:
      "Electric and gas geyser repair services. Heating issues, thermostat problems, and installation services.",
  },
  {
    icon: ChefHat,
    title: "Kitchen Appliances",
    description: "Comprehensive kitchen appliance repair. Microwave, mixer grinder, induction cooktop, and more.",
  },
  {
    icon: Fan,
    title: "Ceiling Fan Service",
    description:
      "Ceiling fan installation, repair, and maintenance. Motor issues, speed control, and balancing services.",
  },
  {
    icon: Camera,
    title: "CCTV Installation",
    description: "Professional CCTV camera installation and setup. Security system configuration and maintenance.",
  },
  {
    icon: Wind,
    title: "Chimney Cleaning",
    description: "Kitchen chimney cleaning and maintenance services. Deep cleaning, filter replacement, and repairs.",
  },
  {
    icon: Wind,
    title: "Exhaust Fan",
    description: "Exhaust fan installation and repair services. Bathroom, kitchen, and industrial exhaust systems.",
  },
]

export function ServicesSection() {
  const router = useRouter()
  const [showServiceType, setShowServiceType] = useState(false)
  const [selectedService, setSelectedService] = useState<string>("")
  const [serviceType, setServiceType] = useState("")

  const handleServiceClick = (serviceTitle: string) => {
    setSelectedService(serviceTitle)
  }

  const handleBookServiceClick = () => {
    if (selectedService) {
      setShowServiceType(true)
    } else {
      alert("Please select a service first")
    }
  }

  const handleBookService = () => {
    if (serviceType && selectedService) {
      const serviceParam = selectedService.toLowerCase().replace(/\s+/g, "-")
      router.push(`/booking?service=${serviceParam}&type=${serviceType}`)
    } else {
      alert("Please select a service type first")
    }
  }

  const handleBackToServices = () => {
    setShowServiceType(false)
    setSelectedService("")
    setServiceType("")
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Expert Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide comprehensive repair and installation services for all your electronic appliances
          </p>
        </div>

        {showServiceType && (
          <Card className="mb-12">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Button variant="ghost" onClick={handleBackToServices} className="mb-2">
                  ← Back to Services
                </Button>
              </div>
              <CardTitle className="flex items-center gap-2 justify-center">
                <Settings className="h-5 w-5" />
                Select Service Type for {selectedService}
              </CardTitle>
              <CardDescription className="text-center">
                Choose whether you need repair services or new installation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={serviceType}
                onValueChange={setServiceType}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto"
              >
                <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-accent/50 cursor-pointer">
                  <RadioGroupItem value="repair" id="repair" />
                  <Label htmlFor="repair" className="flex items-center gap-3 cursor-pointer flex-1">
                    <Wrench className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold">Repair Service</h3>
                      <p className="text-sm text-muted-foreground">Fix existing electronics and appliances</p>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-accent/50 cursor-pointer">
                  <RadioGroupItem value="installation" id="installation" />
                  <Label htmlFor="installation" className="flex items-center gap-3 cursor-pointer flex-1">
                    <Settings className="h-8 w-8 text-secondary" />
                    <div>
                      <h3 className="font-semibold">Installation Service</h3>
                      <p className="text-sm text-muted-foreground">Install new appliances and electronics</p>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
              <div className="text-center mt-6">
                <Button onClick={handleBookService} size="lg" className="px-8">
                  Book {serviceType ? (serviceType === "repair" ? "Repair" : "Installation") : ""} Service
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {!showServiceType && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <Card
                  key={index}
                  className={`text-center hover:shadow-lg transition-shadow cursor-pointer ${
                    selectedService === service.title ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => handleServiceClick(service.title)}
                >
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">{service.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            {selectedService && (
              <div className="text-center mt-8">
                <Button onClick={handleBookServiceClick} size="lg" className="px-8">
                  Book Service for {selectedService}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
