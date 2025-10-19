"use client"

import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, Video, Plus, MessageSquare } from "lucide-react"

// Mock data for interviews
const upcomingInterviews = [
  {
    id: 1,
    candidate: "Alex Thompson",
    candidateAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex",
    position: "Product Manager",
    date: "2024-01-25",
    time: "2:00 PM",
    duration: "60 min",
    type: "Technical Interview",
    location: "Video Call",
    status: "Confirmed",
  },
  {
    id: 2,
    candidate: "Jessica Lee",
    candidateAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jessica",
    position: "Data Scientist",
    date: "2024-01-26",
    time: "10:00 AM",
    duration: "45 min",
    type: "Initial Screening",
    location: "Video Call",
    status: "Confirmed",
  },
  {
    id: 3,
    candidate: "Robert Martinez",
    candidateAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=robert",
    position: "DevOps Engineer",
    date: "2024-01-26",
    time: "3:00 PM",
    duration: "90 min",
    type: "Final Round",
    location: "Office - Room 301",
    status: "Pending",
  },
]

const pastInterviews = [
  {
    id: 4,
    candidate: "Sarah Johnson",
    candidateAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    position: "Senior Frontend Developer",
    date: "2024-01-20",
    time: "2:00 PM",
    duration: "60 min",
    type: "Technical Interview",
    location: "Video Call",
    status: "Completed",
    feedback: "Strong technical skills, good communication",
  },
  {
    id: 5,
    candidate: "Michael Chen",
    candidateAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
    position: "Full Stack Engineer",
    date: "2024-01-19",
    time: "11:00 AM",
    duration: "45 min",
    type: "Initial Screening",
    location: "Video Call",
    status: "Completed",
    feedback: "Excellent problem-solving abilities",
  },
]

export default function RecruiterInterviewsPage() {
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Interviews</h1>
            <p className="text-muted-foreground mt-1">Manage your interview schedule</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Schedule Interview
          </Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Upcoming This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Completed This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Confirmation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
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
                <Card key={interview.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={interview.candidateAvatar || "/placeholder.svg"} alt={interview.candidate} />
                        <AvatarFallback>{interview.candidate.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{interview.candidate}</h3>
                            <p className="text-sm text-muted-foreground">{interview.position}</p>
                          </div>
                          <Badge variant={interview.status === "Confirmed" ? "default" : "secondary"}>
                            {interview.status}
                          </Badge>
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

                        <div className="flex gap-2 pt-2">
                          <Button size="sm">Join Interview</Button>
                          <Button variant="outline" size="sm">
                            Reschedule
                          </Button>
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
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={interview.candidateAvatar || "/placeholder.svg"} alt={interview.candidate} />
                        <AvatarFallback>{interview.candidate.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{interview.candidate}</h3>
                            <p className="text-sm text-muted-foreground">{interview.position}</p>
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

                        {interview.feedback && (
                          <div className="rounded-lg bg-muted p-3">
                            <p className="text-sm font-medium mb-1">Feedback</p>
                            <p className="text-sm text-muted-foreground">{interview.feedback}</p>
                          </div>
                        )}

                        <div className="flex gap-2 pt-2">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                          <Button variant="outline" size="sm">
                            Edit Feedback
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
