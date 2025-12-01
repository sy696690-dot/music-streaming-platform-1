"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated")
    const isAuth = auth === "true"
    setIsAuthenticated(isAuth)
    setIsLoading(false)

    // Redirect to login if not authenticated and trying to access protected routes
    if (!isAuth && !["/login", "/signup"].includes(pathname)) {
      router.push("/login")
    }
  }, [pathname, router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return <>{children}</>
}
