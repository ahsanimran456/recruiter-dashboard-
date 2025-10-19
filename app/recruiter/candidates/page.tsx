"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FileText, Calendar, Mail, Phone, MapPin, CheckCircle2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Mock data for jobs
const mockJobs = [
  { id: 1, title: "Senior Frontend Developer", applicants: 24 },
  { id: 2, title: "Full Stack Engineer", applicants: 18 },
  { id: 3, title: "UX Designer", applicants: 32 },
  { id: 4, title: "Backend Developer", applicants: 15 },
  { id: 5, title: "Product Manager", applicants: 28 },
]

// Mock data for candidates by job
const mockCandidatesByJob: Record<number, any[]> = {
  1: [
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
      aiRating: 92,
      appliedDate: "2024-01-20",
      experience: "8 years",
      skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
      resumeUrl: "#",
      interviewScheduled: false,
    },
    {
      id: 2,
      name: "Michael Chen",
      email: "m.chen@email.com",
      phone: "+1 (555) 234-5678",
      location: "New York, NY",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
      aiRating: 88,
      appliedDate: "2024-01-19",
      experience: "6 years",
      skills: ["React", "Vue.js", "JavaScript", "CSS"],
      resumeUrl: "#",
      interviewScheduled: true,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      email: "emily.r@email.com",
      phone: "+1 (555) 345-6789",
      location: "Austin, TX",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily",
      aiRating: 85,
      appliedDate: "2024-01-18",
      experience: "5 years",
      skills: ["React", "Angular", "TypeScript", "SASS"],
      resumeUrl: "#",
      interviewScheduled: false,
    },
  ],
  2: [
    {
      id: 4,
      name: "David Kim",
      email: "david.k@email.com",
      phone: "+1 (555) 456-7890",
      location: "Seattle, WA",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
      aiRating: 90,
      appliedDate: "2024-01-17",
      experience: "7 years",
      skills: ["Node.js", "React", "PostgreSQL", "AWS"],
      resumeUrl: "#",
      interviewScheduled: false,
    },
  ],
}

export default function RecruiterCandidatesPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const jobIdParam = searchParams.get("job")

  const [selectedJobId, setSelectedJobId] = useState<string>(jobIdParam || "1")
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false)
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null)
  const [candidates, setCandidates] = useState(mockCandidatesByJob)

  const currentCandidates = candidates[Number.parseInt(selectedJobId)] || []
  const selectedJob = mockJobs.find((job) => job.id === Number.parseInt(selectedJobId))

  const handleScheduleInterview = (candidate: any) => {
    setSelectedCandidate(candidate)
    setScheduleDialogOpen(true)
  }

  const handleConfirmSchedule = () => {
    if (selectedCandidate) {
      // Update candidate interview status
      const updatedCandidates = { ...candidates }
      const jobCandidates = updatedCandidates[Number.parseInt(selectedJobId)]
      const candidateIndex = jobCandidates.findIndex((c) => c.id === selectedCandidate.id)
      if (candidateIndex !== -1) {
        jobCandidates[candidateIndex].interviewScheduled = true
        setCandidates(updatedCandidates)
      }

      toast({
        title: "Interview Scheduled!",
        description: `Interview scheduled with ${selectedCandidate.name}. Invitation email sent.`,
      })
      setScheduleDialogOpen(false)
      setSelectedCandidate(null)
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
              <BreadcrumbPage>Candidates</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <div className="flex flex-1 flex-col gap-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Candidates</h1>
            <p className="text-muted-foreground mt-1">Review applicants and schedule interviews</p>
          </div>
        </div>

        {/* Job Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Select Job Position</CardTitle>
            <CardDescription>Choose a job to view all applicants</CardDescription>
          </CardHeader>
          <CardContent>
            <Select value={selectedJobId} onValueChange={setSelectedJobId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a job" />
              </SelectTrigger>
              <SelectContent>
                {mockJobs.map((job) => (
                  <SelectItem key={job.id} value={job.id.toString()}>
                    <div className="flex items-center justify-between w-full">
                      <span>{job.title}</span>
                      <Badge variant="secondary" className="ml-2">
                        {job.applicants} applicants
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Candidates List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">
              Applicants for {selectedJob?.title} ({currentCandidates.length})
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {currentCandidates.map((candidate) => (
              <Card key={candidate.id} className="hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={candidate.avatar || "/placeholder.svg"} alt={candidate.name} />
                      <AvatarFallback>{candidate.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl">{candidate.name}</CardTitle>
                          <CardDescription className="mt-1">{candidate.experience} experience</CardDescription>
                        </div>
                        <Badge variant={candidate.aiRating >= 90 ? "default" : "secondary"} className="text-sm">
                          AI: {candidate.aiRating}%
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      {candidate.email}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      {candidate.phone}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {candidate.location}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      Applied {candidate.appliedDate}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.map((skill: string) => (
                        <Badge key={skill} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {candidate.interviewScheduled && (
                    <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                      <CheckCircle2 className="h-4 w-4" />
                      Interview Scheduled
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    <Button
                      className="flex-1 bg-transparent"
                      size="sm"
                      variant="outline"
                      onClick={() => router.push(`/recruiter/candidates/${candidate.id}`)}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      View Resume
                    </Button>
                    <Button
                      className="flex-1"
                      size="sm"
                      onClick={() => handleScheduleInterview(candidate)}
                      disabled={candidate.interviewScheduled}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {candidate.interviewScheduled ? "Scheduled" : "Schedule"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Schedule Interview Dialog */}
      <Dialog open={scheduleDialogOpen} onOpenChange={setScheduleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule Interview</DialogTitle>
            <DialogDescription>Set up an interview with {selectedCandidate?.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="interview-date">Interview Date</Label>
              <Input id="interview-date" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="interview-time">Interview Time</Label>
              <Input id="interview-time" type="time" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="interview-mode">Interview Mode</Label>
              <Select defaultValue="online">
                <SelectTrigger id="interview-mode">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="online">Online (Video Call)</SelectItem>
                  <SelectItem value="onsite">On-site</SelectItem>
                  <SelectItem value="phone">Phone Call</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="interview-notes">Additional Notes</Label>
              <Textarea id="interview-notes" placeholder="Add any special instructions or notes..." rows={3} />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setScheduleDialogOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleConfirmSchedule} className="flex-1">
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Confirm Schedule
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </SidebarInset>
  )
}
