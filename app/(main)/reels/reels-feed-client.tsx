'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { getReelsPage, toggleReelLike } from '@/lib/actions/reels'
import { ReelPlayer, type ReelDisplay } from '@/components/reels/reel-player'

type ReelData = Awaited<ReturnType<typeof getReelsPage>>['reels'][number]

function toDisplay(reel: ReelData): ReelDisplay {
  return {
    id: reel.id,
    videoUrl: reel.video ?? '',
    username: reel.author.username,
    userAvatar: reel.author.image,
    caption: reel.content ?? '',
    likes: reel._count.likes,
  }
}

function isLiked(reel: ReelData, userId?: string): boolean {
  if (!userId) return false
  return reel.likes.some((l) => l.userId === userId)
}

export function ReelsFeedClient() {
  const { data: session } = useSession()
  const currentUserId = session?.user?.id

  const [reels, setReels] = useState<ReelData[]>([])
  const [likedMap, setLikedMap] = useState<Map<string, boolean>>(new Map())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [nextCursor, setNextCursor] = useState<string | null>(null)
  const [loadingMore, setLoadingMore] = useState(false)

  useEffect(() => {
    getReelsPage()
      .then((result) => {
        setReels(result.reels)
        setNextCursor(result.nextCursor)
        setLikedMap(
          new Map(result.reels.map((r) => [r.id, isLiked(r, currentUserId)])),
        )
      })
      .catch((err) => {
        console.error('Failed to fetch reels:', err)
        setError('Could not load reels. Please try again later.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [currentUserId])

  const handleScroll = useCallback(() => {
    const scrollHeight = document.documentElement.scrollHeight
    const scrollTop = window.scrollY
    const clientHeight = window.innerHeight

    if (
      scrollTop + clientHeight >= scrollHeight - 600 &&
      nextCursor &&
      !loadingMore
    ) {
      setLoadingMore(true)
      getReelsPage(nextCursor)
        .then((result) => {
          setReels((prev) => [...prev, ...result.reels])
          setNextCursor(result.nextCursor)
          setLikedMap((prev) => {
            const next = new Map(prev)
            for (const r of result.reels) {
              next.set(r.id, isLiked(r, currentUserId))
            }
            return next
          })
        })
        .catch((err) => {
          console.error('Failed to fetch more reels:', err)
        })
        .finally(() => {
          setLoadingMore(false)
        })
    }
  }, [nextCursor, loadingMore, currentUserId])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  async function handleLike(reelId: string) {
    if (!currentUserId) return
    const liked = likedMap.get(reelId) ?? false
    setLikedMap((prev) => {
      const next = new Map(prev)
      next.set(reelId, !liked)
      return next
    })
    setReels((prev) =>
      prev.map((r) =>
        r.id === reelId
          ? {
              ...r,
              _count: {
                ...r._count,
                likes: r._count.likes + (liked ? -1 : 1),
              },
            }
          : r,
      ),
    )
    await toggleReelLike(reelId)
  }

  if (loading) {
    return (
      <div className="flex h-dvh items-center justify-center bg-black">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center gap-4 bg-black px-6 text-center">
        <p className="text-lg font-semibold text-white">Something went wrong</p>
        <p className="text-sm text-white/60">{error}</p>
      </div>
    )
  }

  return (
    <div className="h-dvh w-full snap-y snap-mandatory overflow-y-scroll bg-black">
      {reels.length === 0 ? (
        <div className="flex h-dvh flex-col items-center justify-center gap-4 px-6">
          <p className="text-lg font-semibold text-white">No reels yet</p>
          <p className="text-sm text-white/60">Be the first to upload!</p>
          <Link
            href="/reels/upload"
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white"
          >
            Upload a Reel
          </Link>
        </div>
      ) : (
        reels.map((reel) => (
          <ReelPlayer
            key={reel.id}
            reel={toDisplay(reel)}
            liked={likedMap.get(reel.id) ?? false}
            onLike={() => handleLike(reel.id)}
          />
        ))
      )}

      {loadingMore && (
        <div className="flex h-20 items-center justify-center bg-black">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-white" />
        </div>
      )}
    </div>
  )
}
