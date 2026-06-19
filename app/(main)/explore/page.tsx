import { TrendingList } from "@/components/thread/trending-threads"
import { CategorySection } from "@/components/explore/category-section"

export default function ExplorePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Explore</h1>
        <p className="mt-1 text-sm text-text-muted">Discover trending threads and categories</p>
      </div>

      <div className="space-y-10">
        <section>
          <TrendingList />
        </section>

        <CategorySection title="⚽ Sports" category="sport" />
        <CategorySection title="😂 Comedy" category="comedy" />
        <CategorySection title="🎵 Music" category="music" />
      </div>
    </div>
  )
}
