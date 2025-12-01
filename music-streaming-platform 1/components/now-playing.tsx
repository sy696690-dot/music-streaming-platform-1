"use client"

import type { Song } from "@/app/page"

interface NowPlayingProps {
  song: Song
}

export default function NowPlaying({ song }: NowPlayingProps) {
  return (
    <div className="bg-primary/10 border-b border-border px-8 py-6">
      <div className="flex items-center gap-6">
        <img
          src={song.cover_url || "/placeholder.svg"}
          alt={song.title}
          className="w-24 h-24 rounded-lg object-cover shadow-lg"
        />
        <div className="flex-1">
          <p className="text-sm text-primary font-semibold uppercase tracking-wider">Now Playing</p>
          <h1 className="text-4xl font-bold text-foreground mt-2 mb-1">{song.title}</h1>
          <p className="text-lg text-muted-foreground">{song.artist}</p>
          <p className="text-sm text-muted-foreground mt-2">{song.album}</p>
        </div>
      </div>
    </div>
  )
}
