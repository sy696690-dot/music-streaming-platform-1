"use client"

import { Button } from "@/components/ui/button"
import type { Song } from "@/app/page"
import { Play, Heart } from "lucide-react"

interface SongCardProps {
  song: Song
  isCurrentlyPlaying: boolean
  isFavorite: boolean
  onPlay: () => void
  onFavorite: () => void
}

export default function SongCard({ song, isCurrentlyPlaying, isFavorite, onPlay, onFavorite }: SongCardProps) {
  return (
    <div className="bg-card rounded-lg overflow-hidden hover:bg-muted transition-colors group cursor-pointer">
      {/* Cover Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={song.cover_url || "/placeholder.svg"}
          alt={song.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Overlay with Play Button */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button
            size="icon"
            className="bg-primary hover:bg-accent text-primary-foreground rounded-full"
            onClick={onPlay}
          >
            <Play className="w-6 h-6 ml-1" />
          </Button>
          <Button size="icon" variant="outline" className="rounded-full bg-transparent" onClick={onFavorite}>
            <Heart className={`w-6 h-6 ${isFavorite ? "fill-primary text-primary" : "text-muted-foreground"}`} />
          </Button>
        </div>

        {/* Now Playing Indicator */}
        {isCurrentlyPlaying && (
          <div className="absolute bottom-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
            <div className="flex gap-0.5">
              <div className="w-1 h-2 bg-primary-foreground animate-pulse"></div>
              <div className="w-1 h-3 bg-primary-foreground animate-pulse" style={{ animationDelay: "0.1s" }}></div>
              <div className="w-1 h-2 bg-primary-foreground animate-pulse" style={{ animationDelay: "0.2s" }}></div>
            </div>
            Playing
          </div>
        )}
      </div>

      {/* Song Info */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground truncate">{song.title}</h3>
        <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
        <p className="text-xs text-muted-foreground mt-1">{song.album}</p>
      </div>
    </div>
  )
}
