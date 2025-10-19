"use client"

import { useRouter } from "next/navigation"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FileText, Calendar, TrendingUp, Target, MapPin, DollarSign, Clock, ArrowRight } from "lucide-react"
import { toast } from "sonner"

// Mock data for job seeker dashboard
const stats = [
  { label: "Applications Sent", value: "24", change: "+3 this week", icon: FileText, color: "text-primary" },
  { label: "Interviews Scheduled", value: "5", change: "2 upcoming", icon: Calendar, color: "text-accent" },
  { label: "Profile Views", value: "142", change: "+28 this week", icon: TrendingUp, color: "text-success" },
  { label: "Profile Strength", value: "85%", change: "Complete profile", icon: Target, color: "text-warning" },
]

const recommendedJobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120k - $160k",
    matchScore: 95,
    postedDate: "2 days ago",
    logo: "https://api.dicebear.com/7.x/shapes/svg?seed=techcorp",
  },
  {
    id: 2,
    title: "Full Stack Engineer",
    company: "StartupXYZ",
    location: "Remote",
    type: "Full-time",
    salary: "$100k - $140k",
    matchScore: 92,
    postedDate: "3 days ago",
    logo: "https://api.dicebear.com/7.x/shapes/svg?seed=startupxyz",
  },
  {
    id: 3,
    title: "React Developer",
    company: "Digital Solutions",
    location: "New York, NY",
    type: "Contract",
    salary: "$90k - $120k",
    matchScore: 88,
    postedDate: "5 days ago",
    logo: "https://api.dicebear.com/7.x/shapes/svg?seed=digital",
  },
]

const recentApplications = [
  {
    id: 1,
    position: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    status: "Under Review",
    appliedDate: "3 days ago",
    statusColor: "default" as const,
  },
  {
    id: 2,
    position: "UX Engineer",
    company: "DesignHub",
    status: "Interview Scheduled",
    appliedDate: "5 days ago",
    statusColor: "default" as const,
  },
  {
    id: 3,
    position: "Frontend Developer",
    company: "WebWorks",
    status: "Rejected",
    appliedDate: "1 week ago",
    statusColor: "destructive" as const,
  },
]

const upcomingInterviews = [
  {
    id: 1,
    position: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    date: "Tomorrow",
    time: "2:00 PM",
    type: "Technical Interview",
  },
  {
    id: 2,
    position: "Full Stack Engineer",
    company: "StartupXYZ",
    date: "Friday",
    time: "10:00 AM",
    type: "Initial Screening",
  },
]

export default function JobSeekerDashboard() {
  const router = useRouter()

  const handleQuickApply = (jobId: number, jobTitle: string) => {
    toast.success(`Applied to ${jobTitle}!`)
    // Simulate application submission
    setTimeout(() => {
      router.push("/jobseeker/applications")
    }, 1000)
  }

  return (
    <SidebarInset>
      <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>Dashboard</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <div className="flex flex-1 flex-col gap-6 p-6">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Welcome back!</h1>
            <p className="text-muted-foreground mt-1">{"Here's your job search progress and recommendations"}</p>
          </div>
          <Button className="gap-2">
            <FileText className="h-4 w-4" />
            Update Resume
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recommended Jobs */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recommended Jobs</CardTitle>
                <CardDescription>AI-matched positions based on your profile</CardDescription>
              </div>
              <Button variant="ghost" className="gap-2" onClick={() => router.push("/jobseeker/jobs")}>
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendedJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex items-start gap-4 rounded-lg border p-4 hover:bg-accent/50 transition-colors"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                    <img src={job.logo || "/placeholder.svg"} alt={job.company} className="h-8 w-8 rounded" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{job.title}</h3>
                        <p className="text-sm text-muted-foreground">{job.company}</p>
                      </div>
                      <Badge variant={job.matchScore >= 90 ? "default" : "secondary"} className="ml-2">
                        {job.matchScore}% Match
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {job.salary}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {job.postedDate}
                      </div>
                      <Badge variant="outline">{job.type}</Badge>
                    </div>
                  </div>
                  <Button onClick={() => handleQuickApply(job.id, job.title)}>Apply</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Applications */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Applications</CardTitle>
              <CardDescription>Track your application status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentApplications.map((application) => (
                  <div key={application.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex-1">
                      <div className="font-medium">{application.position}</div>
                      <div className="text-sm text-muted-foreground mt-1">{application.company}</div>
                      <div className="text-xs text-muted-foreground mt-1">{application.appliedDate}</div>
                    </div>
                    <Badge variant={application.statusColor}>{application.status}</Badge>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                View All Applications
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Interviews */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Interviews</CardTitle>
              <CardDescription>Your scheduled interviews</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingInterviews.map((interview) => (
                  <div key={interview.id} className="flex items-start justify-between rounded-lg border p-4">
                    <div className="flex-1">
                      <div className="font-medium">{interview.position}</div>
                      <div className="text-sm text-muted-foreground mt-1">{interview.company}</div>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {interview.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {interview.date} at {interview.time}
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Prepare
                    </Button>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                View All Interviews
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Profile Completion */}
        <Card>
          <CardHeader>
            <CardTitle>Complete Your Profile</CardTitle>
            <CardDescription>Increase your visibility to recruiters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Profile Strength</span>
                <span className="font-medium">85%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Add work experience</span>
                <Button variant="ghost" size="sm">
                  Add
                </Button>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Upload portfolio</span>
                <Button variant="ghost" size="sm">
                  Upload
                </Button>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Add skills</span>
                <Button variant="ghost" size="sm">
                  Add
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </SidebarInset>
  )
}
