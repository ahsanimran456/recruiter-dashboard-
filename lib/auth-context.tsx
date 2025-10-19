"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { userService } from "./data-service"
import type { User } from "./types"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  signup: (
    email: string,
    password: string,
    name: string,
    role: "recruiter" | "jobseeker",
    additionalData?: any,
  ) => Promise<void>
  logout: () => void
  updateUser: (updates: Partial<User>) => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      // Get fresh user data from service
      const freshUser = userService.getUser(userData.id)
      if (freshUser) {
        setUser(freshUser)
      } else {
        localStorage.removeItem("currentUser")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800))

      const loggedInUser = userService.login(email, password)
      if (!loggedInUser) {
        throw new Error("Invalid email or password")
      }

      setUser(loggedInUser)
      localStorage.setItem("currentUser", JSON.stringify(loggedInUser))
    } catch (error) {
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (
    email: string,
    password: string,
    name: string,
    role: "recruiter" | "jobseeker",
    additionalData?: any,
  ) => {
    setIsLoading(true)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800))

      const newUser = userService.register(email, password, name, role, {
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        ...(role === "jobseeker"
          ? {
              skills: [],
              experience: [],
              education: [],
              profileStrength: 20,
            }
          : {}),
        ...additionalData,
      })

      setUser(newUser)
      localStorage.setItem("currentUser", JSON.stringify(newUser))
    } catch (error) {
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("currentUser")
  }

  const updateUser = (updates: Partial<User>) => {
    if (!user) return

    const updatedUser = userService.updateUser(user.id, updates)
    setUser(updatedUser)
    localStorage.setItem("currentUser", JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
