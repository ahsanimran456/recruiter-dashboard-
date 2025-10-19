export interface User {
  id: string
  email: string
  name: string
  role: "recruiter" | "jobseeker"
  createdAt: string
}

export interface Recruiter extends User {
  role: "recruiter"
  company: string
  position: string
  phone?: string
  avatar?: string
}

export interface JobSeeker extends User {
  role: "jobseeker"
  phone?: string
  avatar?: string
  resume?: {
    fileName: string
    fileUrl: string
    uploadedAt: string
  }
  skills: string[]
  experience: WorkExperience[]
  education: Education[]
  profileStrength: number
}

export interface WorkExperience {
  id: string
  title: string
  company: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

export interface Education {
  id: string
  degree: string
  institution: string
  field: string
  startDate: string
  endDate: string
  current: boolean
  grade?: string
}

export interface Job {
  id: string
  recruiterId: string
  title: string
  company: string
  department: string
  location: string
  type: "Full-time" | "Part-time" | "Contract" | "Internship"
  experience: string
  salary: {
    min: number
    max: number
    currency: string
  }
  description: string
  requirements: string[]
  responsibilities: string[]
  benefits: string[]
  skills: string[]
  openings: number
  deadline: string
  status: "active" | "closed" | "draft"
  postedAt: string
  applicantsCount: number
}

export interface Application {
  id: string
  jobId: string
  jobSeekerId: string
  coverLetter: string
  resumeUrl: string
  status: "pending" | "shortlisted" | "rejected" | "interview" | "hired"
  appliedAt: string
  aiRating: {
    score: number
    skillMatch: number
    experienceMatch: number
    strengths: string[]
    concerns: string[]
    recommendation: string
  }
}

export interface Interview {
  id: string
  applicationId: string
  jobId: string
  recruiterId: string
  jobSeekerId: string
  scheduledAt: string
  duration: number
  mode: "online" | "onsite"
  location?: string
  meetingLink?: string
  status: "scheduled" | "completed" | "cancelled" | "rescheduled"
  notes?: string
  feedback?: string
  interviewerName?: string
}

export interface Notification {
  id: string
  userId: string
  type: "application" | "interview" | "job_match" | "status_update"
  title: string
  message: string
  read: boolean
  createdAt: string
  actionUrl?: string
}
