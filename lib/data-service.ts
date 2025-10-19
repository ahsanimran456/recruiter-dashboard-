import type { User, JobSeeker, Job, Application, Interview, Notification } from "./types"

// Initialize localStorage with sample data if empty
const initializeData = () => {
  if (typeof window === "undefined") return

  if (!localStorage.getItem("users")) {
    const sampleUsers: User[] = [
      {
        id: "rec-1",
        email: "recruiter@company.com",
        name: "Sarah Johnson",
        role: "recruiter",
        createdAt: new Date().toISOString(),
      },
      {
        id: "job-1",
        email: "john@example.com",
        name: "John Doe",
        role: "jobseeker",
        createdAt: new Date().toISOString(),
      },
    ]
    localStorage.setItem("users", JSON.stringify(sampleUsers))
  }

  if (!localStorage.getItem("jobs")) {
    localStorage.setItem("jobs", JSON.stringify([]))
  }

  if (!localStorage.getItem("applications")) {
    localStorage.setItem("applications", JSON.stringify([]))
  }

  if (!localStorage.getItem("interviews")) {
    localStorage.setItem("interviews", JSON.stringify([]))
  }

  if (!localStorage.getItem("notifications")) {
    localStorage.setItem("notifications", JSON.stringify([]))
  }
}

// User Management
export const userService = {
  register: (
    email: string,
    password: string,
    name: string,
    role: "recruiter" | "jobseeker",
    additionalData?: any,
  ): User => {
    initializeData()
    const users = JSON.parse(localStorage.getItem("users") || "[]")

    const existingUser = users.find((u: User) => u.email === email)
    if (existingUser) {
      throw new Error("User already exists")
    }

    const newUser: User = {
      id: `${role}-${Date.now()}`,
      email,
      name,
      role,
      createdAt: new Date().toISOString(),
      ...additionalData,
    }

    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))

    // Store password separately (in real app, this would be hashed)
    const passwords = JSON.parse(localStorage.getItem("passwords") || "{}")
    passwords[email] = password
    localStorage.setItem("passwords", JSON.stringify(passwords))

    return newUser
  },

  login: (email: string, password: string): User | null => {
    initializeData()
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const passwords = JSON.parse(localStorage.getItem("passwords") || "{}")

    const user = users.find((u: User) => u.email === email)
    if (!user || passwords[email] !== password) {
      return null
    }

    return user
  },

  getUser: (userId: string): User | null => {
    initializeData()
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    return users.find((u: User) => u.id === userId) || null
  },

  updateUser: (userId: string, updates: Partial<User>): User => {
    initializeData()
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const index = users.findIndex((u: User) => u.id === userId)

    if (index === -1) throw new Error("User not found")

    users[index] = { ...users[index], ...updates }
    localStorage.setItem("users", JSON.stringify(users))
    return users[index]
  },
}

// Job Management
export const jobService = {
  create: (recruiterId: string, jobData: Omit<Job, "id" | "recruiterId" | "postedAt" | "applicantsCount">): Job => {
    initializeData()
    const jobs = JSON.parse(localStorage.getItem("jobs") || "[]")

    const newJob: Job = {
      id: `job-${Date.now()}`,
      recruiterId,
      ...jobData,
      postedAt: new Date().toISOString(),
      applicantsCount: 0,
    }

    jobs.push(newJob)
    localStorage.setItem("jobs", JSON.stringify(jobs))
    return newJob
  },

  getAll: (): Job[] => {
    initializeData()
    return JSON.parse(localStorage.getItem("jobs") || "[]")
  },

  getById: (jobId: string): Job | null => {
    initializeData()
    const jobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    return jobs.find((j: Job) => j.id === jobId) || null
  },

  getByRecruiter: (recruiterId: string): Job[] => {
    initializeData()
    const jobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    return jobs.filter((j: Job) => j.recruiterId === recruiterId)
  },

  update: (jobId: string, updates: Partial<Job>): Job => {
    initializeData()
    const jobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    const index = jobs.findIndex((j: Job) => j.id === jobId)

    if (index === -1) throw new Error("Job not found")

    jobs[index] = { ...jobs[index], ...updates }
    localStorage.setItem("jobs", JSON.stringify(jobs))
    return jobs[index]
  },

  delete: (jobId: string): void => {
    initializeData()
    const jobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    const filtered = jobs.filter((j: Job) => j.id !== jobId)
    localStorage.setItem("jobs", JSON.stringify(filtered))
  },
}

