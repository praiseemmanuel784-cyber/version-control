"use client"

import { useInView } from "react-intersection-observer"
import { useEffect } from "react"

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void
      }
    }
  }
}

// Function to get YouTube video ID from URL
function getYouTubeId(url: string): string | null {
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}

// Function to get TikTok video ID from URL
function getTikTokId(url: string): string | null {
  const match = url.match(/\/video\/(\d+)/)
  return match ? match[1] : null
}

export function EmbedPlayer({ src }: { src: string }) {
  const { ref, inView } = useInView({
    threshold: 0.5,
  })

  const isYouTube = src.includes("youtube.com") || src.includes("youtu.be")
  const isTikTok = src.includes("tiktok.com")
  const isInstagram = src.includes("instagram.com")

  let embedUrl: string | null = null

  if (isYouTube) {
    const videoId = getYouTubeId(src)
    if (videoId) {
      embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&autohide=1&modestbranding=1`
    }
  } else if (isTikTok) {
    const videoId = getTikTokId(src)
    if (videoId) {
      embedUrl = `https://www.tiktok.com/embed/v2/${videoId}`
    }
  }

  useEffect(() => {
    if (isInstagram && inView) {
      if (window.instgrm) {
        window.instgrm.Embeds.process()
      } else {
        const script = document.createElement("script")
        script.src = "//www.instagram.com/embed.js"
        script.async = true
        document.body.appendChild(script)
      }
    }
  }, [inView, isInstagram])

  if (isInstagram) {
    return (
      <div
        ref={ref}
        className="flex h-full w-full items-center justify-center bg-white"
      >
        {inView && (
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={src}
            data-instgrm-captioned
            data-instgrm-version="14"
            style={{
              background: "#FFF",
              border: "0",
              borderRadius: "3px",
              boxShadow:
                "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
              margin: "1px",
              maxWidth: "540px",
              minWidth: "326px",
              padding: "0",
              width: "calc(100% - 2px)",
            }}
          ></blockquote>
        )}
      </div>
    )
  }

  if (!embedUrl) {
    return null
  }

  return (
    <div ref={ref} className="h-full w-full">
      {inView && (
        <iframe
          src={embedUrl}
          className="h-full w-full"
          allow="autoplay; encrypted-media;"
          allowFullScreen
          frameBorder="0"
        ></iframe>
      )}
    </div>
  )
}
