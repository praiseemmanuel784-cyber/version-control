"use client"

import { useState, useRef } from "react"
import { useRouter, usePathname } from "next/navigation"
import { createPost } from "@/lib/actions/posts"
import { createReel } from "@/lib/actions/reels"
import { Button } from "@/components/ui/button"
import { PiImage, PiVideoCamera, PiSpinner, PiX, PiFilmStrip, PiNotePencil, PiLink } from "react-icons/pi"
import Image from "next/image"

export function ComposeBox() {
  const router = useRouter()
  const pathname = usePathname()
  const [isReel, setIsReel] = useState(pathname === "/reels")
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [videoPreview, setVideoPreview] = useState<string | null>(null)
  const [videoUrl, setVideoUrl] = useState("")
  const [showUrlInput, setShowUrlInput] = useState(false)
  const imageInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setError("File must be an image")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File must be under 5MB")
      return
    }

    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
    setError("")
  }

  function handleVideoSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("video/")) {
      setError("File must be a video")
      return
    }

    if (file.size > 50 * 1024 * 1024) {
      setError("File must be under 50MB")
      return
    }

    setVideoFile(file)
    setVideoPreview(URL.createObjectURL(file))
    setError("")
  }

  function removeImage() {
    setImageFile(null)
    setImagePreview(null)
    if (imageInputRef.current) imageInputRef.current.value = ""
  }

  function removeVideo() {
    setVideoFile(null)
    setVideoPreview(null)
    if (videoInputRef.current) videoInputRef.current.value = ""
  }

  async function uploadFile(file: File) {
    const formData = new FormData()
    formData.set("file", file)

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    })

    if (!res.ok) {
      const err = await res.json()
      throw new Error(err.error || "Upload failed")
    }

    return res.json() as Promise<{ url: string; type: string }>
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if ((!content.trim() && !imageFile && !videoFile && !videoUrl) || loading) return

    setLoading(true)
    setError("")

    try {
      const [imageResult, videoResult] = await Promise.all([
        imageFile ? uploadFile(imageFile) : Promise.resolve(null),
        videoFile ? uploadFile(videoFile) : Promise.resolve(null),
      ])

      const formData = new FormData()
      formData.set("content", content)
      if (imageResult?.url) formData.set("image", imageResult.url)
      if (videoResult?.url) formData.set("video", videoResult.url)
      if (!videoResult && videoUrl) formData.set("video", videoUrl)

      const action = isReel ? createReel : createPost
      const result = await action(formData)

      if (result?.error) {
        setError(typeof result.error === "string" ? result.error : "Something went wrong")
        setLoading(false)
      } else {
        setContent("")
        setImageFile(null)
        setImagePreview(null)
        setVideoFile(null)
        setVideoPreview(null)
        setVideoUrl("")
        setShowUrlInput(false)
        setLoading(false)
        router.refresh()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed")
      setLoading(false)
    }
  }

  return (
    <div className="glass-card mb-6">
      <div className="flex items-center gap-1 border-b border-border-subtle px-4 pt-3">
        <button
          type="button"
          onClick={() => setIsReel(false)}
          className={`flex items-center gap-2 rounded-t-lg px-4 py-2 text-sm font-medium transition-colors ${
            !isReel
              ? "border-b-2 border-primary text-primary"
              : "text-text-muted hover:text-text-secondary"
          }`}
        >
          <PiNotePencil size={16} />
          Post
        </button>
        <button
          type="button"
          onClick={() => setIsReel(true)}
          className={`flex items-center gap-2 rounded-t-lg px-4 py-2 text-sm font-medium transition-colors ${
            isReel
              ? "border-b-2 border-primary text-primary"
              : "text-text-muted hover:text-text-secondary"
          }`}
        >
          <PiFilmStrip size={16} />
          Reel
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-3 p-4">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={isReel ? "Describe your reel..." : "Share your praise..."}
          className="min-h-[80px] w-full resize-none bg-transparent text-base text-text-primary placeholder:text-text-muted outline-none"
          maxLength={500}
        />
      </form>

      {imagePreview && (
        <div className="relative px-4 pb-3">
          <div className="relative overflow-hidden rounded-xl border border-border-subtle">
            <Image
              src={imagePreview}
              alt="Upload preview"
              width={400}
              height={300}
              className="max-h-[300px] w-full object-cover"
              unoptimized
            />
          </div>
          <button
            type="button"
            onClick={removeImage}
            className="absolute right-6 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-background/80 text-text-primary backdrop-blur-sm transition-colors hover:bg-background"
          >
            <PiX size={14} />
          </button>
        </div>
      )}

      {videoPreview && (
        <div className="relative px-4 pb-3">
          <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-black">
            <video
              src={videoPreview}
              controls
              className="max-h-[400px] w-full"
            />
          </div>
          <button
            type="button"
            onClick={removeVideo}
            className="absolute right-6 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-background/80 text-text-primary backdrop-blur-sm transition-colors hover:bg-background"
          >
            <PiX size={14} />
          </button>
        </div>
      )}

      {showUrlInput && (
        <div className="border-t border-border-subtle px-4 pb-3 pt-2">
          <input
            type="url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="Paste video URL..."
            className="w-full rounded-lg border border-border-subtle bg-surface-elevated px-3 py-2 text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-primary"
          />
        </div>
      )}

      <div className="flex items-center justify-between border-t border-border-subtle px-4 py-3">
        <div className="flex gap-4 text-text-secondary">
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => imageInputRef.current?.click()}
            className={`transition-colors hover:text-primary ${
              imagePreview ? "text-primary" : ""
            }`}
            title="Add image"
          >
            <PiImage size={20} />
          </button>
          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            onChange={handleVideoSelect}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => videoInputRef.current?.click()}
            className={`transition-colors hover:text-primary ${
              videoPreview ? "text-primary" : ""
            }`}
            title="Add video"
          >
            <PiVideoCamera size={20} />
          </button>
          <button
            type="button"
            onClick={() => setShowUrlInput(!showUrlInput)}
            className={`transition-colors hover:text-primary ${
              videoUrl ? "text-primary" : ""
            }`}
            title="Import video from URL"
          >
            <PiLink size={20} />
          </button>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-text-muted">{content.length}/500</span>
          <Button
            type="submit"
            onClick={handleSubmit}
            disabled={(!content.trim() && !imageFile && !videoFile && !videoUrl) || loading}
            className="rounded-full"
            size="sm"
          >
            {loading ? <PiSpinner size={16} className="animate-spin" /> : null}
            {loading ? "Posting..." : isReel ? "Share Reel" : "Praise"}
          </Button>
        </div>
      </div>
      {error && (
        <div className="px-4 pb-3">
          <p className="text-xs text-error">{error}</p>
        </div>
      )}
    </div>
  )
}