// Application Management
export const applicationService = {
  create: (applicationData: Omit<Application, "id" | "appliedAt" | "aiRating">): Application => {
    initializeData()
    const applications = JSON.parse(localStorage.getItem("applications") || "[]")
    const jobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    const user = userService.getUser(applicationData.jobSeekerId) as JobSeeker
    const job = jobs.find((j: Job) => j.id === applicationData.jobId)

    if (!job) throw new Error("Job not found")

    // Generate AI rating
    const aiRating = aiService.analyzeResume(user, job)

    const newApplication: Application = {
      id: `app-${Date.now()}`,
      ...applicationData,
      appliedAt: new Date().toISOString(),
      aiRating,
    }

    applications.push(newApplication)
    localStorage.setItem("applications", JSON.stringify(applications))

    // Update job applicants count
    job.applicantsCount = (job.applicantsCount || 0) + 1
    jobService.update(job.id, { applicantsCount: job.applicantsCount })

    // Create notification for recruiter
    notificationService.create({
      userId: job.recruiterId,
      type: "application",
      title: "New Application Received",
      message: `${user.name} applied for ${job.title}`,
      read: false,
      actionUrl: `/recruiter/candidates?job=${job.id}`,
    })

    return newApplication
  },

  getByJobSeeker: (jobSeekerId: string): Application[] => {
    initializeData()
    const applications = JSON.parse(localStorage.getItem("applications") || "[]")
    return applications.filter((a: Application) => a.jobSeekerId === jobSeekerId)
  },

  getByJob: (jobId: string): Application[] => {
    initializeData()
    const applications = JSON.parse(localStorage.getItem("applications") || "[]")
    return applications.filter((a: Application) => a.jobId === jobId)
  },

  getById: (applicationId: string): Application | null => {
    initializeData()
    const applications = JSON.parse(localStorage.getItem("applications") || "[]")
    return applications.find((a: Application) => a.id === applicationId) || null
  },

  update: (applicationId: string, updates: Partial<Application>): Application => {
    initializeData()
    const applications = JSON.parse(localStorage.getItem("applications") || "[]")
    const index = applications.findIndex((a: Application) => a.id === applicationId)

    if (index === -1) throw new Error("Application not found")

    applications[index] = { ...applications[index], ...updates }
    localStorage.setItem("applications", JSON.stringify(applications))

    // Create notification for job seeker if status changed
    if (updates.status) {
      const application = applications[index]
      const job = jobService.getById(application.jobId)
      notificationService.create({
        userId: application.jobSeekerId,
        type: "status_update",
        title: "Application Status Updated",
        message: `Your application for ${job?.title} has been ${updates.status}`,
        read: false,
        actionUrl: "/jobseeker/applications",
      })
    }

    return applications[index]
  },
}

// Interview Management
export const interviewService = {
  create: (interviewData: Omit<Interview, "id">): Interview => {
    initializeData()
    const interviews = JSON.parse(localStorage.getItem("interviews") || "[]")

    const newInterview: Interview = {
      id: `int-${Date.now()}`,
      ...interviewData,
    }

    interviews.push(newInterview)
    localStorage.setItem("interviews", JSON.stringify(interviews))

    // Update application status
    applicationService.update(interviewData.applicationId, { status: "interview" })

    // Create notification for job seeker
    const job = jobService.getById(interviewData.jobId)
    notificationService.create({
      userId: interviewData.jobSeekerId,
      type: "interview",
      title: "Interview Scheduled",
      message: `Interview scheduled for ${job?.title}`,
      read: false,
      actionUrl: "/jobseeker/interviews",
    })

    return newInterview
  },

  getByJobSeeker: (jobSeekerId: string): Interview[] => {
    initializeData()
    const interviews = JSON.parse(localStorage.getItem("interviews") || "[]")
    return interviews.filter((i: Interview) => i.jobSeekerId === jobSeekerId)
  },

  getByRecruiter: (recruiterId: string): Interview[] => {
    initializeData()
    const interviews = JSON.parse(localStorage.getItem("interviews") || "[]")
    return interviews.filter((i: Interview) => i.recruiterId === recruiterId)
  },

  update: (interviewId: string, updates: Partial<Interview>): Interview => {
    initializeData()
    const interviews = JSON.parse(localStorage.getItem("interviews") || "[]")
    const index = interviews.findIndex((i: Interview) => i.id === interviewId)

    if (index === -1) throw new Error("Interview not found")

    interviews[index] = { ...interviews[index], ...updates }
    localStorage.setItem("interviews", JSON.stringify(interviews))
    return interviews[index]
  },
}

// Notification Management
export const notificationService = {
  create: (notificationData: Omit<Notification, "id" | "createdAt">): Notification => {
    initializeData()
    const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")

    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      ...notificationData,
      createdAt: new Date().toISOString(),
    }

    notifications.push(newNotification)
    localStorage.setItem("notifications", JSON.stringify(notifications))
    return newNotification
  },

  getByUser: (userId: string): Notification[] => {
    initializeData()
    const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")
    return notifications.filter((n: Notification) => n.userId === userId)
  },

  markAsRead: (notificationId: string): void => {
    initializeData()
    const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")
    const index = notifications.findIndex((n: Notification) => n.id === notificationId)

    if (index !== -1) {
      notifications[index].read = true
      localStorage.setItem("notifications", JSON.stringify(notifications))
    }
  },

  markAllAsRead: (userId: string): void => {
    initializeData()
    const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")
    const updated = notifications.map((n: Notification) => (n.userId === userId ? { ...n, read: true } : n))
    localStorage.setItem("notifications", JSON.stringify(updated))
  },
}

