"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Music, Lock } from "lucide-react"

export default function AdminLoginPage() {
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      // Simple admin password check (in production, use proper authentication)
      if (password === "admin123") {
        localStorage.setItem("adminAuth", "true")
        window.location.href = "/admin"
      } else {
        setError("Invalid admin password")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
            <Music className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">StreamBeats</h1>
        </div>

        {/* Admin Login Card */}
        <div className="bg-card rounded-lg p-8 border border-border">
          <div className="flex items-center justify-center w-12 h-12 bg-primary/20 rounded-lg mx-auto mb-6">
            <Lock className="w-6 h-6 text-primary" />
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-2 text-center">Admin Login</h2>
          <p className="text-muted-foreground mb-6 text-center text-sm">Enter your admin password</p>

          <form onSubmit={handleLogin} className="space-y-4">
            {error && <div className="bg-destructive/20 text-destructive px-4 py-2 rounded text-sm">{error}</div>}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Admin Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <p className="text-xs text-muted-foreground mt-2">Demo password: admin123</p>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-accent text-primary-foreground font-semibold"
            >
              {loading ? "Logging in..." : "Admin Login"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
