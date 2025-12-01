"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import AdminSidebar from "@/components/admin-sidebar"
import { Plus, Trash2, Edit2 } from "lucide-react"

interface Song {
  id: string
  title: string
  artist: string
  album: string
  duration: number
}

export default function AdminDashboard() {
  const [songs, setSongs] = useState<Song[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingSong, setEditingSong] = useState<Song | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    artist: "",
    album: "",
    duration: 0,
  })

  useEffect(() => {
    // Load initial songs
    const mockSongs: Song[] = [
      {
        id: "1",
        title: "Midnight Dreams",
        artist: "Luna Echo",
        album: "Starlight",
        duration: 245,
      },
      {
        id: "2",
        title: "Electric Pulse",
        artist: "Neon Vibes",
        album: "Neon City",
        duration: 198,
      },
      {
        id: "3",
        title: "Summer Breeze",
        artist: "Coastal Waves",
        album: "Tropical",
        duration: 215,
      },
    ]
    setSongs(mockSongs)
  }, [])

  const handleAddSong = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingSong) {
      setSongs(songs.map((s) => (s.id === editingSong.id ? { ...editingSong, ...formData } : s)))
      setEditingSong(null)
    } else {
      const newSong: Song = {
        id: Date.now().toString(),
        ...formData,
      }
      setSongs([...songs, newSong])
    }

    setFormData({ title: "", artist: "", album: "", duration: 0 })
    setShowForm(false)
  }

  const handleEdit = (song: Song) => {
    setEditingSong(song)
    setFormData({
      title: song.title,
      artist: song.artist,
      album: song.album,
      duration: song.duration,
    })
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    setSongs(songs.filter((s) => s.id !== id))
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingSong(null)
    setFormData({ title: "", artist: "", album: "", duration: 0 })
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-primary/10 border-b border-border px-8 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Music Management</h1>
            <p className="text-muted-foreground mt-1">Manage your music catalog</p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-accent text-primary-foreground flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Song
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-8">
          {/* Add/Edit Form */}
          {showForm && (
            <div className="bg-card rounded-lg border border-border p-6 mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">{editingSong ? "Edit Song" : "Add New Song"}</h2>
              <form onSubmit={handleAddSong} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Title</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Song title"
                      className="w-full px-3 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Artist</label>
                    <input
                      type="text"
                      value={formData.artist}
                      onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
                      placeholder="Artist name"
                      className="w-full px-3 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Album</label>
                    <input
                      type="text"
                      value={formData.album}
                      onChange={(e) => setFormData({ ...formData, album: e.target.value })}
                      placeholder="Album name"
                      className="w-full px-3 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Duration (seconds)</label>
                    <input
                      type="number"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: Number.parseInt(e.target.value) })}
                      placeholder="Duration in seconds"
                      className="w-full px-3 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="bg-primary hover:bg-accent text-primary-foreground">
                    {editingSong ? "Update Song" : "Add Song"}
                  </Button>
                  <Button type="button" variant="outline" onClick={handleCancel}>
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Songs Table */}
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Title</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Artist</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Album</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Duration</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {songs.map((song) => (
                  <tr key={song.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 text-sm text-foreground">{song.title}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{song.artist}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{song.album}</td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      {Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, "0")}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button size="icon" variant="ghost" onClick={() => handleEdit(song)} className="hover:bg-muted">
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleDelete(song.id)}
                          className="hover:bg-destructive/10 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {songs.length === 0 && (
              <div className="px-6 py-12 text-center text-muted-foreground">
                No songs yet. Add your first song to get started!
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="bg-card rounded-lg border border-border p-6">
              <p className="text-sm text-muted-foreground mb-2">Total Songs</p>
              <p className="text-3xl font-bold text-foreground">{songs.length}</p>
            </div>
            <div className="bg-card rounded-lg border border-border p-6">
              <p className="text-sm text-muted-foreground mb-2">Total Duration</p>
              <p className="text-3xl font-bold text-foreground">
                {Math.floor(songs.reduce((sum, s) => sum + s.duration, 0) / 60)}m
              </p>
            </div>
            <div className="bg-card rounded-lg border border-border p-6">
              <p className="text-sm text-muted-foreground mb-2">Artists</p>
              <p className="text-3xl font-bold text-foreground">{new Set(songs.map((s) => s.artist)).size}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
