import { prisma } from "@/lib/prisma"

export default async function DashboardPage() {
  const [userCount, postCount, likeCount, recentUsers] = await Promise.all([
    prisma.user.count(),
    prisma.post.count(),
    prisma.like.count(),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, username: true, email: true, createdAt: true },
    }),
  ])

  const stats = [
    { label: "Users", value: userCount },
    { label: "Posts", value: postCount },
    { label: "Likes", value: likeCount },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Overview</h1>
        <p className="mt-1 text-sm text-text-muted">Platform analytics at a glance</p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="glass-card p-5">
            <p className="text-sm text-text-muted">{stat.label}</p>
            <p className="mt-1 text-3xl font-bold text-text-primary">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="glass-card">
        <div className="border-b border-border-subtle px-5 py-4">
          <h2 className="text-sm font-semibold text-text-primary">Recent Users</h2>
        </div>
        {recentUsers.length === 0 ? (
          <div className="px-5 py-8 text-center text-sm text-text-muted">No users yet</div>
        ) : (
          <div className="divide-y divide-border-subtle">
            {recentUsers.map((user) => (
              <div key={user.id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="text-sm font-medium text-text-primary">{user.name}</p>
                  <p className="text-xs text-text-muted">@{user.username}</p>
                </div>
                <p className="text-xs text-text-muted">
                  {user.createdAt.toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
