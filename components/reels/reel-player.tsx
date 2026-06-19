"use client"

import { useRef, useEffect, useState } from "react"
import { useInView } from "react-intersection-observer"
import Link from "next/link"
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
  const sliderRef = useRef<HTMLDivElement>(null)
  const [volume, setVolume] = useState(0)
  const [showSlider, setShowSlider] = useState(false)
  const prevVolume = useRef(0.5)
  const dragging = useRef(false)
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

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const sync = () => setVolume(el.muted ? 0 : el.volume)
    el.addEventListener("volumechange", sync)
    return () => el.removeEventListener("volumechange", sync)
  }, [])

  function setVideoVolume(v: number) {
    const video = videoRef.current
    if (!video) return
    video.volume = v
    if (v > 0 && video.muted) video.muted = false
    setVolume(v)
  }

  function handleSliderClick(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const y = e.clientY - rect.top
    const v = 1 - Math.max(0, Math.min(1, y / rect.height))
    setVideoVolume(Math.round(v * 20) / 20)
  }

  function handleSliderMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    dragging.current = true
    handleSliderClick(e)
  }

  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      if (!dragging.current || !sliderRef.current) return
      const rect = sliderRef.current.getBoundingClientRect()
      const y = e.clientY - rect.top
      const v = 1 - Math.max(0, Math.min(1, y / rect.height))
      setVideoVolume(Math.round(v * 20) / 20)
    }
    function onMouseUp() {
      dragging.current = false
    }
    window.addEventListener("mousemove", onMouseMove)
    window.addEventListener("mouseup", onMouseUp)
    return () => {
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("mouseup", onMouseUp)
    }
  }, [])

  function toggleMute() {
    const video = videoRef.current
    if (!video) return
    if (volume === 0) {
      video.muted = false
      video.volume = prevVolume.current
      setVolume(prevVolume.current)
    } else {
      prevVolume.current = volume
      video.muted = true
      setVolume(0)
    }
  }

  async function handleShare() {
    const url = `${window.location.origin}/thread/${reel.id}`
    if (navigator.share) {
      await navigator.share({ url })
    } else {
      await navigator.clipboard.writeText(url)
    }
  }

  const isEmbed =
    reel.videoUrl.includes("youtube.com") ||
    reel.videoUrl.includes("tiktok.com") ||
    reel.videoUrl.includes("instagram.com")

  function volumeIcon() {
    if (volume === 0) {
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="drop-shadow-lg">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )
    }
    if (volume < 0.5) {
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="drop-shadow-lg">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M9.5 14.5a3.5 3.5 0 000-5" />
        </svg>
      )
    }
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="drop-shadow-lg">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M19.07 4.93a10 10 0 010 14.14" />
        <path d="M15.54 8.46a5 5 0 010 7.07" />
      </svg>
    )
  }

  return (
    <div ref={ref} className="relative h-dvh w-full snap-start bg-black">
      <div className="relative mx-auto h-full max-w-[420px]">
        {isEmbed ? (
          <EmbedPlayer src={reel.videoUrl} />
        ) : (
          <video
            ref={videoRef}
            src={reel.videoUrl}
            className="h-full w-full object-cover"
            loop
            muted={volume === 0}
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
          <div
            className="pointer-events-auto relative flex flex-col items-center"
            onMouseEnter={() => setShowSlider(true)}
            onMouseLeave={() => setShowSlider(false)}
          >
            <div
              ref={sliderRef}
              className={`absolute bottom-full mb-2 flex flex-col items-center transition-opacity duration-150 ${
                showSlider ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <div
                className="relative h-24 w-6 cursor-pointer rounded-full bg-white/20"
                onClick={handleSliderClick}
                onMouseDown={handleSliderMouseDown}
              >
                <div
                  className="absolute bottom-0 left-0 right-0 rounded-full bg-white transition-all duration-75"
                  style={{ height: `${volume * 100}%` }}
                />
              </div>
            </div>
            <button
              onClick={toggleMute}
              className="flex flex-col items-center gap-1"
            >
              {volumeIcon()}
            </button>
          </div>

          <Link
            href={`/thread/${reel.id}`}
            className="pointer-events-auto flex flex-col items-center gap-1"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="drop-shadow-lg">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          </Link>

          <button
            onClick={handleShare}
            className="pointer-events-auto flex flex-col items-center gap-1"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="drop-shadow-lg">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </button>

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
    </div>
  )
}
