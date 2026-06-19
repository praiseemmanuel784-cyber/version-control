import { auth } from "@/lib/auth"
import { ComposeBox } from "@/components/compose/compose-box"
import { ThreadList } from "@/components/thread/thread-card"

export default async function HomePage() {
  const session = await auth()

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">
          Welcome back, {session?.user?.name}
        </h1>
      </div>

      <ComposeBox />
      <ThreadList />
    </div>
  )
}
