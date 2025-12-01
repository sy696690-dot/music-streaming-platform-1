"use client"

import { useState, useEffect } from "react"
import MusicPlayer from "@/components/music-player"
import SongCard from "@/components/song-card"
import Sidebar from "@/components/sidebar"
import NowPlaying from "@/components/now-playing"
import { AuthGuard } from "@/components/auth-guard"

export interface Song {
  id: string
  title: string
  artist: string
  album: string
  duration: number
  cover_url: string
  audio_url: string
}

function HomeContent() {
  const [songs, setSongs] = useState<Song[]>([])
  const [currentSong, setCurrentSong] = useState<Song | null>(null)
  const [favorites, setFavorites] = useState<string[]>([])
  const [isPlaying, setIsPlaying] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSongs = async () => {
      // Simulated fetch - in a real app, this would query the database
      const mockSongs: Song[] = [
        {
          id: "1",
          title: "Midnight Dreams",
          artist: "Luna Echo",
          album: "Starlight",
          duration: 245,
          cover_url: "/placeholder.svg?key=5q82n",
          audio_url: "",
        },
        {
          id: "2",
          title: "Electric Pulse",
          artist: "Neon Vibes",
          album: "Neon City",
          duration: 198,
          cover_url: "/placeholder.svg?key=vs4uw",
          audio_url: "",
        },
        {
          id: "3",
          title: "Summer Breeze",
          artist: "Coastal Waves",
          album: "Tropical",
          duration: 215,
          cover_url: "/placeholder.svg?key=osk5j",
          audio_url: "",
        },
        {
          id: "4",
          title: "Mountain Echo",
          artist: "Folk Tales",
          album: "Nature Sounds",
          duration: 267,
          cover_url: "/placeholder.svg?key=qgw8p",
          audio_url: "",
        },
        {
          id: "5",
          title: "City Lights",
          artist: "Urban Groove",
          album: "Metro",
          duration: 203,
          cover_url: "/placeholder.svg?key=5j3n9",
          audio_url: "",
        },
        {
          id: "6",
          title: "Ocean Deep",
          artist: "Water Sounds",
          album: "Aquatic",
          duration: 289,
          cover_url: "/placeholder.svg?key=k09vk",
          audio_url: "",
        },
      ]
      setSongs(mockSongs)
      setCurrentSong(mockSongs[0])
      setLoading(false)
    }

    fetchSongs()
    const savedFavorites = localStorage.getItem("favorites")
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites))
  }, [])

  const toggleFavorite = (songId: string) => {
    const updated = favorites.includes(songId) ? favorites.filter((id) => id !== songId) : [...favorites, songId]
    setFavorites(updated)
    localStorage.setItem("favorites", JSON.stringify(updated))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your music...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Now Playing Display */}
        {currentSong && <NowPlaying song={currentSong} />}

        {/* Songs Grid */}
        <div className="flex-1 overflow-auto p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Discover Music</h2>
            <p className="text-muted-foreground">Explore our collection of hand-picked tracks</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {songs.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                isCurrentlyPlaying={currentSong?.id === song.id && isPlaying}
                isFavorite={favorites.includes(song.id)}
                onPlay={() => {
                  setCurrentSong(song)
                  setIsPlaying(true)
                }}
                onFavorite={() => toggleFavorite(song.id)}
              />
            ))}
          </div>
        </div>

        {/* Music Player */}
        {currentSong && (
          <MusicPlayer
            song={currentSong}
            isPlaying={isPlaying}
            onPlayPause={() => setIsPlaying(!isPlaying)}
            onNext={() => {
              const currentIndex = songs.findIndex((s) => s.id === currentSong.id)
              if (currentIndex < songs.length - 1) {
                setCurrentSong(songs[currentIndex + 1])
                setIsPlaying(true)
              }
            }}
            onPrevious={() => {
              const currentIndex = songs.findIndex((s) => s.id === currentSong.id)
              if (currentIndex > 0) {
                setCurrentSong(songs[currentIndex - 1])
                setIsPlaying(true)
              }
            }}
          />
        )}
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <AuthGuard>
      <HomeContent />
    </AuthGuard>
  )
}
