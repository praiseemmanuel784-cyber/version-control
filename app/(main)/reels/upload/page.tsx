"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { createReel } from "@/lib/actions/reels"

export default function UploadReelPage() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [caption, setCaption] = useState("")
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!file) return
    setUploading(true)
    setError("")

    try {
      const formData = new FormData()
      formData.set("file", file)
      const res = await fetch("/api/upload", { method: "POST", body: formData })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Upload failed")
      }
      const { url } = await res.json()

      const reelForm = new FormData()
      reelForm.set("content", caption)
      reelForm.set("video", url)
      const result = await createReel(reelForm)
      if (result?.error) {
        setError(typeof result.error === "string" ? result.error : "Something went wrong")
        setUploading(false)
        return
      }

      router.push("/reels")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed")
      setUploading(false)
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-black p-4">
      <div className="w-full max-w-md">
        <h1 className="mb-6 text-center text-xl font-semibold text-white">
          Upload Reel
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div
            onClick={() => inputRef.current?.click()}
            className="flex aspect-[9/16] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/20 bg-white/5 transition-colors hover:border-white/40"
          >
            {file ? (
              <video
                src={URL.createObjectURL(file)}
                className="h-full w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-white/40">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 16V4m0 0L8 8m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                </svg>
                <span className="text-sm">Tap to select a video</span>
              </div>
            )}
            <input
              ref={inputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </div>

          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption..."
            maxLength={150}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-white/30"
          />

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={!file || uploading}
            className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-white transition-transform active:scale-95 disabled:opacity-40"
          >
            {uploading ? "Uploading..." : "Post Reel"}
          </button>
        </form>
      </div>
    </div>
  )
}
