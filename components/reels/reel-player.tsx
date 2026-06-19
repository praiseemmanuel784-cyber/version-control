"use client"

import { useRef, useEffect } from "react"
import { useInView } from "react-intersection-observer"
import { EmbedPlayer } from "./embed-player"

export type ReelDisplay = {
  id: string
  videoUrl: string
  username: string
  userAvatar: string | null
  caption: string
  likes: number
}

export function ReelPlayer({
  reel,
  liked,
  onLike,
}: {
  reel: ReelDisplay
  liked: boolean
  onLike: () => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const { ref, inView } = useInView({ threshold: 0.7 })

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (inView) {
      video.currentTime = 0
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [inView])

  const isEmbed =
    reel.videoUrl.includes("youtube.com") ||
    reel.videoUrl.includes("tiktok.com") ||
    reel.videoUrl.includes("instagram.com")

  return (
    <div ref={ref} className="relative h-dvh w-full snap-start bg-black">
      {isEmbed ? (
        <EmbedPlayer src={reel.videoUrl} />
      ) : (
        <video
          ref={videoRef}
          src={reel.videoUrl}
          className="h-full w-full object-cover"
          loop
          playsInline
          preload="metadata"
          controls
        />
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6 pt-20">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-sm font-medium text-white ring-2 ring-white/50">
            {reel.username[0]?.toUpperCase() || "?"}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">@{reel.username}</p>
          </div>
        </div>
        {reel.caption && (
          <p className="mt-2 text-sm leading-5 text-white/90">{reel.caption}</p>
        )}
      </div>

      <div className="absolute bottom-24 right-4 z-10 flex flex-col items-center gap-6">
        <button
          onClick={onLike}
          className="pointer-events-auto flex flex-col items-center gap-1"
        >
          {liked ? (
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="#FF5DA2"
              className="drop-shadow-lg transition-all active:scale-125"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              className="drop-shadow-lg transition-all active:scale-125"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          <span className="text-xs font-semibold text-white">{reel.likes || ""}</span>
        </button>
      </div>
    </div>
  )
}
