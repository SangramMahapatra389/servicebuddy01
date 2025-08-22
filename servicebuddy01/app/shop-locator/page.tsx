"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Clock, Star, Search } from "lucide-react"

// Mock data for repair shops
const mockShops = [
  {
    id: 1,
    name: "ElectroFix Downtown",
    address: "123 Main Street, Downtown, NY 10001",
    phone: "+1 (555) 123-4567",
    hours: "Mon-Sat: 8AM-8PM, Sun: 10AM-6PM",
    rating: 4.8,
    services: ["AC Repair", "Refrigerator Repair", "TV Installation"],
    distance: "0.5 miles",
  },
  {
    id: 2,
    name: "ElectroFix Midtown",
    address: "456 Broadway Avenue, Midtown, NY 10018",
    phone: "+1 (555) 234-5678",
    hours: "Mon-Fri: 9AM-7PM, Sat: 9AM-5PM",
    rating: 4.9,
    services: ["Washing Machine Repair", "AC Repair", "Refrigerator Repair"],
    distance: "1.2 miles",
  },
  {
    id: 3,
    name: "ElectroFix Uptown",
    address: "789 Park Avenue, Uptown, NY 10025",
    phone: "+1 (555) 345-6789",
    hours: "Mon-Sat: 8AM-9PM, Sun: 9AM-7PM",
    rating: 4.7,
    services: ["TV Installation", "AC Repair", "Washing Machine Repair"],
    distance: "2.1 miles",
  },
  {
    id: 4,
    name: "ElectroFix Brooklyn",
    address: "321 Atlantic Avenue, Brooklyn, NY 11201",
    phone: "+1 (555) 456-7890",
    hours: "Mon-Sun: 8AM-8PM",
    rating: 4.6,
    services: ["Refrigerator Repair", "TV Installation", "AC Repair"],
    distance: "3.5 miles",
  },
]

export default function ShopLocatorPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredShops, setFilteredShops] = useState(mockShops)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim() === "") {
      setFilteredShops(mockShops)
    } else {
      const filtered = mockShops.filter(
        (shop) =>
          shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          shop.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
          shop.services.some((service) => service.toLowerCase().includes(searchQuery.toLowerCase())),
      )
      setFilteredShops(filtered)
    }
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Find a Repair Shop Near You</h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Locate the nearest ElectroFix service center for fast and reliable electronics repair
            </p>

            {/* Search Form */}
            <Card className="max-w-2xl mx-auto">
              <CardContent className="pt-6">
                <form onSubmit={handleSearch} className="flex gap-4">
                  <div className="flex-1">
                    <Label htmlFor="location" className="sr-only">
                      Search location or service
                    </Label>
                    <Input
                      id="location"
                      type="text"
                      placeholder="Enter your city, zip code, or service type..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="text-base"
                    />
                  </div>
                  <Button type="submit" size="lg">
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-6xl mx-auto">
            <CardContent className="p-8">
              <div className="bg-muted/50 rounded-lg h-96 flex items-center justify-center border-2 border-dashed border-border">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">Interactive Map Coming Soon</h3>
                  <p className="text-muted-foreground max-w-md">
                    We're working on an interactive map feature that will show all repair shop locations with real-time
                    availability and directions.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Shop Listings */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-foreground">
                Repair Shops Near You ({filteredShops.length} found)
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredShops.map((shop) => (
                <Card key={shop.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl mb-2">{shop.name}</CardTitle>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-medium ml-1">{shop.rating}</span>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {shop.distance}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{shop.address}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{shop.phone}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{shop.hours}</p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-foreground mb-2">Services:</p>
                      <div className="flex flex-wrap gap-2">
                        {shop.services.map((service, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button className="flex-1">Get Directions</Button>
                      <Button asChild variant="outline" className="flex-1 bg-transparent">
                        <a href="tel:8260588140">Call Now</a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredShops.length === 0 && (
              <Card className="text-center py-12">
                <CardContent>
                  <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No shops found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search terms or contact us for service in your area.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Service Area Info */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">Don't See Your Area?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We're constantly expanding our service network. If you don't see a location near you, we may still provide
              mobile repair services in your area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">Request Service in My Area</Button>
              <Button variant="outline" size="lg">
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
