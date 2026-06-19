"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { updateProfile } from "@/lib/actions/profile"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { PiCamera, PiSpinner, PiArrowLeft } from "react-icons/pi"
import Image from "next/image"
import Link from "next/link"

export function EditProfileForm({
  user,
}: {
  user: { name: string; bio: string | null; image: string | null }
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Record<string, string[]> | string | null>(null)
  const [name, setName] = useState(user.name)
  const [bio, setBio] = useState(user.bio || "")
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(user.image)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleAvatarSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith("image/")) return
    if (file.size > 5 * 1024 * 1024) return
    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || loading) return

    setLoading(true)
    setError(null)

    let imageUrl = ""

    if (avatarFile) {
      const uploadData = new FormData()
      uploadData.set("file", avatarFile)
      const res = await fetch("/api/upload", { method: "POST", body: uploadData })
      if (!res.ok) {
        const err = await res.json()
        setError(err.error || "Upload failed")
        setLoading(false)
        return
      }
      const { url } = await res.json()
      imageUrl = url
    }

    const formData = new FormData()
    formData.set("name", name)
    formData.set("bio", bio)
    if (imageUrl) formData.set("image", imageUrl)

    const result = await updateProfile(formData)

    if (result?.error) {
      setError(result.error as Record<string, string[]>)
      setLoading(false)
    } else {
      router.push("/profile")
      router.refresh()
    }
  }

  return (
    <div>
      <div className="mb-6">
        <Link
          href="/profile"
          className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
        >
          <PiArrowLeft size={16} />
          Back to profile
        </Link>
      </div>

      <div className="glass-card p-6">
        <h1 className="text-xl font-bold text-text-primary">Edit Profile</h1>
        <p className="mt-1 text-sm text-text-muted">Update your public profile</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-surface-elevated">
                {avatarPreview ? (
                  <Image
                    src={avatarPreview}
                    alt="Avatar preview"
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                    unoptimized
                  />
                ) : (
                  <PiCamera size={28} className="text-text-muted" />
                )}
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white shadow-glow transition-all hover:bg-primary-hover"
              >
                <PiCamera size={14} />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarSelect}
                className="hidden"
              />
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">Profile Photo</p>
              <p className="text-xs text-text-muted">JPG or PNG. Max 5MB.</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
            {error && typeof error === "object" && "name" in error && (
              <p className="text-xs text-error">{(error as Record<string, string[]>).name?.[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              name="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell us about yourself"
              maxLength={160}
            />
            <div className="flex justify-between">
              {error && typeof error === "object" && "bio" in error && (
                <p className="text-xs text-error">{(error as Record<string, string[]>).bio?.[0]}</p>
              )}
              <span className="ml-auto text-xs text-text-muted">{bio.length}/160</span>
            </div>
          </div>

          {error && typeof error === "string" && (
            <div className="rounded-lg bg-error/10 px-4 py-3 text-sm text-error">{error}</div>
          )}

          <Button type="submit" disabled={loading || !name.trim()}>
            {loading ? (
              <>
                <PiSpinner size={16} className="animate-spin" />
                Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </Button>
        </form>
      </div>
    </div>
  )
}
