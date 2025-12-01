"use client"

import { Music, BarChart3, Music2, Users, Settings, LogOut } from "lucide-react"
import Link from "next/link"

export default function AdminSidebar() {
  const menuItems = [
    { icon: BarChart3, label: "Dashboard", href: "/admin", active: true },
    { icon: Music2, label: "Manage Songs", href: "/admin" },
    { icon: Users, label: "Users", href: "/admin/users" },
    { icon: Settings, label: "Settings", href: "/admin/settings" },
  ]

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    window.location.href = "/admin/login"
  }

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border p-6 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
          <Music className="w-5 h-5 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-sidebar-foreground">StreamBeats</h1>
      </div>

      <p className="text-xs text-sidebar-foreground/60 mb-4">ADMIN PANEL</p>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                item.active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="pt-6 border-t border-sidebar-border space-y-2">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
        <p className="text-xs text-sidebar-foreground/60 px-4">© 2025 StreamBeats</p>
      </div>
    </aside>
  )
}
