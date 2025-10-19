"use client"

import { useState } from "react"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, Video, FileText, MessageSquare, CalendarClock, Star } from "lucide-react"
import { toast } from "sonner"

// Mock data for interviews
const upcomingInterviews = [
  {
    id: 1,
    position: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    companyLogo: "https://api.dicebear.com/7.x/shapes/svg?seed=techcorp",
    date: "2024-01-26",
    time: "2:00 PM",
    duration: "60 min",
    type: "Technical Interview",
    location: "Video Call",
    meetingLink: "https://meet.example.com/abc123",
    interviewer: "John Smith",
    status: "Confirmed",
  },
  {
    id: 2,
    position: "Full Stack Engineer",
    company: "StartupXYZ",
    companyLogo: "https://api.dicebear.com/7.x/shapes/svg?seed=startupxyz",
    date: "2024-01-27",
    time: "10:00 AM",
    duration: "45 min",
    type: "Initial Screening",
    location: "Video Call",
    meetingLink: "https://meet.example.com/xyz789",
    interviewer: "Sarah Johnson",
    status: "Confirmed",
  },
]

const pastInterviews = [
  {
    id: 3,
    position: "React Developer",
    company: "Digital Solutions",
    companyLogo: "https://api.dicebear.com/7.x/shapes/svg?seed=digital",
    date: "2024-01-20",
    time: "3:00 PM",
    duration: "60 min",
    type: "Technical Interview",
    location: "Video Call",
    interviewer: "Mike Chen",
    status: "Completed",
    outcome: "Moved to next round",
  },
]

export default function JobSeekerInterviewsPage() {
  const [feedback, setFeedback] = useState("")
  const [rating, setRating] = useState("")

  const handleReschedule = (interviewId: number) => {
    toast.success("Reschedule request sent to recruiter")
  }

  const handleSubmitFeedback = () => {
    toast.success("Feedback submitted successfully!")
    setFeedback("")
    setRating("")
  }

  return (
    <SidebarInset>
      <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>Interviews</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <div className="flex flex-1 flex-col gap-6 p-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-balance">My Interviews</h1>
          <p className="text-muted-foreground mt-1">Manage your interview schedule and preparation</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="text-sm font-medium text-muted-foreground mb-2">Upcoming Interviews</div>
              <div className="text-2xl font-bold">{upcomingInterviews.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-sm font-medium text-muted-foreground mb-2">This Week</div>
              <div className="text-2xl font-bold">2</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-sm font-medium text-muted-foreground mb-2">Completed</div>
              <div className="text-2xl font-bold">{pastInterviews.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="upcoming">
          <TabsList>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="past">Past Interviews</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="mt-6">
            <div className="space-y-4">
              {upcomingInterviews.map((interview) => (
                <Card key={interview.id} className="border-primary/50">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted shrink-0">
                        <img
                          src={interview.companyLogo || "/placeholder.svg"}
                          alt={interview.company}
                          className="h-8 w-8 rounded"
                        />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{interview.position}</h3>
                            <p className="text-sm text-muted-foreground">{interview.company}</p>
                          </div>
                          <Badge variant="default">{interview.status}</Badge>
                        </div>

                        <div className="grid gap-2 sm:grid-cols-2 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            {interview.date}
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            {interview.time} ({interview.duration})
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Video className="h-4 w-4" />
                            {interview.location}
                          </div>
                          <Badge variant="outline" className="w-fit">
                            {interview.type}
                          </Badge>
                        </div>

                        <div className="rounded-lg bg-muted p-3">
                          <p className="text-sm">
                            <span className="font-medium">Interviewer:</span> {interview.interviewer}
                          </p>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button size="sm">
                            <Video className="mr-2 h-4 w-4" />
                            Join Interview
                          </Button>
                          <Button variant="outline" size="sm">
                            <FileText className="mr-2 h-4 w-4" />
                            Preparation Guide
                          </Button>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <CalendarClock className="mr-2 h-4 w-4" />
                                Reschedule
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Request Reschedule</DialogTitle>
                                <DialogDescription>
                                  Send a reschedule request to the recruiter with your preferred times
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                  <Label>Reason for Rescheduling</Label>
                                  <Textarea placeholder="Please explain why you need to reschedule..." rows={4} />
                                </div>
                                <div className="space-y-2">
                                  <Label>Preferred Alternative Dates</Label>
                                  <Textarea placeholder="e.g., Jan 28 at 2 PM or Jan 29 at 10 AM" rows={3} />
                                </div>
                                <Button onClick={() => handleReschedule(interview.id)} className="w-full">
                                  Send Reschedule Request
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="outline" size="sm">
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Message
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="past" className="mt-6">
            <div className="space-y-4">
              {pastInterviews.map((interview) => (
                <Card key={interview.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted shrink-0">
                        <img
                          src={interview.companyLogo || "/placeholder.svg"}
                          alt={interview.company}
                          className="h-8 w-8 rounded"
                        />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{interview.position}</h3>
                            <p className="text-sm text-muted-foreground">{interview.company}</p>
                          </div>
                          <Badge variant="outline">{interview.status}</Badge>
                        </div>

                        <div className="grid gap-2 sm:grid-cols-2 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            {interview.date}
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            {interview.time} ({interview.duration})
                          </div>
                          <Badge variant="outline" className="w-fit">
                            {interview.type}
                          </Badge>
                        </div>

                        {interview.outcome && (
                          <div className="rounded-lg bg-success/10 border border-success/20 p-3">
                            <p className="text-sm font-medium text-success">Outcome: {interview.outcome}</p>
                          </div>
                        )}

                        <div className="flex gap-2 pt-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Star className="mr-2 h-4 w-4" />
                                Leave Feedback
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Interview Feedback</DialogTitle>
                                <DialogDescription>
                                  Share your experience to help improve the interview process
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                  <Label>Overall Experience</Label>
                                  <Select value={rating} onValueChange={setRating}>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select rating" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="5">Excellent</SelectItem>
                                      <SelectItem value="4">Good</SelectItem>
                                      <SelectItem value="3">Average</SelectItem>
                                      <SelectItem value="2">Below Average</SelectItem>
                                      <SelectItem value="1">Poor</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div className="space-y-2">
                                  <Label>Your Feedback</Label>
                                  <Textarea
                                    placeholder="Share your thoughts about the interview process..."
                                    rows={5}
                                    value={feedback}
                                    onChange={(e) => setFeedback(e.target.value)}
                                  />
                                </div>
                                <Button onClick={handleSubmitFeedback} className="w-full">
                                  Submit Feedback
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </SidebarInset>
  )
}
