"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MapPin, DollarSign, Clock, Briefcase, Filter } from "lucide-react"

// Mock data for job listings
const mockJobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120k - $160k",
    matchScore: 95,
    postedDate: "2 days ago",
    description: "We're looking for an experienced frontend developer to join our team...",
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
    description: "Join our fast-growing startup as a full stack engineer...",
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
    description: "Looking for a skilled React developer for a 6-month contract...",
    logo: "https://api.dicebear.com/7.x/shapes/svg?seed=digital",
  },
  {
    id: 4,
    title: "Frontend Engineer",
    company: "WebWorks",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$110k - $150k",
    matchScore: 90,
    postedDate: "1 week ago",
    description: "Build amazing user experiences with our talented team...",
    logo: "https://api.dicebear.com/7.x/shapes/svg?seed=webworks",
  },
  {
    id: 5,
    title: "UI/UX Developer",
    company: "DesignHub",
    location: "Remote",
    type: "Full-time",
    salary: "$95k - $130k",
    matchScore: 85,
    postedDate: "1 week ago",
    description: "Create beautiful and intuitive user interfaces...",
    logo: "https://api.dicebear.com/7.x/shapes/svg?seed=designhub",
  },
]

export default function JobSeekerJobsPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [locationFilter, setLocationFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  const filteredJobs = mockJobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLocation = locationFilter === "all" || job.location.includes(locationFilter)
    const matchesType = typeFilter === "all" || job.type === typeFilter
    return matchesSearch && matchesLocation && matchesType
  })

  const handleViewDetails = (jobId: number) => {
    router.push(`/jobseeker/jobs/${jobId}`)
  }

  return (
    <SidebarInset>
      <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>Find Jobs</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <div className="flex flex-1 flex-col gap-6 p-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-balance">Find Your Dream Job</h1>
          <p className="text-muted-foreground mt-1">Browse AI-matched opportunities tailored to your skills</p>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 md:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search job titles, keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <MapPin className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="Remote">Remote</SelectItem>
                  <SelectItem value="San Francisco">San Francisco</SelectItem>
                  <SelectItem value="New York">New York</SelectItem>
                  <SelectItem value="Austin">Austin</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <Briefcase className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Full-time">Full-time</SelectItem>
                  <SelectItem value="Part-time">Part-time</SelectItem>
                  <SelectItem value="Contract">Contract</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Filter className="h-4 w-4" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredJobs.length} {filteredJobs.length === 1 ? "job" : "jobs"}
          </p>
          <Select defaultValue="match">
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="match">Best Match</SelectItem>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="salary">Highest Salary</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Job Listings */}
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <Card key={job.id} className="hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted shrink-0">
                    <img src={job.logo || "/placeholder.svg"} alt={job.company} className="h-8 w-8 rounded" />
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold">{job.title}</h3>
                        <p className="text-muted-foreground mt-1">{job.company}</p>
                      </div>
                      <Badge variant={job.matchScore >= 90 ? "default" : "secondary"} className="shrink-0">
                        {job.matchScore}% Match
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>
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
                    <div className="flex items-center gap-2 pt-2">
                      <Button onClick={() => handleViewDetails(job.id)}>Apply Now</Button>
                      <Button variant="outline" onClick={() => handleViewDetails(job.id)}>
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SidebarInset>
  )
}
