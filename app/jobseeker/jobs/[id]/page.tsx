"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbLink } from "@/components/ui/breadcrumb"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { MapPin, DollarSign, Clock, Briefcase, Building, Users, CheckCircle2, Upload, Sparkles } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

// Mock job data
const mockJob = {
  id: 1,
  title: "Senior Frontend Developer",
  company: "TechCorp Inc.",
  location: "San Francisco, CA",
  type: "Full-time",
  salary: "$120k - $160k",
  matchScore: 95,
  postedDate: "2 days ago",
  logo: "https://api.dicebear.com/7.x/shapes/svg?seed=techcorp",
  description: `We're looking for an experienced frontend developer to join our growing team. You'll be working on cutting-edge web applications using React, TypeScript, and Next.js.`,
  responsibilities: [
    "Build and maintain high-quality web applications",
    "Collaborate with designers and backend developers",
    "Write clean, maintainable, and well-tested code",
    "Participate in code reviews and technical discussions",
    "Mentor junior developers",
  ],
  requirements: [
    "5+ years of experience with React and TypeScript",
    "Strong understanding of modern web technologies",
    "Experience with Next.js and server-side rendering",
    "Excellent problem-solving skills",
    "Strong communication and teamwork abilities",
  ],
  benefits: [
    "Competitive salary and equity",
    "Health, dental, and vision insurance",
    "401(k) matching",
    "Flexible work hours and remote options",
    "Professional development budget",
  ],
  applicants: 24,
  openings: 2,
}

export default function JobDetailPage() {
  const router = useRouter()
  const [isApplying, setIsApplying] = useState(false)
  const [coverLetter, setCoverLetter] = useState("")
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [useExistingResume, setUseExistingResume] = useState(true)

  const handleApply = async () => {
    setIsApplying(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsApplying(false)
    toast.success("Application submitted successfully!")
    router.push("/jobseeker/applications")
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0])
      setUseExistingResume(false)
    }
  }

  return (
    <SidebarInset>
      <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/jobseeker/jobs">Find Jobs</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbPage>{mockJob.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <div className="flex flex-1 flex-col gap-6 p-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-muted shrink-0">
                    <img src={mockJob.logo || "/placeholder.svg"} alt={mockJob.company} className="h-12 w-12 rounded" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h1 className="text-3xl font-bold text-balance">{mockJob.title}</h1>
                        <p className="text-lg text-muted-foreground mt-1">{mockJob.company}</p>
                      </div>
                      <Badge variant="default" className="text-lg px-3 py-1">
                        <Sparkles className="mr-1 h-4 w-4" />
                        {mockJob.matchScore}% Match
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {mockJob.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {mockJob.salary}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {mockJob.postedDate}
                      </div>
                      <Badge variant="outline">{mockJob.type}</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle>About the Role</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">{mockJob.description}</p>

                <div>
                  <h3 className="font-semibold mb-3">Responsibilities</h3>
                  <ul className="space-y-2">
                    {mockJob.responsibilities.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Requirements</h3>
                  <ul className="space-y-2">
                    {mockJob.requirements.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Benefits</h3>
                  <ul className="space-y-2">
                    {mockJob.benefits.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Apply for this Position</CardTitle>
                <CardDescription>Submit your application with one click</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full" size="lg">
                      Apply Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Apply for {mockJob.title}</DialogTitle>
                      <DialogDescription>Complete your application to {mockJob.company}</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-6 py-4">
                      {/* Resume Section */}
                      <div className="space-y-3">
                        <Label>Resume / CV</Label>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              id="existing-resume"
                              checked={useExistingResume}
                              onChange={() => setUseExistingResume(true)}
                              className="h-4 w-4"
                            />
                            <Label htmlFor="existing-resume" className="font-normal cursor-pointer">
                              Use my existing resume (resume.pdf)
                            </Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              id="new-resume"
                              checked={!useExistingResume}
                              onChange={() => setUseExistingResume(false)}
                              className="h-4 w-4"
                            />
                            <Label htmlFor="new-resume" className="font-normal cursor-pointer">
                              Upload a different resume
                            </Label>
                          </div>
                          {!useExistingResume && (
                            <div className="border-2 border-dashed rounded-lg p-6 text-center">
                              <Input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileChange}
                                className="hidden"
                                id="resume-upload"
                              />
                              <Label htmlFor="resume-upload" className="cursor-pointer">
                                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                                <p className="text-sm font-medium">Click to upload resume</p>
                                <p className="text-xs text-muted-foreground mt-1">PDF, DOC, or DOCX (max 5MB)</p>
                                {resumeFile && <p className="text-sm text-primary mt-2">Selected: {resumeFile.name}</p>}
                              </Label>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Cover Letter */}
                      <div className="space-y-2">
                        <Label htmlFor="cover-letter">Cover Letter (Optional)</Label>
                        <Textarea
                          id="cover-letter"
                          placeholder="Tell us why you're a great fit for this role..."
                          rows={8}
                          value={coverLetter}
                          onChange={(e) => setCoverLetter(e.target.value)}
                        />
                      </div>

                      {/* AI Insights */}
                      <Card className="bg-primary/5 border-primary/20">
                        <CardContent className="pt-4">
                          <div className="flex items-start gap-3">
                            <Sparkles className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <div className="space-y-2">
                              <p className="text-sm font-medium">AI Application Tips</p>
                              <ul className="text-sm text-muted-foreground space-y-1">
                                <li>• Your skills match 95% of the requirements</li>
                                <li>• Consider highlighting your Next.js experience</li>
                                <li>• Mention your leadership skills in the cover letter</li>
                              </ul>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Button onClick={handleApply} disabled={isApplying} className="w-full" size="lg">
                        {isApplying ? "Submitting..." : "Submit Application"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            {/* Job Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Job Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    Applicants
                  </div>
                  <span className="font-semibold">{mockJob.applicants}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Briefcase className="h-4 w-4" />
                    Openings
                  </div>
                  <span className="font-semibold">{mockJob.openings}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building className="h-4 w-4" />
                    Company Size
                  </div>
                  <span className="font-semibold">500-1000</span>
                </div>
              </CardContent>
            </Card>

            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle>About {mockJob.company}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  TechCorp Inc. is a leading technology company focused on building innovative solutions for modern
                  businesses. We're committed to creating a diverse and inclusive workplace.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SidebarInset>
  )
}
