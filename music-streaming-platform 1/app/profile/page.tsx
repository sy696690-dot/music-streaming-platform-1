"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Sidebar from "@/components/sidebar"
import { LogOut, User, Mail, Music } from "lucide-react"

interface UserProfile {
  email: string
  name: string
  joinDate: string
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [editMode, setEditMode] = useState(false)
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userStr = localStorage.getItem("user")
    if (userStr) {
      const userData = JSON.parse(userStr)
      setUser({
        ...userData,
        joinDate: new Date().toLocaleDateString(),
      })
      setName(userData.name)
    }
    setLoading(false)
  }, [])

  const handleSave = () => {
    if (user) {
      const updated = { ...user, name }
      setUser(updated)
      localStorage.setItem("user", JSON.stringify(updated))
      setEditMode(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("isAuthenticated")
    window.location.href = "/login"
  }

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-muted-foreground">Loading profile...</div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-auto">
        {/* Header */}
        <div className="bg-primary/10 border-b border-border px-8 py-6">
          <h1 className="text-3xl font-bold text-foreground">My Profile</h1>
        </div>

        {/* Profile Content */}
        <div className="flex-1 p-8">
          <div className="max-w-2xl">
            {/* Profile Card */}
            <div className="bg-card rounded-lg border border-border p-8 mb-6">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
                  <User className="w-10 h-10 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  {editMode ? (
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="text-2xl font-bold bg-input border border-border rounded px-3 py-1 text-foreground"
                    />
                  ) : (
                    <h2 className="text-2xl font-bold text-foreground">{user.name}</h2>
                  )}
                  <p className="text-muted-foreground">Premium Member</p>
                </div>
                <Button
                  onClick={() => (editMode ? handleSave() : setEditMode(true))}
                  className="bg-primary hover:bg-accent text-primary-foreground"
                >
                  {editMode ? "Save" : "Edit Profile"}
                </Button>
              </div>

              {/* Account Details */}
              <div className="space-y-4 border-t border-border pt-6">
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Music className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Member Since</p>
                    <p className="text-foreground">{user.joinDate}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-card rounded-lg border border-border p-6">
                <p className="text-sm text-muted-foreground mb-2">Favorite Tracks</p>
                <p className="text-3xl font-bold text-foreground">
                  {localStorage.getItem("favorites") ? JSON.parse(localStorage.getItem("favorites")!).length : 0}
                </p>
              </div>
              <div className="bg-card rounded-lg border border-border p-6">
                <p className="text-sm text-muted-foreground mb-2">Playlists</p>
                <p className="text-3xl font-bold text-foreground">0</p>
              </div>
            </div>

            {/* Logout Button */}
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full border-destructive text-destructive hover:bg-destructive/10 bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Log Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
