"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { SVGData } from "../types/SVGData"
import { ChevronRight, ChevronLeft, Save } from "lucide-react"

export function FormWithSectors() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    description: "",
    category: "",
    budget: "",
  })

  const [currentStep, setCurrentStep] = useState(1)
  const [svgs, setSVGs] = useState<SVGData[]>([])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSVGsChange = (updatedSVGs: SVGData[]) => {
    setSVGs(updatedSVGs)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Combine form data with SVGs
    const completeData = {
      ...formData,
      sectors: svgs,
    }

    console.log("Form submitted with data:", completeData)
    // Here you would typically send the data to your backend
    alert("Form submitted successfully!")
  }

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 3))
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1))

  return (
    <div className="container mx-auto py-10 px-4">
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl">Project Submission Form</CardTitle>
          <CardDescription>
            Fill out the details below to submit your project. Don't forget to add your sector SVGs.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit}>
            <Tabs value={`step-${currentStep}`} className="w-full">
              <TabsList className="grid grid-cols-3 mb-8">
                <TabsTrigger
                  value="step-1"
                  onClick={() => setCurrentStep(1)}
                  className={
                    currentStep >= 1 ? "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" : ""
                  }
                >
                  Basic Information
                </TabsTrigger>
                <TabsTrigger
                  value="step-2"
                  onClick={() => setCurrentStep(2)}
                  className={
                    currentStep >= 2 ? "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" : ""
                  }
                >
                  Project Details
                </TabsTrigger>
                <TabsTrigger
                  value="step-3"
                  onClick={() => setCurrentStep(3)}
                  className={
                    currentStep >= 3 ? "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" : ""
                  }
                >
                  Sectors
                </TabsTrigger>
              </TabsList>

              <TabsContent value="step-1" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Your Company Ltd."
                  />
                </div>
              </TabsContent>

              <TabsContent value="step-2" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="description">Project Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe your project in detail..."
                    className="min-h-[150px]"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Project Category</Label>
                    <Select value={formData.category} onValueChange={(value) => handleSelectChange("category", value)}>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="web">Web Development</SelectItem>
                        <SelectItem value="mobile">Mobile App</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget Range</Label>
                    <Select value={formData.budget} onValueChange={(value) => handleSelectChange("budget", value)}>
                      <SelectTrigger id="budget">
                        <SelectValue placeholder="Select budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">$1,000 - $5,000</SelectItem>
                        <SelectItem value="medium">$5,000 - $10,000</SelectItem>
                        <SelectItem value="large">$10,000 - $50,000</SelectItem>
                        <SelectItem value="enterprise">$50,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="step-3">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Project Sectors</h3>
                    <p className="text-muted-foreground mb-4">
                      Upload SVG icons representing the sectors your project covers. You can drag and drop SVG files or
                      click to upload.
                    </p>
                  </div>

                  <div className="bg-card/50 rounded-xl p-4">
                    <SVGSelectorSection onSVGsChange={handleSVGsChange} />
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-between mt-8">
              {currentStep > 1 ? (
                <Button type="button" variant="outline" onClick={prevStep}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Previous
                </Button>
              ) : (
                <div></div>
              )}

              {currentStep < 3 ? (
                <Button type="button" onClick={nextStep}>
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button type="submit">
                  <Save className="mr-2 h-4 w-4" /> Submit Project
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

// This component wraps the SVGGallery to make it work within the form context
function SVGSelectorSection({ onSVGsChange }: { onSVGsChange: (svgs: SVGData[]) => void }) {
  const [svgs, setSVGs] = useState<SVGData[]>([])

  // Update parent form when SVGs change
  const handleSVGsUpdate = (updatedSVGs: SVGData[]) => {
    setSVGs(updatedSVGs)
    onSVGsChange(updatedSVGs)
  }

  return (
    <div className="w-full">
      <SVGGalleryAdapter onSVGsChange={handleSVGsUpdate} />
    </div>
  )
}

// Adapter component to make the existing SVGGallery work with the form
function SVGGalleryAdapter({ onSVGsChange }: { onSVGsChange: (svgs: SVGData[]) => void }) {
  const [svgs, setSVGs] = useState<SVGData[]>([])

  const handleAddSVG = (newSVG: Omit<SVGData, "id">) => {
    const svgWithId: SVGData = {
      ...newSVG,
      id: Date.now().toString(),
    }
    const updatedSVGs = [...svgs, svgWithId]
    setSVGs(updatedSVGs)
    onSVGsChange(updatedSVGs)
  }

  const handleDeleteSVG = (id: string) => {
    const updatedSVGs = svgs.filter((svg) => svg.id !== id)
    setSVGs(updatedSVGs)
    onSVGsChange(updatedSVGs)
  }

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {svgs.map((svg) => (
          <div key={svg.id} className="relative group">
            <div className="w-full h-[150px] border rounded-lg overflow-hidden flex items-center justify-center p-4">
              <div dangerouslySetInnerHTML={{ __html: svg.svgContent }} className="w-full h-full" />
            </div>
            <Button
              variant="destructive"
              size="icon"
              className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => handleDeleteSVG(svg.id)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </Button>
            <p className="text-xs text-center mt-1 truncate">{svg.name}</p>
          </div>
        ))}

        <SVGUploadBox onAddSVG={handleAddSVG} />
      </div>
    </div>
  )
}

// Simplified SVG upload component for the form
function SVGUploadBox({ onAddSVG }: { onAddSVG: (svg: Omit<SVGData, "id">) => void }) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processSVGFile(e.dataTransfer.files[0])
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processSVGFile(e.target.files[0])
    }
  }

  const processSVGFile = (file: File) => {
    if (file.type !== "image/svg+xml") {
      alert("Please upload a valid SVG file.")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      if (e.target?.result) {
        const svgContent = e.target.result as string
        onAddSVG({
          name: file.name.replace(".svg", ""),
          svgContent,
        })
      }
    }
    reader.readAsText(file)
  }

  return (
    <div
      className={`w-full h-[150px] border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all
        ${isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/30 hover:border-primary/50 hover:bg-muted/50"}
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => document.getElementById("svg-upload")?.click()}
    >
      <input id="svg-upload" type="file" accept=".svg" className="hidden" onChange={handleFileInputChange} />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8 text-muted-foreground mb-2"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="17 8 12 3 7 8"></polyline>
        <line x1="12" x2="12" y1="3" y2="15"></line>
      </svg>
      <p className="text-sm text-muted-foreground">{isDragging ? "Drop SVG here" : "Upload SVG"}</p>
    </div>
  )
}
