"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { Song } from "@/app/page"
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react"

interface MusicPlayerProps {
  song: Song
  isPlaying: boolean
  onPlayPause: () => void
  onNext: () => void
  onPrevious: () => void
}

export default function MusicPlayer({ song, isPlaying, onPlayPause, onNext, onPrevious }: MusicPlayerProps) {
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState(100)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="bg-card border-t border-border px-8 py-4">
      {/* Progress Bar */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-sm text-muted-foreground">{formatTime(progress)}</span>
        <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden cursor-pointer group">
          <div
            className="h-full bg-primary transition-all group-hover:bg-accent"
            style={{ width: `${(progress / song.duration) * 100}%` }}
          ></div>
        </div>
        <span className="text-sm text-muted-foreground">{formatTime(song.duration)}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <img
            src={song.cover_url || "/placeholder.svg"}
            alt={song.title}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <div className="flex-1 min-w-0">
            <p className="text-foreground font-semibold truncate">{song.title}</p>
            <p className="text-muted-foreground text-sm truncate">{song.artist}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-8">
          <Button size="icon" variant="ghost" onClick={onPrevious} className="hover:bg-muted">
            <SkipBack className="w-5 h-5" />
          </Button>

          <Button size="icon" onClick={onPlayPause} className="bg-primary hover:bg-accent text-primary-foreground">
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </Button>

          <Button size="icon" variant="ghost" onClick={onNext} className="hover:bg-muted">
            <SkipForward className="w-5 h-5" />
          </Button>
        </div>

        {/* Volume Control */}
        <div className="flex items-center gap-2 w-32">
          <Volume2 className="w-4 h-4 text-muted-foreground" />
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number.parseInt(e.target.value))}
            className="flex-1 h-1 bg-muted rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
          />
        </div>
      </div>
    </div>
  )
}
