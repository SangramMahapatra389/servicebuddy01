"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { User, ArrowLeft, CheckCircle, Wrench, Settings } from "lucide-react"

export default function BookingPage() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [isFromHomeServices, setIsFromHomeServices] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [serviceType, setServiceType] = useState("")

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    preferredTime: "",
    description: "",
    address: "",
    email: "",
  })

  useEffect(() => {
    const serviceParam = searchParams.get("service")
    const titleParam = searchParams.get("title")
    const typeParam = searchParams.get("type")

    if (serviceParam && titleParam) {
      const serviceMapping: { [key: string]: string } = {
        electrician: "Basic Electrician Work",
        plumber: "Plumber Services",
        drilling: "Wall Drilling",
        wiring: "House Wiring",
        carpentry: "Carpentry Work",
      }

      setIsFromHomeServices(true)
      setCurrentStep(1) // Start at step 1 (which is now booking details)
      setServiceType("repair") // Default to repair for home services
      setFormData((prev) => ({
        ...prev,
        service: serviceMapping[serviceParam] || titleParam,
      }))
    } else if (serviceParam && typeParam) {
      // This is from expert services
      setIsFromHomeServices(true) // Treat like home services to skip step 1
      setCurrentStep(1) // Start at booking details
      setServiceType(typeParam) // Use the selected service type

      // Convert service param back to display name
      const serviceDisplayName = serviceParam
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")

      setFormData((prev) => ({
        ...prev,
        service: serviceDisplayName,
      }))
    }
  }, [searchParams.get("service"), searchParams.get("title"), searchParams.get("type")])

  const nextStep = () => {
    const maxSteps = isFromHomeServices ? 3 : 4
    if (currentStep < maxSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    nextStep() // Move to confirmation step
  }

  const StepIndicator = () => {
    const totalSteps = isFromHomeServices ? 3 : 4
    const stepLabels = isFromHomeServices
      ? ["Booking Details", "Confirmation", "Final Form"]
      : ["Service Type", "Booking Details", "Confirmation", "Final Form"]

    return (
      <div className="flex items-center justify-center mb-8">
        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                step <= currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {step}
            </div>
            {step < totalSteps && <div className={`w-16 h-1 mx-2 ${step < currentStep ? "bg-primary" : "bg-muted"}`} />}
          </div>
        ))}
      </div>
    )
  }

  const renderStep1 = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Select Service Type
        </CardTitle>
        <CardDescription>Choose whether you need repair or installation service</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
              serviceType === "repair" ? "border-primary bg-primary/5" : "border-muted hover:border-primary/50"
            }`}
            onClick={() => setServiceType("repair")}
          >
            <div className="flex items-center gap-3 mb-3">
              <Wrench className="h-6 w-6 text-primary" />
              <h3 className="text-lg font-semibold">Repair Service</h3>
            </div>
            <p className="text-muted-foreground">Fix existing appliances and equipment</p>
          </div>
          <div
            className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
              serviceType === "installation" ? "border-primary bg-primary/5" : "border-muted hover:border-primary/50"
            }`}
            onClick={() => setServiceType("installation")}
          >
            <div className="flex items-center gap-3 mb-3">
              <Settings className="h-6 w-6 text-primary" />
              <h3 className="text-lg font-semibold">Installation Service</h3>
            </div>
            <p className="text-muted-foreground">Install new appliances and equipment</p>
          </div>
        </div>
        <div className="flex justify-end mt-6">
          <Button onClick={nextStep} disabled={!serviceType}>
            Next Step
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  const renderStep2 = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          Booking Details
        </CardTitle>
        <CardDescription>Fill in your details to schedule your service</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter your phone number"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address (Optional)</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter your email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="service">Service Needed *</Label>
              <Select
                value={formData.service}
                onValueChange={(value) => setFormData({ ...formData, service: value })}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="AC Repair">AC {serviceType === "repair" ? "Repair" : "Installation"}</SelectItem>
                  <SelectItem value="Refrigerator Repair">
                    Refrigerator {serviceType === "repair" ? "Repair" : "Installation"}
                  </SelectItem>
                  <SelectItem value="Washing Machine Repair">
                    Washing Machine {serviceType === "repair" ? "Repair" : "Installation"}
                  </SelectItem>
                  <SelectItem value="TV Repair">TV {serviceType === "repair" ? "Repair" : "Installation"}</SelectItem>
                  <SelectItem value="Basic Electrician Work">Basic Electrician Work</SelectItem>
                  <SelectItem value="Plumber Services">Plumber Services</SelectItem>
                  <SelectItem value="Wall Drilling">Wall Drilling</SelectItem>
                  <SelectItem value="House Wiring">House Wiring</SelectItem>
                  <SelectItem value="Carpentry Work">Carpentry Work</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Complete Address *</Label>
            <Textarea
              id="address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Enter your complete address"
              rows={3}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="date">Preferred Date *</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="preferredTime">Preferred Time *</Label>
              <Select
                value={formData.preferredTime}
                onValueChange={(value) => setFormData({ ...formData, preferredTime: value })}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select preferred time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning (9:00 AM - 12:00 PM)</SelectItem>
                  <SelectItem value="afternoon">Afternoon (12:00 PM - 5:00 PM)</SelectItem>
                  <SelectItem value="evening">Evening (5:00 PM - 8:00 PM)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Additional Details (Optional)</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the issue or requirements in detail..."
              rows={4}
            />
          </div>

          <div className="flex justify-between">
            <Button type="button" variant="outline" onClick={prevStep}>
              Previous
            </Button>
            <Button type="submit">Next Step</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )

  const renderStep3 = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="h-5 w-5" />
          Confirm Your Booking
        </CardTitle>
        <CardDescription>Please review your booking details before confirming</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2">Service Type</h3>
            <Badge variant="secondary" className="capitalize">
              {serviceType}
            </Badge>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Personal Information</h3>
              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-medium">Name:</span> {formData.name}
                </p>
                <p>
                  <span className="font-medium">Phone:</span> {formData.phone}
                </p>
                <p>
                  <span className="font-medium">Email:</span> {formData.email}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Service Details</h3>
              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-medium">Service:</span> {formData.service}
                </p>
                <p>
                  <span className="font-medium">Date:</span> {formData.date}
                </p>
                <p>
                  <span className="font-medium">Time:</span> {formData.preferredTime}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Address</h3>
            <p className="text-sm">{formData.address}</p>
          </div>

          {formData.description && (
            <div>
              <h3 className="font-semibold mb-2">Additional Details</h3>
              <p className="text-sm">{formData.description}</p>
            </div>
          )}

          <div className="flex justify-between">
            <Button type="button" variant="outline" onClick={prevStep}>
              Previous
            </Button>
            <Button onClick={nextStep}>Confirm Booking</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const renderStep4 = () => (
    <div className="bg-white text-black p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold mb-2">SERVICE BOOKING FORM</h1>
        <p className="text-sm text-gray-600">Booking Confirmation</p>
        <div className="mt-4">
          <p className="text-sm">
            Booking ID: <span className="font-mono">#{Date.now().toString().slice(-6)}</span>
          </p>
          <p className="text-sm">Date Generated: {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="border-b pb-4">
          <h2 className="text-lg font-semibold mb-3">SERVICE TYPE</h2>
          <p className="capitalize font-medium">{serviceType} Service</p>
        </div>

        <div className="border-b pb-4">
          <h2 className="text-lg font-semibold mb-3">CUSTOMER INFORMATION</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p>
                <span className="font-medium">Full Name:</span>
              </p>
              <p className="ml-4">{formData.name}</p>
            </div>
            <div>
              <p>
                <span className="font-medium">Phone Number:</span>
              </p>
              <p className="ml-4">{formData.phone}</p>
            </div>
            <div className="col-span-2">
              <p>
                <span className="font-medium">Email Address:</span>
              </p>
              <p className="ml-4">{formData.email}</p>
            </div>
          </div>
        </div>

        <div className="border-b pb-4">
          <h2 className="text-lg font-semibold mb-3">SERVICE DETAILS</h2>
          <div className="text-sm space-y-2">
            <p>
              <span className="font-medium">Service Required:</span> {formData.service}
            </p>
            <p>
              <span className="font-medium">Preferred Date:</span> {new Date(formData.date).toLocaleDateString()}
            </p>
            <p>
              <span className="font-medium">Preferred Time:</span> {formData.preferredTime}
            </p>
          </div>
        </div>

        <div className="border-b pb-4">
          <h2 className="text-lg font-semibold mb-3">SERVICE ADDRESS</h2>
          <p className="text-sm whitespace-pre-line">{formData.address}</p>
        </div>

        {formData.description && (
          <div className="border-b pb-4">
            <h2 className="text-lg font-semibold mb-3">ADDITIONAL DETAILS</h2>
            <p className="text-sm whitespace-pre-line">{formData.description}</p>
          </div>
        )}

        <div className="text-center pt-4">
          <p className="text-sm text-gray-600 mb-4">
            Thank you for choosing our services. We will contact you shortly to confirm your appointment.
          </p>
          <div className="flex justify-center gap-4">
            <Button onClick={() => window.print()} variant="outline">
              Print Form
            </Button>
            <Button onClick={() => router.push("/")}>Back to Home</Button>
          </div>
        </div>
      </div>
    </div>
  )

  const getStepDescription = () => {
    if (isFromHomeServices) {
      if (currentStep === 1) return "Fill in your booking details"
      if (currentStep === 2) return "Review and confirm your booking"
      if (currentStep === 3) return "Your booking has been confirmed"
    } else {
      if (currentStep === 1) return "Choose your service type"
      if (currentStep === 2) return "Fill in your booking details"
      if (currentStep === 3) return "Review and confirm your booking"
      if (currentStep === 4) return "Your booking has been confirmed"
    }
    return ""
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {(isFromHomeServices ? currentStep < 3 : currentStep < 4) && (
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </div>
        )}

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Book Service & Installation</h1>
          <p className="text-lg text-muted-foreground">{getStepDescription()}</p>
        </div>

        {(isFromHomeServices ? currentStep < 3 : currentStep < 4) && <StepIndicator />}

        {!isFromHomeServices && currentStep === 1 && renderStep1()}
        {((!isFromHomeServices && currentStep === 2) || (isFromHomeServices && currentStep === 1)) && renderStep2()}
        {((!isFromHomeServices && currentStep === 3) || (isFromHomeServices && currentStep === 2)) && renderStep3()}
        {((!isFromHomeServices && currentStep === 4) || (isFromHomeServices && currentStep === 3)) && renderStep4()}
      </div>
    </div>
  )
}
