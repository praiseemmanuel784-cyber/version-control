"use client"

import { useState, useEffect, useCallback } from "react"
import {
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  increment,
  serverTimestamp,
  startAfter,
  getDoc,
  setDoc,
  deleteDoc,
  where,
  type Timestamp,
  type QueryConstraint,
} from "firebase/firestore"
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage"
import { db, storage } from "@/lib/firebase"

export type ReelData = {
  id: string
  userId: string
  username: string
  userAvatar: string | null
  videoUrl: string
  caption: string
  likes: number
  timestamp: Timestamp
}

const PAGE_SIZE = 5

export async function getReels(cursor?: Timestamp) {
  const constraints: QueryConstraint[] = [
    orderBy("timestamp", "desc"),
    limit(PAGE_SIZE + 1),
  ]
  if (cursor) {
    constraints.push(startAfter(cursor))
  }

  const q = query(collection(db, "reels"), ...constraints)
  const snap = await getDocs(q)
  const items = snap.docs.map((d) => ({ id: d.id, ...d.data() } as ReelData))
  const hasMore = items.length > PAGE_SIZE
  const reels = hasMore ? items.slice(0, PAGE_SIZE) : items
  const nextCursor = hasMore ? reels[reels.length - 1].timestamp : null

  return { reels, nextCursor }
}

export async function uploadReel(
  file: File,
  caption: string,
  userId: string,
  username: string,
  userAvatar: string | null,
) {
  const storageRef = ref(storage, `reels/${userId}/${Date.now()}_${file.name}`)
  const uploadTask = uploadBytesResumable(storageRef, file)

  return new Promise<string>((resolve, reject) => {
    uploadTask.on(
      "state_changed",
      () => {},
      reject,
      async () => {
        const videoUrl = await getDownloadURL(uploadTask.snapshot.ref)
        await addDoc(collection(db, "reels"), {
          userId,
          username,
          userAvatar,
          videoUrl,
          caption,
          likes: 0,
          timestamp: serverTimestamp(),
        })
        resolve(videoUrl)
      },
    )
  })
}

export async function toggleLike(reelId: string, userId: string) {
  const likeRef = doc(db, "reel-likes", `${reelId}_${userId}`)
  const reelRef = doc(db, "reels", reelId)

  const existing = await getDoc(likeRef)
  if (existing.exists()) {
    await deleteDoc(likeRef)
    await updateDoc(reelRef, { likes: increment(-1) })
    return false
  } else {
    await setDoc(likeRef, { reelId, userId })
    await updateDoc(reelRef, { likes: increment(1) })
    return true
  }
}

export async function getLikedReels(userId: string): Promise<Set<string>> {
  const q = query(
    collection(db, "reel-likes"),
    where("userId", "==", userId),
  )
  const snap = await getDocs(q)
  return new Set(snap.docs.map((d) => d.data().reelId))
}

export function useReelsFeed() {
  const [reels, setReels] = useState<ReelData[]>([])
  const [cursor, setCursor] = useState<Timestamp | null>(null)
  const [loading, setLoading] = useState(true)
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    getReels().then((result) => {
      setReels(result.reels)
      setCursor(result.nextCursor)
      setLoading(false)
      setHasMore(result.nextCursor !== null)
    })
  }, [])

  const loadMore = useCallback(async () => {
    if (!cursor || !hasMore) return
    const result = await getReels(cursor)
    setReels((prev) => [...prev, ...result.reels])
    setCursor(result.nextCursor)
    setHasMore(result.nextCursor !== null)
  }, [cursor, hasMore])

  return { reels, loading, hasMore, loadMore }
}
