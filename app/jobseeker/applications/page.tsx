"use client"

import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, DollarSign, MessageSquare } from "lucide-react"

// Mock data for applications
const applications = [
  {
    id: 1,
    position: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    companyLogo: "https://api.dicebear.com/7.x/shapes/svg?seed=techcorp",
    location: "San Francisco, CA",
    salary: "$120k - $160k",
    status: "Under Review",
    appliedDate: "2024-01-20",
    type: "Full-time",
    statusColor: "default" as const,
  },
  {
    id: 2,
    position: "UX Engineer",
    company: "DesignHub",
    companyLogo: "https://api.dicebear.com/7.x/shapes/svg?seed=designhub",
    location: "Remote",
    salary: "$95k - $130k",
    status: "Interview Scheduled",
    appliedDate: "2024-01-18",
    type: "Full-time",
    statusColor: "default" as const,
    interviewDate: "2024-01-26",
  },
  {
    id: 3,
    position: "Frontend Developer",
    company: "WebWorks",
    companyLogo: "https://api.dicebear.com/7.x/shapes/svg?seed=webworks",
    location: "Austin, TX",
    salary: "$110k - $150k",
    status: "Rejected",
    appliedDate: "2024-01-15",
    type: "Full-time",
    statusColor: "destructive" as const,
  },
  {
    id: 4,
    position: "React Developer",
    company: "Digital Solutions",
    companyLogo: "https://api.dicebear.com/7.x/shapes/svg?seed=digital",
    location: "New York, NY",
    salary: "$90k - $120k",
    status: "Shortlisted",
    appliedDate: "2024-01-17",
    type: "Contract",
    statusColor: "secondary" as const,
  },
]

export default function JobSeekerApplicationsPage() {
  const activeApplications = applications.filter((app) => app.status !== "Rejected")
  const rejectedApplications = applications.filter((app) => app.status === "Rejected")

  return (
    <SidebarInset>
      <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>My Applications</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <div className="flex flex-1 flex-col gap-6 p-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-balance">My Applications</h1>
          <p className="text-muted-foreground mt-1">Track the status of your job applications</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{applications.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Under Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {applications.filter((app) => app.status === "Under Review").length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Interviews</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {applications.filter((app) => app.status === "Interview Scheduled").length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Response Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">75%</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="active">
          <TabsList>
            <TabsTrigger value="active">Active ({activeApplications.length})</TabsTrigger>
            <TabsTrigger value="rejected">Rejected ({rejectedApplications.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="mt-6">
            <div className="space-y-4">
              {activeApplications.map((application) => (
                <Card key={application.id} className="hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted shrink-0">
                        <img
                          src={application.companyLogo || "/placeholder.svg"}
                          alt={application.company}
                          className="h-8 w-8 rounded"
                        />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{application.position}</h3>
                            <p className="text-sm text-muted-foreground">{application.company}</p>
                          </div>
                          <Badge variant={application.statusColor}>{application.status}</Badge>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {application.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            {application.salary}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Applied {application.appliedDate}
                          </div>
                          <Badge variant="outline">{application.type}</Badge>
                        </div>

                        {application.interviewDate && (
                          <div className="rounded-lg bg-primary/10 border border-primary/20 p-3">
                            <p className="text-sm font-medium text-primary">
                              Interview scheduled for {application.interviewDate}
                            </p>
                          </div>
                        )}

                        <div className="flex gap-2 pt-2">
                          <Button variant="outline" size="sm">
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Message Recruiter
                          </Button>
                          {application.status === "Interview Scheduled" && (
                            <Button size="sm">Prepare for Interview</Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="rejected" className="mt-6">
            <div className="space-y-4">
              {rejectedApplications.map((application) => (
                <Card key={application.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted shrink-0">
                        <img
                          src={application.companyLogo || "/placeholder.svg"}
                          alt={application.company}
                          className="h-8 w-8 rounded"
                        />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{application.position}</h3>
                            <p className="text-sm text-muted-foreground">{application.company}</p>
                          </div>
                          <Badge variant={application.statusColor}>{application.status}</Badge>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {application.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Applied {application.appliedDate}
                          </div>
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
