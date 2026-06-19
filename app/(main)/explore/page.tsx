import { TrendingList } from "@/components/thread/trending-threads"

export default function ExplorePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Explore</h1>
        <p className="mt-1 text-sm text-text-muted">Discover trending threads</p>
      </div>

      <TrendingList />
    </div>
  )
}
