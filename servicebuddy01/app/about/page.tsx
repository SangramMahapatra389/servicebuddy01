import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Users, Clock, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">About ServiceBuddy</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Your trusted partner for professional electronics repair services since 2015
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  ServiceBuddy was founded in 2015 with a simple mission: to provide fast, reliable, and affordable
                  electronics repair services right at your doorstep. What started as a small local business has grown
                  into a trusted name in electronics repair across multiple cities.
                </p>
                <p>
                  Our founder, a certified electronics technician with over 15 years of experience, recognized the need
                  for convenient, professional repair services that customers could trust. Today, we've successfully
                  repaired over 50,000 appliances and continue to expand our services to meet growing demand.
                </p>
                <p>
                  We believe that quality electronics repair shouldn't be complicated or expensive. That's why we've
                  built our business around transparency, expertise, and customer satisfaction.
                </p>
              </div>
            </div>
            <div>
              <img
                src="/placeholder.svg?height=400&width=600&text=Team+at+work"
                alt="ServiceBuddy team working on electronics repair"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Mission & Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're committed to excellence in every repair and dedicated to making your life easier
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Quality First</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We use only genuine parts and proven repair techniques to ensure long-lasting solutions for your
                  appliances.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Clock className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl">Fast Service</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Same-day service available with most repairs completed within 2-4 hours of our technician's arrival.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Customer Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Your satisfaction is our priority. We provide transparent pricing and clear communication throughout
                  the repair process.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Award className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl">Certified Experts</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  All our technicians are certified professionals with extensive training in modern electronics repair
                  techniques.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Track Record</h2>
            <p className="text-lg text-muted-foreground">Numbers that speak for our commitment to excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">50,000+</div>
              <div className="text-muted-foreground">Appliances Repaired</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">98%</div>
              <div className="text-muted-foreground">Customer Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Emergency Service</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">9+</div>
              <div className="text-muted-foreground">Years of Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Certifications & Partnerships</h2>
            <p className="text-lg text-muted-foreground">
              Trusted by leading brands and certified by industry standards
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="text-sm px-4 py-2">
              EPA Certified
            </Badge>
            <Badge variant="secondary" className="text-sm px-4 py-2">
              NATE Certified
            </Badge>
            <Badge variant="secondary" className="text-sm px-4 py-2">
              Better Business Bureau A+
            </Badge>
            <Badge variant="secondary" className="text-sm px-4 py-2">
              Licensed & Insured
            </Badge>
            <Badge variant="secondary" className="text-sm px-4 py-2">
              Manufacturer Authorized
            </Badge>
          </div>
        </div>
      </section>
    </main>
  )
}
