"use client"

import { Music, Home, ListMusic, Heart, Settings, User } from "lucide-react"
import Link from "next/link"

export default function Sidebar() {
  const menuItems = [
    { icon: Home, label: "Home", href: "/", active: true },
    { icon: ListMusic, label: "Playlists", href: "/playlists" },
    { icon: Heart, label: "Favorites", href: "/favorites" },
    { icon: User, label: "Profile", href: "/profile" },
    { icon: Settings, label: "Settings", href: "/settings" },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border p-6 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
          <Music className="w-5 h-5 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-sidebar-foreground">StreamBeats</h1>
      </div>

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
      <div className="pt-6 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/60">© 2025 StreamBeats</p>
        <p className="text-xs text-sidebar-foreground/60 mt-1">Your music, your way</p>
      </div>
    </aside>
  )
}