// AI Service (Simulated)
export const aiService = {
  analyzeResume: (candidate: JobSeeker, job: Job) => {
    // Calculate skill match
    const candidateSkills = candidate.skills?.map((s) => s.toLowerCase()) || []
    const jobSkills = job.skills?.map((s) => s.toLowerCase()) || []
    const matchingSkills = candidateSkills.filter((s) => jobSkills.includes(s))
    const skillMatch = jobSkills.length > 0 ? (matchingSkills.length / jobSkills.length) * 100 : 0

    // Calculate experience match (simplified)
    const yearsOfExperience = candidate.experience?.length || 0
    const requiredYears = Number.parseInt(job.experience?.match(/\d+/)?.[0] || "0")
    const experienceMatch = Math.min((yearsOfExperience / Math.max(requiredYears, 1)) * 100, 100)

    // Overall score
    const score = Math.round(skillMatch * 0.6 + experienceMatch * 0.4)

    // Generate strengths and concerns
    const strengths: string[] = []
    const concerns: string[] = []

    if (matchingSkills.length > 0) {
      strengths.push(`Strong match in ${matchingSkills.slice(0, 3).join(", ")}`)
    }
    if (yearsOfExperience >= requiredYears) {
      strengths.push(`${yearsOfExperience}+ years of relevant experience`)
    }
    if (candidate.education?.length > 0) {
      strengths.push(`${candidate.education[0].degree} in ${candidate.education[0].field}`)
    }

    const missingSkills = jobSkills.filter((s) => !candidateSkills.includes(s))
    if (missingSkills.length > 0) {
      concerns.push(`Missing skills: ${missingSkills.slice(0, 3).join(", ")}`)
    }
    if (yearsOfExperience < requiredYears) {
      concerns.push(`May need more experience (${yearsOfExperience} vs ${requiredYears} years required)`)
    }

    // Generate recommendation
    let recommendation = ""
    if (score >= 80) {
      recommendation = "Highly recommended - Strong candidate with excellent skill match"
    } else if (score >= 60) {
      recommendation = "Recommended - Good candidate, consider for interview"
    } else if (score >= 40) {
      recommendation = "Consider - Moderate match, may need additional screening"
    } else {
      recommendation = "Not recommended - Significant skill gaps identified"
    }

    return {
      score,
      skillMatch: Math.round(skillMatch),
      experienceMatch: Math.round(experienceMatch),
      strengths: strengths.length > 0 ? strengths : ["Profile under review"],
      concerns: concerns.length > 0 ? concerns : ["No major concerns identified"],
      recommendation,
    }
  },

  generateJobDescription: (title: string, department: string): string => {
    return `We are seeking a talented ${title} to join our ${department} team. This role offers an exciting opportunity to work on cutting-edge projects and contribute to our company's growth.

Key Responsibilities:
• Lead and execute strategic initiatives
• Collaborate with cross-functional teams
• Drive innovation and continuous improvement
• Mentor junior team members

What We Offer:
• Competitive salary and benefits package
• Professional development opportunities
• Flexible work arrangements
• Collaborative and inclusive work environment`
  },

  suggestSalaryRange: (title: string, experience: string): { min: number; max: number } => {
    const baseRanges: Record<string, { min: number; max: number }> = {
      junior: { min: 50000, max: 70000 },
      mid: { min: 70000, max: 100000 },
      senior: { min: 100000, max: 150000 },
      lead: { min: 120000, max: 180000 },
    }

    const level = experience.toLowerCase().includes("senior")
      ? "senior"
      : experience.toLowerCase().includes("lead")
        ? "lead"
        : experience.toLowerCase().includes("junior")
          ? "junior"
          : "mid"

    return baseRanges[level]
  },

  getInterviewQuestions: (jobTitle: string): string[] => {
    return [
      `Tell me about your experience with ${jobTitle} responsibilities`,
      "What is your greatest professional achievement?",
      "How do you handle challenging situations or conflicts?",
      "Where do you see yourself in 5 years?",
      "Why are you interested in this position?",
    ]
  },

  getJobRecommendations: (candidate: JobSeeker, allJobs: Job[]): Job[] => {
    const candidateSkills = candidate.skills?.map((s) => s.toLowerCase()) || []

    const scoredJobs = allJobs
      .filter((job) => job.status === "active")
      .map((job) => {
        const jobSkills = job.skills?.map((s) => s.toLowerCase()) || []
        const matchingSkills = candidateSkills.filter((s) => jobSkills.includes(s))
        const matchScore = jobSkills.length > 0 ? (matchingSkills.length / jobSkills.length) * 100 : 0
        return { job, matchScore }
      })
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 5)

    return scoredJobs.map((item) => item.job)
  },
}

// Initialize data on import
if (typeof window !== "undefined") {
  initializeData()
}
