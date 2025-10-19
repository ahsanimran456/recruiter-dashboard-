"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Calendar,
  Sparkles,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  Send,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Dummy candidate data
const candidate = {
  id: "1",
  name: "Sarah Johnson",
  email: "sarah.johnson@email.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
  appliedFor: "Senior Frontend Developer",
  appliedDate: "2024-01-15",
  status: "shortlisted",
  aiScore: 92,
  experience: "5 years",
  education: "BS Computer Science, Stanford University",
  skills: [
    { name: "React", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Next.js", level: 88 },
    { name: "Node.js", level: 85 },
    { name: "GraphQL", level: 80 },
    { name: "AWS", level: 75 },
  ],
  aiInsights: {
    strengths: [
      "Strong technical background with 5+ years of React experience",
      "Excellent problem-solving skills demonstrated in previous projects",
      "Great cultural fit based on communication style",
      "Active open-source contributor",
    ],
    concerns: ["Limited experience with our specific tech stack (Next.js 14)", "May require relocation support"],
    recommendations: [
      "Schedule technical interview to assess Next.js knowledge",
      "Discuss remote work flexibility",
      "Consider for senior role based on leadership experience",
    ],
  },
  resumeAnalysis: {
    overallScore: 92,
    technicalSkills: 95,
    experience: 90,
    education: 88,
    communication: 85,
    keyHighlights: [
      "Led team of 5 developers at previous company",
      "Increased application performance by 40%",
      "Published 3 technical articles on React best practices",
      "Contributed to major open-source projects",
    ],
    missingSkills: ["Docker", "Kubernetes", "CI/CD pipelines"],
  },
  workHistory: [
    {
      company: "Tech Corp",
      position: "Senior Frontend Developer",
      duration: "2021 - Present",
      description: "Led frontend development for enterprise SaaS platform",
    },
    {
      company: "StartupXYZ",
      position: "Frontend Developer",
      duration: "2019 - 2021",
      description: "Built responsive web applications using React and TypeScript",
    },
  ],
}

export default function CandidateDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [status, setStatus] = useState(candidate.status)
  const [isSchedulingInterview, setIsSchedulingInterview] = useState(false)

  const handleStatusChange = (newStatus: string) => {
    setStatus(newStatus)
    // In a real app, this would update the backend
  }

  const handleScheduleInterview = () => {
    setIsSchedulingInterview(false)
    // In a real app, this would send interview invitation
  }

  return (
    <div className="flex-1 space-y-6 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Candidate Profile</h1>
            <p className="text-muted-foreground">Detailed analysis and insights</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download Resume
          </Button>
          <Dialog open={isSchedulingInterview} onOpenChange={setIsSchedulingInterview}>
            <DialogTrigger asChild>
              <Button>
                <Calendar className="mr-2 h-4 w-4" />
                Schedule Interview
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Schedule Interview</DialogTitle>
                <DialogDescription>Set up an interview with {candidate.name}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Interview Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technical">Technical Interview</SelectItem>
                      <SelectItem value="behavioral">Behavioral Interview</SelectItem>
                      <SelectItem value="final">Final Round</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Date & Time</Label>
                  <input
                    type="datetime-local"
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Additional Notes</Label>
                  <Textarea placeholder="Add any notes for the candidate..." />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsSchedulingInterview(false)}>
                  Cancel
                </Button>
                <Button onClick={handleScheduleInterview}>
                  <Send className="mr-2 h-4 w-4" />
                  Send Invitation
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Candidate Info */}
        <div className="space-y-6 lg:col-span-1">
          <Card>
            <CardHeader className="text-center">
              <Avatar className="mx-auto h-24 w-24">
                <AvatarImage src={candidate.avatar || "/placeholder.svg"} alt={candidate.name} />
                <AvatarFallback>{candidate.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle className="mt-4">{candidate.name}</CardTitle>
              <CardDescription>{candidate.appliedFor}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{candidate.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{candidate.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{candidate.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Applied {candidate.appliedDate}</span>
              </div>
            </CardContent>
          </Card>

          {/* AI Score Card */}
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <CardTitle>AI Match Score</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary">{candidate.aiScore}%</div>
                <p className="mt-2 text-sm text-muted-foreground">Excellent match for this position</p>
              </div>
              <div className="mt-6 space-y-3">
                <div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>Technical Skills</span>
                    <span className="font-medium">{candidate.resumeAnalysis.technicalSkills}%</span>
                  </div>
                  <Progress value={candidate.resumeAnalysis.technicalSkills} className="h-2" />
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>Experience</span>
                    <span className="font-medium">{candidate.resumeAnalysis.experience}%</span>
                  </div>
                  <Progress value={candidate.resumeAnalysis.experience} className="h-2" />
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>Education</span>
                    <span className="font-medium">{candidate.resumeAnalysis.education}%</span>
                  </div>
                  <Progress value={candidate.resumeAnalysis.education} className="h-2" />
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>Communication</span>
                    <span className="font-medium">{candidate.resumeAnalysis.communication}%</span>
                  </div>
                  <Progress value={candidate.resumeAnalysis.communication} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Status Card */}
          <Card>
            <CardHeader>
              <CardTitle>Application Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select value={status} onValueChange={handleStatusChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-warning" />
                      Pending Review
                    </div>
                  </SelectItem>
                  <SelectItem value="shortlisted">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      Shortlisted
                    </div>
                  </SelectItem>
                  <SelectItem value="interview">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-accent" />
                      Interview Scheduled
                    </div>
                  </SelectItem>
                  <SelectItem value="rejected">
                    <div className="flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-destructive" />
                      Rejected
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Detailed Info */}
        <div className="space-y-6 lg:col-span-2">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="experience">Experience</TabsTrigger>
              <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Resume Highlights</CardTitle>
                  <CardDescription>Key achievements and qualifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {candidate.resumeAnalysis.keyHighlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-success" />
                        <span className="text-sm">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Education</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-3">
                    <GraduationCap className="mt-1 h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{candidate.education}</p>
                      <p className="text-sm text-muted-foreground">2015 - 2019</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="skills" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Technical Skills</CardTitle>
                  <CardDescription>Proficiency levels based on resume analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {candidate.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Skills Gap Analysis</CardTitle>
                  <CardDescription>Skills that could be developed</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {candidate.resumeAnalysis.missingSkills.map((skill) => (
                      <Badge key={skill} variant="outline" className="border-warning text-warning">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    These skills are not mentioned in the resume but are relevant to the position
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="experience" className="space-y-6">
              {candidate.workHistory.map((job, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{job.position}</CardTitle>
                        <CardDescription>{job.company}</CardDescription>
                      </div>
                      <Badge variant="secondary">{job.duration}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{job.description}</p>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="ai-insights" className="space-y-6">
              <Card className="border-success/20 bg-gradient-to-br from-success/5 to-success/10">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                    <CardTitle>Strengths</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {candidate.aiInsights.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-success" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-warning/20 bg-gradient-to-br from-warning/5 to-warning/10">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-warning" />
                    <CardTitle>Considerations</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {candidate.aiInsights.concerns.map((concern, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-warning" />
                        {concern}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <CardTitle>AI Recommendations</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {candidate.aiInsights.recommendations.map((recommendation, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                        {recommendation}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
