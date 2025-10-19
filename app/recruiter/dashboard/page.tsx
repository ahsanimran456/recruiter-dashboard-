"use client"

import { useRouter } from "next/navigation"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Briefcase, Users, Calendar, TrendingUp, Plus, Eye, MessageSquare } from "lucide-react"

// Mock data for dashboard
const stats = [
  { label: "Active Jobs", value: "12", change: "+2 this week", icon: Briefcase, color: "text-primary" },
  { label: "Total Candidates", value: "248", change: "+18 this week", icon: Users, color: "text-accent" },
  { label: "Interviews Scheduled", value: "8", change: "This week", icon: Calendar, color: "text-success" },
  { label: "Placement Rate", value: "78%", change: "+5% this month", icon: TrendingUp, color: "text-warning" },
]

const recentApplications = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "Senior Frontend Developer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    status: "Under Review",
    appliedDate: "2 hours ago",
    matchScore: 92,
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "Full Stack Engineer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
    status: "Interview Scheduled",
    appliedDate: "5 hours ago",
    matchScore: 88,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    position: "UX Designer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily",
    status: "Under Review",
    appliedDate: "1 day ago",
    matchScore: 85,
  },
  {
    id: 4,
    name: "David Kim",
    position: "Backend Developer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
    status: "Shortlisted",
    appliedDate: "1 day ago",
    matchScore: 90,
  },
]

const upcomingInterviews = [
  {
    id: 1,
    candidate: "Alex Thompson",
    position: "Product Manager",
    time: "Today, 2:00 PM",
    type: "Technical Interview",
  },
  {
    id: 2,
    candidate: "Jessica Lee",
    position: "Data Scientist",
    time: "Tomorrow, 10:00 AM",
    type: "Initial Screening",
  },
  {
    id: 3,
    candidate: "Robert Martinez",
    position: "DevOps Engineer",
    time: "Tomorrow, 3:00 PM",
    type: "Final Round",
  },
]

export default function RecruiterDashboard() {
  const router = useRouter()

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
            <p className="text-muted-foreground mt-1">{"Here's what's happening with your recruitment today"}</p>
          </div>
          <Button className="gap-2" onClick={() => router.push("/recruiter/jobs/new")}>
            <Plus className="h-4 w-4" />
            Post New Job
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

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Applications */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Applications</CardTitle>
              <CardDescription>Latest candidates who applied to your jobs</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Position</TableHead>
                    <TableHead>Match</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentApplications.map((application) => (
                    <TableRow key={application.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={application.avatar || "/placeholder.svg"} alt={application.name} />
                            <AvatarFallback>{application.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{application.name}</div>
                            <div className="text-xs text-muted-foreground">{application.appliedDate}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[200px]">
                        <div className="truncate text-sm">{application.position}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={application.matchScore >= 90 ? "default" : "secondary"}>
                          {application.matchScore}%
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            application.status === "Interview Scheduled"
                              ? "default"
                              : application.status === "Shortlisted"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {application.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon-sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Upcoming Interviews */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Interviews</CardTitle>
              <CardDescription>Your scheduled interviews this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingInterviews.map((interview) => (
                  <div key={interview.id} className="flex items-start justify-between rounded-lg border p-4">
                    <div className="flex-1">
                      <div className="font-medium">{interview.candidate}</div>
                      <div className="text-sm text-muted-foreground mt-1">{interview.position}</div>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {interview.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{interview.time}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon-sm">
                      <MessageSquare className="h-4 w-4" />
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
      </div>
    </SidebarInset>
  )
}
