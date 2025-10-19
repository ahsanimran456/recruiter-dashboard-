"use client"

import type React from "react"

import { useState } from "react"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"
import { Upload, FileText, Plus, X, Sparkles, CheckCircle2, AlertCircle, Trash2 } from "lucide-react"
import { toast } from "sonner"

type WorkExperience = {
  id: number
  title: string
  company: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

type Education = {
  id: number
  degree: string
  institution: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

export default function ProfilePage() {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [profileStrength, setProfileStrength] = useState(75)
  const [skills, setSkills] = useState(["React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js"])
  const [newSkill, setNewSkill] = useState("")
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [profileImage, setProfileImage] = useState<string | null>(null)
  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([])
  const [educations, setEducations] = useState<Education[]>([])

  const handleSave = () => {
    setIsEditing(false)
    toast.success("Profile updated successfully!")
  }

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()])
      setNewSkill("")
      toast.success("Skill added!")
    }
  }

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill))
    toast.success("Skill removed!")
  }

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0])
      toast.success("Resume uploaded successfully!")
    }
  }

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfileImage(reader.result as string)
        toast.success("Profile image updated!")
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddExperience = (experience: Omit<WorkExperience, "id">) => {
    setWorkExperiences([...workExperiences, { ...experience, id: Date.now() }])
    toast.success("Work experience added!")
  }

  const handleRemoveExperience = (id: number) => {
    setWorkExperiences(workExperiences.filter((exp) => exp.id !== id))
    toast.success("Work experience removed!")
  }

  const handleAddEducation = (education: Omit<Education, "id">) => {
    setEducations([...educations, { ...education, id: Date.now() }])
    toast.success("Education added!")
  }

  const handleRemoveEducation = (id: number) => {
    setEducations(educations.filter((edu) => edu.id !== id))
    toast.success("Education removed!")
  }

  return (
    <SidebarInset>
      <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>Profile</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <div className="flex flex-1 flex-col gap-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">My Profile</h1>
            <p className="text-muted-foreground mt-1">Manage your professional information and resume</p>
          </div>
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save Changes</Button>
            </div>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Your personal and contact details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={profileImage || user?.avatar || "/placeholder.svg"} alt={user?.name} />
                    <AvatarFallback>{user?.name?.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <>
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleProfileImageUpload}
                        className="hidden"
                        id="profile-image-upload"
                      />
                      <Label htmlFor="profile-image-upload">
                        <Button variant="outline" size="sm" asChild>
                          <span>
                            <Upload className="mr-2 h-4 w-4" />
                            Change Photo
                          </span>
                        </Button>
                      </Label>
                    </>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue={user?.name} disabled={!isEditing} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue={user?.email} disabled={!isEditing} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" disabled={!isEditing} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="San Francisco, CA" disabled={!isEditing} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Professional Title</Label>
                  <Input id="title" placeholder="e.g. Senior Frontend Developer" disabled={!isEditing} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Professional Summary</Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell employers about your experience and what you're looking for..."
                    rows={4}
                    disabled={!isEditing}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
                <CardDescription>Add your technical and professional skills</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm px-3 py-1">
                      {skill}
                      {isEditing && (
                        <button onClick={() => handleRemoveSkill(skill)} className="ml-2 hover:text-destructive">
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </Badge>
                  ))}
                </div>
                {isEditing && (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a skill..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleAddSkill()}
                    />
                    <Button onClick={handleAddSkill} size="icon">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Resume */}
            <Card>
              <CardHeader>
                <CardTitle>Resume / CV</CardTitle>
                <CardDescription>Upload and manage your resume</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                  <Input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeUpload}
                    className="hidden"
                    id="resume-upload"
                  />
                  <Label htmlFor="resume-upload" className="cursor-pointer">
                    <FileText className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                    <p className="font-medium mb-1">{resumeFile ? resumeFile.name : "Click to upload your resume"}</p>
                    <p className="text-sm text-muted-foreground">PDF, DOC, or DOCX (max 5MB)</p>
                  </Label>
                </div>
                {resumeFile && (
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-8 w-8 text-primary" />
                      <div>
                        <p className="font-medium">{resumeFile.name}</p>
                        <p className="text-sm text-muted-foreground">{(resumeFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Work Experience */}
            <Card>
              <CardHeader>
                <CardTitle>Work Experience</CardTitle>
                <CardDescription>Add your professional experience</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {workExperiences.length > 0 ? (
                  <div className="space-y-4">
                    {workExperiences.map((exp) => (
                      <div key={exp.id} className="border rounded-lg p-4 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold">{exp.title}</h4>
                            <p className="text-sm text-muted-foreground">{exp.company}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {exp.startDate} - {exp.current ? "Present" : exp.endDate} • {exp.location}
                            </p>
                          </div>
                          {isEditing && (
                            <Button variant="ghost" size="icon" onClick={() => handleRemoveExperience(exp.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  !isEditing && (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      No experience added yet. Click Edit Profile to add your work history.
                    </p>
                  )
                )}
                {isEditing && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full bg-transparent">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Experience
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Work Experience</DialogTitle>
                        <DialogDescription>Add details about your professional experience</DialogDescription>
                      </DialogHeader>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          const formData = new FormData(e.currentTarget)
                          handleAddExperience({
                            title: formData.get("title") as string,
                            company: formData.get("company") as string,
                            location: formData.get("location") as string,
                            startDate: formData.get("startDate") as string,
                            endDate: formData.get("endDate") as string,
                            current: formData.get("current") === "on",
                            description: formData.get("description") as string,
                          })
                        }}
                        className="space-y-4 py-4"
                      >
                        <div className="space-y-2">
                          <Label htmlFor="title">Job Title</Label>
                          <Input id="title" name="title" placeholder="e.g. Senior Frontend Developer" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="company">Company</Label>
                          <Input id="company" name="company" placeholder="e.g. TechCorp Inc." required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="location">Location</Label>
                          <Input id="location" name="location" placeholder="e.g. San Francisco, CA" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="startDate">Start Date</Label>
                            <Input id="startDate" name="startDate" type="month" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="endDate">End Date</Label>
                            <Input id="endDate" name="endDate" type="month" />
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" id="current" name="current" className="h-4 w-4" />
                          <Label htmlFor="current" className="font-normal cursor-pointer">
                            I currently work here
                          </Label>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            name="description"
                            placeholder="Describe your responsibilities and achievements..."
                            rows={4}
                          />
                        </div>
                        <Button type="submit" className="w-full">
                          Add Experience
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                )}
              </CardContent>
            </Card>

            {/* Education */}
            <Card>
              <CardHeader>
                <CardTitle>Education</CardTitle>
                <CardDescription>Add your educational background</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {educations.length > 0 ? (
                  <div className="space-y-4">
                    {educations.map((edu) => (
                      <div key={edu.id} className="border rounded-lg p-4 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold">{edu.degree}</h4>
                            <p className="text-sm text-muted-foreground">{edu.institution}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {edu.startDate} - {edu.current ? "Present" : edu.endDate} • {edu.location}
                            </p>
                          </div>
                          {isEditing && (
                            <Button variant="ghost" size="icon" onClick={() => handleRemoveEducation(edu.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          )}
                        </div>
                        {edu.description && <p className="text-sm text-muted-foreground">{edu.description}</p>}
                      </div>
                    ))}
                  </div>
                ) : (
                  !isEditing && (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      No education added yet. Click Edit Profile to add your educational background.
                    </p>
                  )
                )}
                {isEditing && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full bg-transparent">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Education
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Education</DialogTitle>
                        <DialogDescription>Add details about your educational background</DialogDescription>
                      </DialogHeader>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          const formData = new FormData(e.currentTarget)
                          handleAddEducation({
                            degree: formData.get("degree") as string,
                            institution: formData.get("institution") as string,
                            location: formData.get("location") as string,
                            startDate: formData.get("startDate") as string,
                            endDate: formData.get("endDate") as string,
                            current: formData.get("current") === "on",
                            description: formData.get("description") as string,
                          })
                        }}
                        className="space-y-4 py-4"
                      >
                        <div className="space-y-2">
                          <Label htmlFor="degree">Degree</Label>
                          <Input
                            id="degree"
                            name="degree"
                            placeholder="e.g. Bachelor of Science in Computer Science"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="institution">Institution</Label>
                          <Input id="institution" name="institution" placeholder="e.g. Stanford University" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="edu-location">Location</Label>
                          <Input id="edu-location" name="location" placeholder="e.g. Stanford, CA" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="edu-startDate">Start Date</Label>
                            <Input id="edu-startDate" name="startDate" type="month" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="edu-endDate">End Date</Label>
                            <Input id="edu-endDate" name="endDate" type="month" />
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" id="edu-current" name="current" className="h-4 w-4" />
                          <Label htmlFor="edu-current" className="font-normal cursor-pointer">
                            I currently study here
                          </Label>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="edu-description">Description (Optional)</Label>
                          <Textarea
                            id="edu-description"
                            name="description"
                            placeholder="Relevant coursework, achievements, etc..."
                            rows={3}
                          />
                        </div>
                        <Button type="submit" className="w-full">
                          Add Education
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Strength */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Strength</CardTitle>
                <CardDescription>Complete your profile to increase visibility</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Profile Completion</span>
                    <span className="text-muted-foreground">{profileStrength}%</span>
                  </div>
                  <Progress value={profileStrength} className="h-2" />
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Basic information added</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Skills added</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Add work experience</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Add education</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Recommendations */}
            <Card className="border-primary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="space-y-2">
                  <p className="font-medium">Profile Improvements</p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Add a professional summary to stand out</li>
                    <li>• Include your work experience for better matches</li>
                    <li>• Add certifications to boost credibility</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="font-medium">Trending Skills</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="text-xs">
                      AI/ML
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Cloud
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      DevOps
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Visibility */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Visibility</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Open to opportunities</span>
                  <Badge variant="default">Active</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Your profile is visible to recruiters and you'll receive job recommendations
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SidebarInset>
  )
}
